// English B1 serves German and French explanations from one course. The English
// material must stay identical in both language packs: same lessons, examples,
// exercises, answers, recordings, texts and exam tasks. Only explanations,
// translations and the close-meaning distractors differ.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const {load}=require('./b1-content.cjs');
// Packs are evaluated in separate VM realms: compare plain JSON values.
const plain=v=>JSON.parse(JSON.stringify(v??null));
const {fixture}=require('./b1-fixture.cjs');
const ENGLISH=new Set(['answer','answers','accept','o','options','prompt','audio','text','model','speakingModel','en','targetWords','id','version','minutes']);
// Prompts may end with a hint in the explanation language: "I ___ answer it! (spontan)".
const strip=v=>typeof v==='string'?v.replace(/\s*\([^()]*\)\s*$/,''):v;
function english(value,key=''){
  if(Array.isArray(value))return value.map(v=>english(v,key));
  if(value&&typeof value==='object'){const out={};for(const [k,v] of Object.entries(value)){const e=english(v,k);if(e!==undefined)out[k]=e;}return Object.keys(out).length?out:undefined;}
  return ENGLISH.has(key)?strip(value):undefined;
}
const lessonEnglish=l=>({id:l.id,phrases:l.phrases.map(p=>p[0]),vocabulary:l.vocabulary.map(v=>v[0]),
  topics:l.topics.map(t=>({rows:t.rows.map(r=>[strip(r[0]),...r.slice(1,4)]),practice:english(t.practice),transfer:english(t.transfer)})),
  contexts:l.contexts.map(c=>c.slice(1)),model:l.model,speakingModel:l.speakingModel});
test('both explanation languages teach exactly the same English material',()=>{
  const [de,fr]=['de','fr'].map(load);
  assert.equal(de.EN_A1_DATA.lessons.length,24);
  assert.deepEqual(plain(fr.EN_A1_DATA.lessons.map(lessonEnglish)),plain(de.EN_A1_DATA.lessons.map(lessonEnglish)));
  for(const g of ['EN_A1_HARD_CONTENT','A1_COMPREHENSION_CONTENT','EN_A1_READING','EN_A1_MASTERY_SPECS','A1_VOCABULARY_CONTENT','EN_A1_HARD_VERSIONS'])
    assert.deepEqual(plain(english(fr[g])),plain(english(de[g])),g);
  assert.deepEqual(plain(english(fr.EN_B1_EXAM.packs)),plain(english(de.EN_B1_EXAM.packs)));
  assert.deepEqual(plain(Object.keys(fr.EN_B1_PHRASE_DISTRACTORS).sort()),plain(Object.keys(de.EN_B1_PHRASE_DISTRACTORS).sort()));
});
test('the French pack contains no German explanation text and the German pack no French',()=>{
  const files=n=>['b1-quiz-distractors','b1-course','b1-course-2','b1-course-3','b1-course-4','b1-skills','b1-skills-2','b1-skills-3','b1-skills-4','b1-exam-content'].map(f=>fs.readFileSync(path.join(__dirname,'..',n,f+'.js'),'utf8')).join('\n');
  assert(!/[äöüßÄÖÜ]|\b(und|nicht|Lektion|Übung|Ergänze)\b/.test(files('fr')));
  assert(!/[àâçèéêëîïôùûœ]|\b(leçon|exercice|Complète)\b/.test(files('de').replace(/café|fiancé|résumé|cliché/gi,'')));
});
test('the course page loads the chosen language, keeps progress separate and switches by reload',()=>{
  for(const [lang,course,key,label] of [['de','englisch-b1','englischB1State_v1','Erklärungen auf'],['fr','anglais-b1','anglaisB1State_v1','Explications en']]){
    const f=fixture({},lang),{w,view}=f;
    assert.deepEqual(f.errors,[]);
    assert.equal(w.EN_EXPL,lang);assert.equal(w.A1_APP_META.course,course);assert.equal(w.A1_APP_META.stateBaseKey,key);
    assert.equal(w.document.documentElement.lang,lang);
    w.EN_A1_APP.setRoute?.('home');
    assert(view.textContent.includes(label));
    assert.equal(view.querySelector(`[data-expl-switch="${lang}"]`).getAttribute('aria-pressed'),'true');
    assert.equal(w.document.querySelector('[data-route="learn"] small').textContent,lang==='fr'?'Leçons':'Kursübersicht');
    assert.equal(w.localStorage.getItem('a1suite.englishB1.explanation'),lang);
    f.close();
  }
});
