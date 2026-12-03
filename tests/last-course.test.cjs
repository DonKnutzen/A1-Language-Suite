// A signed-in profile that opens the landing page from outside goes to the course it
// used last on this device; navigating back from a course shows the course selection.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path'),vm=require('vm');
const {JSDOM}=require('jsdom'),{TextEncoder}=require('node:util');
const root=path.resolve(__dirname,'..');
const landing=fs.readFileSync(path.join(root,'index.html'),'utf8');
const resume=[...landing.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(s=>s.includes('a1suite.lastCourse::'));
function store(init={}){const m=new Map(Object.entries(init));return {getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),map:m};}
function openLanding({profile={profileKey:'anna',mode:'local'},last,referrer='',search='',session={}}={}){
  const local=store(),sessionStorage=store(session),replaced=[];
  if(profile)local.setItem('a1suite.currentProfile',JSON.stringify(profile));
  if(last)local.setItem('a1suite.lastCourse::anna',JSON.stringify(last));
  const location={pathname:'/A1-Language-Suite/',search,origin:'https://donknutzen.github.io',replace:u=>replaced.push(u)};
  vm.runInNewContext(resume,{localStorage:local,sessionStorage,location,document:{referrer},URL,JSON});
  return {replaced,sessionStorage};
}
test('landing page reopens the last course of a signed-in profile once per visit',()=>{
  assert.ok(resume,'resume script in <head>');
  assert.deepEqual(openLanding({last:{path:'englisch/?expl=fr'}}).replaced,['englisch/?expl=fr']);
  assert.deepEqual(openLanding({last:{path:'spanisch/'}}).replaced,['spanisch/']);
  const first=openLanding({last:{path:'spanisch/'}});assert.equal(first.sessionStorage.getItem('a1suite.resumed'),'1');
  assert.deepEqual(openLanding({last:{path:'spanisch/'},session:{'a1suite.resumed':'1'}}).replaced,[]);
});
test('course selection stays reachable: no profile, back link from a course, ?pick, unknown paths',()=>{
  assert.deepEqual(openLanding({profile:null,last:{path:'spanisch/'}}).replaced,[]);
  assert.deepEqual(openLanding({last:null}).replaced,[]);
  assert.deepEqual(openLanding({last:{path:'spanisch/'},referrer:'https://donknutzen.github.io/A1-Language-Suite/spanisch/'}).replaced,[]);
  assert.deepEqual(openLanding({last:{path:'spanisch/'},search:'?pick'}).replaced,[]);
  assert.deepEqual(openLanding({last:{path:'spanisch/'},referrer:'https://www.google.com/'}).replaced,['spanisch/']);
  for(const path of ['https://evil.example/','../x/','//evil.example/','spanisch/index.html?x','javascript:alert(1)'])assert.deepEqual(openLanding({last:{path}}).replaced,[],path);
});
function coursePage(url,meta,profile={profileKey:'anna',mode:'local'}){
  const dom=new JSDOM('<!doctype html><body></body>',{url,runScripts:'outside-only'}),w=dom.window;
  if(profile)w.localStorage.setItem('a1suite.currentProfile',JSON.stringify(profile));
  w.TextEncoder=TextEncoder;w.A1_APP_META=meta;w.A1_CONFIG={};
  const s=w.document.createElement('script');s.src=new URL('../shared/profile.js',url).href;w.document.body.append(s);
  Object.defineProperty(w.document,'currentScript',{configurable:true,get:()=>s});
  w.eval(fs.readFileSync(path.join(root,'shared/profile.js'),'utf8'));
  return w;
}
test('course pages remember themselves per profile, including the English explanation language',()=>{
  let w=coursePage('https://donknutzen.github.io/A1-Language-Suite/spanisch/',{course:'spanisch-a1',stateBaseKey:'x'});
  assert.equal(w.A1Profile.getLastCourse().path,'spanisch/');w.close();
  w=coursePage('https://donknutzen.github.io/A1-Language-Suite/englisch/?expl=fr',{course:'anglais-b1',stateBaseKey:'anglaisB1State_v1',explanation:'fr'});
  assert.equal(JSON.parse(w.localStorage.getItem('a1suite.lastCourse::anna')).path,'englisch/?expl=fr');w.close();
  w=coursePage('https://donknutzen.github.io/A1-Language-Suite/spanisch/',{course:'spanisch-a1',stateBaseKey:'x'},null);
  assert.equal(w.localStorage.getItem('a1suite.lastCourse::anna'),null);assert.equal(w.A1Profile.getLastCourse(),null);w.close();
});
test('the English B1 entry offers German or French explanations and links the chosen language',()=>{
  const chips=[...landing.matchAll(/<a class="course" href="([^"]+)"[^>]*data-course="([^"]+)"/g)].map(m=>m[1]);
  assert(!chips.includes('anglais-b1/'));assert.equal(chips.filter(h=>h==='englisch/').length,1);
  assert.match(landing,/href="englisch\/" data-course="en-b1" data-course-fr="en-b1-fr" data-expl="de-fr" data-expl-param/);
  const redirect=fs.readFileSync(path.join(root,'anglais-b1/index.html'),'utf8');assert.match(redirect,/location\.replace\('\.\.\/englisch\/\?expl=fr'/);
});
