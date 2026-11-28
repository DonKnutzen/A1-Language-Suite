const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {webcrypto}=require('node:crypto'),{TextEncoder}=require('node:util'),{JSDOM}=require('jsdom');
const source=fs.readFileSync(path.join(__dirname,'../shared/profile.js'),'utf8');
const plain=v=>JSON.parse(JSON.stringify(v));
const response=(data,status=200)=>({ok:status<400,status,json:async()=>plain(data)});

// legacy=true mirrors the production database whose leaderboard only accepts de/fr.
function backend({legacy=false}={}){
 const rows=new Map(),leaderboard=new Map(),profiles=[{id:'daniel',username:'Daniel'},{id:'mia',username:'Mia'}];
 const b={rows,leaderboard};
 b.fetch=async(raw,options={})=>{
  const url=new URL(raw),method=options.method||'GET',body=options.body?JSON.parse(options.body):null;
  const user=options.headers?.Authorization?.replace('Bearer ','');
  if(!user)return response({message:'not authenticated'},401);
  if(url.pathname.endsWith('/profiles'))return response(profiles);
  if(url.pathname.endsWith('/leaderboard_entries')){
   if(method==='GET')return response([...leaderboard.values()].filter(x=>x.percent>0));
   assert.equal(body.user_id,user);
   if(legacy&&!['de','fr'].includes(body.course))return response({code:'23514',message:'violates check constraint'},400);
   leaderboard.set(`${body.user_id}:${body.course}`,body);return response([]);
  }
  if(url.pathname.endsWith('/course_progress')&&method==='GET'){
   const id=url.searchParams.get('user_id').slice(3),course=url.searchParams.get('course').slice(3);
   const row=id===user?rows.get(`${id}:${course}`):null;return response(row?[plain(row)]:[]);
  }
  throw Error(`Unexpected request ${method} ${raw}`);
 };
 return b;
}
function seedDaniel(b){
 b.rows.set('daniel:fr',{user_id:'daniel',course:'fr',percent:100,updated_at:'2026-11-20T00:00:00.000Z',
  progress_data:{doneLessons:[...Array(24)].map((_,i)=>i+1),_suiteCourses:{
   'fr-a2':{progress_data:{doneLessons:[1,2,3]},percent:13},
   'a1-daily-streak':{progress_data:{days:['2026-11-20']},percent:0}}}});
 b.leaderboard.set('mia:fr',{user_id:'mia',course:'fr',percent:50,updated_at:'2026-11-10T00:00:00.000Z'});
 b.leaderboard.set('mia:es',{user_id:'mia',course:'es',percent:20,updated_at:'2026-11-10T00:00:00.000Z'});
}
async function device(b,user){
 const dom=new JSDOM('<div class="header-actions"></div>',{url:'https://example.org/',runScripts:'outside-only'}),w=dom.window;
 await new Promise(resolve=>w.addEventListener('load',resolve));
 w.TextEncoder=TextEncoder;Object.defineProperty(w.crypto,'subtle',{value:webcrypto.subtle});
 w.A1_CONFIG={supabaseUrl:'https://cloud.example',supabaseAnonKey:'publishable'};w.A1_APP_META={};w.fetch=b.fetch;
 w.localStorage.setItem('a1suite.currentProfile',JSON.stringify({username:user,profileKey:user,userId:user,mode:'cloud',
  access_token:user,refresh_token:'refresh',expires_at:Math.floor(Date.now()/1000)+3600}));
 w.eval(source);
 return {w,api:w.A1Profile,close:()=>dom.window.close()};
}
const summary=rows=>plain([...rows].map(r=>[r.username,[...r.courses].map(c=>`${c.course}:${c.percent}`)]));

test('the leaderboard lists A1 and A2 of one learner together, even on the legacy de/fr database',async t=>{
 const b=backend({legacy:true});seedDaniel(b);const d=await device(b,'daniel');t.after(d.close);
 const rows=await d.api.getLeaderboard();
 assert.deepEqual(summary(rows),[['Daniel',['fr:100','fr-a2:13']],['Mia',['fr:50','es:20']]]);
 assert.equal(rows[0].total,113);assert.equal(b.leaderboard.get('daniel:fr').percent,100);
 assert.equal([...b.leaderboard.keys()].some(k=>k.includes('streak')),false);
});

test('once the database accepts every course, other learners see all courses of a learner',async t=>{
 const b=backend();seedDaniel(b);
 const daniel=await device(b,'daniel');t.after(daniel.close);await daniel.api.getLeaderboard();
 assert.equal(b.leaderboard.get('daniel:fr-a2').percent,13);
 const mia=await device(b,'mia');t.after(mia.close);
 assert.deepEqual(summary(await mia.api.getLeaderboard()),[['Daniel',['fr:100','fr-a2:13']],['Mia',['fr:50','es:20']]]);
});

test('the leaderboard table shows one row per learner with a chip per course level',async t=>{
 const b=backend();seedDaniel(b);const d=await device(b,'daniel');t.after(d.close);
 d.api.open();
 const box=d.w.document.getElementById('pmLeaderboard');
 for(let i=0;i<50&&!box.querySelector('table');i++)await new Promise(r=>setTimeout(r,10));
 const rows=[...box.querySelectorAll('tbody tr')];assert.equal(rows.length,2);
 const chips=[...rows[0].querySelectorAll('.leaderboard-course')].map(c=>c.textContent.replace(/\s+/g,' ').trim());
 assert.deepEqual(chips,['🇫🇷 A1 100%','🇫🇷 A2 13%']);
 assert.match(rows[0].className,/leaderboard-me/);
});

test('the SQL migration lets leaderboard entries use every course code',()=>{
 const sql=fs.readFileSync(path.join(__dirname,'../shared/supabase.sql'),'utf8');
 assert.match(sql,/leaderboard_entries_course_format_check/);assert.match(sql,/_suiteCourses/);
});
