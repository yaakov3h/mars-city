import * as THREE from 'three';
import {Text} from 'troika-three-text';
import type {World} from './world';
import {random} from './model';
type Part=(g:THREE.BufferGeometry,m:THREE.Material,x?:number,y?:number,z?:number)=>THREE.Mesh;
// Rainbow Ribbon Bridge: a seven-band ribbon deck arching from one pad over a tall rainbow gate to the monolith plaza, with
// waving ribbons streaming from the gate top. Fully above ground in permanent daylight.
export const RIBBON_BRIDGE_ID='b-ribbon-bridge-20261202';
export const RIBBON_BRIDGE_PLOT=Object.freeze({q:2,r:0});
export const RIBBON_BRIDGE_NAME='גשר סרט הקשת';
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
// ---------- the Rainbow Ribbon Bridge ----------
const BANDS=['#e8332f','#ff8a4c','#ffd166','#4fcf8a','#4fd8be','#3b6fd8','#9a70e0'];
// Flat ribbon band along a curve: width runs horizontally across the travel direction.
function ribbonGeo(curve:THREE.Curve<THREE.Vector3>,off:number,w:number,n:number){
 const pos:number[]=[],idx:number[]=[];
 for(let i=0;i<=n;i++){
  const t=i/n,p=curve.getPoint(t),tg=curve.getTangent(t);const side=new THREE.Vector3(-tg.z,0,tg.x).normalize();
  for(const s of [-.5,.5]){const q=p.clone().addScaledVector(side,off+s*w);pos.push(q.x,q.y,q.z)}
 }
 for(let i=0;i<n;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g;
}
export function ribbonBridge(part:Part,group:THREE.Group,world:World){
 const C=NEIGHBOURHOOD,P=C.padTop;
 pad(part,group,-Math.PI/2,RIBBON_BRIDGE_NAME,'#fff0c8');
 const body=new THREE.Group();group.add(body);
 const add=(g:THREE.BufferGeometry,m:THREE.Material,x=0,y=0,z=0,to:THREE.Object3D=body)=>{const mesh=part(g,m,x,y,z);to.add(mesh);return mesh};
 // Deck path in local space: from the edge of the neighbouring pad, over the gate, to the edge of the monolith plaza.
 const y0=P+.35;
 const deckPts=[[-4.6,y0+.2,8.2],[-3.2,y0+3,5.4],[-1.4,y0+8,2.2],[.6,y0+11.5,0],[3.4,y0+9,-.6],[7.2,y0+4,-.4],[11.8,y0+.2,0]].map(p=>new THREE.Vector3(p[0],p[1],p[2]));
 const deck=new THREE.CatmullRomCurve3(deckPts,false,'catmullrom',.5);
 const bandW=.62;
 BANDS.forEach((c,i)=>{
  const m=new THREE.MeshStandardMaterial({color:c,roughness:.4,metalness:.1,emissive:new THREE.Color(c),emissiveIntensity:.22,side:THREE.DoubleSide});
  const mesh=add(ribbonGeo(deck,(i-3)*bandW,bandW,60),m);mesh.userData.noMerge=false;
 });
 // Edge rails: thin bright tubes either side, with glowing posts.
 for(const s of [-1,1]){
  const pts:THREE.Vector3[]=[];for(let i=0;i<=40;i++){const t=i/40,p=deck.getPoint(t),tg=deck.getTangent(t);const sd=new THREE.Vector3(-tg.z,0,tg.x).normalize();pts.push(p.clone().addScaledVector(sd,s*(3.5*bandW+.15)).setY(p.y+.55))}
  add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),60,.08,6),copper(.3));
  for(let i=1;i<40;i+=3){const p=pts[i];add(new THREE.SphereGeometry(.17,8,6),glow('#fff4c8'),p.x,p.y,p.z)}
 }
 // Support pylons under the deck so it reads as built, not floating.
 for(const t of [.3,.45,.62]){const p=deck.getPoint(t);if(p.y>y0+1.5)add(new THREE.CylinderGeometry(.3,.45,p.y-P-.2,8),enamel('#fff4e0',.12),p.x,P+(p.y-P)/2,p.z)}
 // Tall rainbow gate over the deck peak: two striped legs and a half-ring on top, crowned with a sun.
 const peak=deck.getPoint(.5),tg=deck.getTangent(.5);const sd=new THREE.Vector3(-tg.z,0,tg.x).normalize();const R=4.3,legH=26;
 const gate=new THREE.Group();gate.position.set(peak.x,0,peak.z);gate.rotation.y=Math.atan2(sd.x,sd.z)+Math.PI/2;body.add(gate);
 for(const s of [-1,1]){
  BANDS.forEach((c,i)=>{const seg=legH/BANDS.length;add(new THREE.CylinderGeometry(.55,.62,seg,10),enamel(c,.28),s*R,P+i*seg+seg/2,0,gate)});
  add(new THREE.CylinderGeometry(1.1,1.3,.8,10),stone(),s*R,P+.4,0,gate);
 }
 BANDS.forEach((c,i)=>{add(new THREE.TorusGeometry(R+.25-i*.0,.3,8,40,Math.PI),enamel(c,.3),0,P+legH,0,gate).scale.set(1-i*.0,1,1)});
 // Concentric rainbow arc: shrink radius per band.
 gate.children.filter(o=>(o as THREE.Mesh).geometry instanceof THREE.TorusGeometry).forEach((o,i)=>{const r=(R+.45)-i*.32;o.scale.setScalar(r/(R+.25))});
 const sun=add(new THREE.SphereGeometry(1.7,18,14),glow('#ffd166'),0,P+legH+R+2.2,0,gate);
 for(let k=0;k<12;k++){const a=k*Math.PI/6;add(new THREE.ConeGeometry(.35,1.5,5),glow('#ff8a4c'),Math.cos(a)*2.5,P+legH+R+2.2+Math.sin(a)*2.5,0,gate).rotation.z=a-Math.PI/2}
 // Waving ribbons streaming from the gate top (animated pivots, never merged).
 const streams:THREE.Mesh[]=[];
 BANDS.forEach((c,i)=>{
  const pts:THREE.Vector3[]=[];for(let k=0;k<=14;k++)pts.push(new THREE.Vector3(Math.sin(k*.6+i)*.9*(k/14),-k*.9,k*1.6+Math.cos(k*.5+i)*.5));
  const m=new THREE.MeshStandardMaterial({color:c,roughness:.5,emissive:new THREE.Color(c),emissiveIntensity:.25,side:THREE.DoubleSide});
  const mesh=part(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),24,.16,5),m,(i-3)*.45,P+legH+R+.6,0);mesh.userData.noMerge=true;mesh.userData.phase=0;gate.add(mesh);streams.push(mesh);
 });
 // Floating confetti stars along the deck.
 const stars:THREE.Mesh[]=[];for(let i=0;i<10;i++){const p=deck.getPoint((i+.5)/10);const m=part(new THREE.OctahedronGeometry(.3+random('rs'+i)*.2),glow(BANDS[i%7]),p.x+(random('rx'+i)-.5)*4,p.y+3+random('ry'+i)*9,p.z+(random('rz'+i)-.5)*4);m.userData.noMerge=true;m.userData.phase=0;body.add(m);stars.push(m)}
 driver(world,group,t=>{streams.forEach((m,i)=>{m.rotation.z=Math.sin(t*1.3+i*.5)*.12;m.rotation.x=Math.sin(t*.9+i*.4)*.06});stars.forEach((m,i)=>{m.rotation.y=t+i;m.position.y+=Math.sin(t*1.1+i)*.003})});
 group.traverse(o=>{const m=(o as THREE.Mesh).material as THREE.Material|undefined;if(m)m.userData.preserveRealismSurface=true});
 focus(group,2,17,3,30,38,26);
}
