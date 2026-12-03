const fs=require('fs'),path=require('path');
const {JSDOM,VirtualConsole}=require('jsdom');
const root=path.resolve(__dirname,'../..');
const SKIP=['config.js','profile.js','text-size.js','bug-reports.js'];
// Loads englisch/index.html like a browser: in document order, with the explanation
// language pack ('de' or 'fr') that explain-lang.js writes for EN_EXPLANATION.pack().
function fixture(storage={},lang='de'){
 const errors=[],spoken=[],saved=[],vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message+' '+(e.detail?.stack||'')));
 const dom=new JSDOM(fs.readFileSync(path.join(root,'englisch/index.html'),'utf8'),{url:'https://example.test/englisch/?expl='+lang,runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:vc}),w=dom.window;
 w.HTMLMediaElement.prototype.load=()=>{};w.HTMLMediaElement.prototype.pause=()=>{};w.HTMLMediaElement.prototype.play=()=>Promise.resolve();w.scrollTo=()=>{};w.matchMedia=()=>({matches:true,addEventListener(){},removeEventListener(){}});w.ResizeObserver=class{observe(){}disconnect(){}};
 w.SpeechSynthesisUtterance=class{constructor(text){this.text=text;}};
 w.speechSynthesis={getVoices:()=>[{name:'English Female',lang:'en-GB',voiceURI:'female'},{name:'English Male',lang:'en-GB',voiceURI:'male'}],speak:u=>spoken.push(u),cancel(){},addEventListener(){}};
 w.A1Profile={namespacedKey:k=>k+'::profile:test',getUiLang:()=> 'de',getCurrent:()=>({profileKey:'test',mode:'local'}),cloudConfigured:false,saveProgress:(...args)=>saved.push(args),resetProgress:async()=>{}};
 for(const[k,v]of Object.entries(storage))w.localStorage.setItem(k,v);
 const run=src=>{const file=src.split('?')[0];if(SKIP.includes(file.split('/').pop()))return;w.eval(fs.readFileSync(path.resolve(root,'englisch',file),'utf8')+'\n//# sourceURL='+file);};
 for(const node of w.document.querySelectorAll('script')){
  if(node.getAttribute('src')){run(node.getAttribute('src'));continue;}
  const written=[];w.document.write=html=>written.push(...[...html.matchAll(/src="([^"]+)"/g)].map(m=>m[1]));
  w.eval(node.textContent);delete w.document.write;written.forEach(run);
 }
 return {dom,w,errors,spoken,saved,lang,view:w.document.getElementById('view'),snapshot:()=>Object.fromEntries(Object.keys(w.localStorage).map(k=>[k,w.localStorage.getItem(k)])),close:()=>dom.window.close()};
}
module.exports={fixture,root};
