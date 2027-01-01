import * as T from 'three';
import type {World} from './world';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
export const VISITORS_LIGHTHOUSE_ID='b-visitors-lighthouse-20270101';
/** The visitors' lighthouse: one clean tapered tower, a lit counter strip up its face, a turning light on top and a cat with binoculars on the balcony counting the guests. */
const tex=(draw:(c:CanvasRenderingContext2D)=>void)=>{const cv=document.createElement('canvas');cv.width=cv.height=256;const c=cv.getContext('2d')!;draw(c);const t=new T.CanvasTexture(cv);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
type Part=(g:T.BufferGeometry,m:T.Material,x?:number,y?:number,z?:number)=>T.Mesh;
export function visitorsLighthouse(part:Part,root:T.Group,world:World){
 const bands=new Map<T.Material,T.BufferGeometry[]>();
 const put=(g:T.BufferGeometry,m:T.Material,x=0,y=0,z=0)=>{const l=bands.get(m)??[];l.push(g.translate(x,y,z));bands.set(m,l)};
 // pale plaster with faint horizontal courses and grain, so the tower reads as built stone rather than plastic
 const plaster=tex(c=>{c.fillStyle='#f2ead9';c.fillRect(0,0,256,256);for(let i=0;i<9000;i++){const g=200+Math.floor(Math.random()*46);c.fillStyle=`rgba(${g},${g-8},${g-24},.10)`;c.fillRect(Math.random()*256,Math.random()*256,2,2)}for(let y=0;y<256;y+=32){c.fillStyle='rgba(160,146,120,.22)';c.fillRect(0,y,256,1)}for(let i=0;i<40;i++){c.fillStyle='rgba(150,136,110,.06)';c.fillRect(Math.random()*256,Math.random()*256,Math.random()*40+8,Math.random()*3+1)}});
 plaster.repeat.set(3,6);
 const stone=tex(c=>{c.fillStyle='#1d4a4f';c.fillRect(0,0,256,256);for(let i=0;i<7000;i++){const g=Math.floor(Math.random()*30);c.fillStyle=`rgba(${10+g},${60+g},${64+g},.35)`;c.fillRect(Math.random()*256,Math.random()*256,3,2)}for(let y=0;y<256;y+=64){c.fillStyle='rgba(0,0,0,.18)';c.fillRect(0,y,256,2)}});
 stone.repeat.set(4,2);
 const mat=(o:T.MeshStandardMaterialParameters)=>{const m=new T.MeshStandardMaterial(o);m.userData.preserveRealismSurface=true;return m};
 const cream=mat({map:plaster,color:'#ffffff',roughness:.82,metalness:0});
 const teal=mat({map:stone,color:'#ffffff',roughness:.7,metalness:.08});
 const gold=mat({color:'#d8a94b',roughness:.34,metalness:.6});
 const dark=mat({color:'#22303d',roughness:.5,metalness:.3});
 const sand=mat({color:'#dfa055',roughness:.62,metalness:.05});
 const glass=mat({color:'#dff0ef',roughness:.12,metalness:0,transparent:true,opacity:.4});
 const glow=new T.MeshBasicMaterial({color:'#fff2c0'});glow.userData.preserveRealismSurface=true;
 const cyl=(a:number,b:number,h:number,n=24,ts=0,tl=Math.PI*2)=>new T.CylinderGeometry(a,b,h,n,1,false,ts,tl);
 // stepped plinth, one colour, one gold edge
 put(cyl(3.5,3.8,.9),teal,0,.45);
 put(cyl(3.62,3.62,.12),gold,0,.96);
 // the tower: a single clean taper, no applied shapes
 put(cyl(1.5,2.6,20.4,32),cream,0,11.1);
 // two slim gold bands read as the tower's own courses
 for(const [r,y] of [[2.16,6.4],[1.72,15.6]] as [number,number][])put(cyl(r+.05,r+.09,.16,32),gold,0,y);
 // the visitor counter: one recessed strip of light up the face, brighter as it climbs
 const rad=(y:number)=>2.6-(2.6-1.5)*(y-.9)/20.4;
 put(cyl(rad(18.9)+.02,rad(4.1)+.03,14.9,14,-.14,.28),teal,0,11.5);
 put(cyl(rad(18.8)+.045,rad(4.2)+.055,.16,8,-.075,.15),glow,0,11.5);
 for(const y of [4.6,8.3,12,15.7,18.6])put(cyl(rad(y)+.035,rad(y)+.04,.1,6,-.1,.2),gold,0,y);
 // balcony: a plain ledge, a fine rail, thin posts
 put(cyl(2.3,2.3,.34,32),cream,0,21.45);
 put(cyl(2.32,2.32,.07,32),gold,0,22.05);
 for(let i=0;i<16;i++){const a=i/16*Math.PI*2;put(new T.CylinderGeometry(.035,.035,.62,6),gold,Math.cos(a)*2.28,21.78,Math.sin(a)*2.28)}
 // lantern room: glass, six fine mullions, one bright lamp
 put(cyl(1.34,1.34,2.5,24),glass,0,22.9);
 for(let i=0;i<6;i++){const a=i/6*Math.PI*2;put(new T.CylinderGeometry(.055,.055,2.5,6),dark,Math.cos(a)*1.34,22.9,Math.sin(a)*1.34)}
 put(cyl(1.46,1.46,.16,24),gold,0,24.2);
 // roof: shallow cone, gold finial
 put(new T.ConeGeometry(1.8,1.05,24),teal,0,24.85);
 put(new T.CylinderGeometry(.05,.05,.6,8),gold,0,25.65);
 put(new T.SphereGeometry(.14,10,8),gold,0,25.95);
 // the cat on the balcony, big enough to read from the path, binoculars up
 const k=2.0,cx=0,cz=1.62,cy=21.62;
 put(new T.SphereGeometry(.27*k,14,12),sand,cx,cy+.3*k,cz);
 put(new T.SphereGeometry(.22*k,14,12),sand,cx,cy+.74*k,cz+.02);
 for(const s of [-1,1])put(new T.ConeGeometry(.09*k,.19*k,7),sand,cx+s*.12*k,cy+.95*k,cz);
 for(const s of [-1,1])put(new T.CylinderGeometry(.05*k,.05*k,.26*k,8),dark,cx+s*.09*k,cy+.78*k,cz+.2);
 put(new T.CylinderGeometry(.055*k,.055*k,.1*k,8),gold,cx+.09*k,cy+.8*k,cz+.34);
 put(new T.CylinderGeometry(.055*k,.055*k,.1*k,8),gold,cx-.09*k,cy+.8*k,cz+.34);
 for(const s of [-1,1])put(new T.CylinderGeometry(.045*k,.045*k,.2*k,8),sand,cx+s*.16*k,cy+.46*k,cz+.08);
 const tail=new T.CylinderGeometry(.045*k,.045*k,.95*k,8);tail.rotateX(.5);put(tail,sand,cx-.02*k,cy-.1*k,cz-.24);
 put(new T.SphereGeometry(.06*k,8,6),dark,cx-.02*k,cy+.6*k,cz-.3);
 // wall-mounted name plaque on the plinth, facing the path
 const sign=tex(c=>{c.fillStyle='#22303d';c.fillRect(0,0,512,128);c.strokeStyle='#d8a94b';c.lineWidth=7;c.strokeRect(5,5,502,118);c.fillStyle='#f2ead9';c.font='bold 56px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('מגדלור המבקרים',256,66)});
 sign.repeat.set(1,1);
 const signMat=new T.MeshStandardMaterial({map:sign,roughness:.55,metalness:.1});signMat.userData.preserveRealismSurface=true;
 const plaque=new T.Mesh(new T.PlaneGeometry(2.9,.72),signMat);plaque.position.set(0,2.35,2.42);plaque.userData={buildingId:VISITORS_LIGHTHOUSE_ID};root.add(plaque);
 // merge the static body into one mesh per material
 for(const [m,geos] of bands){const g=mergeGeometries(geos);geos.forEach(v=>v.dispose());if(!g)continue;part(g,m)}
 // the light turns on its own pivot
 const beam=new T.Group();beam.position.set(0,22.9,0);beam.userData.phase=0;root.add(beam);
 const lamp=new T.Mesh(new T.SphereGeometry(.4,16,12),glow);lamp.userData.noMerge=true;beam.add(lamp);
 for(const [len,rad,op] of [[15,.9,.2],[9,.45,.3]] as [number,number,number][]){const cone=new T.Mesh(new T.ConeGeometry(rad,len,18,1,true),new T.MeshBasicMaterial({color:'#ffeab0',transparent:true,opacity:op,side:T.DoubleSide,depthWrite:false}));cone.rotation.z=Math.PI/2;cone.position.set(len/2,0,0);cone.userData.noMerge=true;beam.add(cone)}
 world.animated.push(beam);
 beam.userData.dreamTick=(t:number)=>{beam.rotation.y=t*.45};
}
