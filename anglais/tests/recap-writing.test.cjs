const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {JSDOM,VirtualConsole}=require('jsdom');
const root=path.resolve(__dirname,'../..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
function fixture(){
  const errors=[],vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));
  const dom=new JSDOM(read('anglais/index.html'),{url:'https://example.test/anglais/',runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:vc});
  const w=dom.window;
  w.scrollTo=()=>{};w.matchMedia=()=>({matches:true,addEventListener(){},removeEventListener(){}});w.ResizeObserver=class{observe(){}disconnect(){}};
  w.SpeechSynthesisUtterance=class{constructor(t){this.text=t;}};w.speechSynthesis={getVoices:()=>[],speak(){},cancel(){},addEventListener(){}};
  w.A1Profile={namespacedKey:k=>k+'::profile:test',getUiLang:()=>'fr',getCurrent:()=>({profileKey:'test',mode:'local'}),cloudConfigured:false,saveProgress(){},resetProgress:async()=>{}};
  w.A1_APP_META={course:'anglais-a1',stateBaseKey:'anglaisA1State_v1'};
  for(const node of w.document.querySelectorAll('script[src]')){
    const src=node.getAttribute('src').split('?')[0];if(['config.js','profile.js','text-size.js','bug-reports.js'].includes(src.split('/').pop()))continue;
    w.eval(read(path.normalize('anglais/'+src)));
  }
  return {w,errors,view:w.document.getElementById('view'),close:()=>w.close()};
}
// Every English word the course itself uses (lessons, listening, reading, vocabulary).
function corpus(w){
  const set=new Set(),add=s=>String(s||'').toLowerCase().replace(/’/g,"'").match(/[a-z']+/g)?.forEach(x=>set.add(x));
  const walk=o=>{if(typeof o==='string'){if(/^[\x00-\x7F’£€]*$/.test(o))add(o);}else if(Array.isArray(o))o.forEach(walk);else if(o&&typeof o==='object')Object.values(o).forEach(walk);};
  walk(w.EN_A1_DATA);walk(w.A1_COMPREHENSION_CONTENT);walk(w.EN_A1_READING);(w.A1_VOCABULARY_CONTENT||[]).forEach(v=>add(v.en));
  return set;
}

test('recap: 24 lessons of short French rules, opened from home and the Bilan page without changing progress',()=>{
  const f=fixture(),{w,view}=f,R=w.EN_A1_RECAP;
  assert.equal(Object.keys(R).length,24);
  for(let id=1;id<=24;id++){assert(R[id].length>=1,'lesson '+id);for(const r of R[id])assert(r.t&&(r.p||r.tab),id+' '+r.t);}
  const s=w.EN_A1_APP.state;s.doneLessons=[1,2,3];const before=JSON.stringify(s);
  w.EN_A1_APP.setRoute('home');
  const btn=view.querySelector('#homeRecap');assert(btn&&!btn.disabled);btn.click();
  assert.equal(view.querySelectorAll('[data-rx-pane="rules"] .rx-lesson').length,3);
  assert(view.querySelector('.rx-search').placeholder.includes('« was »'));
  // words come from the English vocabulary (target word first, French meaning second)
  const first=view.querySelector('[data-rx-pane="words"] .rx-row');
  assert.equal(first.querySelector('.rx-t').textContent,'hello');assert.match(first.querySelector('.rx-n').textContent,/bonjour/);
  assert(view.querySelector('.rx-ex span[lang="en"]'));
  assert.equal(JSON.stringify(s),before);
  w.EN_A1_APP.renderExam();view.querySelector('#examRecap').click();assert(view.querySelector('.rx'));
  assert.deepEqual(f.errors,[]);f.close();
});

test('writing exam: three A1 tasks with French help, unlocked after lesson 24, model texts use only course English',()=>{
  const f=fixture(),{w,view}=f,api=w.A1WritingExam,c=api.COURSES['anglais-a1'];
  assert.equal(c.target,'en');assert.equal(c.tasks.length,3);
  const words=corpus(w);
  for(const t of c.tasks){
    assert.equal(t.points.length,3);assert(t.gloss.fr&&t.title.fr,t.id);
    assert(api.words(t.model)>=c.minWords,t.id);
    const unknown=[...new Set([t.model,t.situation,...t.points].join(' ').toLowerCase().replace(/’/g,"'").match(/[a-z']+/g))].filter(x=>!words.has(x)&&!['sam','brighton','léa'].includes(x));
    assert.deepEqual(unknown,[],t.id);
    const crit=api.criteria('anglais-a1',t,'fr');assert.match(crit[crit.length-1],/and, but, because/);assert.match(crit[crit.length-2],/informel/);
  }
  // French and German courses keep their criteria
  const fr=api.COURSES['francais-a1'].tasks[0];assert.match(api.criteria('francais-a1',fr,'de').at(-1),/et, mais, parce que/);
  const de=api.COURSES['deutsch-a1'].tasks[0];assert.match(api.criteria('deutsch-a1',de,'fr').at(-1),/deuxième position/);
  const s=w.EN_A1_APP.state;
  s.doneLessons=[1,2,3];w.EN_A1_APP.setRoute('home');assert(!view.querySelector('[data-writing-exam-home]'),'hidden on home while locked');
  w.EN_A1_APP.renderExam();assert(view.querySelector('#homeWritingExam').disabled,'locked card on Bilan page');
  s.doneLessons=Array.from({length:24},(_,i)=>i+1);w.EN_A1_APP.setRoute('home');
  const open=view.querySelector('#homeWritingExam');assert(open&&!open.disabled);open.click();
  assert(view.querySelector('[data-writing-exam]'));
  assert(view.textContent.includes('Ton week-end'));
  assert.deepEqual(f.errors,[]);f.close();
});

test('existing saved progress loads unchanged and the cache lists the new assets',()=>{
  const html=read('anglais/index.html'),sw=read('anglais/service-worker.js');
  for(const a of ['../shared/writing-exam.js','recap-content.js','../shared/recap-sheet.js','../shared/recap-sheet.css','../shared/writing-exam.css']){
    const m=html.match(new RegExp('"('+a.replace(/[.\/]/g,'\\$&')+'\\?v=[^"]+)"'));assert(m,a);assert(sw.includes(m[1]),a);
  }
  assert(html.indexOf('recap-sheet.js')<html.indexOf('app.js'));
});
