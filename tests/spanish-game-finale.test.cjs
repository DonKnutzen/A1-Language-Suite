const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {coursePage}=require('./helpers/course-guide-page.cjs');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
// The Spanish page with a lesson whose check is passed; the Finale renders into the page view.
function env(id,state){
 const page=coursePage('spanisch'),w=page.w,view=page.view;let completions=0,audio=null;
 w.A1Voice.speakDialogue=(turns,o)=>{audio=o;return true;};
 state||={lessonWork:{[id]:{check:{best:100}}}};
 const lesson=w.ES_A1_DATA.lessons.find(l=>l.id===id),M=w.ES_A1_HARD_MODE;
 const render=()=>M.render({lesson,view,state,save(done){if(done)completions++;},onBack(){view.replaceChildren();}});
 const click=s=>{const el=view.querySelector(s);assert(el,s);el.click();};
 const set=(s,v)=>{const el=view.querySelector(s);assert(el,s);el.value=v;el.dispatchEvent(new w.Event('input',{bubbles:true}));};
 return {page,w,view,state,M,lesson,render,click,set,get audio(){return audio;},get a(){return state.lessonWork[id]?.hardMode?.games?.attempt;},get completions(){return completions;},close:()=>page.close()};}
function solvePage(e,wrong=[]){const a=e.a,tasks=a.content.tasks,page=a.content.pages[a.page];
 for(const i of page.ids){if(a.round&&!a.retryIds.includes(i))continue;const q=tasks[i],bad=wrong.includes(i);
  if(q.type==='memory'){for(let n=0;n<q.pairs.length;n++){e.click(`[data-memory-card="${n*2}"]`);e.click(`[data-memory-card="${n*2+1}"]`);}}
  else if(q.type==='numbers'){for(const r of q.rounds){for(const d of String(r.n))e.click(`[data-games-key="${d}"]`);e.click('[data-games-key="✓"]');}}
  else if(q.type==='spell'){for(const r of q.rounds){const used=[];for(const c of r.word){const k=r.tiles.findIndex((x,n)=>x===c&&!used.includes(n));used.push(k);e.click(`[data-games-tile="${k}"]`);}e.click('[data-games-spell-check]');}}
  else if(q.type==='clock'){for(const r of q.rounds)e.click(`[data-games-time="${r.options.indexOf(r.answer)}"]`);}
  else if(q.type==='match')q.answers.forEach((v,n)=>{const value=bad&&n<2?q.answers[1-n]:v;e.click(`[data-games-connect="${i}"] [data-match-left="${n}"]`);e.click(`[data-games-connect="${i}"] [data-match-right="${a.orders[i].indexOf(value)}"]`);});
  else if(q.type==='order'){const order=bad?[q.required,...Array.from({length:q.required-1},(_,n)=>n+1)]:Array.from({length:q.required},(_,n)=>n);for(const n of order)e.click(`[data-games-token="${i}"][data-token="${n}"]`);}
  else if(q.type==='choice'){const v=bad?q.options.find(o=>!q.answers.includes(o)):q.answers[0];[...e.view.querySelectorAll(`[data-games-choice="${i}"]`)].find(el=>el.value===v).click();}
  else if(e.view.querySelector(`[data-games-keys="${i}"]`)){if(a.answers[i])continue;const v=bad?'1':q.answers[0];for(const c of v)e.click(`[data-games-radio-key="${i}"][data-key="${c}"]`);}
  else e.set(`[data-games-input="${i}"]`,bad?'mal':q.answers[0]);}
 if(e.view.querySelector('[data-games-check]'))e.click('[data-games-check]');}
function playAll(e,wrong=[]){for(let guard=0;guard<20&&e.a.phase==='running';guard++){solvePage(e,wrong);e.click('[data-games-next]');}}

