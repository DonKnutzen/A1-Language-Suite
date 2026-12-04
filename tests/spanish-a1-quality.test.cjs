const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('fs');
const path=require('path');
const vm=require('vm');

const root=path.join(__dirname,'..');
const HIGHLIGHT_MIN=3; // every lesson highlights its key forms (Deutsch-A1 style)
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
function data(){const window={};vm.runInNewContext(read('spanisch/data.js'),{window});return window.ES_A1_DATA;}
function content(){const window={};vm.runInNewContext(read('spanisch/lesson-content.js'),{window});return window.A1_COURSE_CONTENT;}

test('every Spanish lesson quiz question explains the decisive contrast',()=>{
  for(const lesson of data().lessons){
    assert.equal(lesson.quiz.length,10,'lesson '+lesson.id);
    for(const q of lesson.quiz){
      assert(q.explanation?.trim().length>=30,`L${lesson.id}: missing explanation for ${q.q}`);
      assert.notEqual(q.explanation.trim(),q.o[q.a].trim(),`L${lesson.id}: explanation only repeats the answer`);
    }
  }
});

test('Spanish quiz distractors come from the lesson topic, not random sentences of other lessons',()=>{
  const D=data();
  const owners=new Map();
  for(const l of D.lessons)for(const pair of l.phrases)for(const text of pair){
    const key=text.toLowerCase();if(!owners.has(key))owners.set(key,new Set());owners.get(key).add(l.id);
  }
  const foreign=[];
  for(const l of D.lessons)for(const q of l.quiz)q.o.forEach((option,i)=>{
    if(i===q.a)return;
    const from=owners.get(option.toLowerCase());
    if(from&&!from.has(l.id))foreign.push(`L${l.id}: ${option}`);
  });
  // A few deliberate contrasts remain (e.g. „Wie heißt du?“ against „Wie schreibt man das?“).
  assert(foreign.length<=6,'Unrelated borrowed distractors:\n'+foreign.join('\n'));
});

test('Spanish lesson deepening has an explanation and no contradictory duration rule',()=>{
  for(const c of content()){
    assert(c.grammar.explanation.trim().length>=40,'empty grammar explanation in lesson '+c.id);
    assert(c.tip.trim(),'empty tip in lesson '+c.id);
  }
  const lesson15=content().find(c=>c.id===15).grammar.explanation;
  assert(lesson15.includes('para dos noches')&&lesson15.includes('por dos noches'));
  const lesson5=content().find(c=>c.id===5).pronunciation.explanation;
  assert(!lesson5.includes('zwischen Vokalen'),'hermano has no r between vowels');
  const plan=read('spanisch/LEHRPLAN-A1.md');
  for(const c of content())assert(plan.includes(c.grammar.explanation),'LEHRPLAN out of sync for lesson '+c.id);
});

test('Spanish spelled names are read with Spanish letter names',()=>{
  const window={};window.window=window;
  vm.runInNewContext(read('shared/pronunciation.js'),window);
  assert.equal(window.A1Pronunciation.spellParts('MULLER','es').join(', '),'eme, u, ele, ele, e, erre');
  assert.equal(window.A1Pronunciation.spellParts('ANA','es').join(', '),'a, ene, a');
  assert.equal(window.A1Pronunciation.spellParts('MULLER','fr')[0],'emme');
});

test('Spanish reading back button navigates and open form answers are compared with a model',()=>{
  const ui=read('spanisch/app.js');
  assert(ui.includes("examMode?renderExam():renderReadingMenu();"));
  assert(ui.includes('f.free?A1Learning.countWords(raw)'));
  const forms=data().forms;
  const people=forms.find(f=>f.id==='f1').fields.find(f=>f.label.startsWith('Personas que quieres conocer'));
  assert.equal(people.free,true);
  assert.equal(people.minWords,10);
  for(const f of forms)for(const field of f.fields)assert(field.answers.length>=1,f.id+' '+field.label);
});

function practice(){
  const window={};window.window=window;
  for(const f of ['deepening-content.js','check-content.js','lesson-practice.js'])vm.runInNewContext(read('spanisch/'+f),window);
  return window.ES_A1_PRACTICE;
}

test('every Spanish lesson has two deepening topics and a twelve-task lesson check like French A1',()=>{
  const P=practice();
  for(let id=1;id<=24;id++){
    const topics=P.deepeningTopics(id);
    assert.equal(topics.length,2,'topics in lesson '+id);
    for(const t of topics){
      assert(t.rule.length>=60&&t.pairs.length>=3,`L${id} ${t.title}: rule/examples`);
      assert.equal(t.tasks.length,5,`L${id} ${t.title}`);
      for(const q of t.tasks){assert.equal(new Set(q.options).size,3,q.id);assert(q.why&&q.audio,q.id);}
    }
    const check=P.checkTasks(id),kinds={};
    for(const q of check){
      kinds[q.kind]=(kinds[q.kind]||0)+1;assert(q.why,q.id);
      if(q.kind==='type')assert(q.sentence.includes('___')&&q.answers.length,q.id);
      else assert.equal(new Set(q.options).size,3,q.id);
      if(q.kind==='listen')assert(q.audio,q.id);
    }
    assert.deepEqual(JSON.parse(JSON.stringify(kinds)),{choice:5,listen:2,type:5},'check mix in lesson '+id);
  }
});

