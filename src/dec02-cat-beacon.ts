import * as THREE from 'three';
import {Text} from 'troika-three-text';
import type {World} from './world';
import {random} from './model';
type Part=(g:THREE.BufferGeometry,m:THREE.Material,x?:number,y?:number,z?:number)=>THREE.Mesh;
// Cat-and-Satellite Beacon: a tall monument tower topped by a giant purple cat whose tail curls into a glowing @, with a
// satellite orbiting it and two comets passing at different heights. Fully above ground in permanent daylight.
export const CAT_BEACON_ID='b-cat-beacon-20261202';
export const CAT_BEACON_PLOT=Object.freeze({q:6,r:-1});
export const CAT_BEACON_NAME='משואת החתול והלוויין';
const NEIGHBOURHOOD=Object.freeze({padRadius:8.3,padTop:.5,shelfMaxHeight:27,houseMaxHeight:14,castleMaxHeight:24});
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
let fontPromise:Promise<void>|null=null;
function signFont(){
 if(!fontPromise)fontPromise=(typeof FontFace==='undefined'?Promise.resolve():new FontFace('MarsLed',`url(${import.meta.env.BASE_URL}fonts/sign-hebrew.ttf)`).load().then(f=>{(document.fonts as any).add(f)}).catch(()=>{}));
 return fontPromise;
}
// ---------- shared pieces ----------
function pad(part:Part,group:THREE.Group,ea:number,name:string,signColor='#e8d9c0',extra=0){
 const C=NEIGHBOURHOOD,P=C.padTop,ex=Math.cos(ea),ez=Math.sin(ea);
 part(new THREE.CylinderGeometry(C.padRadius,C.padRadius+.15,P,6),stone(),0,P/2);
 const strip=part(new THREE.BoxGeometry(.5,.07,3.4),glow('#4fd8be'),ex*(C.padRadius-.5),P+.04,ez*(C.padRadius-.5));
 strip.rotation.y=-ea;strip.userData.noSignature=true;
 for(let k=0;k<4;k++)part(new THREE.BoxGeometry(.6,.06,.5),glow('#ffd166'),ex*(7.6-k*1.05),P+.03,ez*(7.6-k*1.05)).rotation.y=-ea;
 const px=ex*(5.6+extra),pz=ez*(5.6+extra);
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
// ---------- the Granny House ----------

// ---------- the Cat-and-Satellite Beacon ----------
export function catBeacon(part:Part,group:THREE.Group,world:World){
 const C=NEIGHBOURHOOD,P=C.padTop;
 const ea=Math.PI/3;
 pad(part,group,ea,CAT_BEACON_NAME,'#e9dcff');
 const body=new THREE.Group();group.add(body);
 const add=(g:THREE.BufferGeometry,m:THREE.Material,x=0,y=0,z=0,to:THREE.Object3D=body)=>{const mesh=part(g,m,x,y,z);to.add(mesh);return mesh};
 const violet=['#5b34a6','#7a4fc4','#9a70e0'];
 // Stepped plinth and a tall three-stage tapering column with Mars-orange and turquoise bands.
 add(new THREE.CylinderGeometry(4.6,4.9,.7,8),stone(),0,P+.35);
 add(new THREE.CylinderGeometry(3.8,4.2,.8,8),matte('#d7b98e',.85),0,P+1.1);
 const stages:[number,number,number][]=[[3.3,2.9,8.4],[2.8,2.4,8],[2.3,2.0,7.4]];
 let y=P+1.5;const tops:number[]=[];
 stages.forEach(([r0,r1,h],i)=>{
  add(new THREE.CylinderGeometry(r1,r0,h,8),enamel(violet[i],.14),0,y+h/2);
  for(let k=0;k<8;k++){const a=k*Math.PI/4+Math.PI/8;add(new THREE.BoxGeometry(.5,h*.55,.1),glow(i%2?'#ffd166':'#4fd8be'),Math.cos(a)*((r0+r1)/2+.02),y+h/2,Math.sin(a)*((r0+r1)/2+.02)).rotation.y=-a+Math.PI/2}
  y+=h;tops.push(y);
  add(new THREE.CylinderGeometry(r1+.35,r1+.35,.34,8),enamel(i%2?'#4fd8be':'#ff8a4c',.3),0,y+.1);
  y+=.25;
 });
 // Top deck and the giant purple cat sitting on it.
 const deck=y+.15;
 add(new THREE.CylinderGeometry(3.3,2.2,.5,8),copper(.2),0,deck);
 const cat=new THREE.Group();cat.position.set(0,deck+.25,0);cat.rotation.y=-1.4;cat.scale.setScalar(1.55);body.add(cat);
 const c=(g:THREE.BufferGeometry,m:THREE.Material,x=0,yy=0,z=0)=>add(g,m,x,yy,z,cat);
 const fur=enamel('#8a52d6',.16),furDark=enamel('#5b34a6',.16),pink=enamel('#ff9fc4',.2);
 const bellyM=c(new THREE.SphereGeometry(2.7,24,16),fur,0,2.6,0);bellyM.scale.set(1,1.15,.95);
 c(new THREE.SphereGeometry(1.6,16,12),enamel('#d9c2ff',.18),0,2.2,1.9).scale.set(1,1.2,.5);
 for(const s of [-1,1]){const paw=c(new THREE.SphereGeometry(.85,12,8),furDark,s*1.3,.7,2.1);paw.scale.set(1,.6,1.3)}
 const head=c(new THREE.SphereGeometry(2.25,24,16),fur,0,6.0,.3);head.scale.set(1.15,.95,1);
 for(const s of [-1,1]){
  c(new THREE.ConeGeometry(.95,1.9,4),furDark,s*1.65,7.95,.1).rotation.z=-s*.3;
  c(new THREE.ConeGeometry(.55,1.3,4),pink,s*1.62,7.85,.42).rotation.z=-s*.3;
  c(new THREE.SphereGeometry(.62,12,10),glow('#fff7e0'),s*.95,6.35,2.0).scale.set(1,1.15,.5);
  c(new THREE.SphereGeometry(.3,10,8),new THREE.MeshBasicMaterial({color:'#2a1550'}),s*.95,6.3,2.28);
  c(new THREE.SphereGeometry(.1,8,6),new THREE.MeshBasicMaterial({color:'#ffffff'}),s*.88,6.4,2.5);
  for(let k=-1;k<=1;k++){const w=c(new THREE.CylinderGeometry(.04,.04,2.4,5),matte('#f5ecff'),s*2.2,5.3+k*.28,2.0);w.rotation.z=Math.PI/2+s*k*.18;w.rotation.y=s*.25}
 }
 c(new THREE.ConeGeometry(.3,.35,3),pink,0,5.55,2.3).rotation.x=Math.PI;
 // Smile: a small torus arc.
 c(new THREE.TorusGeometry(.5,.07,6,12,Math.PI),new THREE.MeshBasicMaterial({color:'#2a1550'}),0,5.1,2.25).rotation.z=Math.PI;
 // Tail curling up and ending in a glowing @.
 const tail:THREE.Vector3[]=[];for(let i=0;i<=14;i++){const t=i/14;tail.push(new THREE.Vector3(-2.2-Math.sin(t*2.6)*2.6,.9+t*6.8,-2.2-Math.sin(t*3.2)*.4))}
 c(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tail),30,.55,8),furDark);
 const at=new THREE.Group();at.position.set(-4.3,9.9,-2.3);at.rotation.y=Math.PI*.1;at.scale.setScalar(1.45);cat.add(at);
 const atM=(g:THREE.BufferGeometry,x=0,yy=0,z=0)=>{const m=part(g,glow('#7ff5dc'),x,yy,z);at.add(m);return m};
 atM(new THREE.TorusGeometry(1.35,.2,8,32));atM(new THREE.TorusGeometry(.62,.17,8,24),.1,0);atM(new THREE.TorusGeometry(1.0,.16,8,20,Math.PI*1.2),.35,-.1).rotation.z=-Math.PI*.1;
 // Orbit ring, satellite, two comets and drifting stars (animated pivots; never merged).
 const cy=deck+11,pivots:THREE.Group[]=[];
 const pivot=(tilt:number,yy:number)=>{const p=new THREE.Group();p.position.set(0,yy,0);p.rotation.x=tilt;p.userData.phase=0;body.add(p);pivots.push(p);return p};
 const ringP=pivot(.5,cy);const ring=part(new THREE.TorusGeometry(13,.09,6,96),glow('#a9f0e4'),0,0,0);ring.rotation.x=Math.PI/2;ring.userData.noMerge=true;ringP.add(ring);
 const sat=new THREE.Group();sat.userData.phase=0;ringP.add(sat);
 const sa=(g:THREE.BufferGeometry,m:THREE.Material,x=0,yy=0,z=0)=>{const mm=part(g,m,x,yy,z);sat.add(mm);mm.userData.noMerge=true;return mm};
 sa(new THREE.BoxGeometry(1.1,1.1,1.6),enamel('#ffd166',.3));sa(new THREE.CylinderGeometry(.18,.6,.8,8),copper(.3),0,0,1.1).rotation.x=Math.PI/2;
 for(const s of [-1,1]){sa(new THREE.BoxGeometry(2.8,.08,1.3),enamel('#3b6fd8',.5),s*2.1,0,0);sa(new THREE.BoxGeometry(.12,.12,.12),glow('#ffffff'),s*3.6,.1,0)}
 const comet=(r:number,yy:number,tilt:number,col:string)=>{const p=pivot(tilt,yy);const g=new THREE.Group();g.userData.phase=0;p.add(g);
  const m1=part(new THREE.SphereGeometry(.7,12,8),enamel(col,.5),0,0,0);m1.userData.noMerge=true;g.add(m1);
  for(let k=1;k<=5;k++){const t=part(new THREE.SphereGeometry(.55-k*.08,8,6),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.6-k*.09}),-k*.95,0,0);t.userData.noMerge=true;g.add(t)}
  g.position.x=r;return g};
 const cometA=comet(17,deck+4,.15,'#ff8a4c'),cometB=comet(21,deck+20,-.25,'#ffd166');
 const stars:THREE.Mesh[]=[];for(let i=0;i<9;i++){const a=i*2.4,r=7+random('bs'+i)*6;const m=part(new THREE.OctahedronGeometry(.28+random('bz'+i)*.18),glow(['#ffd166','#ff9fc4','#7ff5dc'][i%3]),Math.cos(a)*r,deck+4+random('bh'+i)*20,Math.sin(a)*r);m.userData.noMerge=true;body.add(m);stars.push(m)}

 driver(world,group,t=>{
  sat.position.set(Math.cos(t*.5)*13,0,Math.sin(t*.5)*13);sat.rotation.y=-t*.5+Math.PI/2;
  cometA.parent!.rotation.y=t*.32;cometB.parent!.rotation.y=-t*.2;
  stars.forEach((m,i)=>{m.rotation.y=t*.8+i;m.position.y+=Math.sin(t*1.1+i)*.002});
 });
 group.traverse(o=>{const m=(o as THREE.Mesh).material as THREE.Material|undefined;if(m)m.userData.preserveRealismSurface=true});
 focus(group,0,22,0,30,46,30);
}
