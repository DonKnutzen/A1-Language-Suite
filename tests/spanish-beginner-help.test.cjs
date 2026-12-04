const {test}=require('node:test'),assert=require('node:assert/strict');
const {coursePage}=require('./helpers/course-guide-page.cjs');
// Kursaudit 2026-12-04: Spanish beginners get German help in the Finale, the Hard Mode texts and the exam tasks.
function env(id){
 const page=coursePage('spanisch'),w=page.w,view=page.view;
 w.A1Voice.speakDialogue=()=>true;
 const state={lessonWork:{[id]:{check:{best:100}}}};
 const lesson=w.ES_A1_DATA.lessons.find(l=>l.id===id),M=w.ES_A1_HARD_MODE;
 const render=()=>M.render({lesson,view,state,save(){},onBack(){view.replaceChildren();}});
 const click=s=>{const el=view.querySelector(s);assert(el,s);el.click();};
 return {page,w,view,state,render,click,get a(){return state.lessonWork[id]?.hardMode?.games?.attempt;},close:()=>page.close()};}
const sentencesOf=text=>{const safe=String(text).replace(/(\d)\.(\s)/g,'$1․$2');return (safe.match(/[^.!?\n]+[.!?]*/g)||[]).map(s=>s.trim().replace(/․/g,'.')).filter(s=>/\S/.test(s)&&!/^[.!?]+$/.test(s));};

test('every Hard Mode sentence, recording and model has a German meaning',()=>{const e=env(1);try{
 assert.deepEqual(e.page.errors,[]);const H=e.w.ES_A1_HARD_CONTENT;
 for(let id=1;id<=24;id++){const h=H[id],filled=h.text.replace(/\{\{(\d+)\}\}/g,(_,n)=>h.gaps[n].answers[0]);
  for(const s of sentencesOf(filled))assert(h.meanings?.[s],`L${id}: no meaning for „${s}“`);
  h.listening.forEach((b,i)=>assert(b.meaning,`L${id} recording ${i+1}`));
  assert(h.writing.modelMeaning,`L${id} model`);}
 }finally{e.close();}});

test('“Satz bauen” shows the meaning; a wrong gap shows the reason and the meaning',()=>{const e=env(2);try{
 e.render();e.click('[data-games-begin]');const tasks=e.a.content.tasks;
 const order=tasks.findIndex(t=>t.type==='order');assert(order>=0);assert(tasks[order].meaning);
 e.click(`[data-games-goto="${e.a.content.pages.findIndex(p=>p.ids.includes(order))}"]`);
 assert(e.view.querySelector('.game-meaning').textContent.includes(tasks[order].meaning));
 const text=tasks.findIndex(t=>t.type==='text');e.click(`[data-games-goto="${e.a.content.pages.findIndex(p=>p.ids.includes(text))}"]`);
 for(const el of e.view.querySelectorAll('[data-games-input]')){el.value='mal';el.dispatchEvent(new e.w.Event('input',{bubbles:true}));}
 e.click('[data-games-check]');const reasons=[...e.view.querySelectorAll('.game-reason')].map(x=>x.textContent).join(' ');
 assert(reasons.includes('Grund')&&reasons.includes(tasks[text].hint),reasons);assert(reasons.includes(tasks[text].meaning),reasons);
 }finally{e.close();}});

test('exam listening and reading: German question, German text after the answer',()=>{const e=env(1);try{
 const D=e.w.ES_A1_DATA,DE=e.w.ES_A1_EXAM_DE;
 for(const sec of ['listening','reading'])for(const part of Object.keys(D[sec]))for(const t of D[sec][part])assert(DE[t.id]?.q&&DE[t.id]?.t,`${sec} ${t.id}`);
 const v=e.page.view;const forced=D.reading.part1[0];
 e.w.eval('renderReadingTask')(1,null,forced);
 assert(v.textContent.includes(DE[forced.id].q));v.querySelector('[data-o]').click();assert(v.textContent.includes('Der Text auf Deutsch'));
 e.w.eval('renderListeningTask')(1,false,null,D.listening.part1[0]);
 assert(v.textContent.includes(DE['h1-1'].q));v.querySelector('[data-o]').click();assert(v.textContent.includes('Auf Deutsch'));
 }finally{e.close();}});
