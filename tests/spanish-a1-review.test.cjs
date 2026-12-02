const {test,after}=require('node:test'),assert=require('node:assert/strict');
const {load,read,scripts,saved,closeAll}=require('./spanish-a1-page.cjs');
after(closeAll);
const flush=w=>new Promise(r=>w.setTimeout(r,5));

test('Spanish page loads the shared review, audio, oak, text size, report and voice modules and caches all of them offline',()=>{
  const list=scripts();
  for(const f of ['shared/exercise-review.js','spanisch/answer-audio.js','shared/daily-review.js','shared/review-audio.js','spanisch/review-practice.js','shared/learning-oak.js','shared/text-size.js','shared/bug-reports.js','shared/dialogue-voices.js'])assert(list.includes(f),f);
  assert(list.indexOf('shared/exercise-review.js')<list.indexOf('shared/exercise-engine.js'));
  assert(list.indexOf('spanisch/lesson-practice.js')<list.indexOf('spanisch/review-practice.js'));
  const html=read('spanisch/index.html'),sw=read('spanisch/service-worker.js');
  const assets=JSON.parse(sw.match(/const ASSETS=(\[.*\]);/)[1]);
  for(const m of html.matchAll(/(?:src|href)="((?:\.\.\/)?[\w\/.-]+\?v=[\w.-]+)"/g)){const a=m[1].startsWith('../')?m[1]:'./'+m[1];assert(assets.includes(a),'not cached: '+a);}
  assert.match(sw,/const CACHE="spanisch-a1-[\w.-]+";/);
  assert(html.includes('A1_APP_META={course:"spanisch-a1",stateBaseKey:"spanischA1DeleState_v1"}'));
});

test('existing Spanish progress is kept and new review fields get defaults',async()=>{
  const old={doneLessons:[1,2],lessonWork:{1:{heardPhrases:['¡Hola!'],speakingDone:true}},lessonQuizBest:{1:90,2:80},grammarBest:{g1:70},masteredListening:['h1-1'],masteredReading:[],writingDone:[],speakingDone:[],bestMock:55,examScores:{reading:60}};
  const e=load({state:old});await flush(e.w);
  e.w.save();const s=saved(e);
  assert.deepEqual(s.doneLessons,[1,2]);assert.equal(s.lessonQuizBest[1],90);assert.equal(s.bestMock,55);assert.deepEqual(s.masteredListening,['h1-1']);
  assert.deepEqual(s.lessonWork[1].heardPhrases,['¡Hola!']);assert.equal(typeof s.reviewPractice,'object');
  assert(e.view.querySelector('[data-daily-review]'));assert(!e.view.querySelector('#homeReview').disabled,'review is available after a completed lesson');
  assert.equal(e.view.querySelector('[data-learning-oak]').dataset.course,'spanisch-a1');
  assert(e.w.document.getElementById('a1BugLauncher'),'bug report launcher');
  e.dom.window.close();
});

test('Spanish correct-answer audio never reads a German answer with the Spanish voice',()=>{
  const e=load(),A=e.w.ES_A1_ANSWER_AUDIO,l1=e.w.ES_A1_DATA.lessons[0];
  assert.equal(A.resolve({q:'Was bedeutet „¡Hola!“?'},'','Hallo!',l1),'¡Hola!');
  assert.equal(A.resolve({q:'Was bedeutet das?'},'','Guten Morgen.',{phrases:[]}),'Buenos días.','German translation from any lesson maps back to Spanish');
  assert.equal(A.resolve({q:'x'},'','Ich wohne hier.',{phrases:[]}),'');
  assert.equal(A.resolve({prompt:'Me ___ Laura.'},'','llamo',{phrases:[]}),'Me llamo Laura.');
  assert.equal(A.resolve({},'Vivo en Madrid.','Ich wohne in Madrid.',{}),'Vivo en Madrid.');
  e.dom.window.close();
});

test('lesson exercises record wrong answers, allow going back to answered questions and play the Spanish answer',async()=>{
  const e=load();e.w.Math.random=()=>0.42;
  e.w.renderLesson(1);await flush(e.w);
  e.view.querySelector('#startQuiz').click();
  let answered=0;
  for(let n=0;n<4;n++){
    const options=[...e.view.querySelectorAll('.option-btn')];
    // Lessons 1–6 start with choice, choice, gap: the typed gap is answered wrongly on purpose.
    if(options.length)options[0].click();
    else{
      const input=e.view.querySelector('#mixedInput');
      if(input){input.value='xyz';e.view.querySelector('#mixedCheck').click();}
      else{e.view.querySelector('.mixed-token')?.click();e.view.querySelector('#mixedCheck').click();}
    }
    answered++;
    assert(e.view.querySelector('#mixedFeedback .feedback'),'feedback shown');
    if(answered>1)assert(e.view.querySelector('.exercise-review-nav'),'back to previous answer');
    e.view.querySelector('#mixedNext').click();
  }
  const back=e.view.querySelector('.exercise-review-nav button');assert(back);back.click();
  assert(e.view.querySelector('.exercise-review-nav'));assert([...e.view.querySelectorAll('.option-btn,#mixedInput')].every(x=>x.disabled));
  e.w.save();const s=saved(e);
  const items=Object.values(s.reviewPractice.items);
  assert(items.length>=1,'wrong lesson answers are stored');assert(items.every(i=>i.task.lessonId===1&&i.wrong>=1&&i.streak===0));
  // No German text was read with the Spanish voice.
  for(const t of e.spoken)assert(!/\b(ich|du|und|ist|Hallo|Guten)\b/.test(t),'German spoken: '+t);
  e.dom.window.close();
});

