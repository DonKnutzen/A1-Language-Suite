/* A floating mini player. While a page is read aloud and its own controls have been
   scrolled out of view, Pause/Resume and Stop stay reachable at the bottom of the screen.
   One reader owns the dock at a time: whoever reports active playback last. */
(() => {
  'use strict';
  const doc=document;
  let box=null,current=null,observer=null,anchorVisible=true;
  function build(){
    if(box?.isConnected)return box;
    box=doc.createElement('div');box.className='a1-audio-dock';box.hidden=true;box.setAttribute('role','region');
    box.innerHTML='<span class="a1-audio-dock-label"><span class="a1-audio-dock-wave" aria-hidden="true"><i></i><i></i><i></i></span><span data-dock-label></span></span><button type="button" class="a1-audio-dock-toggle" data-dock-toggle></button><button type="button" class="a1-audio-dock-stop" data-dock-stop></button>';
    box.querySelector('[data-dock-toggle]').addEventListener('click',()=>current?.options.onToggle?.());
    box.querySelector('[data-dock-stop]').addEventListener('click',()=>current?.options.onStop?.());
    doc.body.append(box);return box;
  }
  function watch(anchor){
    observer?.disconnect();observer=null;
    // Without IntersectionObserver the dock simply stays visible during playback.
    if(!anchor||typeof window.IntersectionObserver!=='function'){anchorVisible=false;return;}
    anchorVisible=true;
    // The sticky top bar and the bottom navigation cover part of the viewport.
    observer=new window.IntersectionObserver(entries=>{for(const entry of entries)anchorVisible=entry.isIntersecting;render();},{rootMargin:'-76px 0px -84px 0px'});
    observer.observe(anchor);
  }
  function render(){
    if(!current){if(box)box.hidden=true;return;}
    const {options,state}=current,el=build(),anchor=options.anchor;
    // A disconnected anchor while audio is still active: keep the dock so the audio can be stopped.
    el.hidden=!state.active||(!!anchor?.isConnected&&anchorVisible);
    const label=state.label||options.label||'';
    el.setAttribute('aria-label',label);
    el.classList.toggle('is-playing',!!state.playing);
    el.querySelector('[data-dock-label]').textContent=label;
    const toggle=el.querySelector('[data-dock-toggle]'),stop=el.querySelector('[data-dock-stop]');
    const toggleText=state.playing?options.pause:options.resume;
    if(toggle.textContent!==toggleText)toggle.textContent=toggleText;
    toggle.setAttribute('aria-pressed',String(!!state.playing));
    if(stop.textContent!==options.stop)stop.textContent=options.stop;
  }
  function attach(options){
    const handle={options:{pause:'Ⅱ Pause',resume:'▶',stop:'■',...options},state:{active:false,playing:false,label:''}};
    handle.update=(next={})=>{
      const state={...handle.state,...next};
      const changed=state.active!==handle.state.active||state.playing!==handle.state.playing||state.label!==handle.state.label;
      handle.state=state;
      if(state.active){
        if(current!==handle){current=handle;watch(handle.options.anchor);render();}
        else if(changed)render();
      }else if(current===handle){current=null;watch(null);render();}
    };
    handle.detach=()=>{handle.state={...handle.state,active:false,playing:false};if(current===handle){current=null;watch(null);render();}};
    return handle;
  }
  window.A1AudioDock={attach,element:()=>box,current:()=>current};
})();
