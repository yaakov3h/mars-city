// Move the existing controls into a disclosure, retaining their own behavior and state.
export function mountCityDrawer(world:HTMLElement,info:HTMLButtonElement,preview:HTMLButtonElement,places:readonly [HTMLButtonElement,string,string][],reduced:()=>boolean){
 const drawer=document.createElement('div');drawer.className='city-drawer';
 const toggle=document.createElement('button');toggle.type='button';toggle.className='city-drawer-toggle';toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls','city-drawer-panel');
 toggle.innerHTML='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 10h18m-12 5h6" stroke-linecap="round"/></svg>';
 const panel=document.createElement('div');panel.className='city-drawer-panel';panel.id='city-drawer-panel';panel.hidden=true;panel.inert=true;panel.setAttribute('role','group');
 const placeGrid=document.createElement('div');placeGrid.className='city-drawer-grid';
 const labels=places.map(([button,he,en])=>{
  button.classList.add('city-drawer-place');const label=document.createElement('span');label.setAttribute('aria-hidden','true');button.append(label);placeGrid.append(button);return {label,he,en};
 });
 panel.append(placeGrid,info,preview);drawer.append(toggle,panel);world.append(drawer);
 let open=false,motion:Animation|undefined;
 function show(next:boolean,restore=false,instant=false){
  if(next===open)return;open=next;toggle.setAttribute('aria-expanded',String(open));
  if(restore)toggle.focus({preventScroll:true});
  const live=motion?getComputedStyle(panel):null;
  const from=live?{opacity:live.opacity,transform:live.transform}:open?{opacity:0,transform:'translateY(-5px)'}:{opacity:1,transform:'none'};
  motion?.cancel();motion=undefined;
  panel.inert=!open;
  if(open)panel.hidden=false;
  if(instant||reduced()||matchMedia('(prefers-reduced-motion: reduce)').matches||typeof panel.animate!=='function'){panel.hidden=!open;return;}
  const animate=motion=panel.animate([from,open?{opacity:1,transform:'none'}:{opacity:0,transform:'translateY(-5px)'}],{duration:open?150:115,easing:open?'ease-out':'ease-in'});
  animate.onfinish=()=>{if(motion===animate){panel.hidden=!open;motion=undefined;}};
 }
 toggle.onclick=()=>show(!open);
 placeGrid.addEventListener('click',e=>{if((e.target as Element).closest('button'))show(false,true);});
 document.addEventListener('pointerdown',e=>{if(open&&!drawer.contains(e.target as Node))show(false,panel.contains(document.activeElement));},{capture:true});
 drawer.addEventListener('keydown',e=>{if(e.key==='Escape'&&open){e.preventDefault();show(false,true);}});
 drawer.addEventListener('focusout',e=>{if(e.relatedTarget&&!drawer.contains(e.relatedTarget as Node))show(false);});
 function localize(){const he=document.documentElement.lang!=='en';drawer.dir=he?'rtl':'ltr';const label=he?'כלי העיר':'City tools';toggle.setAttribute('aria-label',label);panel.setAttribute('aria-label',label);for(const l of labels)l.label.textContent=he?l.he:l.en;}
 new MutationObserver(localize).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});localize();
 function followScene(){
  const blocked=world.style.display==='none'||['rug-floor-active','review-active','ug-active','mosaic-active'].some(c=>world.classList.contains(c));
  if(blocked&&open)show(false,false,true);drawer.hidden=blocked;
 }
 new MutationObserver(followScene).observe(world,{attributes:true,attributeFilter:['class','style']});followScene();
}
