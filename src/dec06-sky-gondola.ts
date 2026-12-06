import * as THREE from 'three';
import {Text} from 'troika-three-text';
import type {World} from './world';
import {random} from './model';
type Part=(g:THREE.BufferGeometry,m:THREE.Material,x?:number,y?:number,z?:number)=>THREE.Mesh;
// The Sky Gondola: a cable-car monument that closes the long gap between the motif quarter and the Connection Gate.
// A tall copper lattice pylon carries two sagging cables: one sweeping east toward the Connection Gate, one sweeping
// west toward the motif quarter. Gondola cabins slide back and forth along both cables, each with a tiny cat passenger,
// string lights run along the cables, bunting dresses the pylon, and a glowing star beacon crowns the top. A small
// station booth with waiting cats sits on the pad. Fully above ground in permanent daylight.
export const SKY_GONDOLA_ID='b-sky-gondola-20261206';
export const SKY_GONDOLA_PLOT=Object.freeze({q:3,r:5});
export const SKY_GONDOLA_NAME='רכבל השמים';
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
// A tiny sitting cat (body, head, ears, tail) added into the given parent at the origin.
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
// One gondola cabin that hangs under a cable and carries a cat.
function gondola(part:Part,color:string,catColor:string){
 const cab=new THREE.Group();cab.userData.phase=0;
 const cg=(g:THREE.BufferGeometry,m:THREE.Material,x=0,y=0,z=0)=>{const mm=part(g,m,x,y,z);mm.userData.noMerge=true;cab.add(mm);return mm};
 cg(new THREE.CylinderGeometry(.045,.045,1.15,6),copper(.25),0,-.58,0);
 cg(new THREE.BoxGeometry(.5,.12,.2),copper(.25),0,-1.2,0);
 const body=cg(new THREE.BoxGeometry(1.05,.85,.8),enamel(color,.16),0,-1.75,0);
 body.geometry.translate(0,0,0);
 cg(new THREE.BoxGeometry(1.12,.16,.86),copper(.3),0,-1.28,0);
 cg(new THREE.CylinderGeometry(.44,.44,.3,12),matte('#8a5a34',.85),0,-2.28,0).scale.set(1.2,.5,1);
 for(const s of [-1,1])cg(new THREE.BoxGeometry(.07,.5,.06),copper(.2),s*.5,-1.75,.4);
 const win=cg(new THREE.BoxGeometry(.92,.4,.06),glow('#bfeeff'),0,-1.7,.38);win.userData.noSignature=true;
 tinyCat(part,cab,catColor,.9);
 cab.children.slice(-7).forEach(o=>{o.position.z+=.12;o.position.y-=1.95});
 return cab;
}
export function skyGondola(part:Part,group:THREE.Group,world:World){
 const P=C.padTop;
 const ea=-Math.PI/2;
 pad(part,group,ea,SKY_GONDOLA_NAME,'#ffe3a9');
 const body=new THREE.Group();group.add(body);
 const add=(g:THREE.BufferGeometry,m:THREE.Material,x=0,y=0,z=0,to:THREE.Object3D=body)=>{const mesh=part(g,m,x,y,z);to.add(mesh);return mesh};
 // One-step round plaza.
 add(new THREE.CylinderGeometry(6.6,6.9,.6,10),stone(),0,P+.3);
 add(new THREE.CylinderGeometry(5.6,5.9,.5,10),matte('#d7b98e',.85),0,P+.85);
 const deck=P+1.1;
 const cop=copper(.18),violet=enamel('#b48ae8',.18),teal=enamel('#5ec8c0',.16),cream=enamel('#f3e2c0',.1);
 // ---------- main lattice pylon ----------
 const PY=40;
 for(const [lx,lz] of [[-1.5,-1.5],[1.5,-1.5],[-1.5,1.5],[1.5,1.5]] as const){
  const leg=add(new THREE.CylinderGeometry(.16,.3,PY,8),cop,lx*.72,deck+PY/2,lz*.72);
  leg.rotation.z=lx>0?.035:-.035;leg.rotation.x=lz>0?-.035:.035;
 }
 for(let k=0;k<9;k++){
  const yy=deck+2.4+k*4.2,s=.72*(1-k*.055);
  const ring=add(new THREE.TorusGeometry(1.62*s,.07,6,4),k%2?violet:teal,0,yy,0);
  ring.rotation.x=Math.PI/2;ring.rotation.z=Math.PI/4;
  for(const rz of [0,Math.PI/2]){
   const brace=add(new THREE.BoxGeometry(.08,4.6,.08),cop,0,yy+2.1,0);
   brace.rotation.z=.5;brace.rotation.y=rz+k*.8;
  }
 }
 // Top wheel house with two bullwheels.
 add(new THREE.BoxGeometry(2.6,1.1,1.6),violet,0,deck+PY+.5,0);
 const wheels:THREE.Mesh[]=[];
 for(const s of [-1,1]){
  const w=add(new THREE.TorusGeometry(.78,.14,8,20),copper(.3),0,deck+PY+.5,s*.95);
  w.userData.noMerge=true;w.userData.phase=0;body.add(w);add(new THREE.CylinderGeometry(.1,.1,.3,6),copper(.35),0,deck+PY+.5,s*.95).rotation.x=Math.PI/2;wheels.push(w);
 }
 // ---------- cables ----------
 const topPt=new THREE.Vector3(0,deck+PY+.5,0);
 const eastPts=[topPt.clone(),new THREE.Vector3(3.6,deck+PY-7,1.2),new THREE.Vector3(6.6,deck+23,2.6),new THREE.Vector3(7.6,deck+21.5,3.1)];
 const westPts=[topPt.clone(),new THREE.Vector3(-3.2,deck+PY-6,-.8),new THREE.Vector3(-6.2,deck+25,-2.1),new THREE.Vector3(-7.1,deck+23.5,-2.5)];
 const eastCurve=new THREE.CatmullRomCurve3(eastPts),westCurve=new THREE.CatmullRomCurve3(westPts);
 add(new THREE.TubeGeometry(eastCurve,32,.075,6),matte('#4a3a2c',.6));
 add(new THREE.TubeGeometry(westCurve,32,.075,6),matte('#4a3a2c',.6));
 // String lights along both cables.
 for(const curve of [eastCurve,westCurve])for(let k=1;k<14;k++){
  const p=curve.getPoint(k/14);
  const l=add(new THREE.SphereGeometry(.09,6,4),glow(k%2?'#ffd166':'#4fd8be'),p.x,p.y-.22,p.z);
  l.userData.noSignature=true;
 }
 // ---------- secondary pylons at the cable ends ----------
 const pyl=(x:number,z:number,h:number)=>{
  add(new THREE.CylinderGeometry(.14,.24,h,8),cop,x,deck+h/2,z);
  add(new THREE.TorusGeometry(.5,.09,6,14),copper(.3),x,deck+h,z).rotation.y=Math.PI/2;
  add(new THREE.CylinderGeometry(.5,.62,.5,8),stone(),x,deck+.25,z);
 };
 pyl(7.6,3.1,21.2);pyl(-7.1,-2.5,23.2);
 // ---------- gondola cabins ----------
 type Cab={g:THREE.Group,curve:THREE.CatmullRomCurve3,off:number,dir:number};
 const cabs:Cab[]=[];
 const cabCols=['#e86a92','#5ec8c0','#f0b074','#b48ae8','#79c256','#e8a13d'];
 const catCols=['#8a5a34','#5a5a6e','#c98a5a','#3a3a44','#a97c50','#6e5540'];
 for(let i=0;i<4;i++){const g=gondola(part,cabCols[i],catCols[i]);body.add(g);cabs.push({g,curve:eastCurve,off:i*.24+.06,dir:1})}
 for(let i=0;i<2;i++){const g=gondola(part,cabCols[i+4],catCols[i+4]);body.add(g);cabs.push({g,curve:westCurve,off:i*.42+.16,dir:1})}
 // ---------- star beacon ----------
 const star=new THREE.Group();star.position.set(0,deck+PY+2.6,0);star.userData.phase=0;body.add(star);
 const sg=(g:THREE.BufferGeometry,m:THREE.Material,x=0,y=0,z=0)=>{const mm=part(g,m,x,y,z);mm.userData.noMerge=true;star.add(mm);return mm};
 const core=sg(new THREE.OctahedronGeometry(.62),glow('#ffe9a9'),0,.6,0);core.scale.set(1,1.6,1);
 for(let k=0;k<5;k++){const a=k*Math.PI*2/5;const ray=sg(new THREE.ConeGeometry(.16,.72,4),glow('#ffd166'),Math.cos(a)*.62,.5,Math.sin(a)*.62);ray.rotation.z=-Math.cos(a)*1.1;ray.rotation.x=Math.sin(a)*1.1}
 add(new THREE.CylinderGeometry(.07,.07,2.2,6),copper(.3),0,deck+PY+1.6,0);
 // ---------- bunting on the pylon ----------
 for(const yy of [deck+12,deck+24]){
  for(let k=0;k<10;k++){
   const a=k*Math.PI/5,r=1.9;
   const flag=add(new THREE.ConeGeometry(.2,.55,4),glow(k%2?'#e86a92':'#4fd8be'),Math.cos(a)*r,yy,Math.sin(a)*r);
   flag.rotation.x=Math.PI;flag.scale.z=.3;
  }
 }
 // ---------- station booth and waiting cats ----------
 const booth=new THREE.Group();booth.position.set(3.1,deck,-3.4);booth.rotation.y=.7;body.add(booth);
 const bg=(g:THREE.BufferGeometry,m:THREE.Material,x=0,y=0,z=0)=>{const mm=part(g,m,x,y,z);booth.add(mm);return mm};
 bg(new THREE.BoxGeometry(2.2,1.9,1.8),cream,0,.95,0);
 bg(new THREE.BoxGeometry(2.5,.18,2.1),copper(.25),0,2.0,0);
 const roof=bg(new THREE.ConeGeometry(1.9,1.0,4),violet,0,2.6,0);roof.rotation.y=Math.PI/4;
 bg(new THREE.BoxGeometry(1.1,.7,.08),matte('#3a2c1c'),0,1.1,.92);
 const boothSign=signText('כרטיסים',.16,'#ffd166');boothSign.position.set(0,1.75,.95);booth.add(boothSign);
 tinyCat(part,booth,'#5a5a6e',1.15);booth.children.slice(-7).forEach(o=>{o.position.x+=.55;o.position.y+=2.1;o.position.z-=.2});
 // Bench with two waiting cats.
 add(new THREE.BoxGeometry(1.9,.12,.55),matte('#8a5a34',.85),-2.9,deck+.75,-3.1);
 for(const s of [-1,1])add(new THREE.BoxGeometry(.12,.75,.5),matte('#8a5a34',.85),-2.9+s*.8,deck+.37,-3.1);
 const bench=new THREE.Group();bench.position.set(-2.9,deck+.82,-3.1);body.add(bench);
 tinyCat(part,bench,'#c98a5a',1.05);bench.children.slice(-7).forEach(o=>{o.position.x-=.42});
 tinyCat(part,bench,'#3a3a44',1.05);bench.children.slice(-7).forEach(o=>{o.position.x+=.42});
 // Direction arrows to the two ends of the link.
 const arrow=(txt:string,x:number,z:number,ry:number)=>{
  add(new THREE.CylinderGeometry(.05,.05,1.6,5),copper(.2),x,deck+.8,z);
  const board=add(new THREE.BoxGeometry(.08,.44,1.7),teal,x,deck+1.7,z);board.rotation.y=ry;
  const t=signText(txt,.15,'#eafffb');t.position.set(x,deck+1.7,z);t.rotation.y=ry+Math.PI/2;group.add(t);
 };
 arrow('לשער הקשר',5.2,.4,-.35);
 arrow('לרובע המוטיבים',-5.0,-1.2,.5);
 // ---------- animation ----------
 driver(world,group,t=>{
  star.rotation.y=t*.5;
  star.scale.setScalar(1+.08*Math.sin(t*2.6));
  wheels.forEach((w,i)=>{w.rotation.y=t*(i?-.9:.9)});
  for(const c of cabs){
   const ph=(c.off+t*.05)%2,tt=ph<1?ph:2-ph;
   const p=c.curve.getPoint(tt);
   c.g.position.set(p.x,p.y,p.z);
   c.g.rotation.z=Math.sin(t*1.8+c.off*9)*.07;
   c.g.rotation.y=Math.sin(t*.6+c.off*5)*.12;
  }
 });
 group.traverse(o=>{const m=(o as THREE.Mesh).material as THREE.Material|undefined;if(m)m.userData.preserveRealismSurface=true});
 focus(group,0,22,0,32,50,32);
}
