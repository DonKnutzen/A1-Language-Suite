const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {JSDOM,VirtualConsole}=require('jsdom');
const root=path.resolve(__dirname,'../..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
function fixture(stored){
  const errors=[],vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));
  const dom=new JSDOM(read('anglais/index.html'),{url:'https://example.test/anglais/',runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:vc});
  const w=dom.window;
  if(stored)w.localStorage.setItem('anglaisA1State_v1::profile:test',JSON.stringify(stored));
  w.scrollTo=()=>{};w.matchMedia=()=>({matches:true,addEventListener(){},removeEventListener(){}});w.ResizeObserver=class{observe(){}disconnect(){}};
  w.SpeechSynthesisUtterance=class{constructor(t){this.text=t;}};w.speechSynthesis={getVoices:()=>[],speak(){},cancel(){},addEventListener(){}};
  // English browser language must not switch the French interface of this course
  w.A1Profile={namespacedKey:k=>k+'::profile:test',getUiLang:()=>'en',getCurrent:()=>({profileKey:'test',mode:'local'}),cloudConfigured:false,saveProgress(){},resetProgress:async()=>{}};
  w.A1_APP_META={course:'anglais-a1',stateBaseKey:'anglaisA1State_v1'};
  for(const node of w.document.querySelectorAll('script[src]')){
    const src=node.getAttribute('src').split('?')[0];if(['config.js','profile.js','text-size.js','bug-reports.js'].includes(src.split('/').pop()))continue;
    w.eval(read(path.normalize('anglais/'+src)));
  }
  return {w,errors,view:w.document.getElementById('view'),close:()=>w.close()};
}

test('an older saved state keeps every value and only gains the new progress fields',()=>{
  const old={lastLessonId:2,doneLessons:[1],lessonWork:{1:{speakingDone:true,writingDone:true},2:{deepening:{t0:{best:90,done:true}}}},lessonQuizBest:{1:90},lessonMasteryBest:{1:85},training:{'read-3':{best:50}},bestMock:40,vocabularyTrainer:{version:2,items:{},settings:{},session:null}};
  const f=fixture(old),s=f.w.EN_A1_APP.state;
  for(const [k,v] of Object.entries(old))assert.deepEqual(JSON.parse(JSON.stringify(s[k])),v,k);
  assert.deepEqual(JSON.parse(JSON.stringify(s.practiceDone)).grammar!==undefined,true);assert(Array.isArray(s.vocabKnown));
  f.close();
});

test('lesson overview shows French shortcuts and opens the next open step',()=>{
  const f=fixture(),{w,view}=f,s=w.EN_A1_APP.state;
  s.doneLessons=[1];s.lessonMasteryBest={1:90};s.lessonQuizBest={2:80};
  s.lessonWork[2]={heardPhrases:w.EN_A1_DATA.lessons[1].phrases.map(p=>p[0]),grammarTopics:{done:1,total:2},comprehension:{done:true}};
  w.EN_A1_APP.setRoute('learn');
  const notes=[...view.querySelectorAll('.lesson-shortcut-note')].map(n=>n.textContent);
  assert.equal(notes[0],'✓ Bilan réussi');assert.match(notes[1],/Bilan prêt · encore 1 tâche/);assert.match(notes[2],/Encore 4 sur 4 tâches/);
  // lesson 1 passed: finale and arcade are open; lessons without a passed check offer no arcade
  assert(view.querySelector('[data-shortcut-lesson="1"].is-arcade:not([disabled])'));assert(!view.querySelector('[data-shortcut-lesson="2"].is-arcade'));
  view.querySelector('[data-shortcut-lesson="2"].is-secondary').click();
  assert.equal(view.querySelector('.lesson-step.active').dataset.lessonStep,'grammar');
  w.EN_A1_APP.setRoute('learn');view.querySelector('[data-shortcut-lesson="2"].is-check').click();
  assert.equal(view.querySelector('.lesson-step.active').dataset.lessonStep,'check');
  w.EN_A1_APP.setRoute('learn');view.querySelector('[data-shortcut-lesson="1"].is-finale').click();
  assert(view.querySelector('#hardBegin')||view.textContent.includes('Finale'),'finale opens');
  assert.deepEqual(f.errors,[]);f.close();
});

test('skill training shows progress per skill derived from saved lesson work',()=>{
  const f=fixture(),{w,view}=f,s=w.EN_A1_APP.state;
  s.lessonWork[2]={deepening:{t0:{best:90}},comprehension:{done:true},speakingDone:true,writingDone:true};
  s.vocabularyTrainer.items[JSON.stringify(['word','hello','bonjour / salut'])]={streak:2};
  w.EN_A1_APP.renderTraining();
  const counter=key=>view.querySelector(`[data-progress-key="${key}"]`).textContent;
  assert.match(counter('grammar'),/^10 sur 480 traitées/);
  assert.match(counter('listening'),/^4 sur 96 traitées/);
  assert.match(counter('speaking'),/^1 sur 24 pratiquées/);
  assert.match(counter('messages'),/^1 sur 24 terminées/);
  assert.match(counter('vocab'),/^1 sur \d+ connues/);
  assert(view.querySelector('.practice-readiness'));
  // repeated rendering never duplicates the counted tasks
  w.EN_A1_APP.renderTraining();assert.match(counter('grammar'),/^10 sur 480/);
  assert.equal(new Set(s.practiceDone.grammar).size,s.practiceDone.grammar.length);
  assert.deepEqual(f.errors,[]);f.close();
});

test('the shortcuts and progress scripts are loaded before the router and cached',()=>{
  const html=read('anglais/index.html'),sw=read('anglais/service-worker.js');
  for(const a of ['../shared/lesson-shortcuts.js','../shared/practice-progress.js','../shared/lesson-ui.css']){
    const m=html.match(new RegExp('"('+a.replace(/[.\/]/g,'\\$&')+'\\?v=[^"]+)"'));assert(m,a);assert(sw.includes(m[1]),a);
  }
  assert(html.indexOf('lesson-shortcuts.js')<html.indexOf('app.js'));
});
