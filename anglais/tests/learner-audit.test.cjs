/* Learner audit (docs/*-audit.md): highlights render as <strong>, no raw markup is visible,
   and explanations stay in the course's explanation language (fr). */
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {JSDOM,VirtualConsole}=require('jsdom');
const root=path.resolve(__dirname,'../..');
function load(){
  const errors=[],vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));
  const dom=new JSDOM(fs.readFileSync(path.join(root,'anglais/index.html'),'utf8'),{url:'https://example.test/anglais/',runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:vc}),w=dom.window;
  w.HTMLMediaElement.prototype.load=()=>{};w.HTMLMediaElement.prototype.pause=()=>{};w.HTMLMediaElement.prototype.play=()=>Promise.resolve();
  w.scrollTo=()=>{};w.matchMedia=()=>({matches:true,addEventListener(){},removeEventListener(){}});w.ResizeObserver=class{observe(){}disconnect(){}};
  w.SpeechSynthesisUtterance=class{constructor(t){this.text=t;}};
  w.speechSynthesis={getVoices:()=>[{name:'English Female',lang:'en-GB',voiceURI:'f'}],speak(){},cancel(){},addEventListener(){}};
  w.A1Profile={namespacedKey:k=>k+'::audit',getUiLang:()=>'de',getCurrent:()=>({profileKey:'audit',mode:'local'}),cloudConfigured:false,saveProgress(){},resetProgress:async()=>{}};
  w.A1_APP_META={course:'anglais',stateBaseKey:'anglaisA1State_v1'};
  for(const n of w.document.querySelectorAll('script[src]')){const src=n.getAttribute('src').split('?')[0];if(['config.js','profile.js','text-size.js','bug-reports.js'].includes(src.split('/').pop()))continue;w.eval(fs.readFileSync(path.resolve(root,'anglais',src),'utf8'));}
  return {w,errors,view:w.document.getElementById('view'),close:()=>dom.window.close()};
}
const RAW=/\*\*|~~|`/;
test('every grammar page renders highlights as <strong> and leaves no raw markup visible, also in answer feedback',()=>{
  const f=load();
  try{
    for(const l of f.w.EN_A1_DATA.lessons)for(let i=0;i<l.topics.length;i++){
      f.w.EN_A1_APP.renderLesson(l.id,{step:'grammar',grammarIndex:i});
      const rule=f.view.querySelector('.en-rule');
      assert(rule.querySelector('strong'),`L${l.id} T${i}: no highlighted form`);
      assert(!RAW.test(f.view.textContent),`L${l.id} T${i}: raw markup visible`);
      f.view.querySelector('[data-grammar-start]').click();f.view.querySelector('[data-o]').click();
      assert(!RAW.test(f.view.textContent),`L${l.id} T${i}: raw markup in feedback`);
    }
    assert.deepEqual(f.errors,[]);
  }finally{f.close();}
});
const DE=/[äöüßÄÖÜ]|\b(und|nicht|der|eine|einen|mit|für|wird|ist|sind|oder|wenn|dass|auch|Wort|Satz|Beispiel)\b/g;
const FR=/[éèêàçùœâîô]|\b(le|la|les|est|avec|pour|une|des|du|pas|que|qui|dans|sur|cette|tu|vous|et|au|aux)\b/g;
const count=(s,re)=>(String(s).replace(/`[^`]*`|~~[^~]*~~/g,' ').match(re)||[]).length;
test('explanations, goals, contexts and quiz texts contain no sentence in the wrong explanation language',()=>{
  const f=load(),bad=[];
  try{
    const check=(where,text)=>{if(!text)return;for(const s of String(text).replace(/`[^`]*`|~~[^~]*~~/g,' ').split(/\n|(?<=[.!?:;])\s+|•/)){const de=count(s,DE),fr=count(s,FR);
      if('fr'==='fr'&&de>=2&&de>fr)bad.push(where+': '+s);
      if('fr'==='de'&&fr>=3&&fr>de)bad.push(where+': '+s);}};
    for(const l of f.w.EN_A1_DATA.lessons){
      check(`L${l.id} title`,l.title);l.goals.forEach((g,i)=>check(`L${l.id} goal ${i}`,g));
      check(`L${l.id} speaking`,l.transfer?.speaking);
      (l.quiz||[]).forEach((q,i)=>{check(`L${l.id} quiz ${i}`,q.q);(q.o||[]).forEach(o=>check(`L${l.id} quiz ${i} option`,o));});
      for(const t of l.topics){check(`L${l.id} ${t.title}`,t.title);check(`L${l.id} ${t.title} rule`,t.rule);
        for(const q of [...t.practice,...(t.transfer||[])]){check(`L${l.id} ${q.checkKey} context`,q.context);check(`L${l.id} ${q.checkKey} explanation`,String(q.explanation||'').split(' = ').slice(1).join(' = '));}}
    }
    assert.deepEqual(bad,[]);
  }finally{f.close();}
});

test('Kursaudit 2026-12-04: every reading text, listening scene and Hard Mode recording has a French translation',()=>{
  const f=load();try{const w=f.w,FR=w.EN_A1_FR,C=w.eval('A1_COMPREHENSION_CONTENT'),H=w.EN_A1_HARD_CONTENT;
  for(const r of w.EN_A1_READING)assert(FR.reading[r.id],`reading ${r.id}`);
  for(const id of Object.keys(C))assert(FR.listening[id],`listening ${id}`);
  for(const id of Object.keys(H))H[id].listening.forEach((_,b)=>assert(FR.hard[id]?.[b],`hard ${id}/${b}`));
  }finally{f.close();}});
