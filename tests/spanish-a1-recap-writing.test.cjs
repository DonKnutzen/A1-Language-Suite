const {test,after}=require('node:test'),assert=require('node:assert/strict');
const {load,closeAll,saved}=require('./spanish-a1-page.cjs');
after(closeAll);
const flush=w=>new Promise(r=>w.setTimeout(r,5));

test('recap content has rules for all 24 lessons and only shows completed lessons with rules, words and sentences',async()=>{
  const e=load({state:{doneLessons:[1,4],lessonWork:{},lessonQuizBest:{}}});
  const R=e.w.ES_A1_RECAP;for(let id=1;id<=24;id++)assert(R[id]?.length>=1,'rules for lesson '+id);
  const home=e.view.querySelector('#homeRecap');assert(home&&!home.disabled,'home button');home.click();
  assert.equal(e.view.querySelectorAll('[data-rx-pane="rules"] .rx-lesson').length,2);
  assert.match(e.view.textContent,/ser, estar oder hay/);
  assert(e.view.querySelector('[data-rx-pane="words"] [data-rx-speak="mucho gusto"]'),'words from the Spanish vocabulary list');
  assert(e.view.querySelector('[data-rx-pane="phrases"] [data-rx-speak="Hay un banco aquí."]'));
  assert.match(e.view.querySelector('.rx-search').placeholder,/tener/);
  e.spoken.length=0;e.view.querySelector('[data-rx-speak="mucho gusto"]').click();await flush(e.w);assert.equal(e.spoken[0],'mucho gusto');
  const search=e.view.querySelector('.rx-search');search.value='estoy';search.dispatchEvent(new e.w.Event('input'));
  assert(e.view.querySelector('[data-rx-lesson="4"]:not([hidden])'));
  e.view.querySelector('#rxBack').click();assert(e.view.querySelector('.home-continue-card'));
});

test('the DELE writing exam is locked until all lessons are done, then saves drafts and a self-assessed result',async()=>{
  const e=load({state:{doneLessons:[1,2],lessonWork:{},lessonQuizBest:{}}});
  e.w.renderExam();
  const lockedBtn=e.view.querySelector('#homeWritingExam');assert(lockedBtn,'exam card on the exam page');assert(lockedBtn.disabled);
  const c=e.w.A1WritingExam.COURSES['spanisch-a1'];assert.equal(c.exam,'DELE A1');assert.equal(c.tasks.length,3);
  for(const t of c.tasks){const n=e.w.A1WritingExam.words(t.model);assert(n>=c.minWords&&n<=50,t.id+' model has '+n+' words');assert.equal(t.points.length,3);}
  assert.match(e.w.A1WritingExam.criteria('spanisch-a1',c.tasks[0],'de').at(-1),/y, pero, porque/);
  const state=e.w.ES_A1_APP.state();state.doneLessons=Array.from({length:24},(_,i)=>i+1);
  e.w.renderHome();await flush(e.w);
  const open=e.view.querySelector('[data-writing-exam-home] #homeWritingExam:not([disabled])');assert(open,'unlocked on home');open.click();
  assert.match(e.view.textContent,/DELE A1/);
  e.view.querySelector('[data-wx-task]').click();
  const ta=e.view.querySelector('#wxText');assert.equal(ta.getAttribute('lang'),'es');
  ta.value='Hola Marta, estoy en Valencia con mi hermana. Hace sol y calor. Por la mañana vamos a la playa y por la noche cenamos en un restaurante con amigos. Un abrazo, Anna';ta.dispatchEvent(new e.w.Event('input'));
  await new Promise(r=>e.w.setTimeout(r,900));
  e.w.save();assert(saved(e).writingExam,'draft saved in the course state');
  e.view.querySelector('#wxSubmit').click();e.view.querySelector('#wxConfirmSubmit')?.click();
  const ratings=[...e.view.querySelectorAll('[data-wx-rating]')];assert.equal(ratings.length,5);
  for(const r of ratings){r.value='2';r.dispatchEvent(new e.w.Event('change'));}
  e.view.querySelector('#wxComplete').click();
  assert.match(e.view.textContent,/BESTANDEN/);
  const result=e.w.ES_A1_APP.state().writingExam.history.at(-1);assert.equal(result.passed,true);assert.equal(result.points,10);
});
