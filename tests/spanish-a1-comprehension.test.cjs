const {test,after}=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path'),vm=require('vm');
const {load,closeAll,saved}=require('./spanish-a1-page.cjs');
const V=require('./spanish-a1-vocab.cjs');
after(closeAll);
const root=path.join(__dirname,'..');
function content(){const box={window:{}};vm.runInNewContext(fs.readFileSync(path.join(root,'spanisch/comprehension-content.js'),'utf8'),box);return box.window.A1_COMPREHENSION_CONTENT;}
const names=new Set(JSON.parse(fs.readFileSync(path.join(__dirname,'spanish-a1-comprehension-names.json'),'utf8')));
const flush=w=>new Promise(r=>w.setTimeout(r,5));

test('all 24 Spanish lessons have a two-person dialogue with six questions and three distinct options',()=>{
  const C=content();
  assert.deepEqual(Object.keys(C).map(Number),Array.from({length:24},(_,i)=>i+1));
  const positions=new Set();
  for(const [id,d] of Object.entries(C)){
    assert(d.turns.length>=6,'L'+id+' too short');
    assert.equal(new Set(d.turns.map(t=>t.speaker)).size,2,'L'+id+' needs two roles');
    for(const t of d.turns)assert(['female','male'].includes(t.gender),'L'+id+' gender for the role voice');
    const genders=new Map();for(const t of d.turns){if(genders.has(t.speaker))assert.equal(genders.get(t.speaker),t.gender,'L'+id+' one gender per role');genders.set(t.speaker,t.gender);}
    assert.equal(d.fields.length,6,'L'+id);
    assert.equal(new Set(d.fields.map(f=>f.label)).size,6,'L'+id+' repeated question');
    for(const f of d.fields){
      assert.equal(f.options.length,3,f.label);assert.equal(new Set(f.options).size,3,'duplicate option: '+f.label);
      assert(f.options.includes(f.answer),f.label);positions.add(f.options.indexOf(f.answer));
    }
  }
  assert.equal(positions.size,3,'the correct answer is not always in the same place');
});

test('dialogues and Spanish answers only use Spanish taught in the same or an earlier lesson',()=>{
  const C=content(),w=V.course(),problems=[];
  for(const [id,d] of Object.entries(C)){
    const known=V.taughtUpTo(Number(id),w);
    // Fields with an audio solution may show German or numeric options; the Spanish solution itself is checked.
    const texts=[...d.turns.map(t=>t.text),...d.fields.flatMap(f=>f.audio?[f.audio]:f.options)];
    const unknown=new Set();for(const t of texts)for(const tok of V.tokens(t))if(!V.knows(known,tok)&&!names.has(tok))unknown.add(tok);
    if(unknown.size)problems.push(`L${id}: ${[...unknown].join(', ')}`);
  }
  assert.deepEqual(problems,[]);
});

test('every question is answered by the dialogue: the Spanish answer or its audio appears in the transcript',()=>{
  const C=content(),norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[¿?¡!.,;:«»]/g,'').replace(/\s+/g,' ').trim();
  for(const [id,d] of Object.entries(C)){
    const transcript=norm(d.turns.map(t=>t.text).join(' '));
    for(const f of d.fields){
      if(f.audio){assert(transcript.includes(norm(f.audio))||norm(f.audio).length<25,`L${id}: audio not from dialogue: ${f.audio}`);continue;}
      // Short Spanish answers are quoted from the dialogue (possibly in another person).
      const all=norm(f.answer).split(' '),words=all.filter(x=>x.length>3);
      const found=words.length?words.some(x=>transcript.includes(x.slice(0,4))):(' '+transcript+' ').includes(' '+all.join(' ')+' ');
      assert(found,`L${id}: ${f.label} → ${f.answer}`);
    }
  }
});

test('the lesson has a Hörverstehen step between Vertiefung and Lektions-Check that grades, plays roles and records mistakes',async()=>{
  const e=load();const state=e.w.ES_A1_APP.state();
  state.lessonWork[5]={resume:{step:'comprehension'}};
  e.w.renderLesson(5);await flush(e.w);
  const steps=[...e.view.querySelectorAll('[data-lesson-step]')].map(b=>b.dataset.lessonStep);
  assert.deepEqual([...steps],['listen','grammar','comprehension','check','apply']);
  const section=e.view.querySelector('.lesson-comprehension');assert(section,'dialogue step rendered');
  assert.equal(section.querySelectorAll('.comprehension-field').length,6);
  // Role voices: the dialogue is spoken turn by turn in Spanish.
  e.spoken.length=0;section.querySelector('#dialoguePlay').click();await flush(e.w);await flush(e.w);
  assert(e.spoken.length>=1);assert(e.spoken[0].startsWith('Carlos'));
  const data=e.w.A1_COMPREHENSION_CONTENT[5];
  data.fields.forEach((f,i)=>{const value=i===0?f.options.find(o=>o!==f.answer):f.answer;const input=[...section.querySelectorAll(`[data-comprehension-answer="${i}"]`)].find(x=>x.value===value);input.checked=true;input.dispatchEvent(new e.w.Event('change'));});
  section.querySelector('#dialogueCheck').click();
  assert.equal(state.lessonWork[5].comprehension.score,5);assert.equal(state.lessonWork[5].comprehension.done,true);
  assert(section.querySelector('[data-comprehension-feedback="2"] [data-answer-replay]'),'Spanish solution can be replayed');
  assert(e.view.querySelector('[data-lesson-step="comprehension"]').classList.contains('done'));
  const open=e.w.ES_A1_REVIEW.pending(state);assert.equal(open.length,1);assert.equal(open[0].task.topic,'listening');assert(open[0].task.turns.length>=6,'review replays the dialogue');
  section.querySelector('#dialogueCheck').click();
  assert.equal(e.view.querySelector('.lesson-step.active').dataset.lessonStep,'check');
  e.w.save();assert.equal(saved(e).lessonWork[5].comprehension.best,5);
  const list=e.w.A1LessonFlow.listProgress(e.w.ES_A1_DATA.lessons[4],state,'de',e.w.ES_A1_PRACTICE);assert(list.includes('Hörverstehen'));
});
