import * as THREE from 'three';
import {Text} from 'troika-three-text';
import type {World} from './world';
type Part=(g:THREE.BufferGeometry,m:THREE.Material,x?:number,y?:number,z?:number)=>THREE.Mesh;
export const MISTAKES_ID='b-mistakes-20261208';
export const MISTAKES_PLOT=Object.freeze({q:-1,r:-2});
export const MISTAKES_NAME='בניין הטעויות';
const C=Object.freeze({padRadius:8.3,padTop:.5});
const matCache=new Map<string,THREE.MeshStandardMaterial>();
const enamel=(c:string,e=.12)=>{const k=c+e;let m=matCache.get(k);if(!m){m=new THREE.MeshStandardMaterial({color:c,roughness:.38,metalness:.22,emissive:new THREE.Color(c),emissiveIntensity:e});matCache.set(k,m)}return m};
const matte=(c:string,r=.8)=>{const k='m'+c+r;let m=matCache.get(k);if(!m){m=new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:.05});matCache.set(k,m)}return m};
const copper=(e=.2)=>enamel('#f0b074',e);
const glow=(c:string)=>new THREE.MeshBasicMaterial({color:c});
const stone=()=>matte('#bca07b',.9);
function signText(text:string,size:number,color='#e8d9c0'){
 const t=new Text();t.text=text;t.direction='rtl';t.font=import.meta.env.BASE_URL+'fonts/sign-hebrew.ttf';t.fontSize=size;
 t.anchorX='center';t.anchorY='middle';t.color=color;t.userData.noMerge=true;t.userData.wallSign=true;t.sync();return t;
}
function pad(part:Part,group:THREE.Group,ea:number,name:string,signColor='#e8d9c0'){
 const P=C.padTop,ex=Math.cos(ea),ez=Math.sin(ea);
 part(new THREE.CylinderGeometry(C.padRadius,C.padRadius+.15,P,6),stone(),0,P/2);
 const strip=part(new THREE.BoxGeometry(.5,.07,3.4),glow('#4fd8be'),ex*(C.padRadius-.5),P+.04,ez*(C.padRadius-.5));
 strip.rotation.y=-ea;strip.userData.noSignature=true;
 for(let k=0;k<4;k++)part(new THREE.BoxGeometry(.6,.06,.5),glow('#ffd166'),ex*(7.6-k*1.05),P+.03,ez*(7.6-k*1.05)).rotation.y=-ea;
 const px=ex*5.6,pz=ez*5.6;
 part(new THREE.BoxGeometry(.12,1.5,.12),copper(.15),px,P+.75,pz);
 part(new THREE.BoxGeometry(.1,.62,2.8),copper(.22),px,P+1.55,pz).rotation.y=-ea;
 part(new THREE.BoxGeometry(.07,.5,2.64),matte('#3a2c1c'),px-ex*.04,P+1.55,pz-ez*.04).rotation.y=-ea;
 const sign=signText(name,.2,signColor);sign.position.set(px-ex*.09,P+1.55,pz-ez*.09);sign.rotation.y=Math.atan2(ex,ez);group.add(sign);
}
function focus(group:THREE.Group,x:number,y:number,z:number,w:number,h:number,d:number){
 const anchor=new THREE.Group();anchor.position.set(x,y,z);(anchor as any).toJSON=()=>({});group.add(anchor);
 const vol=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({visible:false}));
 vol.visible=false;vol.userData.noMerge=true;anchor.add(vol);
 group.traverse(o=>{if((o as THREE.Mesh).isMesh&&o!==vol)o.userData.focusAnchor=anchor});
}
function driver(world:World,group:THREE.Group,fn:(t:number)=>void){
 const d=new THREE.Object3D();d.userData.dreamTick=fn;group.add(d);world.animated.push(d);
}
function tinyCat(part:Part,parent:THREE.Object3D,color:string,scale=1){
 const fur=enamel(color,.1);
 const cg=(g:THREE.BufferGeometry,m:THREE.Material,x=0,y=0,z=0)=>{const mm=part(g,m,x,y,z);mm.userData.noMerge=true;parent.add(mm);return mm};
 const body=cg(new THREE.SphereGeometry(.2*scale,10,8),fur,0,.18*scale,0);body.scale.set(1,1.15,.9);
 cg(new THREE.SphereGeometry(.14*scale,10,8),fur,0,.42*scale,.06*scale);
 for(const s of [-1,1])cg(new THREE.ConeGeometry(.05*scale,.11*scale,4),fur,s*.08*scale,.55*scale,.06*scale);
 for(const s of [-1,1])cg(new THREE.SphereGeometry(.02*scale,6,4),glow('#2a2410'),s*.055*scale,.44*scale,.17*scale);
 const tail=cg(new THREE.CylinderGeometry(.03*scale,.045*scale,.34*scale,5),fur,-.18*scale,.2*scale,-.1*scale);
 tail.rotation.z=.7;tail.rotation.x=-.4;
}
export function mistakesBuilding(part:Part,group:THREE.Group,world:World){
 const P=C.padTop;
 pad(part,group,Math.PI/2,MISTAKES_NAME,'#ffe9a8');
 const body=new THREE.Group();body.rotation.z=.022;group.add(body);
 const add=(g:THREE.BufferGeometry,m:THREE.Material,x=0,y=0,z=0,to:THREE.Object3D=body)=>{const mesh=part(g,m,x,y,z);to.add(mesh);return mesh};
 const pivot=(x:number,y:number,z:number,to:THREE.Object3D=body)=>{const g=new THREE.Group();g.position.set(x,y,z);g.userData.phase=0;to.add(g);return g};
 const bigCat=(x:number,y:number,z:number,color:string,scale:number,to:THREE.Object3D=body)=>{const g=new THREE.Group();g.position.set(x,y,z);g.userData.phase=0;to.add(g);tinyCat(part,g,color,scale);for(const c of g.children)c.userData.noMerge=true;return g};
 const label=(t:string,size:number,x:number,y:number,z:number,color='#ffffff',to:THREE.Object3D=group,ry=0)=>{const s=signText(t,size,color);s.position.set(x,y,z);s.rotation.y=ry;to.add(s);return s};
 // a little sign board with a name line and a caption line, mounted flat on a facade facing +z
 const board=(to:THREE.Object3D,w:number,y:number,z:number,name:string,caption:string,nameSize:number,capSize:number)=>{
  add(new THREE.BoxGeometry(w,1.14,.1),matte('#3a2c1c',.85),0,y,z,to);
  label(name,nameSize,0,y+.26,z+.09,'#ffe9a8',to);
  if(caption)label(caption,capSize,0,y-.26,z+.09,'#e8d9c0',to);
 };
 add(new THREE.BoxGeometry(5.8,.5,5.8),stone(),0,P+.25);
 const base=P+.5,FH=3.2;
 // five storeys, each brighter and a little more off-kilter than the one below
 const floors=[
  {w:4.6,c:enamel('#ffd93b',.18),win:'#fff7d0',ox:0,oz:0,tz:.04,tx:0},
  {w:4.4,c:enamel('#3fd3b8',.2),win:'#d0fff4',ox:.45,oz:-.25,tz:-.055,tx:.025},
  {w:4.2,c:enamel('#f2994a',.18),win:'#ffe4c8',ox:-.38,oz:.3,tz:.065,tx:-.03},
  {w:4.0,c:enamel('#e87bb0',.2),win:'#ffd8ec',ox:.32,oz:-.22,tz:-.05,tx:.025},
  {w:3.8,c:matte('#c9c4bb',.85),win:'#e8e4da',ox:-.26,oz:.18,tz:.055,tx:-.02},
 ];
 const drums:THREE.Group[]=[];let cx=0,cz=0;
 floors.forEach((f,i)=>{
  cx+=f.ox;cz+=f.oz;
  const drum=new THREE.Group();drum.position.set(cx,base+i*FH,cz);drum.rotation.set(f.tx,0,f.tz);drum.userData.phase=0;body.add(drum);drums.push(drum);
  add(new THREE.BoxGeometry(f.w,FH,f.w),f.c,0,FH/2,0,drum);
  add(new THREE.BoxGeometry(f.w+.35,.3,f.w+.35),enamel('#f3e2c0',.08),0,FH,0,drum);
  for(const s of [-1,1]){const w=add(new THREE.BoxGeometry(.9,1.3,.1),glow(f.win),s*1.25,FH*.62,f.w/2+.02,drum);w.userData.noSignature=true;}
 });
 // door on the side face of the ground floor
 add(new THREE.BoxGeometry(.14,1.9,1.2),matte('#4a3826',.8),-floors[0].w/2-.02,base+.95,0,body);
 add(new THREE.BoxGeometry(.1,2.1,1.45),copper(.18),-floors[0].w/2-.01,base+1.05,0,body);
 // ---- floor 1: the sticky note (the glue that failed) ----
 {
  const d=drums[0],w=floors[0].w;
  for(const [nx,ry] of [[-1.8,-.12],[0,.08],[1.8,.14]] as const){const n=add(new THREE.BoxGeometry(1.1,1.1,.06),enamel('#ffdf3e',.22),nx,FH*.85,w/2+.06,d);n.rotation.z=ry;n.userData.noSignature=true;}
  board(d,3.6,.62,w/2+.1,'פוסט-איט','הדבק שנכשל',.42,.3);
 }
 const peel=pivot(drums[0].position.x+1.8,base+FH*.85+.55,drums[0].position.z+floors[0].w/2+.1,body);
 {const n=add(new THREE.BoxGeometry(1.1,1.1,.06),enamel('#ffdf3e',.22),0,-.55,0,peel);n.userData.noSignature=true;}
 // the glue pot that did not hold, tipped over by the wall
 add(new THREE.CylinderGeometry(.3,.33,.6,10),enamel('#f5f2e8',.15),3.2,P+.8,2.7,body).rotation.z=1.35;
 add(new THREE.CylinderGeometry(.55,.62,.06,12),enamel('#fdfbf3',.3),3.6,P+.53,3.1,body);
 // ---- floor 2: penicillin (the forgotten mould), on a side ledge ----
 {
  const d=drums[1],w=floors[1].w;
  const ledge=new THREE.Group();ledge.position.set(-w/2-.55,1.1,0);ledge.userData.phase=0;d.add(ledge);
  add(new THREE.BoxGeometry(1.1,.16,2.4),copper(.15),0,0,0,ledge);
  add(new THREE.CylinderGeometry(.78,.8,.16,14),enamel('#bfe8e0',.22),0,.16,0,ledge);
  for(const [sx,sz,sr] of [[-.3,.2,.16],[.18,-.12,.2],[.32,.22,.13],[-.08,-.3,.17],[.05,.05,.11]] as const){const m=add(new THREE.SphereGeometry(sr,8,6),matte(sr>.15?'#3fae8c':'#57c48f',.95),sx,.26,sz,ledge);m.scale.y=.45;m.userData.noMerge=true;}
  add(new THREE.CylinderGeometry(.4,.42,.12,10),enamel('#bfe8e0',.22),0,.1,.95,ledge).rotation.x=.55;
  board(d,3.4,.62,w/2+.1,'פניצילין','עובש שנשכח',.42,.3);
 }
 // ---- floor 3: chocolate chips (the cookie that did not go as planned) ----
 {
  const d=drums[2],w=floors[2].w;
  const cookie=new THREE.Group();cookie.position.set(1.4,2,w/2+.3);cookie.rotation.x=1.18;cookie.userData.phase=0;d.add(cookie);
  add(new THREE.CylinderGeometry(.95,.95,.2,16),matte('#c98d4f',.7),0,0,0,cookie);
  for(const [px,pz] of [[-.4,-.3],[.1,-.5],[.45,-.15],[-.15,.1],[.35,.4],[-.5,.35],[0,.62]] as const){const c=add(new THREE.BoxGeometry(.17,.1,.17),matte('#3a2412',.9),px,.12,pz,cookie);c.userData.noMerge=true;}
  const bowl=add(new THREE.SphereGeometry(.65,12,8,0,Math.PI*2,0,Math.PI/2),matte('#8a5a3a',.8),-1.5,1.55,w/2+.45,d);bowl.rotation.x=2.5;bowl.userData.noMerge=true;
  for(const [px,pz] of [[-1.9,.3],[-1.6,.7],[.4,.75]] as const)add(new THREE.BoxGeometry(.15,.08,.15),matte('#3a2412',.9),px,.16,w/2+.35+pz*.2,d);
  board(d,3.8,.62,w/2+.1,'שבבי שוקולד','עוגייה שלא יצאה כמתוכנן',.4,.24);
 }
 // ---- floor 4: no connection to anything, just a duck ----
 const duck=new THREE.Group();duck.position.set(drums[3].position.x+1.1,base+3*FH+.25,drums[3].position.z+floors[3].w/2+.55);duck.userData.phase=0;body.add(duck);
 {
  const yellow=enamel('#ffd93b',.25);
  const bd=add(new THREE.SphereGeometry(.62,12,10),yellow,0,.55,0,duck);bd.scale.set(1.15,.85,.9);
  add(new THREE.SphereGeometry(.34,10,8),yellow,0,1.25,.42,duck);
  const beak=add(new THREE.ConeGeometry(.14,.3,6),enamel('#f2994a',.2),0,1.22,.78,duck);beak.rotation.x=Math.PI/2;
  for(const s of [-1,1])add(new THREE.SphereGeometry(.05,6,4),glow('#2a2410'),s*.13,1.34,.66,duck);
  for(const c of duck.children)c.userData.noMerge=true;
 }
 {
  const d=drums[3],w=floors[3].w;
  board(d,3.9,.62,w/2+.1,'קומה בלי שום קשר','ברווז. למה לא.',.38,.3);
 }
 // ---- floor 5: kept empty, with the joke sign ----
 {
  const d=drums[4],w=floors[4].w;
  for(const s of [-1,1]){
   add(new THREE.BoxGeometry(w+.35,.3,.12),matte('#b8b2a6',.9),0,FH+.3,s*(w+.35)/2,d);
   add(new THREE.BoxGeometry(.12,.3,w+.35),matte('#b8b2a6',.9),s*(w+.35)/2,FH+.3,0,d);
  }
  board(d,3.7,.72,w/2+.1,'הטעות שלנו','כאן היה אמור להיות משהו',.44,.26);
 }
 // ---- scaffolding on the roof: a spot reserved for future mistakes ----
 const roofY=base+5*FH+.15,sx=drums[4].position.x,sz=drums[4].position.z;
 const scaf=new THREE.Group();scaf.position.set(sx,roofY,sz);scaf.rotation.z=-.03;scaf.userData.phase=0;body.add(scaf);
 const pole=matte('#98a2ae',.55),plank=enamel('#c9a06a',.08);
 for(const px of [-1.5,1.5])for(const pz of [-1.5,1.5])add(new THREE.CylinderGeometry(.06,.06,3.8,6),pole,px,1.9,pz,scaf);
 add(new THREE.BoxGeometry(3.3,.12,.8),plank,0,1.35,1.5,scaf);
 add(new THREE.BoxGeometry(3.3,.12,.8),plank,0,2.7,-1.5,scaf);
 for(const s of [-1,1]){const br=add(new THREE.CylinderGeometry(.04,.04,4.6,5),pole,s*.75,1.9,-1.5,scaf);br.rotation.z=s*.75;}
 // the scaffold board with its sign
 add(new THREE.BoxGeometry(4.4,.78,.08),matte('#3a2c1c',.85),0,2.3,1.56,scaf);
 label('מקום שמור לטעויות עתידיות',.24,0,2.3,1.62,'#ffe9a8',scaf);
 // a sticky note as a flag on top
 add(new THREE.CylinderGeometry(.045,.045,1,6),pole,1.5,4.3,1.5,scaf);
 const flag=pivot(sx+1.5,roofY+4.75,sz+1.5,body);
 {const f=add(new THREE.BoxGeometry(.6,.6,.05),enamel('#ffdf3e',.22),.32,0,0,flag);f.userData.noSignature=true;}
 const catA=bigCat(4.3,P+.5,3.5,'#e8a34d',4,body);
 const catB=bigCat(sx-.9,roofY+1.41,sz+1.1,'#7a7f8a',3.2,body);
 driver(world,group,t=>{
  peel.rotation.x=.2+Math.sin(t*1.7)*.4;
  flag.rotation.y=Math.sin(t*2.1)*.4;flag.rotation.z=Math.sin(t*1.3)*.14;
  duck.rotation.y=Math.sin(t*.4)*.25;
  catA.rotation.y=Math.sin(t*.5)*.4;catB.rotation.y=Math.sin(t*.65)*.45;
 });
 group.traverse(o=>{const m=(o as THREE.Mesh).material as THREE.Material|undefined;if(m)m.userData.preserveRealismSurface=true});
 focus(group,0,11,0,16,26,16);
}
