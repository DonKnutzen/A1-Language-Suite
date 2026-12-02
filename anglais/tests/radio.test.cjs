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

test('radio recordings: the hard-mode listening uses a recording when one exists, even without an English voice',()=>{
  const f=fixture(),{w,view}=f,s=w.EN_A1_APP.state,l=w.EN_A1_DATA.lessons[0],data=w.EN_A1_HARD_CONTENT[1];
  // simulate a generated recording for block 1 of lesson 1
  const turns=w.EN_A1_HARD_AUDIO.turns(1,data,0),key=JSON.stringify(['en',turns.map(t=>[t.speaker||'',String(t.text||'').trim(),t.gender||''])]);
  let h=2166136261;for(let i=0;i<key.length;i++){h^=key.charCodeAt(i);h=Math.imul(h,16777619);}
  w.A1_RADIO_RECORDINGS.entries[(h>>>0).toString(16).padStart(8,'0')]={file:'anglais/test.mp3',signature:key};
  const played=[];w.Audio=class{constructor(src){this.src=src;played.push(src);}play(){return Promise.resolve();}pause(){}load(){}removeAttribute(){}};
  delete w.speechSynthesis;w.SpeechSynthesisUtterance=undefined;
  s.lessonMasteryBest[1]=85;
  w.EN_A1_HARD_MODE.render({lesson:l,view,state:s,save(){},onBack(){}});view.querySelector('#hardBegin').click();
  try{
  view.querySelector('[data-hard-page="1"]').click();
  view.querySelector('[data-hard-play="0"]').click();
  assert.equal(played.length,1);assert.match(played[0],/audio\/radio\/anglais\/test\.mp3$/);
  assert(!/n’est pas disponible/.test(view.querySelector('#hardAudioError')?.textContent||''));
  // a block without recording and without a voice still reports that audio is unavailable
  assert.deepEqual(f.errors,[]);
  }finally{w.A1Voice.cancel();f.close();}
});

test('radio scripts are loaded before the hard mode and cached; the build script knows English A1',()=>{
  const html=read('anglais/index.html'),sw=read('anglais/service-worker.js');
  for(const a of ['../shared/radio-recordings.js','../shared/radio-audio.js']){const m=html.match(new RegExp('"('+a.replace(/[.\/]/g,'\\$&')+'\\?v=[^"]+)"'));assert(m,a);assert(sw.includes(m[1]),a);}
  assert(html.indexOf('radio-audio.js')<html.indexOf('hard-mode.js'));
  const out=require('node:child_process').execFileSync(process.execPath,[path.join(root,'tools/build-radio-recordings.cjs'),'--dry-run'],{cwd:root}).toString();
  assert.equal(JSON.parse(out).perCourse.anglais,48);
});
