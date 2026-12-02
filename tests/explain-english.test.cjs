const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const {JSDOM}=require('jsdom');
const read=path=>fs.readFileSync(path,'utf8');

// Loads the real shared module plus the English engine for one course id.
function load(course,data){
  const dom=new JSDOM('<main></main>',{url:'https://example.org/',runScripts:'outside-only'}),w=dom.window;
  w.A1_APP_META={course};
  if(data)w.EN_A1_DATA=data;
  w.eval(read('shared/answer-explain.js'));w.eval(read('shared/explain-en.js'));
  return {w,close:()=>w.close()};
}
const titles=html=>[...html.matchAll(/<h4>(.*?)<\/h4>/g)].map(m=>m[1]);
const data={lessons:[{id:6,title:'x',topics:[{title:'He, she, it : la règle du -s',rule:'Avec **he/she/it** : `She works.`\n• go → goes',rows:[['Anna ___ English.','teaches','teach','teaching','Anna enseigne l’anglais.']],practice:[],transfer:[]}]}]};

test('English courses get their own explanation language without touching French or German',()=>{
  const src=read('shared/answer-explain.js');
  assert.match(src,/course\.startsWith\('francais'\)\)return 'fr'/);
  assert.match(src,/course\.startsWith\('deutsch'\)\)return 'de'/);
  for(const [course,lang,button] of [['anglais-a1','en-fr','Pourquoi ?'],['anglais-b1','en-fr','Pourquoi ?'],['englisch-b1','en-de','Warum?']]){
    const {w,close}=load(course,data);
    const html=w.A1Explain.explain({answer:'teaches',chosen:'teach',sentence:'Anna teaches English.',question:'Complète : Anna ___ English.'});
    assert(titles(html)[0].startsWith(lang==='en-fr'?'La règle':'Die Regel'),course);
    assert(html.includes('He, she, it'),'authored course rule comes first');
    assert(html.includes(lang==='en-fr'?'-s avec he / she / it':'-s bei he / she / it'),course);
    // the button label is in the explanation language
    w.document.body.innerHTML='<section class="card"><div class="quiz-q">Complète : Anna ___ English.</div><div class="feedback bad">✗ Bonne réponse : teaches<button data-answer-audio="Anna teaches English."></button></div></section>';
    w.A1Explain.scan(w.document);
    assert.equal(w.document.querySelector('.gx-btn')?.textContent.replace('💡',''),button,course);
    close();
  }
});

test('typical false friends of the detector stay quiet',()=>{
  const {w,close}=load('anglais-a1');
  const ex=ctx=>titles(w.A1Explain.explain({lang:'en-fr',...ctx}));
  assert(!ex({answer:'Has',sentence:'Has she got a cold?',question:'Complète : ___ she got a cold?'}).includes('Present perfect'),'have got is possession');
  assert(!ex({answer:'I need two bottles of water.',chosen:'I need two glasses of water.'}).some(t=>t.startsWith('Prétérit')),'need is not a past form');
  assert(!ex({answer:'to',sentence:'I lent twenty pounds to my brother.',question:'Complète : I lent twenty pounds ___ my brother.'}).includes('Lire l’heure'));
  assert(ex({answer:'had',sentence:'When I arrived, the train had already left.'}).includes('Plus-que-parfait (past perfect)'));
  assert(ex({answer:'oranges',chosen:'orange',sentence:'Three oranges.'}).includes('Le pluriel des noms'));
  const de=titles(w.A1Explain.explain({lang:'en-de',answer:'have lived',sentence:'I have lived here for three years.'})).join('|');
  assert.match(de,/Present Perfect/);
  const deBody=w.A1Explain.explain({lang:'en-de',answer:'mustn\'t',sentence:'You mustn\'t share your PIN.'});
  assert(deBody.includes('darf nicht')&&deBody.includes('muss nicht'),'mustn’t vs don’t have to for German speakers');
  const frBody=w.A1Explain.explain({lang:'en-fr',answer:'am',sentence:'I am 30.'});
  assert(frBody.includes('pas « avoir »'),'age with be for French speakers');
  close();
});

test('English listening explanations read spoken numbers and clock times',()=>{
  const {w,close}=load('anglais-a1');
  const html=w.A1Explain.explain({lang:'en-fr',kind:'listening',answer:'7:30',question:'When does the bus leave?',passage:'Hello. The bus leaves at half past seven. It costs two pounds.'});
  assert(html.includes('07:30'),html);
  assert(html.includes('half past seven'));
  const num=w.A1Explain.explain({lang:'en-de',kind:'listening',answer:'42',question:'Which room?',passage:'Your room is number forty-two. Breakfast is at eight.'});
  assert(num.includes('forty-two')&&num.includes('<b>42</b>'),num);
  const phone=w.A1Explain.helpers.spokenNumbers('Call me on three four seven, one hundred and five.','en-fr').map(n=>n.digits);
  assert.equal(phone.join(' '),'3 4 7 105');
  close();
});

test('the English engine registers both explanation languages and has no control characters',()=>{
  const src=read('shared/explain-en.js');
  assert(!/[\u0000-\u0008\u000b-\u001f]/.test(src));
  const langs=[];vm.runInNewContext(src,{window:{A1Explain:{register:l=>langs.push(l)}}});
  assert.deepEqual(langs,['en-fr','en-de']);
});

test('anglais loads and precaches the explanation scripts',()=>{
  const html=read('anglais/index.html'),sw=read('anglais/service-worker.js');
  for(const asset of ['../shared/answer-explain.js','../shared/explain-en.js','../shared/answer-explain.css']){
    const m=html.match(new RegExp('"('+asset.replace(/[.\/]/g,'\\$&')+'\\?v=[^"]+)"'));
    assert(m,asset);assert(sw.includes(m[1]),asset);
  }
  assert(html.indexOf('explain-en.js')>html.indexOf('answer-explain.js'));
});
