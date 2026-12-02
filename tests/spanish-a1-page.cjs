/* Test helper (not a test file): loads the real Spanish A1 page with all scripts from index.html in jsdom. */
const fs=require('fs'),path=require('path'),{JSDOM}=require('jsdom');
const root=path.join(__dirname,'..');
const open=new Set();
const KEY='spanischA1DeleState_v1::profile:guest';
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
function scripts(){
  const html=read('spanisch/index.html');
  return [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m=>path.normalize(path.join('spanisch',m[1].split('?')[0])));
}
function load({state=null,url='https://example.org/spanisch/',beforeScripts}={}){
  const html=read('spanisch/index.html').replace(/<script[\s\S]*?<\/script>/g,'');
  const dom=new JSDOM(html,{url,runScripts:'outside-only',pretendToBeVisual:true});
  const w=dom.window,spoken=[];
  w.TextEncoder=TextEncoder;w.TextDecoder=TextDecoder;w.crypto.randomUUID||=require('crypto').randomUUID;
  w.scrollTo=()=>{};w.ResizeObserver=class{observe(){}disconnect(){}};
  w.matchMedia=()=>({matches:false,addEventListener(){},removeEventListener(){},addListener(){},removeListener(){}});
  w.fetch=()=>Promise.reject(new Error('offline test'));
  w.speechSynthesis={speaking:false,paused:false,pending:false,getVoices:()=>[{name:'Mónica',lang:'es-ES',voiceURI:'Monica'},{name:'Jorge',lang:'es-ES',voiceURI:'Jorge'}],speak(u){spoken.push(u.text);setTimeout(()=>u.onend?.(),0);},cancel(){},pause(){},resume(){},addEventListener(){},removeEventListener(){}};
  w.SpeechSynthesisUtterance=class{constructor(t){this.text=t;}};
  w.A1_APP_META={course:'spanisch-a1',stateBaseKey:'spanischA1DeleState_v1'};
  if(state)w.localStorage.setItem(KEY,JSON.stringify(state));
  open.add(dom);
  beforeScripts?.(w);
  for(const file of scripts())w.eval(read(file)+'\n//# sourceURL='+file);
  return {dom,w,view:w.document.getElementById('view'),spoken,stateKey:'spanischA1DeleState_v1'};
}
function saved(env){
  return JSON.parse(env.w.localStorage.getItem(KEY));
}
// Closes every loaded page, also after a failed assertion, so no timer keeps the test process alive.
function closeAll(){for(const dom of open){try{dom.window.close();}catch{}}open.clear();}
module.exports={load,read,scripts,saved,root,closeAll,KEY};
