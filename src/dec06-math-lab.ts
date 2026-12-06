import * as THREE from 'three';
import {Text} from 'troika-three-text';
import type {World} from './world';
import {random,hex} from './model';
import {ParametricGeometry} from 'three/examples/jsm/geometries/ParametricGeometry.js';
type Part=(g:THREE.BufferGeometry,m:THREE.Material,x?:number,y?:number,z?:number)=>THREE.Mesh;
export const MATH_LAB_ID='b-math-lab-20261206';
export const MATH_LAB_PLOT=Object.freeze({q:-3,r:0});
export const MATH_LAB_NAME='מעבדת המתמטיקה';
// Learning quarter: Math Lab is built now; the neighbouring plot is kept clear for the English lab, two more for later.
export const LEARNING_QUARTER_PLOTS=Object.freeze({math:{q:-3,r:0},english:{q:-3,r:-1},later:[{q:-4,r:0},{q:-4,r:-1}]});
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
const dbl=(c:string,e=.2,o=1)=>new THREE.MeshStandardMaterial({color:c,roughness:.35,metalness:.2,emissive:new THREE.Color(c),emissiveIntensity:e,side:THREE.DoubleSide,transparent:o<1,opacity:o});
export function mathLab(part:Part,group:THREE.Group,world:World){
 const P=C.padTop;
 pad(part,group,Math.PI/2,MATH_LAB_NAME,'#bff5ea');
 const body=new THREE.Group();group.add(body);
 const add=(g:THREE.BufferGeometry,m:THREE.Material,x=0,y=0,z=0,to:THREE.Object3D=body)=>{const mesh=part(g,m,x,y,z);to.add(mesh);return mesh};
 const addN=(g:THREE.BufferGeometry,m:THREE.Material,x=0,y=0,z=0,to:THREE.Object3D=body)=>{const mesh=add(g,m,x,y,z,to);mesh.userData.noMerge=true;mesh.userData.noSignature=true;return mesh};
 const pivot=(x:number,y:number,z:number,to:THREE.Object3D=body)=>{const g=new THREE.Group();g.position.set(x,y,z);g.userData.phase=0;to.add(g);return g};
 const bigCat=(x:number,y:number,z:number,color:string,scale:number,to:THREE.Object3D=body)=>{const g=new THREE.Group();g.position.set(x,y,z);g.userData.phase=0;to.add(g);tinyCat(part,g,color,scale);for(const c of g.children)c.userData.noMerge=true;return g};
 const label=(t:string,size:number,x:number,y:number,z:number,color='#ffffff',to:THREE.Object3D=group,ry=0)=>{const s=signText(t,size,color);s.position.set(x,y,z);s.rotation.y=ry;to.add(s);return s};
 const teal=enamel('#2fc9b8',.22),orange=enamel('#f2994a',.22),purple=enamel('#9b7ae0',.22),cream=enamel('#f3e2c0',.1),cop=copper(.2);
 add(new THREE.CylinderGeometry(6.8,7.1,.6,6),stone(),0,P+.3);
 add(new THREE.CylinderGeometry(5.7,6,.5,6),matte('#d7b98e',.85),0,P+.85);
 const deck=P+1.1;
 const [mx,mz]=hex(LEARNING_QUARTER_PLOTS.math.q,LEARNING_QUARTER_PLOTS.math.r,10),[ex,ez]=hex(LEARNING_QUARTER_PLOTS.english.q,LEARNING_QUARTER_PLOTS.english.r,10);
 const px=ex-mx,pz=ez-mz,ae=Math.atan2(pz,px);
 // a frame on the plaza at polar angle a, radius r: local x is tangent, local z points outward
 const frame=(a:number,r:number,y=deck)=>{const f=new THREE.Group();f.position.set(Math.cos(a)*r,y,Math.sin(a)*r);f.rotation.y=Math.PI/2-a;body.add(f);return f};
 // ---- asymmetric tower: three levels, each offset and tilted from the one below ----
 const levels=[{h:16,r:3.6,c:teal,l:'3',ox:0,oz:0,tz:0,tx:0},{h:16,r:3.1,c:orange,l:'4',ox:1.1,oz:.5,tz:-.07,tx:.04},{h:17,r:2.6,c:purple,l:'5',ox:-1.2,oz:.9,tz:.08,tx:-.05}];
 let y=deck,cx=0,cz=0;const tops:{x:number;y:number;z:number}[]=[];
 levels.forEach(lv=>{
  cx+=lv.ox;cz+=lv.oz;
  const drum=new THREE.Group();drum.position.set(cx,y,cz);drum.rotation.set(lv.tx,0,lv.tz);body.add(drum);
  add(new THREE.CylinderGeometry(lv.r*.9,lv.r,lv.h,7),lv.c,0,lv.h/2,0,drum);
  add(new THREE.CylinderGeometry(lv.r*1.12,lv.r*1.12,.4,7),cream,0,lv.h,0,drum);
  for(let k=0;k<6;k++){const a=k*Math.PI/3+.5;for(const hh of [.25,.7]){const w=add(new THREE.BoxGeometry(.8,1.3,.1),glow('#e6fffa'),Math.cos(a)*lv.r*.92,lv.h*hh,Math.sin(a)*lv.r*.92,drum);w.rotation.y=Math.PI/2-a;w.userData.noSignature=true;}}
  for(const a of [1.2,1.2+2.1,1.2+4.2]){const rr=lv.r*.95+.2;label(lv.l,4.4,Math.cos(a)*rr,lv.h*.5,Math.sin(a)*rr,'#ffffff',drum,Math.atan2(Math.cos(a),Math.sin(a)));}
  const ring=addN(new THREE.TorusGeometry(lv.r*1.3,.25,8,32),glow('#fff2b0'),0,lv.h*.5,0,drum);ring.rotation.x=Math.PI/2+.35;
  tops.push({x:cx,y:y+lv.h,z:cz});y+=lv.h;
 });
 const top=tops[2];
 // ---- crown: spinning dodecahedron, orbiting solids, giant cat ----
 const crown=pivot(top.x,top.y+7.5,top.z);
 const dodeca=addN(new THREE.DodecahedronGeometry(3.4),dbl('#7ff0dc',.35,.85),0,0,0,crown);
 addN(new THREE.DodecahedronGeometry(3.6),new THREE.MeshBasicMaterial({color:'#ffffff',wireframe:true}),0,0,0,crown);
 const orbit=pivot(top.x,top.y+7.5,top.z);
 const ico=addN(new THREE.IcosahedronGeometry(1.6),dbl('#ffb347',.35),7,0,0,orbit);
 const oct=addN(new THREE.OctahedronGeometry(1.4),dbl('#c79bff',.35),-6.5,2,3.5,orbit);
 const tet=addN(new THREE.TetrahedronGeometry(1.3),dbl('#ff7a8a',.35),0,-1.5,-7,orbit);
 const topCat=bigCat(top.x+.8,top.y+.2,top.z-.8,'#e8873c',9);
 // ---- giant parabola arch with a cat riding the curve ----
 const pf=frame(ae+Math.PI,5.5);
 const par:THREE.Vector3[]=[];for(let k=0;k<=36;k++){const t=(k/36)*2-1;par.push(new THREE.Vector3(t*7,deck*0+(1-t*t)*21+.3,0));}
 const pcurve=new THREE.CatmullRomCurve3(par);
 add(new THREE.TubeGeometry(pcurve,72,.32,8),glow('#ff7a59'),0,0,0,pf);
 for(const s of [-1,1]){add(new THREE.CylinderGeometry(.5,.7,1,6),cop,s*7,.5,0,pf);}
 add(new THREE.BoxGeometry(15.5,.12,.12),cop,0,.1,0,pf);add(new THREE.ConeGeometry(.3,.9,6),cop,7.9,.1,0,pf).rotation.z=-Math.PI/2;
 add(new THREE.BoxGeometry(.12,22.6,.12),copper(.1),0,11,0,pf);add(new THREE.ConeGeometry(.3,.9,6),cop,0,22.6,0,pf);
 label('y = ax² + bx + c',1.6,0,24.3,0,'#ffffff',pf);label('x',1.2,8.7,.4,0,'#ffffff',pf);
 const parCat=bigCat(0,21,0,'#f2d6a2',7,pf);
 // ---- bell curve wall + live bar chart ----
 const bf=frame(ae+Math.PI*.42,5.3);
 const bellG=new THREE.PlaneGeometry(1,1,1,1);
 addN(new ParametricGeometry((u:number,v:number,t:THREE.Vector3)=>{const x=(u-.5)*13;t.set(x,v*14*Math.exp(-x*x/10)+.05,0);},40,2),dbl('#4fd8be',.3,.9),0,0,0,bf);
 const bellLine=new THREE.CatmullRomCurve3(Array.from({length:41},(_,k)=>{const x=(k/40-.5)*13;return new THREE.Vector3(x,14*Math.exp(-x*x/10)+.1,.05)}));
 add(new THREE.TubeGeometry(bellLine,60,.18,6),glow('#ffffff'),0,0,0,bf);
 for(const s of [-1,0,1])add(new THREE.BoxGeometry(.1,14*Math.exp(-(s*2.2)*(s*2.2)/10),.1),cop,s*2.2,7*Math.exp(-(s*2.2)*(s*2.2)/10),.1,bf);
 label('μ',1.6,0,15.8,0,'#ffffff',bf);label('σ',1.2,2.2,12.5,0,'#ffffff',bf);
 const bars:THREE.Mesh[]=[];const bc=['#ff7a59','#ffd166','#4fd8be','#7fd4ff','#4fd8be','#ffd166','#ff7a59'];
 for(let k=0;k<7;k++){const b=addN(new THREE.BoxGeometry(1.4,1,1.4),enamel(bc[k],.25),(k-3)*1.8,.5,2.2,bf);b.userData.phase=0;bars.push(b);}
 const barCat=bigCat(5.4,.2,2.4,'#8d96a8',6,bf);
 // ---- sequences: arithmetic stairs, geometric towers, Fibonacci spiral ----
 const sf=frame(ae-Math.PI*.42,5.3);
 for(let k=0;k<6;k++)add(new THREE.BoxGeometry(1.6,1+k*1.7,1.6),enamel('#ffd166',.2),-6+k*1.7,(1+k*1.7)/2,-1.8,sf);
 label('aₙ = a₁ + (n−1)d',.95,-2.5,11.8,-1.8,'#ffffff',sf);
 for(let k=0;k<5;k++)add(new THREE.BoxGeometry(1.6,Math.pow(2,k)*.8,1.6),enamel('#c79bff',.22),-1+k*1.9,Math.pow(2,k)*.4,1.6,sf);
 label('aₙ = a₁ · qⁿ⁻¹',.95,4.5,15,1.6,'#ffffff',sf);
 const sp:THREE.Vector3[]=[];for(let k=0;k<=70;k++){const t=k/70*Math.PI*3.4,r=.5*Math.exp(.3*t);sp.push(new THREE.Vector3(Math.cos(t)*r*.35,.3,Math.sin(t)*r*.35));}
 const spiral=new THREE.CatmullRomCurve3(sp);
 add(new THREE.TubeGeometry(spiral,90,.14,6),glow('#ffffff'),5.5,.4,3.2,sf);
 const seqCat=bigCat(-6,(1+5*1.7)+.1,-1.8,'#e8873c',6,sf);
 // ---- Moebius strip and Klein bottle, spinning ----
 const mb=pivot(tops[0].x-8.5,tops[0].y+3,tops[0].z+2);
 addN(new ParametricGeometry((u:number,v:number,t:THREE.Vector3)=>{const a=u*Math.PI*2,w=(v-.5)*2.4;t.set((3.6+w*Math.cos(a/2))*Math.cos(a),w*Math.sin(a/2)*1.8,(3.6+w*Math.cos(a/2))*Math.sin(a));},72,10),dbl('#ff9ec4',.3),0,0,0,mb);
 add(new THREE.CylinderGeometry(.2,.3,tops[0].y+3-deck,6),cop,tops[0].x-8.5,(tops[0].y+3+deck)/2,tops[0].z+2);
 const kb=pivot(tops[1].x+8,tops[1].y-4,tops[1].z-2.5);
 addN(new ParametricGeometry((u:number,v:number,t:THREE.Vector3)=>{const a=u*Math.PI*2,b=v*Math.PI*2,r=2+Math.cos(a/2)*Math.sin(b)-Math.sin(a/2)*Math.sin(2*b);t.set(r*Math.cos(a)*1.3,(Math.sin(a/2)*Math.sin(b)+Math.cos(a/2)*Math.sin(2*b))*1.3,r*Math.sin(a)*1.3);},48,24),dbl('#7fd4ff',.3),0,0,0,kb);
 add(new THREE.CylinderGeometry(.2,.3,tops[1].y-4-deck,6),cop,tops[1].x+8,(tops[1].y-4+deck)/2,tops[1].z-2.5);
 // ---- live 3D wave surface with a cat on the crest ----
 const wx=tops[0].x+8.5,wz=tops[0].z+4.5,wy=tops[0].y+7;
 const wf=new THREE.PlaneGeometry(12,12,22,22);wf.rotateX(-Math.PI/2);
 const wave=addN(wf,dbl('#ffd166',.18),wx,wy,wz);
 const wpos=wf.attributes.position,wcat=bigCat(wx,wy+3,wz,'#ffffff',5);
 add(new THREE.CylinderGeometry(.25,.35,wy-deck,6),cop,wx,(wy+deck)/2,wz);
 label('z = sin(r) / r',1.2,wx,wy-1.8,wz+6.3,'#ffffff');
 // ---- signpost on the neighbouring plot: kept free for the next lab in the learning quarter ----
 const py=P+.5;
 add(new THREE.CylinderGeometry(.18,.18,4,6),cop,px,py+2,pz);
 add(new THREE.BoxGeometry(5.4,1.6,.2),enamel('#9be8da',.2),px,py+4.2,pz);
 for(const s of [1,-1]){const t=signText('מגרש פנוי: שפה',.6,'#14524c');t.position.set(px,py+4.2,pz+s*.14);t.rotation.y=s>0?0:Math.PI;group.add(t);}
 driver(world,group,t=>{
  crown.rotation.y=t*.6;crown.rotation.x=t*.35;dodeca.rotation.z=t*.2;
  orbit.rotation.y=t*.9;ico.rotation.x=t*1.3;oct.rotation.y=t*1.5;tet.rotation.z=t*1.1;
  mb.rotation.y=t*.8;mb.rotation.x=.4+Math.sin(t*.4)*.2;
  kb.rotation.y=t*.45;kb.rotation.x=Math.sin(t*.3)*.3;
  const ph=(t*.06)%2,tt=ph<1?ph:2-ph,p=pcurve.getPoint(tt);parCat.position.set(p.x,p.y+.1,0);parCat.rotation.z=-Math.atan2(pcurve.getTangent(tt).y,pcurve.getTangent(tt).x)*0+pcurve.getTangent(tt).y*.5;
  for(let k=0;k<7;k++){const h=1+Math.max(0,Math.exp(-((k-3)*(k-3))/3.5)*7*(.75+.25*Math.sin(t*1.3+k*.8)));bars[k].scale.y=h;bars[k].position.y=h/2;}
  let hy=0;
  for(let i=0;i<wpos.count;i++){const x=wpos.getX(i),z=wpos.getZ(i),r=Math.hypot(x,z)*.8;const h=(r<.01?1:Math.sin(r*1.8-t*2.4)/(r*1.8))*3.4;wpos.setY(i,h);if(i===Math.floor(wpos.count/2))hy=h;}
  wpos.needsUpdate=true;wf.computeVertexNormals();wcat.position.y=wy+hy+.1;
  topCat.rotation.y=Math.sin(t*.5)*.3;barCat.rotation.y=Math.sin(t*.7)*.4;seqCat.rotation.y=Math.sin(t*.6)*.4;
 });
 group.traverse(o=>{const m=(o as THREE.Mesh).material as THREE.Material|undefined;if(m)m.userData.preserveRealismSurface=true});
 focus(group,0,26,0,40,64,40);
}
