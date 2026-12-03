const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path'),{JSDOM}=require('jsdom');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');

async function page({rows,pages=1,native='de-DE',ui='de'}){
  const per=Math.ceil(rows.length/pages);
  const html=`<!doctype html><html lang="de"><body><div id="view"><section class="lesson-core-phrases"><h3>Hörbeispiele</h3><div class="lesson-audio-rows">${rows.map(([t,n],i)=>`<div class="phrase-row lesson-core-phrase" data-core-row="${i}" ${Math.floor(i/per)?'hidden':''}><div><strong>${t}</strong><small>${n}</small></div><button class="speak-btn">🔊</button></div>`).join('')}</div>${pages>1?'<div class="lesson-audio-pager"><button class="lesson-audio-switch" id="switchAudioPage">→</button></div>':''}</section></div><script src="../shared/vocab-play-all.js" data-target="es-ES" data-native="${native}" data-ui="${ui}"></script></body></html>`;
  const dom=new JSDOM(html,{url:'https://example.org/spanisch/',runScripts:'outside-only',pretendToBeVisual:true}),w=dom.window,spoken=[];
  w.SpeechSynthesisUtterance=class{constructor(t){this.text=t;}};
  w.speechSynthesis={speak(){},cancel(){},getVoices:()=>[]};
  w.A1Voice={select:()=>null,cancel(){},speak(){},playUtterance(u){spoken.push(u);}};
  let page=0;w.document.getElementById('switchAudioPage')?.addEventListener('click',()=>{w.A1Voice.cancel();page++;w.document.querySelectorAll('[data-core-row]').forEach(r=>r.hidden=Math.floor(Number(r.dataset.coreRow)/per)!==page);});
  w.eval(read('shared/vocab-play-all.js'));
  await new Promise(r=>setTimeout(r,20));
  const finish=async()=>{const u=spoken[spoken.length-1];u.onend();await new Promise(r=>setTimeout(r,800));};
  return {w,spoken,finish,doc:w.document};
}

test('every phrase is read target, translation, target, then the next one follows',async()=>{
  const {doc,spoken,finish}=await page({rows:[['¡Hola!','Hallo!'],['Adiós.','Tschüss.']]});
  const heard=[];doc.querySelector('.lesson-core-phrases').addEventListener('a1:phrase-heard',e=>heard.push(e.detail.index));
  doc.querySelector('[data-vocab-play]').click();
  for(let i=0;i<5;i++)await finish();
  assert.deepEqual(spoken.map(u=>[u.lang,u.text]),[['es-ES','¡Hola!'],['de-DE','Hallo!'],['es-ES','¡Hola!'],['es-ES','Adiós.'],['de-DE','Tschüss.'],['es-ES','Adiós.']]);
  await finish();
  assert.deepEqual(heard,[0,1]);
  assert.equal(doc.querySelector('[data-vocab-play]').textContent,'▶ Alle Vokabeln anhören');
});

test('pause keeps the place, the tempo slider changes the rate and later pages follow',async()=>{
  const {w,doc,spoken,finish}=await page({rows:[['uno','eins'],['dos','zwei']],pages:2});
  const play=doc.querySelector('[data-vocab-play]');
  play.click();assert.equal(play.textContent,'Ⅱ Pause');
  play.click();assert.equal(play.textContent,'▶ Fortsetzen');
  const before=spoken.length;await new Promise(r=>setTimeout(r,500));assert.equal(spoken.length,before);
  const range=doc.querySelector('[data-vocab-speed]');range.value='1.5';range.dispatchEvent(new w.Event('change'));
  play.click();assert.equal(spoken.at(-1).text,'uno');assert.ok(spoken.at(-1).rate>1.2);
  for(let i=0;i<3;i++)await finish();
  assert.equal(spoken.at(-1).text,'dos','continues on the next page');
  assert.equal(doc.querySelector('[data-core-row="1"]').hidden,false);
});

test('courses without a shared lesson guide load the vocabulary player',()=>{
  for(const course of ['anglais','englisch','spanisch','griechisch']){
    const html=read(course+'/index.html'),sw=read(course+'/service-worker.js');
    const src=/<script src="(\.\.\/shared\/vocab-play-all\.js\?v=[^"]+)"/.exec(html)?.[1];
    assert.ok(src,course);assert.ok(sw.includes(src),course+' caches the player');
    assert.ok(html.includes('../shared/audio-dock.js'),course+' has the floating controls');
  }
});
