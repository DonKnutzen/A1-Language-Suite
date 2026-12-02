const {test,after}=require('node:test'),assert=require('node:assert/strict');
const {load,closeAll}=require('./spanish-a1-page.cjs');
after(closeAll);
const flush=w=>new Promise(r=>w.setTimeout(r,5));
const text=html=>html.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');

test('the Spanish engine explains verbs with the used person, ser/estar/hay, gustar, articles and agreement in German',()=>{
  const e=load(),X=e.w.A1Explain;
  const ex=(answer,sentence='',extra={})=>text(X.explain({answer,sentence,question:'',lang:'es',...extra}));
  let t=ex('tengo','Tengo un hermano.');assert.match(t,/Verb: tener = haben/);assert.match(t,/Hier: yo → tengo/);
  t=ex('llamo','Me llamo Laura.');assert.match(t,/llamarse/);assert.match(t,/reflexiv/);assert.match(t,/me llamo/);
  t=ex('está','Madrid está en España.');assert.match(t,/ser, estar oder hay/);assert.match(t,/Ort und Zustand/);
  t=ex('Hay','Hay un banco aquí.');assert.match(t,/es gibt/);
  t=ex('gustan','Me gustan los libros.');assert.match(t,/gustar/);assert.match(t,/Plural/);
  t=ex('el problema','');assert.match(t,/maskulin, obwohl es auf -a endet/);
  t=ex('pequeña','La cocina es pequeña.');assert.match(t,/Adjektiv angleichen/);
  t=ex('Dónde','¿Dónde vives?');assert.match(t,/Akzent/);
  t=ex('al','Voy al cine.');assert.match(t,/a \+ el = al/);
  t=ex('Hace frío y viento.');assert.match(t,/Wetter mit hace/);
  t=ex('Firme','Firme aquí, por favor.');assert.match(t,/höfliche Aufforderung/);
  t=ex('envío','');assert.match(t,/envío/);assert.doesNotMatch(t,/envio /);
  t=ex('mucho gusto','');assert.match(t,/Bedeutung/);assert.match(t,/freut mich/);
  // A wrong choice is named and compared.
  t=ex('vivimos','Vivimos en Madrid.',{chosen:'viven'});assert.match(t,/Deine Antwort: viven/);assert.match(t,/ellos/);
});

test('every graded Spanish answer gets a 💡 Warum? button that opens the explanation',async()=>{
  const e=load();e.w.renderLesson(1);await flush(e.w);
  e.view.querySelector('#startQuiz').click();
  e.view.querySelector('.option-btn').click();await flush(e.w);
  const button=e.view.querySelector('[data-gx-button]');assert(button,'button after the answer');assert.match(button.textContent,/Warum\?/);
  button.click();const panel=e.view.querySelector('.gx-panel');assert(!panel.hidden);assert(panel.textContent.trim().length>20);
  // Mini-tests in the deepening also get it.
  const state=e.w.ES_A1_APP.state();state.lessonWork[1].resume={step:'grammar',grammarIndex:1};e.w.renderLesson(1);await flush(e.w);
  e.view.querySelector('.es-topic-start').click();e.view.querySelector('.es-deepening-stage .option-btn').click();await flush(e.w);
  assert(e.view.querySelector('.es-deepening-stage [data-gx-button]'));
});