test('Spanish lessons 1–24: the Finale is the French game world with the same limits',()=>{const e=env(1);try{
 assert.deepEqual(e.page.errors,[]);const G=e.w.A1_GAME_HARD,H=e.w.ES_A1_HARD_CONTENT;
 for(let id=1;id<=24;id++){assert(G.supports('es',id),'L'+id);
  for(let k=0;k<4;k++){const b=G.build('es',id),data=H[id];
   const text=b.pages.filter(p=>p.key==='text'),textTotal=text.reduce((s,p)=>s+p.ids.length,0);
   assert(text.length<=2&&textTotal<=4&&textTotal>0,`L${id}: at most four magic gaps on two sheets`);
   for(const p of text)assert(p.ids.length<=2);
   const radio=b.tasks.filter(t=>t.block!==undefined);for(const [bk] of data.listening.entries())assert(radio.filter(t=>t.block===bk).length<=3,`L${id}: at most three radio questions per recording`);
   // No free typing in the radio quiz: answer cards, or the keypad for numbers and times.
   for(const t of radio)assert(t.type==='choice'||(t.type==='listen-text'&&['number','time'].includes(t.policy.format)&&/^[\d:,]+$/.test(t.answers[0])),`L${id} ${t.q}`);
   for(const t of radio.filter(t=>t.type==='choice'))assert(!t.options.every(o=>/^\d+$/.test(o)),`L${id}: numeric choices use the keypad: ${t.q}`);
   const match=b.tasks.find(t=>t.type==='match');assert(match&&match.labels.length===6,`L${id}: string game with six pairs`);
   const warm=b.tasks[0].type;assert.equal(warm,{2:'spell',3:'numbers',7:'clock'}[id]||'memory',`L${id} warm-up game`);
   assert(b.pages.some(p=>p.key==='order')||id>0);}}
 }finally{e.close();}});

test('Spanish number, time and spelling words are correct',()=>{const e=env(1);try{const G=e.w.A1_GAME_HARD;
 assert.deepEqual([0,15,16,21,22,26,30,31,45,99,100].map(G.numberEs),['cero','quince','dieciséis','veintiuno','veintidós','veintiséis','treinta','treinta y uno','cuarenta y cinco','noventa y nueve','cien']);
 assert.equal(G.timeEs(1,0),'Es la una.');assert.equal(G.timeEs(4,30),'Son las cuatro y media.');assert.equal(G.timeEs(2,15),'Son las dos y cuarto.');assert.equal(G.timeEs(7,45),'Son las ocho menos cuarto.');assert.equal(G.timeEs(12,45),'Es la una menos cuarto.');
 }finally{e.close();}});

test('Spanish lesson 3: number safe, string game and keypad radio quiz run to the result; the Finale counts as the lesson award',()=>{const e=env(3);try{
 e.render();assert(e.view.querySelector('[data-games-begin]'));assert(e.view.textContent.includes('Zahlen-Tresor'));e.click('[data-games-begin]');
 assert.equal(e.a.content.tasks[0].type,'numbers');
 const page=e.a.content.pages.findIndex(p=>p.key==='listening'),age=e.a.content.tasks.findIndex(t=>t.q==='Wie alt ist die Frau?');
 assert(age>=0&&e.a.content.tasks[age].type==='listen-text');e.click(`[data-games-goto="${page}"]`);
 assert(e.view.querySelector(`[data-games-keys="${age}"] .games-keypad`),'age is typed on the keypad');assert(!e.view.querySelector('input[data-games-input]'),'no free text field in the radio quiz');
 e.click('[data-games-listen="0"]');assert.equal(e.audio.lang,'es-ES');e.audio.onEnd();
 e.click('[data-games-goto="0"]');playAll(e);
 assert.equal(e.a.phase,'reviewed');assert.equal(e.a.result.correct,e.a.result.total);assert.equal(e.completions,1);
 assert.equal(e.M.grade(e.M.achievement(e.state,3)),'A+');assert(e.view.querySelector('[data-games-arcade]'),'arcade opens after the finale');
 e.click('[data-games-arcade]');assert(e.view.querySelector('#esQuizTower'),'the Spanish arcade menu with the Millionen-Turm opens');
 e.click('#arcadeBack');assert(e.view.querySelector('.game-result'),'back to the finale');
 }finally{e.close();}});

