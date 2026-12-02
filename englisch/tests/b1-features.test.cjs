/* Features shared with Français A1: 💡 explanations (and further B1 additions below). */
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('fs'),path=require('path');
const {fixture,root}=require('./b1-fixture.cjs');
const COURSE=path.basename(path.resolve(__dirname,'..'));
const FR=COURSE==='anglais-b1';
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const T=FR?{button:'Pourquoi ?',rule:'La règle',lang:'en-fr'}:{button:'Warum?',rule:'Die Regel',lang:'en-de'};

test('💡 explanations: graded B1 answers show the course rule in the explanation language',()=>{
  const f=fixture(),{w,view}=f,l=w.EN_A1_DATA.lessons[4],x=l.topics[0].practice[1];
  w.EN_A1_APP.renderLesson(5,{step:'grammar'});
  view.querySelector('[data-grammar-start]').click();
  const opt=[...view.querySelectorAll('.option-btn')].find(b=>b.textContent.trim()!==w.EN_A1_APP.state.lessonWork[5].deepening.t0.session.ex[0].answer);
  opt.click();
  w.A1Explain.scan(w.document);
  const btn=view.querySelector('.gx-btn');assert(btn,'💡 button');assert.equal(btn.textContent.replace('💡',''),T.button);
  btn.click();const panel=view.querySelector('.gx-panel');assert(!panel.hidden);
  assert(panel.querySelector('h4').textContent.startsWith(T.rule),panel.innerHTML.slice(0,200));
  const html=w.A1Explain.explain({lang:T.lang,answer:x.answer,sentence:x.audio,question:x.q});
  assert(html.includes(l.topics[0].title));
  assert.deepEqual(f.errors,[]);f.close();
});

test('💡 explanation scripts are loaded and cached',()=>{
  const html=read(COURSE+'/index.html'),sw=read(COURSE+'/service-worker.js');
  for(const a of ['../shared/answer-explain.js','../shared/explain-en.js','../shared/answer-explain.css']){
    const m=html.match(new RegExp('"('+a.replace(/[.\/]/g,'\\$&')+'\\?v=[^"]+)"'));assert(m,a);assert(sw.includes(m[1]),a);
  }
});

test('recap: rules of the finished lessons come from the course topics, opened from home and the exam page',()=>{
  const f=fixture(),{w,view}=f,s=w.EN_A1_APP.state,R=w.EN_B1_RECAP;
  assert.equal(Object.keys(R).length,24);
  for(const l of w.EN_A1_DATA.lessons){assert.equal(R[l.id].length,l.topics.length);R[l.id].forEach((r,i)=>assert(r.html.length>40&&r.t.includes(l.topics[i].title.replace(/&/g,'&amp;').slice(0,8)),l.id+' '+i));}
  s.doneLessons=[1,2];const before=JSON.stringify(s);
  w.EN_A1_APP.setRoute('home');view.querySelector('#homeRecap').click();
  assert.equal(view.querySelectorAll('[data-rx-pane="rules"] .rx-lesson').length,2);
  assert(view.querySelector('.rx-rule ul li'),'bullet points stay a list');
  const word=view.querySelector('[data-rx-pane="words"] .rx-row .rx-t');assert(word&&/^[a-z]/i.test(word.textContent));
  assert.equal(JSON.stringify(s),before,'read-only');
  w.EN_A1_APP.renderExam();view.querySelector('#examRecap').click();assert(view.querySelector('.rx'));
  assert(w.EN_B1_PRACTICE&&read(COURSE+'/b1-practice.js').includes("id:'email'"),'writing exam stays the B1 email/story training');
  const html=read(COURSE+'/index.html'),sw=read(COURSE+'/service-worker.js');
  for(const a of ['recap-content.js','../shared/recap-sheet.js','../shared/recap-sheet.css']){const m=html.match(new RegExp('"('+a.replace(/[.\/]/g,'\\$&')+'\\?v=[^"]+)"'));assert(m,a);assert(sw.includes(m[1]),a);}
  assert.deepEqual(f.errors,[]);f.close();
});

test('lesson overview shortcuts open the next step, the finale or the B1 arcade directly',()=>{
  const f=fixture(),{w,view}=f,s=w.EN_A1_APP.state;
  s.doneLessons=[1];s.lessonMasteryBest={1:90};s.lessonQuizBest={2:80};
  s.lessonWork[2]={heardPhrases:w.EN_A1_DATA.lessons[1].phrases.map(p=>p[0]),grammarTopics:{done:1,total:2},comprehension:{done:true}};
  w.EN_A1_APP.setRoute('learn');
  assert.equal(view.querySelectorAll('.lesson-entry').length,24);
  const arcade=view.querySelector('[data-shortcut-lesson="1"].is-arcade');assert(arcade&&!arcade.disabled,'arcade is open after the lesson check');
  assert(!view.querySelector('[data-shortcut-lesson="2"].is-arcade'));
  arcade.click();assert(view.querySelector('#b1QuizTower'),'arcade menu');
  w.EN_A1_APP.setRoute('learn');view.querySelector('[data-shortcut-lesson="2"].is-secondary').click();
  assert.equal(view.querySelector('.lesson-step.active').dataset.lessonStep,'grammar');
  assert.match(view.querySelector('.lesson-step-header')?.textContent||'',/2\./);
  assert.deepEqual(f.errors,[]);f.close();
});

test('skill training counts progress per skill without losing saved data',()=>{
  const old={lastLessonId:3,doneLessons:[1],lessonWork:{2:{deepening:{t0:{best:80}},comprehension:{done:true},writingDone:true}},training:{'read-2':{best:100}},bestMock:55};
  const key=(FR?'anglaisB1State_v1':'englischB1State_v1')+'::profile:test';
  const f=fixture({[key]:JSON.stringify(old)}),{w,view}=f,s=w.EN_A1_APP.state;
  for(const [k,v] of Object.entries(old))assert.deepEqual(JSON.parse(JSON.stringify(s[k])),v,k);
  w.EN_A1_APP.renderTraining();
  const c=k=>view.querySelector(`[data-progress-key="${k}"]`).textContent;
  const n=w.EN_A1_DATA.lessons[1].topics[0].practice.length;
  assert.match(c('grammar'),new RegExp('^'+n+' '));
  assert.match(c('messages'),/^1 /);assert.match(c('reading'),/^[1-9]/);
  assert(view.querySelector('.practice-readiness'));
  assert.deepEqual(f.errors,[]);f.close();
});

test('the B1 audio guide shows the mini player while reading and stops from it',()=>{
  const f=fixture(),{w,view}=f;
  w.EN_A1_APP.renderLesson(2,{step:'grammar'});
  view.querySelector('[data-guided-play]').click();
  const dock=w.A1AudioDock.element();assert(dock,'dock created');assert.equal(w.A1AudioDock.current().state.active,true);
  dock.querySelector('[data-dock-toggle]').click();assert.match(view.querySelector('[data-guided-play]').textContent,FR?/Reprendre/:/Fortsetzen/);
  dock.querySelector('[data-dock-stop]').click();assert.equal(w.A1AudioDock.current(),null);
  const html=read(COURSE+'/index.html'),sw=read(COURSE+'/service-worker.js');
  for(const a of ['../shared/audio-dock.js','../shared/lesson-shortcuts.js','../shared/practice-progress.js','../shared/english-practice-progress.js','guided-audio.js']){const m=html.match(new RegExp('"('+a.replace(/[.\/]/g,'\\$&')+'\\?v=[^"]+)"'));assert(m,a);assert(sw.includes(m[1]),a);}
  assert.deepEqual(f.errors,[]);f.close();
});
