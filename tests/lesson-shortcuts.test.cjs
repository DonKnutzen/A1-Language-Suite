const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),{JSDOM}=require('jsdom');

function environment(lang='de'){
  const dom=new JSDOM('<main id="view"></main>',{runScripts:'outside-only'}),w=dom.window;
  w.A1Profile={getUiLang:()=>lang};
  w.eval(fs.readFileSync('shared/lesson-shortcuts.js','utf8'));
  return {w,api:w.A1LessonShortcuts,view:w.document.getElementById('view')};
}
const lesson={id:3,phrases:[['un'],['deux']]};
const base=()=>({doneLessons:[],lessonWork:{},lessonQuizBest:{},lessonMasteryBest:{}});
const starts=view=>[...view.querySelectorAll('[data-shortcut-start]')].map(b=>JSON.parse(b.dataset.shortcutStart));

test('counts open tasks before the lesson check and jumps to the first open one',()=>{
  const {api,view}=environment(),state=base();
  view.innerHTML=api.html(lesson,state,{course:'fr',ui:'de'});
  assert.match(view.textContent,/Noch 4 von 4 Aufgaben bis zum Lektionscheck/);
  assert.deepEqual(starts(view),[{step:'listen'}]);
  state.lessonWork[3]={heardPhrases:['un','deux']};
  view.innerHTML=api.html(lesson,state,{course:'fr',ui:'de'});
  assert.match(view.textContent,/Noch 3 von 4/);
  assert.deepEqual(starts(view),[{step:'listen',mode:'exercise'}]);
  state.lessonQuizBest[3]=80;state.lessonWork[3].grammarTopics={total:2,done:2};
  view.innerHTML=api.html(lesson,state,{course:'fr',ui:'de'});
  assert.match(view.textContent,/Noch 1 von 4/);
  assert.deepEqual(starts(view),[{step:'comprehension'}]);
});

test('a ready lesson check offers the check and the remaining task',()=>{
  const {api,view}=environment(),state=base();
  state.lessonQuizBest[3]=70;state.lessonWork[3]={comprehension:{done:true}};
  view.innerHTML=api.html(lesson,state,{course:'fr',ui:'de'});
  assert.match(view.textContent,/Lektionscheck bereit · 2 Aufgaben noch offen/);
  assert.deepEqual(starts(view),[{step:'check'},{step:'listen'}]);
});

test('a passed lesson check offers Finale and, once unlocked, the Arcade',()=>{
  const {w,api,view}=environment('fr'),state=base();
  state.lessonMasteryBest[3]=85;
  view.innerHTML=api.html(lesson,state,{course:'de',ui:'fr'});
  assert.match(view.textContent,/Bilan réussi/);
  assert.deepEqual(starts(view),[{step:'hard'}]);
  assert(view.querySelector('.lesson-shortcut.is-arcade').disabled);
  w.A1_GAME_HARD={arcadeUnlocked:()=>true};
  view.innerHTML=api.html(lesson,state,{course:'de',ui:'fr'});
  assert.deepEqual(starts(view),[{step:'hard'},{step:'hard',arcade:true}]);
  let opened=null;api.wire(view,(id,start)=>{opened=JSON.parse(JSON.stringify([id,start]));});
  view.querySelector('.is-arcade').click();
  assert.deepEqual(opened,[3,{step:'hard',arcade:true}]);
});

test('course overviews load the shortcuts and pass the start step to the lesson page',()=>{
  for(const course of ['francais','francais-a2','deutsch']){
    const index=fs.readFileSync(course+'/index.html','utf8'),app=fs.readFileSync(course+'/app.js','utf8'),flow=fs.readFileSync(course+'/lesson-flow.js','utf8');
    assert.match(index,/shared\/lesson-shortcuts\.js/,course);
    assert.match(fs.readFileSync(course+'/service-worker.js','utf8'),/shared\/lesson-shortcuts\.js/,course);
    assert.match(app,/A1LessonShortcuts\?\.wire\(view/,course);
    assert.match(app,/resume:true,startAt,/,course);
    assert.match(flow,/opts\.startAt/,course);
  }
});
