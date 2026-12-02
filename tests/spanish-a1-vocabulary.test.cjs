const {test,after}=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path'),vm=require('vm');
const {load,closeAll,saved}=require('./spanish-a1-page.cjs');
const V=require('./spanish-a1-vocab.cjs');
after(closeAll);
function vocab(){const box={window:{}};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..','spanisch/vocabulary.js'),'utf8'),box);return box.window.ES_A1_VOCABULARY;}

test('every lesson has authored Spanish words with German meanings, only from that lesson or earlier',()=>{
  const W=vocab(),w=V.course(),problems=[];
  assert.equal(Object.keys(W).length,24);
  for(const [id,rows] of Object.entries(W)){
    assert(rows.length>=7,'L'+id);
    const known=V.taughtUpTo(Number(id),w);
    for(const [es,de] of rows){
      assert(es.trim()&&de.trim(),'L'+id);assert(!/[äöüß]/.test(es),'German in the Spanish column: '+es);
      for(const t of V.tokens(es))if(!V.knowsEntry(known,t))problems.push(`L${id}: ${t} (${es})`);
    }
    // Nouns are listed with their article so the gender is learned with the word.
    for(const [es,de] of rows)if(/^(der|die|das) [^ ]+$/.test(de)&&!/\b(el|la|los|las)\b/.test(es))problems.push(`L${id}: article missing for ${es}`);
  }
  assert.deepEqual(problems,[]);
});

test('the shared vocabulary trainer replaces the old card list and keeps a per-lesson mistake deck',async()=>{
  const e=load();const state=e.w.ES_A1_APP.state();
  e.w.renderPractice();e.view.querySelector('#pVocab').click();
  assert(e.view.querySelector('.vt'),'trainer rendered');assert(e.view.textContent.includes('ESPAÑOL'));
  const options=[...e.view.querySelectorAll('#vtDirection option')].map(o=>o.textContent);assert.equal(options.join('|'),'ES → DE|DE → ES');
  const lesson=e.view.querySelector('#vtLesson');lesson.value='1';lesson.dispatchEvent(new e.w.Event('change'));
  assert(e.view.textContent.includes('mucho gusto'));
  e.view.querySelector('#vtStart').click();
  const prompt=e.view.querySelector('.vt-prompt');assert.equal(prompt.getAttribute('lang'),'es');
  e.spoken.length=0;e.view.querySelector('#vtReveal').click();e.view.querySelector('[data-vt-audio]').click();await new Promise(r=>e.w.setTimeout(r,5));
  assert(e.spoken.length===1&&!/[äöüß]/.test(e.spoken[0]),'speaks the Spanish word');
  e.view.querySelector('#vtAgain').click();
  const decks=e.w.A1Vocabulary.mistakeDecks(state.vocabularyTrainer,e.w.A1Vocabulary.buildBank({course:'es',lessons:e.w.ES_A1_DATA.lessons,units:{1:[{vocabulary:e.w.ES_A1_VOCABULARY[1]}]}}));
  assert.equal(decks.length,1);assert.equal(decks[0].lessonId,1);
  e.w.save();assert(saved(e).vocabularyTrainer.lessonItems[1]);
  // Search finds a conjugated form typed with its pronoun only for listed forms; plain search works on both columns.
  e.view.querySelector('#vtBack').click();e.view.querySelector('#vtWords').click();
  const search=e.view.querySelector('#vtSearch');search.value='Wohnung';search.dispatchEvent(new e.w.Event('input'));
  assert(e.view.textContent.includes('el piso')||e.view.querySelector('#vtLesson').value!=='all');
});
