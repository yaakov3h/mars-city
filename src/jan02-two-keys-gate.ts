import * as T from 'three';
import type {World} from './world';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
export const TWO_KEYS_GATE_ID='b-two-keys-gate-20270102';
/** The gate of the two keys: one clean arch, a cat on each side holding a key, and a keyhole keystone that opens only when both turn together. */
const tex=(draw:(c:CanvasRenderingContext2D)=>void)=>{const cv=document.createElement('canvas');cv.width=cv.height=256;const c=cv.getContext('2d')!;draw(c);const t=new T.CanvasTexture(cv);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
type Part=(g:T.BufferGeometry,m:T.Material,x?:number,y?:number,z?:number)=>T.Mesh;
export function twoKeysGate(part:Part,root:T.Group,world:World){
 const plaster=tex(c=>{c.fillStyle='#f2ead9';c.fillRect(0,0,256,256);for(let i=0;i<9000;i++){const g=200+Math.floor(Math.random()*46);c.fillStyle=`rgba(${g},${g-8},${g-24},.10)`;c.fillRect(Math.random()*256,Math.random()*256,2,2)}for(let y=0;y<256;y+=42){c.fillStyle='rgba(160,146,120,.20)';c.fillRect(0,y,256,1)}});
 plaster.repeat.set(2,4);
 const stone=tex(c=>{c.fillStyle='#1d4a4f';c.fillRect(0,0,256,256);for(let i=0;i<7000;i++){const g=Math.floor(Math.random()*30);c.fillStyle=`rgba(${10+g},${60+g},${64+g},.35)`;c.fillRect(Math.random()*256,Math.random()*256,3,2)}for(let y=0;y<256;y+=64){c.fillStyle='rgba(0,0,0,.18)';c.fillRect(0,y,256,2)}});
 stone.repeat.set(3,2);
 const mat=(o:T.MeshStandardMaterialParameters)=>{const m=new T.MeshStandardMaterial(o);m.userData.preserveRealismSurface=true;return m};
 const cream=mat({map:plaster,roughness:.82,metalness:0});
 const teal=mat({map:stone,roughness:.7,metalness:.08});
 const gold=mat({color:'#d8a94b',roughness:.32,metalness:.62});
 const dark=mat({color:'#22303d',roughness:.5,metalness:.3});
 const sand=mat({color:'#dfa055',roughness:.62,metalness:.05});
 const bands=new Map<T.Material,T.BufferGeometry[]>();
 const put=(g:T.BufferGeometry,m:T.Material,x=0,y=0,z=0)=>{const l=bands.get(m)??[];l.push(g.translate(x,y,z));bands.set(m,l)};
 const box=(w:number,h:number,d:number)=>new T.BoxGeometry(w,h,d);
 // low paving pad, one colour, one gold edge
 put(new T.CylinderGeometry(5.7,6.0,.3,32),teal,0,.15);
 put(new T.CylinderGeometry(5.75,5.75,.06,32),gold,0,.32);
 // two plain pylons
 for(const s of [-1,1]){
  put(box(1.25,12.5,1.25),cream,s*3.2,6.55);
  put(box(1.37,.1,1.37),gold,s*3.2,12.45);
  put(box(1.45,.4,1.45),teal,s*3.2,12.72);
 }
 // one shallow arch between them, with a fine teal line under it
 put(new T.TorusGeometry(2.45,.28,16,48,Math.PI),cream,0,12.95);
 put(new T.TorusGeometry(2.15,.06,10,48,Math.PI),teal,0,12.95);
 // keystone with a keyhole, the only gold on the arch
 put(box(.72,1.0,.9),gold,0,15.5);
 put(new T.CylinderGeometry(.08,.08,.26,10),dark,0,15.55,.48);
 put(new T.SphereGeometry(.11,10,8),dark,0,15.34,.48);
 // a cat on top of each pillar, each holding a key that leans toward the keystone
 for(const s of [-1,1]){
  const k=1.9,cx=s*3.2,cz=.15,cy=12.95;
  const body=new T.SphereGeometry(.29*k,16,14);body.scale(1,1.05,.95);put(body,sand,cx,cy+.3*k,cz);
  put(new T.SphereGeometry(.19*k,16,14),sand,cx,cy+.78*k,cz+.03);
  put(new T.SphereGeometry(.1*k,12,10),sand,cx,cy+.7*k,cz+.18);
  for(const e of [-1,1]){const ear=new T.ConeGeometry(.1*k,.22*k,8);ear.rotateZ(e*.18);put(ear,sand,cx+e*.11*k,cy+1.0*k,cz)}
  for(const e of [-1,1])put(new T.CylinderGeometry(.045*k,.045*k,.22*k,8),sand,cx+e*.17*k,cy+.42*k,cz+.1);
  const tail=new T.CylinderGeometry(.05*k,.035*k,.9*k,8);tail.rotateX(.45);put(tail,sand,cx+s*.02*k,cy+.05*k,cz-.24);
  for(const e of [-1,1])put(new T.SphereGeometry(.032*k,8,6),dark,cx+e*.07*k,cy+.82*k,cz+.18);
  // the key: a big ring and a shaft with two teeth, held up and leaning toward the keyhole
  const lean=s*.42,kx=cx-s*.26*k,ky=cy+.55*k,kz=cz+.2;
  const rot=(g:T.BufferGeometry)=>{g.rotateZ(lean);return g};
  put(rot(new T.TorusGeometry(.17,.055,10,22)),gold,kx,ky+1.2,kz);
  put(rot(new T.CylinderGeometry(.06,.06,1.2,10)),gold,kx,ky+.55,kz);
  put(rot(new T.BoxGeometry(.3,.11,.11)),gold,kx+.13,ky+.12,kz);
  put(rot(new T.BoxGeometry(.24,.11,.11)),gold,kx+.1,ky-.06,kz);
 }
 // wall-mounted name plaque on the left pylon, facing the path
 const sign=(()=>{const cv=document.createElement('canvas');cv.width=512;cv.height=128;const c=cv.getContext('2d')!;c.fillStyle='#22303d';c.fillRect(0,0,512,128);c.strokeStyle='#d8a94b';c.lineWidth=8;c.strokeRect(7,7,498,114);c.fillStyle='#f2ead9';c.font='bold 46px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('שער שני המפתחות',256,68);const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t})();
 sign.repeat.set(1,1);
 const signMat=new T.MeshStandardMaterial({map:sign,roughness:.55,metalness:.1});signMat.userData.preserveRealismSurface=true;
 // one plaque on each face of the left pylon so the name reads the right way round from either side
 for(const s of [-1,1]){
  const plaque=new T.Mesh(new T.PlaneGeometry(1.06,.265),signMat);
  plaque.position.set(-3.2,8.6,s*.641);
  if(s<0)plaque.rotation.y=Math.PI;
  plaque.userData={buildingId:TWO_KEYS_GATE_ID};root.add(plaque);
 }
 // merge the static body into one mesh per material
 for(const [m,geos] of bands){const g=mergeGeometries(geos);geos.forEach(v=>v.dispose());if(!g)continue;part(g,m)}
}