test('lesson check tasks are new material, not copies of quiz questions',()=>{
  const P=practice(),quiz=new Set(data().lessons.flatMap(l=>l.quiz.map(q=>q.q)));
  for(let id=1;id<=24;id++)for(const q of P.checkTasks(id))assert(!quiz.has(q.q),'copied quiz question '+q.q);
});

test('typed check answers tolerate case and missing accents only where the accent does not change the word',()=>{
  const P=practice();
  const {plain,noAccent}=P._grade;
  assert.equal(plain('¿Dónde?'),'dónde');
  assert.equal(noAccent('dieciséis'),'dieciseis');
  assert.notEqual(noAccent('eñe'),noAccent('ene'),'ñ must stay distinct from n');
  const strict=P.checkTasks(4).find(t=>t.answer==='está');
  assert.equal(strict.strict,true,'está/esta must be graded strictly');
});

test('Spanish lessons require the lesson check before completion and offline cache covers the new files',()=>{
  const flow=read('shared/lesson-flow.js');
  assert(flow.includes('passed()&&checkOk()&&(finale||p.speakingDone===true&&p.writingDone===true)'));
  assert(read('spanisch/app.js').includes('practice:window.ES_A1_PRACTICE'));
  const html=read('spanisch/index.html'),sw=read('spanisch/service-worker.js');
  const assets=[...html.matchAll(/(?:src|href)="([^"]+\.(?:js|css)[^"]*)"/g)].map(m=>m[1]);
  const cached=JSON.parse(sw.match(/const ASSETS=(\[.*?\]);/)[1]).map(a=>a.replace(/^\.\//,''));
  for(const a of assets)assert(cached.includes(a),'not precached: '+a);
  for(const f of ['deepening-content.js','check-content.js','lesson-practice.js'])assert(assets.some(a=>a.startsWith(f)),f);
});

test('Spanish lessons are split into four steps like Français A1',()=>{
  const flow=read('shared/lesson-flow.js');
  assert(flow.includes("const STEPS=[['listen','Hören & Verstehen'],['grammar','Vertiefung'],['check','Lektions-Check'],['apply',finale?'Finale & Arcade':'Sprechen & Schreiben']]"));
  assert(flow.includes('function drawOverview(){if(practice)drawSteps();else drawClassicOverview();}'));
  assert(flow.includes('PHRASES_PER_PAGE=1000'),'all audio examples on one page');
  const css=read('spanisch/styles.css');
  for(const c of ['.lesson-step-nav','.lesson-grammar-progress','.es-apply-tabs','.lesson-audio-pager'])assert(css.includes(c),c);
});

test('Spanish explanation markup renders bold safely and no raw ** stays visible',()=>{
  const {inline,rich}=practice()._markup;
  assert.equal(inline('habl**o** <i>'),'habl<strong>o</strong> &lt;i&gt;');
  const html=rich('**ser** | **estar**\nsoy | estoy\n- **no** vor dem Verb\nAchtung: <script>');
  assert(html.includes('<th><strong>ser</strong></th>')&&html.includes('<td>estoy</td>'));
  assert(html.includes('<li><strong>no</strong> vor dem Verb</li>'));
  assert(html.includes('class="lesson-tip es-rule-note"')&&html.includes('&lt;script&gt;')&&!html.includes('<script>'));
  const {coursePage}=require('./helpers/course-guide-page.cjs');
  const page=coursePage('spanisch');
  try{
    assert.deepEqual(page.errors,[]);
    for(let id=1;id<=24;id++){
      page.w.renderLesson(id);
      page.view.querySelector('[data-lesson-step="grammar"]').click();
      const pages=page.view.querySelectorAll('[data-grammar-progress]').length;
      let highlighted=0;
      for(let i=0;i<pages;i++){
        page.view.querySelector(`[data-grammar-progress="${i}"]`).click();
        const el=page.view.querySelector('#lessonGrammarPage');
        assert(!el.textContent.includes('**'),`raw ** visible in lesson ${id}, page ${i+1}`);
        highlighted+=[...el.querySelectorAll('.lesson-deepening-points strong, .lesson-tip strong, .es-rule strong')].filter(s=>!s.textContent.trim().endsWith(':')).length;
      }
      assert(highlighted>=HIGHLIGHT_MIN,`lesson ${id}: key forms are highlighted (${highlighted})`);
    }
  }finally{page.dom.window.close();}
});

test('Spanish lessons 1–24 offer writing help, early grammar links and safe bold in shared renderers',()=>{
  const app=read('spanisch/app.js');
  const start=app.indexOf('const LESSON_WRITING_SUPPORT=');
  const block=app.slice(start,app.indexOf('\n};',start)+3);
  const support=vm.runInNewContext('('+block.slice('const LESSON_WRITING_SUPPORT='.length,-1)+')');
  for(let id=1;id<=24;id++){
    const s=support[id];
    assert(s&&s.helpText&&s.model&&s.placeholder,'writing support for lesson '+id);
    assert(s.hints.length>=3&&s.hints.every(h=>Array.isArray(h)&&h[0]&&h[1]),'translated hints for lesson '+id);
  }
  const window={};window.window=window;
  vm.runInNewContext(read('shared/pronunciation.js'),window);
  const pron=window.A1Pronunciation.render({pronunciation:{focus:'h',explanation:'**H** bleibt stumm <b>',samples:['hola']}},'es','de');
  assert(pron.includes('<strong>H</strong> bleibt stumm &lt;b&gt;')&&!pron.includes('**'));
  assert(read('shared/exercise-engine.js').includes('<p>${rich(explanation)}</p>'));
  const {coursePage}=require('./helpers/course-guide-page.cjs');
  const page=coursePage('spanisch');
  try{
    page.w.renderLesson(4);
    page.view.querySelector('[data-lesson-step="grammar"]').click();
    const points=[...page.view.querySelectorAll('#lessonGrammarPage .lesson-deepening-points li')].map(li=>li.textContent.trim());
    assert(points.some(t=>t.startsWith('Ser sagt')),'a sentence that starts in bold gets its own point');
  }finally{page.dom.window.close();}
  for(const c of content())assert(!/\*\*/.test(c.pronunciation.explanation.replace(/\*\*[^*]+?\*\*/g,'')),'unbalanced ** in pronunciation of lesson '+c.id);
});

test('Spanish step 4 is Finale & Arcade with an exam-style Finale for all 24 lessons',()=>{
  const ctx={window:{}};ctx.window.window=ctx.window;
  new (require('vm').Script)(read('spanisch/hard-mode-content.js')).runInNewContext(ctx);
  const H=ctx.window.ES_A1_HARD_CONTENT,words=t=>(String(t).match(/[\p{L}\p{N}]+/gu)||[]).length;
  assert.equal(Object.keys(H).length,24);
  for(let id=1;id<=24;id++){
    const d=H[id];
    assert.equal(d.version,2,'strict accent scoring needs version 2');
    assert((d.text.match(/\{\{\d+\}\}/g)||[]).length===d.gaps.length&&d.gaps.length>=6,'L'+id+' gaps');
    for(const g of d.gaps)assert(g.answers[0]&&g.hint&&g.strictAccents===true,'L'+id+' gap '+JSON.stringify(g));
    assert.equal(d.listening.length,2);
    for(const b of d.listening){
      assert(b.turns.length&&b.turns.every(t=>t.text&&t.speaker),'L'+id+' turns');
      assert.equal(b.questions.length,3);
      for(const q of b.questions)assert(q.options.length===3&&q.options.includes(q.answers[0])&&new Set(q.options).size===3,'L'+id+' '+q.q);
    }
    assert.equal(d.writing.points.length,4,'L'+id+' points');
    assert(words(d.writing.model)>=d.writing.minWords,'L'+id+' model too short');
    assert.equal(d.taskCount,d.gaps.length+6+1);
  }
  const html=read('spanisch/index.html');
  for(const f of ['hard-mode-content.js','hard-mode.js','es-quiz-show.js','es-arcade-engine.js','es-arcade.js','hard-mode.css','finale.css','../shared/quiz-show.css'])assert(html.includes(f+'?v='),f);
  assert(html.indexOf('es-arcade.js')<html.indexOf('app.js?v='),'Finale must load before the app renders');
  const {coursePage}=require('./helpers/course-guide-page.cjs');
  const page=coursePage('spanisch');
  try{
    assert.deepEqual(page.errors,[]);
    assert.equal(page.w.ES_A1_PRACTICE.finale,page.w.ES_A1_HARD_MODE);
    page.w.renderLesson(1);
    const step=page.view.querySelector('[data-lesson-step="apply"]');
    assert.equal(step.getAttribute('title'),'Finale & Arcade');
    step.click();
    assert(page.view.querySelector('.es-finale-step [data-hard-start]'),'Finale entry is shown');
    assert(page.view.querySelector('[data-hard-start]').disabled,'locked until the lesson check is passed');
    assert(!page.view.querySelector('#lessonWriting'),'old speaking/writing step is replaced');
    const M=page.w.ES_A1_HARD_MODE;
    assert(M.matches('está',['está'],{strictAccents:true})&&!M.matches('esta',['está'],{strictAccents:true}));
    const pool=page.w.A1_QUIZ_SHOW.generate('es',1);
    assert(pool.length>=12&&pool.every(q=>q.o.length===3),'tower pool');
  }finally{page.close?.();}
});
