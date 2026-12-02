const {test,after}=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path'),vm=require('vm');
const {load,closeAll,saved}=require('./spanish-a1-page.cjs');
const V=require('./spanish-a1-vocab.cjs');
after(closeAll);
const flush=w=>new Promise(r=>w.setTimeout(r,5));
function specs(){const box={window:{}};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..','spanisch/mastery-specs.js'),'utf8'),box);return box.window.ES_A1_MODULE_SPECS;}
const names=new Set(JSON.parse(fs.readFileSync(path.join(__dirname,'spanish-a1-comprehension-names.json'),'utf8')));

test('four module tests cover all 24 lessons with new situation, listening and typing tasks',()=>{
  const S=specs();assert.equal(S.length,4);
  assert.equal(JSON.stringify(S.flatMap(m=>m.lessons)),JSON.stringify(Array.from({length:24},(_,i)=>i+1)));
  for(const m of S){
    const kinds=new Set(m.tasks.map(t=>t[0]));assert.equal([...kinds].sort().join(),'c,l,t');
    assert(m.tasks.length>=12);
    for(const row of m.tasks){
      const why=row[0]==='t'?row[4]:row[5];assert(why&&why.length>=25,'explanation: '+row[1]);
      if(row[0]!=='t'){const options=[row[0]==='c'?row[2]:row[3],...(row[0]==='c'?row[3]:row[4])];assert.equal(new Set(options).size,3,row[1]);}
    }
  }
});

test('module tasks only use Spanish taught up to the last lesson of the module',()=>{
  const w=V.course(),problems=[];
  for(const m of specs()){
    const known=V.taughtUpTo(m.lessons.at(-1),w),texts=[];
    for(const row of m.tasks){
      if(row[0]==='c'){if(!/[äöüß]|\b(der|die|das|den|und|zu)\b/i.test(row[2]))texts.push(row[2],...row[3]);if(row[4]&&row[4]!=='=')texts.push(row[4]);}
      else if(row[0]==='l')texts.push(row[1]);
      else texts.push(row[2].replace('___',row[3][0]));
    }
    const unknown=new Set();for(const t of texts)for(const tok of V.tokens(t))if(!V.knows(known,tok)&&!names.has(tok))unknown.add(tok);
    if(unknown.size)problems.push(`Modul ${m.n}: ${[...unknown].join(', ')}`);
  }
  assert.deepEqual(problems,[]);
});

test('a module test runs from the course overview, resumes, scores and records mistakes',async()=>{
  const e=load();const state=e.w.ES_A1_APP.state();
  e.w.renderLearn();
  const cards=[...e.view.querySelectorAll('[data-module-test]')];assert.equal(cards.length,4);
  assert.equal(cards[0].previousElementSibling.querySelector('[data-lesson]').dataset.lesson,'6','module 1 follows lesson 6');
  cards[0].click();
  const M=e.w.ES_A1_MODULES,total=M.count(M.module(1));
  assert.equal(e.view.querySelector('.es-check-stage small').textContent.trim(),`Modultest 1 · 1 / ${total}`);
  // First answer wrong on purpose, then leave and resume at the same position.
  const first=e.view.querySelector('.option-btn');
  if(first){const s=state.moduleTests[1].session,task=M.pool(M.module(1)).find(t=>t.id===s.ids[0]);[...e.view.querySelectorAll('.option-btn')].find(b=>b.textContent!==task.answer).click();}
  else{const input=e.view.querySelector('.es-check-input');input.value='xxx';e.view.querySelector('.es-check-submit').click();}
  e.view.querySelector('.es-practice-next').click();
  e.view.querySelector('#moduleRunBack').click();
  e.view.querySelector('[data-module-test="1"]').click();
  assert.equal(e.view.querySelector('.es-check-stage small').textContent.trim(),`Modultest 1 · 2 / ${total}`);
  for(let i=1;i<total;i++){
    const s=state.moduleTests[1].session,task=M.pool(M.module(1)).find(t=>t.id===s.ids[s.i]);
    const input=e.view.querySelector('.es-check-input');
    if(input){input.value=task.answer;e.view.querySelector('.es-check-submit').click();}
    else [...e.view.querySelectorAll('.option-btn')].find(b=>b.textContent===task.answer).click();
    e.view.querySelector('.es-practice-next').click();
  }
  const expected=Math.round((total-1)/total*100);
  assert.equal(state.moduleTests[1].best,expected);assert(e.view.textContent.includes(expected+'%'));
  assert(e.w.ES_A1_REVIEW.pending(state).some(x=>x.task.topic==='module:1'));
  e.w.save();assert.equal(saved(e).moduleTests[1].best,expected);
  e.w.renderExam();assert(e.view.querySelector('#moduleTests'));
});
