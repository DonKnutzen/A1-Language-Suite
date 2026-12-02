/* "Learnt at a glance" for B1: the short rules are taken directly from each lesson's two
   grammar topics (same wording as in the lesson, in the course's explanation language),
   plus two examples. Nothing is invented here, so the sheet never goes beyond the lesson. */
(() => {
  'use strict';
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const inline=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/`(.+?)`/g,'<i lang="en">$1</i>').replace(/~~(.+?)~~/g,'<s>$1</s>');
  // **bold**, `example`, ~~wrong~~; "• " rows become a list, blank lines separate paragraphs
  function ruleHtml(rule){
    return String(rule||'').split(/\n{2,}/).map(block=>{
      const lines=block.split('\n').filter(Boolean),items=lines.filter(x=>/^•\s*/.test(x)),text=lines.filter(x=>!/^•\s*/.test(x));
      return (text.length?`<p>${text.map(inline).join('<br>')}</p>`:'')+(items.length?`<ul class="rx-points">${items.map(x=>`<li>${inline(x.replace(/^•\s*/,''))}</li>`).join('')}</ul>`:'');
    }).join('');
  }
  const out={};
  for(const l of window.EN_A1_DATA?.lessons||[])out[l.id]=(l.topics||[]).map(t=>({t:esc(t.title),html:ruleHtml(t.rule),ex:(t.examples||[]).slice(0,2).map(([a,b])=>[esc(a),esc(b)])}));
  window.EN_B1_RECAP=out;
})();
