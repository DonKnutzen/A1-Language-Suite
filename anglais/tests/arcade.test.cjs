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

test('Finale & Arcade: four games and the quiz show open after the lesson check, with this lesson’s A1 content in French',()=>{
  const f=fixture(),{w,view}=f,s=w.EN_A1_APP.state,l=w.EN_A1_DATA.lessons[5];
  try{
  s.lessonMasteryBest={6:70};w.EN_A1_APP.renderLesson(6,{step:'check'});
  assert(!view.querySelector('.en-arcade-entry'),'locked below 80 %');
  s.lessonMasteryBest={6:85};w.EN_A1_APP.renderLesson(6,{step:'check'});
  view.querySelector('.en-arcade-entry').click();
  assert.deepEqual([...view.querySelectorAll('[data-b1-game]')].map(b=>b.dataset.b1Game),['throw','balloons','catch','sort']);
  assert.match(view.textContent,/La tour du million/);assert.match(view.textContent,/Quatre jeux/);
  // the quiz pool consists of this lesson's own gap sentences
  const pool=w.A1_QUIZ_SHOW.generate('en',6),prompts=new Set(l.topics.flatMap(t=>[...t.practice,...t.transfer]).map(q=>q.q.replace(/^[^:]{0,30}:\s*/,'')));
  assert(pool.length>=12);for(const q of pool){assert(prompts.has(q.q[0]),q.q[0]);assert(q.o.includes(q.o[0])&&q.o.length===3);assert(q.h[0].length>5);}
  view.querySelector('#b1QuizTower').click();assert.match(view.textContent,/A1 · Leçon 6/);assert.match(view.textContent,/12 questions/);
  for(const g of ['throw','catch','sort']){w.EN_A1_ARCADE.menu({lesson:l,view,state:s,save(){},onBack(){}});view.querySelector(`[data-b1-game="${g}"]`).click();assert(view.querySelector('.arcade-stage'),g);assert.match(view.textContent,/Salle de jeux/);}
  // the lesson overview opens the arcade directly
  w.EN_A1_APP.setRoute('learn');const arcade=view.querySelector('[data-shortcut-lesson="6"].is-arcade');assert(arcade&&!arcade.disabled);arcade.click();assert(view.querySelector('#b1QuizTower'));
  assert(!view.querySelector('[data-shortcut-lesson="5"].is-arcade:not([disabled])'));
  assert.deepEqual(f.errors.filter(e=>!/HTMLCanvasElement/.test(e)),[],'only jsdom’s missing canvas');
  }finally{w.A1Voice?.cancel?.();f.close();}
});

test('arcade scripts are course-local copies; shared French/German game modules are not loaded',()=>{
  const html=read('anglais/index.html'),sw=read('anglais/service-worker.js');
  for(const a of ['quiz-show.js','arcade-engine.js','arcade.js','hard-mode-games.css','../shared/quiz-show.css']){const m=html.match(new RegExp('"('+a.replace(/[.\/]/g,'\\$&')+'\\?v=[^"]+)"'));assert(m,a);assert(sw.includes(m[1]),a);}
  assert(!html.includes('shared/quiz-show.js')&&!html.includes('shared/game-hard-mode.js'));
  assert(html.indexOf('hard-mode.js')<html.indexOf('arcade.js'));
});
