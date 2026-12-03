import * as THREE from 'three';
import {Text} from 'troika-three-text';
import type {World} from './world';
import {random} from './model';
type Part=(g:THREE.BufferGeometry,m:THREE.Material,x?:number,y?:number,z?:number)=>THREE.Mesh;
// The Twin Castles: two castles on one shared plaza forming a single huge monument. One is a crystal castle in ice blue
// and violet with a slowly rotating crystal crown and floating shards; the other is a nature castle with a giant tree
// rising from its keep, a brachiosaurus stretching up to graze the leaves, an egg nest, giant ferns and pterodactyls
// circling the canopy. An arched bridge with bunting and a glowing heart lantern joins the two keeps into one monument.
// Fully above ground in permanent daylight.
export const TWIN_CASTLES_ID='b-twin-castles-20261203';
export const TWIN_CASTLES_PLOT=Object.freeze({q:6,r:2});
export const TWIN_CASTLES_NAME='הטירות התאומות';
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
// ---------- the Twin Castles ----------
export function twinCastles(part:Part,group:THREE.Group,world:World){
 const C=NEIGHBOURHOOD,P=C.padTop;
 const ea=-Math.PI/2;
 pad(part,group,ea,TWIN_CASTLES_NAME,'#dceeff');
 const body=new THREE.Group();group.add(body);
 const add=(g:THREE.BufferGeometry,m:THREE.Material,x=0,y=0,z=0,to:THREE.Object3D=body)=>{const mesh=part(g,m,x,y,z);to.add(mesh);return mesh};
 // Shared two-step plinth: one plaza, one monument.
 add(new THREE.CylinderGeometry(6.4,6.7,.7,10),stone(),0,P+.35);
 add(new THREE.CylinderGeometry(5.3,5.6,.6,10),matte('#d7b98e',.85),0,P+1.0);
 const deck=P+1.3;
 // Palette.
 const ice=enamel('#9fd8f0',.18),iceDeep=enamel('#6fb4e8',.16),violet=enamel('#b48ae8',.18),violetDeep=enamel('#7a5fc0',.16);
 const sand=enamel('#d9b380',.1),terra=matte('#c98a5a',.75),wood=matte('#8a5a34',.85),leaf=enamel('#5da45a',.14),leafLight=enamel('#79c256',.16);
 const CX=-2.8,NX=2.8;
 // ---------- crystal castle (west keep) ----------
 add(new THREE.CylinderGeometry(1.9,2.3,15,8),ice,CX,deck+7.5);
 for(let k=0;k<8;k++){const a=k*Math.PI/4;add(new THREE.BoxGeometry(.55,.5,.16),glow('#a9f0e4'),CX+Math.cos(a)*1.98,deck+4+k*.9,Math.sin(a)*1.98).rotation.y=-a+Math.PI/2}
 for(const ry of [3.6,7,10.4,13.6])add(new THREE.TorusGeometry(2.02,.08,6,24),glow('#7ff0dd'),CX,deck+ry).rotation.x=Math.PI/2;
 add(new THREE.CylinderGeometry(2.15,2.15,.5,8),violet,CX,deck+15.25);
 for(let k=0;k<8;k++){const a=k*Math.PI/4+Math.PI/8;add(new THREE.BoxGeometry(.5,.8,.5),violetDeep,CX+Math.cos(a)*1.95,deck+15.9,Math.sin(a)*1.95)}
 add(new THREE.CylinderGeometry(1.25,1.6,11,8),violet,CX,deck+21);
 add(new THREE.CylinderGeometry(1.5,1.5,.4,8),enamel('#a9f0e4',.35),CX,deck+26.7);
 // Rotating crystal crown.
 const crown=new THREE.Group();crown.position.set(CX,deck+26.9,0);crown.userData.phase=0;body.add(crown);
 const cg=(g:THREE.BufferGeometry,m:THREE.Material,x=0,y=0,z=0)=>{const mm=part(g,m,x,y,z);mm.userData.noMerge=true;crown.add(mm);return mm};
 const big=cg(new THREE.OctahedronGeometry(1.25),glow('#9fe0ff'),0,5.8,0);big.scale.set(1,3.2,1);
 for(let k=0;k<5;k++){const a=k*Math.PI*2/5;const s=cg(new THREE.OctahedronGeometry(.95),k%2?glow('#c9a9ff'):glow('#7ff0dd'),Math.cos(a)*1.55,2.6,Math.sin(a)*1.55);s.scale.set(1,2.6,1);s.rotation.z=Math.cos(a)*.3;s.rotation.x=Math.sin(a)*.3}
 cg(new THREE.SphereGeometry(.55,10,8),glow('#fff7e0'),0,10.4,0);
 // Floating shards orbiting the crystal keep.
 const shards=new THREE.Group();shards.position.set(CX,0,0);shards.userData.phase=0;body.add(shards);
 const shardMeshes:THREE.Mesh[]=[];
 for(let i=0;i<6;i++){const a=i*1.9,r=4.1+random('cs'+i)*.7;const m=part(new THREE.OctahedronGeometry(.38+random('cz'+i)*.22),glow(['#8fd8ff','#c9a9ff','#7ff0dd'][i%3]),Math.cos(a)*r,deck+5+random('ch'+i)*17,Math.sin(a)*r);m.userData.noMerge=true;shards.add(m);shardMeshes.push(m)}
 // Crystal clusters at the plinth edge on the west side.
 for(const [px,pz,s] of [[-5.6,1.6,1.05],[-5.1,-2.2,.8],[-4.2,3.4,.6]] as const){
  const cl=add(new THREE.OctahedronGeometry(s),iceDeep,px,deck+s*1.15,pz);cl.scale.y=2.3;cl.rotation.y=random('cc'+px)*3;
  add(new THREE.OctahedronGeometry(s*.5),glow('#bfeaff'),px+s*.8,deck+s*.6,pz+s*.3).scale.y=1.8;
 }
 // ---------- nature castle (east keep) ----------
 add(new THREE.CylinderGeometry(1.9,2.3,13,8),sand,NX,deck+6.5);
 for(let k=0;k<6;k++){const a=k*Math.PI/3;add(new THREE.BoxGeometry(.5,.14,.9),wood,NX+Math.cos(a)*2.0,deck+3+k*1.6,Math.sin(a)*2.0).rotation.y=-a}
 add(new THREE.CylinderGeometry(2.3,2.3,.45,8),wood,NX,deck+13.2);
 for(let k=0;k<8;k++){const a=k*Math.PI/4;add(new THREE.SphereGeometry(.55,10,8),k%2?leaf:leafLight,NX+Math.cos(a)*1.95,deck+13.8,Math.sin(a)*1.95)}
 // The giant tree rising out of the keep.
 add(new THREE.CylinderGeometry(.5,.78,20,8),wood,NX,deck+23.2);
 for(const yy of [deck+16,deck+22,deck+28])add(new THREE.TorusGeometry(.62,.09,6,14),terra,NX,yy).rotation.x=Math.PI/2;
 const branch=(tilt:number,spin:number)=>{const b=add(new THREE.CylinderGeometry(.14,.26,3.4,6),wood,NX,deck+33.2,0);b.rotation.z=tilt;b.rotation.y=spin;return b};
 branch(.55,.4);branch(-.5,2.6);
 const canopy:(THREE.Mesh)[]=[];
 [[3.2,35.6,0,0],[2.6,37.8,1.5,.8],[2.2,39.4,-1.3,-.6]].forEach(([r,yy,ox,oz],i)=>{
  const c=add(new THREE.SphereGeometry(r,18,12),[leaf,leafLight,leaf][i],NX+ox,deck+yy,oz);c.scale.set(1,.55,1);canopy.push(c);
 });
 // Brachiosaurus stretching up to graze the lower leaves.
 const dino=new THREE.Group();dino.position.set(4.5,deck,2.7);dino.rotation.y=-1.35;body.add(dino);
 const dg=(g:THREE.BufferGeometry,m:THREE.Material,x=0,yy=0,z=0)=>add(g,m,x,yy,z,dino);
 const hide=enamel('#7fae5a',.12),belly=enamel('#cfe0a0',.12);
 const torso=dg(new THREE.SphereGeometry(1.5,18,12),hide,0,2.4,0);torso.scale.set(1.55,1.05,1);
 dg(new THREE.SphereGeometry(1.1,14,10),belly,.3,2.0,.85).scale.set(1.1,.8,.55);
 for(const [lx,lz] of [[-1.1,.8],[1.1,.8],[-1.1,-.8],[1.1,-.8]] as const)dg(new THREE.CylinderGeometry(.3,.36,1.9,7),hide,lx,.95,lz);
 const neckPts=[new THREE.Vector3(1.6,3.0,.2),new THREE.Vector3(2.5,5.8,.4),new THREE.Vector3(2.9,9.2,.5),new THREE.Vector3(2.7,12.4,.4)];
 dg(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(neckPts),20,.58,8),hide);
 const head=dg(new THREE.SphereGeometry(.78,12,10),hide,2.75,13.0,.4);head.scale.set(1.25,.85,.85);
 dg(new THREE.BoxGeometry(.8,.4,.5),hide,3.35,12.75,.4);
 for(const s of [-1,1])dg(new THREE.SphereGeometry(.11,8,6),glow('#2a2410'),2.85,13.15,.4+s*.42);
 const tailPts=[new THREE.Vector3(-1.9,2.6,-.2),new THREE.Vector3(-3.4,2.0,-.9),new THREE.Vector3(-4.4,1.1,-1.8),new THREE.Vector3(-4.7,.5,-2.9)];
 dg(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tailPts),16,.4,7),hide);
 // Egg nest.
 const nest=add(new THREE.TorusGeometry(1.0,.34,8,18),matte('#a97c50',.9),4.9,deck+.25,-2.7);nest.rotation.x=Math.PI/2;
 for(let k=0;k<3;k++){const a=k*2.1;const egg=add(new THREE.SphereGeometry(.44,10,8),enamel('#f3e6c8',.1),4.9+Math.cos(a)*.42,deck+.62,-2.7+Math.sin(a)*.42);egg.scale.y=1.3}
 // Giant ferns on the east pad edge.
 for(const [fx,fz] of [[6.2,3.1],[6.4,-1.6]] as const){
  add(new THREE.CylinderGeometry(.12,.2,2.4,6),wood,fx,deck+1.2,fz);
  for(let k=0;k<6;k++){const a=k*Math.PI/3+random('f'+fx+k)*.4;const fr=add(new THREE.SphereGeometry(.95,10,6),k%2?leaf:leafLight,fx+Math.cos(a)*1.05,deck+2.6,fz+Math.sin(a)*1.05);fr.scale.set(1.5,.22,.5);fr.rotation.y=-a;fr.rotation.z=.35}
 }
 // Pterodactyls circling the canopy.
 const ptero=new THREE.Group();ptero.position.set(NX,deck+36,0);ptero.userData.phase=0;body.add(ptero);
 const wings:THREE.Mesh[]=[];
 for(let i=0;i<3;i++){
  const bird=new THREE.Group();const a=i*2.1;bird.position.set(Math.cos(a)*5.4,(i-1)*1.6,Math.sin(a)*5.4);bird.userData.phase=0;ptero.add(bird);
  const bg=(g:THREE.BufferGeometry,m:THREE.Material,x=0,yy=0,z=0)=>{const mm=part(g,m,x,yy,z);mm.userData.noMerge=true;bird.add(mm);return mm};
  bg(new THREE.SphereGeometry(.34,10,8),matte('#c98a5a',.7)).scale.set(1.5,.8,.8);
  bg(new THREE.ConeGeometry(.2,.8,6),matte('#c98a5a',.7),.7,.15,0).rotation.z=-Math.PI/2.3;
  for(const s of [-1,1]){const w=bg(new THREE.BoxGeometry(.9,.06,1.5),matte('#e0a86e',.7),0,.1,s*.95);wings.push(w)}
 }
 // ---------- the joining arch with bunting and a heart lantern ----------
 const archPts=[new THREE.Vector3(CX+1.4,deck+19,0),new THREE.Vector3(0,deck+21.6,0),new THREE.Vector3(NX-.7,deck+19,0)];
 add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(archPts),24,.5,8),stone());
 for(let k=0;k<7;k++){const t=(k+1)/8,p=new THREE.CatmullRomCurve3(archPts).getPoint(t);const flag=add(new THREE.ConeGeometry(.26,.75,4),glow(k%2?'#a9f0e4':'#79c256'),p.x,p.y-.65,p.z);flag.rotation.x=Math.PI;flag.scale.z=.3}
 const chain=add(new THREE.CylinderGeometry(.05,.05,1.2,5),copper(.2),0,deck+20.4,0);
 const heart=new THREE.Group();heart.position.set(0,deck+19.2,0);body.add(heart);
 const hg=(g:THREE.BufferGeometry,x=0,yy=0,z=0)=>{const mm=part(g,glow('#ff9fc4'),x,yy,z);mm.userData.noMerge=true;heart.add(mm);return mm};
 hg(new THREE.SphereGeometry(.5,12,10),-.42,.18);hg(new THREE.SphereGeometry(.5,12,10),.42,.18);
 hg(new THREE.ConeGeometry(.72,1.0,4),0,-.55).rotation.x=Math.PI;
 // Banner poles on both keeps.
 for(const [bx,by,col] of [[CX-1.95,deck+16.3,'#a9f0e4'],[NX+1.95,deck+14.2,'#79c256']] as const){
  add(new THREE.CylinderGeometry(.06,.06,2.2,5),copper(.2),bx,by+1.1);
  add(new THREE.BoxGeometry(.85,.5,.05),glow(col),bx+.48,by+1.85);
 }
 // ---------- animation ----------
 driver(world,group,t=>{
  crown.rotation.y=t*.3;
  shards.rotation.y=-t*.18;
  shardMeshes.forEach((m,i)=>{m.rotation.y=t*.9+i;m.position.y+=Math.sin(t*1.2+i*1.7)*.003});
  ptero.rotation.y=t*.42;
  wings.forEach((w,i)=>{w.rotation.x=Math.sin(t*5+i*.9)*.45*(i%2?1:-1)});
  heart.scale.setScalar(1.4*(1+.07*Math.sin(t*2.4)));heart.rotation.y=t*.6;
 });
 group.traverse(o=>{const m=(o as THREE.Mesh).material as THREE.Material|undefined;if(m)m.userData.preserveRealismSurface=true});
 focus(group,0,22,0,34,48,34);
}
