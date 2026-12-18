/* „Gelerntes auf einen Blick“: a compact cheat sheet of the completed lessons.
   Rules come from each course's recap-content.js, words from A1_VOCABULARY_CONTENT,
   key sentences from the lesson data. Read-only: progress is never changed here. */
(() => {
  'use strict';
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const fold=s=>String(s??'').replace(/<[^>]+>/g,' ').toLocaleLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ß/g,'ss').replace(/[’']/g,"'");
  const TAB_KEY='a1suite.recapTab';
  const UI={
    de:{title:'Gelerntes auf einen Blick',sub:n=>`${n} abgeschlossene Lektion${n===1?'':'en'} · Regeln, Wörter und Sätze zum schnellen Auffrischen.`,
      back:'← Start',rules:'Regeln',words:'Vokabeln',phrases:'Sätze',search:'Suchen, z. B. „avoir“ oder „Uhr“',
      none:'Keine Treffer.',empty:'Noch keine abgeschlossene Lektion. Sobald du eine Lektion beendest, erscheint sie hier.',
      noRules:'Keine eigene Regel – siehe Vokabeln und Sätze.',listen:'Anhören',lesson:'Lektion',current:'aktuell',
      lessonSub:id=>`Alles aus Lektion ${id} auf einen Blick – frisch dein Wissen vor dem Lektions-Check auf.`,
      toCheck:'← Zum Lektions-Check',checkBtn:'📋 Lektion auf einen Blick auffrischen'},
    fr:{title:'L’essentiel en un coup d’œil',sub:n=>`${n} leçon${n===1?'':'s'} terminée${n===1?'':'s'} · règles, mots et phrases à réviser vite.`,
      back:'← Accueil',rules:'Règles',words:'Vocabulaire',phrases:'Phrases',search:'Chercher, p. ex. « haben » ou « heure »',
      none:'Aucun résultat.',empty:'Aucune leçon terminée pour l’instant. Chaque leçon terminée apparaîtra ici.',
      noRules:'Pas de règle propre – voir vocabulaire et phrases.',listen:'Écouter',lesson:'Leçon',current:'en cours',
      lessonSub:id=>`Toute la leçon ${id} en un coup d’œil – révise avant le test de leçon.`,
      toCheck:'← Retour au test de leçon',checkBtn:'📋 Revoir la leçon en un coup d’œil'}
    ,en:{title:'What you’ve learned at a glance',sub:n=>`${n} completed lesson${n===1?'':'s'} · rules, words and sentences for a quick refresher.`,
      back:'← Home',rules:'Rules',words:'Vocabulary',phrases:'Sentences',search:'Search words, rules or sentences',
      none:'No matches.',empty:'No completed lesson yet. Each lesson you finish will appear here.',
      noRules:'No separate rule – see vocabulary and sentences.',listen:'Listen',lesson:'Lesson',current:'current',
      lessonSub:id=>`Everything from lesson ${id} at a glance – refresh your knowledge before the lesson check.`,
      toCheck:'← Back to lesson check',checkBtn:'📋 Review this lesson at a glance'}
  };
  const clean=s=>String(s??'').replace(/\|/g,'').trim();
  function words(course,id){
    const field={fr:'frLessons','fr-a2':'frA2Lessons',de:'deLessons'}[course];
    return (window.A1_VOCABULARY_CONTENT||[]).filter(v=>(v[field]||[]).includes(id)).map(v=>course==='de'
      ?{t:clean(v.de),n:clean(v.fr),pl:v.dePlural?clean(v.dePlural):''}
      :{t:clean(v.fr),n:clean(v.de),pl:''});
  }
  // A first row starting with an empty cell (or th:1 on the rule) is the header; hl marks body rows.
  function table(rows,hl=[],th=false){
    const hasHead=th||rows[0][0]==='',body=hasHead?rows.slice(1):rows,marks=new Set(hl);
    const thead=hasHead?`<thead><tr>${rows[0].map(h=>`<th>${h}</th>`).join('')}</tr></thead>`:'';
    return `<div class="gx-table-wrap"><table class="gx-table rx-table">${thead}<tbody>${body.map((r,i)=>`<tr${marks.has(i)?' class="gx-hl"':''}>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }
  // Authored rule text with light markup (**bold**, `example`, ~~wrong~~, "• "/"- " lists, "a | b" tables)
  // becomes a recap rule; used by courses without a hand-written recap-content.js.
  function inline(t){return esc(t).replace(/\*\*([^*]+?)\*\*/g,'<b>$1</b>').replace(/`([^`]+?)`/g,'<i>$1</i>').replace(/~~([^~]+?)~~/g,'<s>$1</s>');}
  function textRule(title,text,examples=[]){
    let html='',list=[],rows=[];
    const flush=()=>{if(list.length)html+=`<ul>${list.map(x=>`<li>${inline(x)}</li>`).join('')}</ul>`;if(rows.length)html+=table(rows.map(r=>r.map(inline)),[],true);list=[];rows=[];};
    for(const raw of String(text??'').split('\n')){
      const line=raw.trim();if(!line){flush();continue;}
      const item=line.match(/^(?:•|-|\*)\s+(.*)$/);
      if(item){if(rows.length)flush();list.push(item[1]);continue;}
      if(line.includes(' | ')){if(list.length)flush();rows.push(line.split(' | ').map(x=>x.trim()));continue;}
      flush();if(/^[^:]{2,20}:$/.test(line))continue;html+=`<p>${inline(line)}</p>`;
    }
    flush();
    return {t:esc(title),html,ex:examples.map(([a,b])=>[esc(a),esc(b)])};
  }
  function ruleHtml(r){
    return `<article class="rx-rule" data-rx-text="${esc(fold([r.t,r.p,JSON.stringify(r.tab||''),JSON.stringify(r.ex||''),r.html||''].join(' ')))}">
      <h4>${r.t}</h4>${r.p?`<p>${r.p}</p>`:''}${r.html||''}${r.tab?table(r.tab,r.hl,r.th):''}
      ${(r.ex||[]).map(([a,b])=>`<p class="rx-ex"><span lang="x-target">${a}</span><small>${b}</small></p>`).join('')}
    </article>`;
  }
  function render(o){
    const T=UI[o.ui]||UI.de,doneSet=new Set(o.done||[]),only=o.only!=null;
    // Completed lessons plus the lesson in progress (first unfinished one), or one lesson only.
    const cur=o.current??o.lessons.find(l=>!doneSet.has(l.id))?.id;
    const done=only?o.lessons.filter(l=>l.id===o.only):o.lessons.filter(l=>doneSet.has(l.id)||l.id===cur);
    const doneCount=o.lessons.filter(l=>doneSet.has(l.id)).length;
    let tab='rules';try{tab=localStorage.getItem(TAB_KEY)||'rules';}catch{}
    if(!['rules','words','phrases'].includes(tab))tab='rules';
    const head=l=>only?'':`<h3 class="rx-lesson-head"><span class="rx-num">${l.id}</span><span>${esc(l.title)}</span>${!only&&!doneSet.has(l.id)?`<span class="pill rx-current">${T.current}</span>`:''}</h3>`;
    const sections={
      rules:done.map(l=>{const rs=(o.rules||{})[l.id]||[];return `<section class="rx-lesson" data-rx-lesson="${l.id}">${head(l)}${rs.length?`<div class="rx-rules">${rs.map(ruleHtml).join('')}</div>`:`<p class="rx-muted">${T.noRules}</p>`}</section>`;}).join(''),
      words:done.map(l=>{const ws=o.words?o.words(l):words(o.course,l.id);if(!ws.length)return '';return `<section class="rx-lesson" data-rx-lesson="${l.id}">${head(l)}<ul class="rx-list">${ws.map(w=>`<li data-rx-text="${esc(fold(w.t+' '+w.n+' '+w.pl))}"><button type="button" class="rx-row" data-rx-speak="${esc(w.t)}" aria-label="${T.listen}: ${esc(w.t)}"><span class="rx-t">${esc(w.t)}${w.pl?` <small>· ${esc(w.pl)}</small>`:''}</span><span class="rx-n">${esc(w.n)}</span></button></li>`).join('')}</ul></section>`;}).join(''),
      phrases:done.map(l=>{const ps=o.phrases?o.phrases(l):l.phrases||[];if(!ps.length)return '';return `<section class="rx-lesson" data-rx-lesson="${l.id}">${head(l)}<ul class="rx-list rx-list-phrases">${ps.map(([a,b])=>`<li data-rx-text="${esc(fold(a+' '+b))}"><button type="button" class="rx-row" data-rx-speak="${esc(a)}" aria-label="${T.listen}: ${esc(a)}"><span class="rx-t">${esc(a)}</span><span class="rx-n">${esc(b)}</span></button></li>`).join('')}</ul></section>`;}).join('')
    };
    o.view.innerHTML=`<div class="rx">
      <div class="between"><button class="tiny-btn" id="rxBack">${only?T.toCheck:T.back}</button><span class="pill">${only?`${T.lesson} ${o.only}`:`${doneCount} / ${o.lessons.length}`}</span></div>
      <header class="rx-header"><h2>${only?esc(done[0]?.title||T.title):T.title}</h2><p>${only?T.lessonSub(o.only):T.sub(doneCount)}</p></header>
      ${done.length?`<div class="rx-toolbar">
        <div class="rx-tabs" role="tablist">${['rules','words','phrases'].map(k=>`<button type="button" role="tab" class="rx-tab" data-rx-tab="${k}" aria-selected="${k===tab}">${T[k]}</button>`).join('')}</div>
        <input class="rx-search" type="search" placeholder="${esc((o.ui!=='en'&&o.searchHint)||T.search)}" aria-label="${esc((o.ui!=='en'&&o.searchHint)||T.search)}" autocomplete="off">
        ${only?'':`<nav class="rx-jump">${done.map(l=>`<button type="button" data-rx-jump="${l.id}" title="${T.lesson} ${l.id}">${l.id}</button>`).join('')}</nav>`}
      </div>
      ${Object.entries(sections).map(([k,html])=>`<div class="rx-pane" data-rx-pane="${k}"${k===tab?'':' hidden'}>${html}<p class="rx-muted rx-none" hidden>${T.none}</p></div>`).join('')}`
      :`<section class="card"><p>${T.empty}</p></section>`}
    </div>`;
    const root=o.view.querySelector('.rx');
    root.querySelector('#rxBack').onclick=o.onBack;
    const search=root.querySelector('.rx-search');
    const filter=()=>{
      const q=fold(search?.value||'').trim();
      root.querySelectorAll('.rx-pane').forEach(pane=>{
        let any=false;
        pane.querySelectorAll('.rx-lesson').forEach(sec=>{
          let hit=0;
          sec.querySelectorAll('[data-rx-text]').forEach(it=>{const ok=!q||it.dataset.rxText.includes(q);it.hidden=!ok;if(ok)hit++;});
          const show=!q||hit>0;sec.hidden=!show;if(show)any=true;
        });
        const none=pane.querySelector('.rx-none');if(none)none.hidden=any;
      });
    };
    search?.addEventListener('input',filter);
    root.querySelectorAll('[data-rx-tab]').forEach(b=>b.onclick=()=>{
      tab=b.dataset.rxTab;try{localStorage.setItem(TAB_KEY,tab);}catch{}
      root.querySelectorAll('[data-rx-tab]').forEach(x=>x.setAttribute('aria-selected',String(x===b)));
      root.querySelectorAll('[data-rx-pane]').forEach(p=>p.hidden=p.dataset.rxPane!==tab);
    });
    root.querySelectorAll('[data-rx-jump]').forEach(b=>b.onclick=()=>{
      const sec=root.querySelector(`[data-rx-pane="${tab}"] [data-rx-lesson="${b.dataset.rxJump}"]`);
      if(sec){const y=sec.getBoundingClientRect().top+scrollY-(root.querySelector('.rx-toolbar')?.offsetHeight||0)-12;scrollTo({top:y,behavior:'smooth'});}
    });
    root.querySelectorAll('[data-rx-speak]').forEach(b=>b.onclick=()=>o.speak?.(b.dataset.rxSpeak,true));
    if(only)scrollTo({top:0});
  }
  // Each course registers how it builds its recap options; the lesson flows use this to show
  // „Lektion auf einen Blick“ right before the lesson check.
  let source=null;
  function setSource(fn){source=typeof fn==='function'?fn:null;}
  function checkButtonHtml(id){
    if(!source)return '';
    let ui='de';try{ui=source().ui||'de';}catch{return '';}
    const T=UI[ui]||UI.de;
    return `<button type="button" class="secondary-btn rx-check-btn" data-rx-lesson-recap="${esc(id)}">${T.checkBtn}</button>`;
  }
  function renderLesson(id,{view,onBack}){
    if(!source)return false;
    render({...source(),view,only:Number(id),onBack});
    return true;
  }
  function wireCheck(view,onBack){
    view.querySelectorAll('[data-rx-lesson-recap]').forEach(b=>b.onclick=()=>renderLesson(b.dataset.rxLessonRecap,{view,onBack}));
  }
  window.A1RecapSheet={render,textRule,setSource,checkButtonHtml,renderLesson,wireCheck};
})();
