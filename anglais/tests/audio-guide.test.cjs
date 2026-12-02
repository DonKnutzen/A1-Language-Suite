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

test('the whole-lesson guide reads English examples with the English voice and explains in French',()=>{
  const f=fixture(),{w}=f,l=w.EN_A1_DATA.lessons[5];
  const parts=w.EN_A1_GUIDED_AUDIO.plan({lesson:l,goalsHtml:'<ul><li>Décrire les habitudes des autres</li></ul>',grammarPages:[{title:l.topics[1].title,html:w.EN_A1_DEEPENING.grammarHtml(l)}],masteryCount:16});
  const said=(lang,text)=>parts.some(p=>p.lang===lang&&p.text===text);
  assert(said('fr-FR','Écoute l’exemple anglais, puis sa traduction française.'));
  assert(!parts.some(p=>/allemand/.test(p.text)),'no German wording in the English course');
  // every lesson phrase: English, French translation, English again
  for(const [en,fr] of l.phrases){assert.equal(parts.filter(p=>p.lang==='en-GB'&&p.text===en).length>=2,true,en);assert(said('fr-FR',fr),fr);}
  assert(said('en-GB','She teaches English.'),'explicit English examples in the rules');
  assert(parts.some(p=>p.lang==='fr-FR'&&/Chaque verbe a son rôle/.test(p.text)));
  assert(!parts.some(p=>p.lang==='en-GB'&&/(identité|possession|Chaque)/.test(p.text)),'French explanation never read with the English voice');
  f.close();
});

test('the guide is mounted on the lesson pages and the French and German guides keep their texts',()=>{
  const f=fixture(),{w,view}=f;
  w.EN_A1_APP.renderLesson(6,{step:'listen'});
  const host=view.querySelector('.guided-audio');assert(host);assert.match(host.textContent,/Écouter la page/);
  assert.match(host.textContent,/Anglais · langue apprise/);
  w.EN_A1_APP.renderLesson(6,{step:'grammar'});assert(view.querySelector('.guided-audio'));
  w.EN_A1_APP.renderLesson(6,{step:'comprehension'});assert(!view.querySelector('.guided-audio'),'no guide on graded steps');
  const src=read('shared/lesson-audio-guide.js');
  assert(src.includes("targetVoice:'Allemand · langue apprise'"));assert(src.includes("fr:'Écoute l’exemple allemand, puis sa traduction française."));
  const html=read('anglais/index.html'),sw=read('anglais/service-worker.js');
  for(const a of ['../shared/guide-language.js','../shared/guide-follow.js','../shared/audio-dock.js','../shared/lesson-audio-guide.js','guided-audio.js','../shared/lesson-audio-guide.css']){
    const m=html.match(new RegExp('"('+a.replace(/[.\/]/g,'\\$&')+'\\?v=[^"]+)"'));assert(m,a);assert(sw.includes(m[1]),a);
  }
  assert(html.indexOf('guided-audio.js')<html.indexOf('lesson-flow.js'));
  assert.deepEqual(f.errors,[]);f.close();
});
