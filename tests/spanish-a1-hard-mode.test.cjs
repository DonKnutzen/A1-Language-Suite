const {test,after}=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path'),vm=require('vm');
const {load,closeAll}=require('./spanish-a1-page.cjs');
const V=require('./spanish-a1-vocab.cjs');
after(closeAll);
const flush=w=>new Promise(r=>w.setTimeout(r,5));
function content(){const box={window:{}};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..','spanisch/hard-mode-content.js'),'utf8'),box);return box.window.ES_A1_HARD_CONTENT;}
const names=new Set(JSON.parse(fs.readFileSync(path.join(__dirname,'spanish-a1-comprehension-names.json'),'utf8')));

test('every Spanish lesson has a cloze text and a radio dialogue with three distinct-option questions',()=>{
  const H=content();assert.equal(Object.keys(H).length,24);
  for(const [id,d] of Object.entries(H)){
    assert(d.gaps.length>=5,'L'+id+' gaps');assert.equal((d.text.match(/\{\{\d+\}\}/g)||[]).length,d.gaps.length);
    for(const g of d.gaps){assert(g.answers[0]&&g.hint,'L'+id);}
    const b=d.listening[0];assert.equal(new Set(b.turns.map(t=>t.speaker)).size,2);assert.equal(b.questions.length,3);
    for(const q of b.questions){assert.equal(new Set(q.options).size,4,q.q);assert(q.options.includes(q.answers[0]),q.q);}
  }
});

test('Finale texts and dialogues only use Spanish taught up to that lesson',()=>{
  const H=content(),w=V.course(),problems=[],german=/[äöüß]|\b(Jahre|Euro|am|nach|dem|der|April|August)\b/;
  for(const [id,d] of Object.entries(H)){
    const known=V.taughtUpTo(Number(id),w),u=new Set();
    const texts=[d.text.replace(/\{\{(\d+)\}\}/g,(_,n)=>d.gaps[n].answers[0]),...d.listening.flatMap(b=>[...b.turns.map(t=>t.text),...b.questions.flatMap(q=>q.options.filter(o=>!german.test(o)))])];
    for(const t of texts)for(const tok of V.tokens(t))if(!V.knows(known,tok)&&!names.has(tok))u.add(tok);
    if(u.size)problems.push(`L${id}: ${[...u].join(', ')}`);
  }
  assert.deepEqual(problems,[]);
});

test('the shared games, arcade and quiz show build Spanish rounds for all 24 lessons',()=>{
  const e=load(),G=e.w.A1_GAME_HARD,A=e.w.FR_A1_ARCADE,Q=e.w.A1_QUIZ_SHOW;
  assert.equal(G.numberEs(42),'cuarenta y dos');assert.equal(G.numberEs(21),'veintiuno');assert.equal(G.timeEs(1,30),'Es la una y media.');assert.equal(G.timeEs(4,45),'Son las cinco menos cuarto.');
  for(let id=1;id<=24;id++){
    assert(G.supports('es',id),'L'+id);
    const b=G.build('es',id);assert(b.pages.length>=3,'L'+id+' pages');assert(b.pages.some(p=>p.key==='listening'),'radio quiz L'+id);
    assert(b.tasks.every(t=>t.type!=='memory'||t.pairs.every(p=>p.length===2||p.t||p[0])));
    const games=A.lessonGames('es',id).map(g=>g.id);assert(!games.includes('quiz'),'no French quiz tile');assert(games.includes('sort'));
    const pool=Q.generate('es',id);assert(pool.length>=12,'quiz pool L'+id+': '+pool.length);
    for(const q of pool)assert(!/[àâçèêëîïôœù]/.test(q.o.join(' ')),'French option in L'+id+': '+q.o.join(' | '));
  }
  assert.equal(G.build('es',2).tasks[0].type,'spell');assert.equal(G.build('es',3).tasks[0].type,'numbers');assert.equal(G.build('es',7).tasks[0].type,'clock');
  const M=e.w.ES_A1_HARD_MODE;assert(M.matches('Sí',['sí']));assert(!M.matches('si',['sí']));assert(M.matches('642981',['642 981']));
});

test('Finale & Arcade unlock with a passed lesson check and open from the lesson and the course overview',async()=>{
  const e=load({state:{doneLessons:[],lessonWork:{4:{resume:{step:'check'}}},lessonQuizBest:{4:90}}});const state=e.w.ES_A1_APP.state();
  e.w.renderLesson(4);await flush(e.w);
  const start=e.view.querySelector('[data-hard-entries] [data-hard-start]');assert(start,'entry on the check page');assert(start.disabled,'locked before the check');
  assert.match(e.view.textContent,/mindestens 80 %/);
  state.lessonWork[4].check={best:85,done:true};e.w.renderLesson(4,{step:'check'});await flush(e.w);
  e.view.querySelector('[data-hard-entries] [data-hard-start]').click();await flush(e.w);
  assert(e.view.querySelector('.hard-games,[data-games-root],.games-intro,.hard-intro')||/Finale/.test(e.view.textContent),'game hard mode opened');
  e.w.renderLearn();const short=e.view.querySelector('[data-lesson="4"]').closest('.lesson-entry');
  assert.match(short.textContent,/bestanden/);
  state.lessonWork[4].speakingDone=true;state.lessonWork[4].writingDone=true;e.w.renderLearn();
  const finale=e.view.querySelector('[data-lesson="4"]').closest('.lesson-entry').querySelector('.is-finale');assert(finale,'finale shortcut');finale.click();await flush(e.w);
  assert(!e.view.querySelector('.lesson-step-nav'),'finale page instead of lesson steps');
  // Quiz show with Spanish questions.
  e.w.ES_A1_HARD_MODE.openQuiz({lesson:e.w.ES_A1_DATA.lessons[3],view:e.view,state,save:e.w.save,onBack(){}});await flush(e.w);
  assert(e.view.querySelector('[data-quiz-host]').children.length>0,'quiz show mounted');
});
