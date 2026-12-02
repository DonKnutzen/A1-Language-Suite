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
