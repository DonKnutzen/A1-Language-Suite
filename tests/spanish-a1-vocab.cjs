/* Test helper: Spanish words taught up to a lesson (phrases, dialogue, quiz, deepening, check, grammar examples). */
const fs=require('fs'),path=require('path'),vm=require('vm');
const root=path.join(__dirname,'..');
function course(){
  const window={};
  for(const f of ['spanisch/data.js','spanisch/lesson-content.js','spanisch/deepening-content.js','spanisch/check-content.js'])vm.runInNewContext(fs.readFileSync(path.join(root,f),'utf8'),{window});
  return window;
}
const tokens=s=>String(s||'').toLowerCase().normalize('NFC').match(/[a-záéíóúüñ]+/g)||[];
// Spanish text of one lesson. German explanations are excluded; only the target-language fields are read.
function lessonText(w,id){
  const l=w.ES_A1_DATA.lessons.find(x=>x.id===id),c=w.A1_COURSE_CONTENT.find(x=>x.id===id),out=[];
  for(const [es] of l.phrases)out.push(es);
  for(const q of l.quiz){if(q.audio)out.push(q.audio);}
  for(const [es] of c.dialogue||[])out.push(es);
  for(const [es] of c.grammar?.examples||[])out.push(es);
  out.push(...(c.pronunciation?.samples||[]));
  for(const t of w.ES_A1_DEEPENING_CONTENT[id]||[]){for(const [es] of t.pairs||[])out.push(es);for(const [q,a,wrong] of t.tasks)out.push(q.replace('___',a),...wrong);}
  for(const row of w.ES_A1_CHECK_CONTENT[id]||[]){if(row[0]==='c'){out.push(row[2],...row[3]);}else if(row[0]==='l'){out.push(row[1]);}else{out.push(row[2].replace('___',row[3][0]));}}
  return out.join(' ');
}
function taughtUpTo(id,w=course()){
  const set=new Set();
  for(let i=1;i<=id;i++)for(const t of tokens(lessonText(w,i)))set.add(t);
  return set;
}
// A regular plural (-s/-es) or the other gender/number ending (-o/-a/-os/-as) of a taught word counts as taught.
function knows(set,t){
  if(set.has(t))return true;
  const variants=[t.replace(/es$/,''),t.replace(/s$/,''),t.replace(/a$/,'o'),t.replace(/o$/,'a'),t.replace(/as$/,'os'),t.replace(/os$/,'as'),t.replace(/as$/,'o'),t.replace(/os$/,'a')];
  return variants.some(v=>v!==t&&v.length>1&&set.has(v));
}
module.exports={course,tokens,taughtUpTo,lessonText,knows};