test('deepening mini-tests and lesson checks feed the mistake collection and the review round clears a mistake after two correct reviews',async()=>{
  const e=load({state:{doneLessons:[1],lessonWork:{},lessonQuizBest:{1:100}}});
  const P=e.w.ES_A1_PRACTICE,topic=P.deepeningTopics(1)[0];
  const stage=e.w.document.createElement('div');e.view.append(stage);
  const state=e.w.ES_A1_APP.state(),store={};
  P.runSequence(stage,topic.tasks.slice(0,2),{store,save:()=>{},speak:()=>{},label:topic.title,state,origin:{lessonId:1,topic:'grammar:'+topic.key,label:topic.title},onFinish:()=>{}});
  const wrongOption=[...stage.querySelectorAll('.option-btn')].find(b=>!topic.tasks.some(t=>t.answer===b.textContent))||[...stage.querySelectorAll('.option-btn')].find(b=>{const id=store.session.ids[0];return b.textContent!==topic.tasks.find(t=>t.id===id).answer;});
  wrongOption.click();
  stage.querySelector('.es-practice-next').click();
  assert(stage.querySelector('.exercise-review-nav'),'mini-test can go back to the answered question');
  const R=e.w.ES_A1_REVIEW;assert.equal(R.pending(state).length,1);
  // Practise the mistake: two correct review answers clear it.
  for(let round=0;round<2;round++){
    R.render({view:e.view,lessons:e.w.ES_A1_DATA.lessons,state,save:e.w.save,onBack(){},speak(){},initialMode:'mistakes'});
    e.view.querySelector('#reviewStart').click();
    e.view.querySelector('#reviewReplace')?.click();
    const s=state.reviewPractice.session,q=s.tasks[0];
    e.view.querySelector(`[data-review-option="${s.order.indexOf(q.answer)}"]`).click();
    e.view.querySelector('#reviewCheck').click();
    assert(e.view.querySelector('#reviewFeedback .good'));
    e.view.querySelector('#reviewNext').click();
  }
  assert.equal(R.pending(state).length,0);assert(e.w.A1DailyReview.status(state).done,'a finished round counts for the daily goal');
  // Mixed mode uses the grammar topics of completed lessons.
  const bank=R.buildBank(e.w.ES_A1_DATA.lessons,state);assert(bank.length>=10);assert(bank.every(q=>q.lessonId===1&&q.topic.startsWith('grammar:')));
  e.dom.window.close();
});

test('typed answers in the review accept a missing accent unless the accent is decisive',()=>{
  const e=load(),R=e.w.ES_A1_REVIEW;
  const loose=R.task(1,'check','x',{q:'¿___ te llamas?',answer:'Cómo',type:'type'}),strict=R.task(1,'check','x',{q:'___ (ja)',answer:'Sí',type:'type',strict:true});
  assert(R.accepted(loose,'como'));assert(R.accepted(loose,'¿Cómo'));assert(!R.accepted(strict,'si'));assert(R.accepted(strict,'sí'));
  assert(!R.accepted(R.task(1,'c','x',{q:'a',answer:'año',type:'type'}),'ano'),'ñ is a different letter');
  e.dom.window.close();
});

test('listening exchanges and the lesson dialogue are played with one Spanish voice per role',async()=>{
  const e=load();
  const turns=e.w.dialogueTurns('¿Vas al cine esta tarde? — No, tengo que ir al supermercado.');
  assert.equal(turns.map(t=>t.speaker).join(),'A,B');assert.equal(e.w.dialogueTurns('Una frase sola.'),null);
  const V=e.w.A1DialogueVoices;assert.equal(V.gender({name:'Jorge'},'es-ES'),'male');assert.equal(V.gender({name:'Mónica'},'es-ES'),'female');
  const plan=V.plan('es-ES',turns);assert.notEqual(plan.bySpeaker.A?.name,plan.bySpeaker.B?.name,'two different voices');
  e.w.renderLesson(1);await flush(e.w);
  e.w.ES_A1_APP.state().lessonWork[1].resume={step:'apply'};e.w.renderLesson(1);await flush(e.w);
  const btn=e.view.querySelector('[data-es-dialogue="1"]');assert(btn,'dialogue button in the speaking help');
  e.spoken.length=0;btn.click();await flush(e.w);await flush(e.w);
  assert(e.spoken.length>=2);assert(e.spoken[0].startsWith('Hola'));
  e.dom.window.close();
});
