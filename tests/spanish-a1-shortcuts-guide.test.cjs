const {test,after}=require('node:test'),assert=require('node:assert/strict');
const {load,closeAll}=require('./spanish-a1-page.cjs');
after(closeAll);
const flush=w=>new Promise(r=>w.setTimeout(r,5));

test('course overview shortcuts jump to the first open step of a Spanish lesson',async()=>{
  const e=load({state:{doneLessons:[],lessonWork:{2:{heardPhrases:[]}},lessonQuizBest:{3:90}}});
  e.w.renderLearn();
  const entry=e.view.querySelector('[data-lesson="2"]').closest('.lesson-entry'),short=entry.querySelector('[data-shortcut-lesson="2"]');
  assert.match(entry.querySelector('.lesson-shortcut-note').textContent,/Noch \d von \d Aufgaben/);assert.match(short.textContent,/Hörbeispiele/);
  // Lesson 3: exercises passed → the check is ready; the jump opens the lesson check step.
  const e3=e.view.querySelector('[data-lesson="3"]').closest('.lesson-entry');assert.match(e3.textContent,/Lektionscheck bereit/);
  e3.querySelector('.is-check').click();await flush(e.w);
  assert.equal(e.view.querySelector('.lesson-step.active').dataset.lessonStep,'check');
  // "10 Übungen" opens the exercises directly.
  e.w.renderLearn();e.view.querySelector('[data-lesson="2"]').closest('.lesson-entry');
  e.w.renderLesson(2,{step:'listen',mode:'exercise'});await flush(e.w);
  assert(e.view.querySelector('#mixedBack'),'exercise round open');
  // A passed check with speaking and writing open points to Sprechen & Schreiben.
  const s=e.w.ES_A1_APP.state();s.lessonWork[4]={check:{best:90,done:true}};e.w.renderLearn();
  const e4=e.view.querySelector('[data-lesson="4"]').closest('.lesson-entry');assert.match(e4.textContent,/bestanden/);assert.match(e4.textContent,/Sprechen & Schreiben/);
});

test('practice areas show distinct-task progress and the home readiness uses the same counts',async()=>{
  const e=load({state:{doneLessons:[],lessonWork:{},lessonQuizBest:{},masteredListening:['h1-1','h1-2']}});
  assert(e.view.querySelector('.practice-readiness'),'home readiness from practice progress');
  e.w.renderPractice();
  assert(e.view.querySelector('#pListen .practice-progress'));assert.match(e.view.querySelector('#pListen .practice-progress').textContent,/^2 von \d+ bearbeitet/);
  e.view.querySelector('#pSpeak').click();assert(e.view.querySelector('#sp4 .practice-progress'));
  e.w.renderGrammarMenu();assert(e.view.querySelector('[data-gset] .practice-progress'));
  e.view.querySelector('[data-gset]').click();e.view.querySelector('#startGrammarPractice').click();e.view.querySelector('[data-o]').click();
  assert.equal(e.w.ES_A1_APP.state().practiceDone.grammar.length,1,'answered grammar question counted once with its original id');
  const id=JSON.parse(e.w.ES_A1_APP.state().practiceDone.grammar[0]);const set=e.w.ES_A1_DATA.grammarSets.find(x=>x.id===id[0]);
  assert(set.questions.some(q=>q.q===id[1]&&JSON.stringify(q.o)===JSON.stringify(id[2])));
});

test('the audio guide reads a Spanish lesson page with Spanish and German voices and marks phrases as heard',async()=>{
  const e=load();e.w.renderLesson(1);await flush(e.w);
  const play=e.view.querySelector('[data-guided-play]');assert(play,'guide on the listening page');
  const lang=e.w.A1GuideLanguage.create({targetLang:'es-ES',nativeLang:'de-DE',lesson:e.w.ES_A1_DATA.lessons[0]});
  const parts=lang.split('Mit me llamo nennst du deinen Namen.');
  assert.equal(parts.map(p=>p.lang+':'+p.text).join(' | '),'de-DE:Mit | es-ES:me llamo | de-DE:nennst du deinen Namen.');
  const utter=[];e.w.speechSynthesis.speak=u=>{utter.push(u);setTimeout(()=>u.onend?.(),0);};
  // The guide paces its speech with timers; shorten them so the test does not wait in real time.
  const timeout=e.w.setTimeout.bind(e.w);e.w.setTimeout=(fn,ms,...args)=>timeout(fn,Math.min(Number(ms)||0,1),...args);
  play.click();for(let i=0;i<400&&e.w.ES_A1_APP.state().lessonWork[1].heardPhrases.length<1;i++)await new Promise(r=>timeout(r,2));
  const langs=new Set(utter.map(u=>u.lang));assert(langs.has('es-ES')&&langs.has('de-DE'),'both languages: '+[...langs]);
  assert(utter.some(u=>/spanische Beispiel/.test(u.text)));assert(!utter.some(u=>/französisch/.test(u.text)));
  assert(e.w.ES_A1_APP.state().lessonWork[1].heardPhrases.length>=1,'guide marks heard phrases');
  e.view.querySelector('[data-guided-stop]')?.click();
});
