/* Learner audit (docs/*-audit.md): highlights render as <strong>, no raw markup is visible,
   and explanations stay in the chosen explanation language (de or fr). */
const nodeTest=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {fixture}=require('./b1-fixture.cjs');
for(const lang of ['de','fr']){
const load=()=>fixture({},lang);
const test=(name,fn)=>nodeTest(`[${lang}] ${name}`,fn);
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
      if(lang==='fr'&&de>=2&&de>fr)bad.push(where+': '+s);
      if(lang==='de'&&fr>=3&&fr>de)bad.push(where+': '+s);}};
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
}