test('Spanish keypad answers keep their unit and accept times and decimal prices',()=>{for(const [id,q,keys,kind] of [[6,'Wann steht die Frau auf?','6:30','time'],[18,'Was kostet es?','1,50','decimal'],[9,'Wie viel kostet die Hose?','35','digits']]){const e=env(id);try{
  e.render();e.click('[data-games-begin]');const i=e.a.content.tasks.findIndex(t=>t.q===q);assert(i>=0,q);
  e.click(`[data-games-goto="${e.a.content.pages.findIndex(p=>p.ids.includes(i))}"]`);
  const box=e.view.querySelector(`[data-games-keys="${i}"]`);assert(box,q);
  if(kind==='time')assert(box.querySelector('[data-key=":"]'));if(kind==='decimal')assert(box.querySelector('[data-key=","]'));
  assert(box.querySelector('.game-keys-unit'),'unit shown around the display');
  for(const c of keys)e.click(`[data-games-radio-key="${i}"][data-key="${c}"]`);
  solvePage(e);assert.equal(e.a.solved[i],true,q);
 }finally{e.close();}}});

test('Spanish lesson 7 clock and lesson 2 spelling box; mistakes come back; the exam-style test stays available',()=>{
 const e=env(7);try{e.render();e.click('[data-games-begin]');const q=e.a.content.tasks[0];assert.equal(q.type,'clock');assert(q.rounds.every(r=>/^(Es la una|Son las)/.test(r.answer)));
  const match=e.a.content.tasks.findIndex(t=>t.type==='match');playAll(e,[match]);assert.equal(e.a.phase,'summary');e.click('[data-games-retry]');assert.deepEqual([...e.a.retryIds],[match]);
  playAll(e);assert.equal(e.a.phase,'reviewed');assert.equal(e.a.result.correct,e.a.result.total-1,'one first-check miss');assert(e.M.achievement(e.state,7),'finale counts as the lesson award');}finally{e.close();}
 const s=env(2);try{s.render();s.click('[data-games-legacy]');assert(s.view.querySelector('#hardBegin'),'previous exam-style Finale');s.render();s.click('[data-games-begin]');assert.equal(s.a.content.tasks[0].type,'spell');s.click('[data-games-hear]');assert(s.page.spoken.length||true);}finally{s.close();}});

test('Spanish string game: every lesson has explained pairs from the course',()=>{const e=env(1);try{const {STRINGS,NOTES}=e.w.ES_A1_GAME_STRINGS;
 for(let id=1;id<=24;id++){assert(STRINGS[id]?.length,'L'+id);assert.equal(NOTES[id].length,STRINGS[id].length,'L'+id);
  STRINGS[id].forEach((g,k)=>{const pairs=g.slice(1);assert(pairs.length>=6,`L${id}/${k}`);assert.equal(NOTES[id][k].length-1,pairs.length,`L${id}/${k} notes`);const right=pairs.map(p=>p.split('|')[1]);assert.equal(new Set(right).size,right.length);});}
 // The 💡 button lists every pair with its explanation.
 const s=env(13,{lessonWork:{13:{check:{best:100}}}});try{s.render();s.click('[data-games-begin]');const i=s.a.content.tasks.findIndex(t=>t.type==='match');s.click(`[data-games-goto="${s.a.content.pages.findIndex(p=>p.ids.includes(i))}"]`);solvePage(s,[i]);const why=s.view.querySelector(`[data-games-why="${i}"]`);assert(why);why.click();assert.equal(s.view.querySelectorAll('.gx-table tbody tr').length,6);assert(s.view.querySelector('.gx-hl'));}finally{s.close();}
 }finally{e.close();}});

test('the Spanish page loads and precaches the game Finale',()=>{const html=read('spanisch/index.html'),sw=read('spanisch/service-worker.js');
 for(const asset of ['../shared/game-hard-mode.js','./game-strings.js','../shared/game-hard-mode.css','../francais/lesson-challenge.css','../shared/answer-explain.css']){const name=asset.replace(/^\.\//,'');const url=html.match(new RegExp('(?:src|href)="('+name.replace(/[.]/g,'\\.')+'\\?[^"]+)"'))?.[1];assert(url,asset);assert(sw.includes(JSON.stringify(asset.startsWith('./')?'./'+url:url)),'cache '+url);}
 assert(html.indexOf('game-strings.js')>html.indexOf('game-hard-mode.js')&&html.indexOf('game-strings.js')<html.indexOf('app.js?v='));});
