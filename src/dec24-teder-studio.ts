import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import type {World} from './world';
import {catlishNear} from './dec24-catlish';

export const TEDER_HOST='b-frequency-island-20261013';
export const TEDER_ON='2026-12-24T19:52:03+02:00';
export function tederVisible(mode:string,asOf?:string){return mode==='live'&&(!asOf||Date.parse(asOf)>=Date.parse(TEDER_ON));}
export const TEDER_CHANNELS=[
 {he:'חדשות מסלול',en:'Orbit Bulletin',textHe:'עדכון בדיוני: הזריחה נצפתה מעל הקניון.',textEn:'Fictional bulletin: sunrise crossed the canyon.',color:'#4ac9b6',symbol:'01'},
 {he:'גלי המדבר',en:'Desert Waves',textHe:'שידור בדיוני: אות קצר מהצד השני של הדיונה.',textEn:'Fictional transmission: a short signal from behind the dune.',color:'#dd8a58',symbol:'02'},
 {he:'חלון למאדים',en:'Mars Window',textHe:'שידור בדיוני: תמונה מהתצפית הגבוהה.',textEn:'Fictional broadcast: a picture from the high lookout.',color:'#a096d9',symbol:'03'},
] as const;
type Part=(g:T.BufferGeometry,m:T.Material,x?:number,y?:number,z?:number)=>T.Mesh;
const mat=(color:string,metalness=.38)=>{const m=new T.MeshStandardMaterial({color,metalness,roughness:.47});m.userData.preserveRealismSurface=true;return m};
const gold=mat('#d39951',.61),copper=mat('#9e482e',.48),bronze=mat('#583826'),warm=mat('#d7c0a0'),blue=mat('#225b64'),ink=mat('#202628');
const strip=new T.MeshBasicMaterial({color:'#63f4e1'}), ivory=new T.MeshBasicMaterial({color:'#f6d397'});
function display(){
 const c=document.createElement('canvas');c.width=512;c.height=384;const ctx=c.getContext('2d')!;
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;const m=new T.MeshBasicMaterial({map:tex});m.userData.buildOwned=true;m.userData.preserveRealismSurface=true;
 const paint=(index:number)=>{const v=TEDER_CHANNELS[index];if(!v)return;ctx.fillStyle='#172e38';ctx.fillRect(0,0,512,384);ctx.fillStyle=v.color;ctx.beginPath();ctx.roundRect(16,13,480,341,46);ctx.fill();ctx.fillStyle='#a64636';ctx.beginPath();ctx.arc(256,151,59,0,Math.PI*2);ctx.fill();ctx.fillStyle='#aa523c';ctx.beginPath();ctx.moveTo(21,292);ctx.lineTo(104,234);ctx.lineTo(176,263);ctx.lineTo(244,237);ctx.lineTo(351,273);ctx.lineTo(434,220);ctx.lineTo(489,272);ctx.lineTo(489,330);ctx.lineTo(21,330);ctx.fill();ctx.strokeStyle='#fff1c8';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(208,294);ctx.lineTo(258,165);ctx.lineTo(305,294);ctx.moveTo(224,251);ctx.lineTo(291,251);ctx.stroke();
 for(const r of [70,98])for(const a of [-1,1]){ctx.beginPath();ctx.arc(259,171,r,a===1?-.63:Math.PI-.63,a===1?.63:Math.PI+.63);ctx.stroke();}
 ctx.fillStyle='#203342';ctx.fillRect(30,291,452,43);ctx.fillStyle='#fff0cf';ctx.font='bold 27px Arial';ctx.textAlign='center';ctx.fillText('TEDER ACHER  /  '+v.symbol,256,322);ctx.font='bold 19px Arial';ctx.fillText(v.en.toUpperCase(),256,47);tex.needsUpdate=true;};paint(0);return {m,paint};
}
export function tederStudio(part:Part,host:T.Group,world:World){
 const screen=display();const near=new T.Group();near.name='Teder Acher near details';near.visible=false;host.add(near);
 const base=new Map<T.Material,T.BufferGeometry[]>(),fine=new Map<T.Material,T.BufferGeometry[]>();
 const put=(g:T.BufferGeometry,m:T.Material,x=0,y=0,z=0,detail=false)=>{g.translate(x,y,z);const b=detail?fine:base,list=b.get(m)??[];list.push(g);b.set(m,list);};
 const box=(x:number,y:number,z:number)=>new T.BoxGeometry(x,y,z);
 const cyl=(a:number,b:number,h:number,n=18)=>new T.CylinderGeometry(a,b,h,n);
 const ring=(r:number,t:number,n=30)=>new T.TorusGeometry(r,t,6,n);
 const ball=(r:number)=>new T.SphereGeometry(r,16,10);
 const tube=(v:T.Vector3[],r:number)=>new T.TubeGeometry(new T.CatmullRomCurve3(v),24,r,6,false);
 const rounded=(w:number,h:number,d:number,r:number)=>{const x=w/2,y=h/2,sh=new T.Shape();sh.moveTo(-x+r,-y);sh.lineTo(x-r,-y);sh.quadraticCurveTo(x,-y,x,-y+r);sh.lineTo(x,y-r);sh.quadraticCurveTo(x,y,x-r,y);sh.lineTo(-x+r,y);sh.quadraticCurveTo(-x,y,-x,y-r);sh.lineTo(-x,-y+r);sh.quadraticCurveTo(-x,-y,-x+r,-y);return new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:false,curveSegments:5});};
 // Mount new studio over the original island, leaving its three rooms and existing entry intact.
 put(cyl(5.8,6.2,.45),bronze,0,5.31,-.47);put(cyl(5.6,5.9,.26),gold,0,5.61,-.47);put(cyl(4.72,5.2,.35),warm,0,5.90,-.5);
 put(rounded(6.04,4.86,1.03,.78),bronze,-2.54,8.14,1.50);put(rounded(5.77,4.63,.23,.69),gold,-2.54,8.14,2.49);
 put(rounded(5.26,4.14,.16,.58),ink,-2.54,8.14,2.70);put(new T.PlaneGeometry(5.08,3.91).toNonIndexed(),screen.m,-2.54,8.14,2.871);
 put(rounded(5.10,4.56,.93,.56),blue,3.05,8.11,1.25);put(cyl(2.28,2.28,.57,28).rotateX(Math.PI/2),bronze,3.05,8.11,2.31);
 put(ring(2.14,.188),gold,3.05,8.11,2.62);put(cyl(1.85,1.85,.16,28).rotateX(Math.PI/2),copper,3.05,8.11,2.65);
 put(ring(.95,.077),strip,3.05,8.11,2.78);put(cyl(.83,.89,.58,24).rotateX(Math.PI/2),gold,3.05,8.11,2.93);put(cyl(.57,.68,.05,24).rotateX(Math.PI/2),warm,3.05,8.11,3.23);
 for(let i=0;i<36;i++){const a=i*Math.PI/18;put(box(.09,i%3?.16:.29,.041).rotateZ(a),ivory,3.05-Math.sin(a)*1.67,8.11+Math.cos(a)*1.67,2.756,true);}
 for(let i=0;i<6;i++)put(box(.50,.12,.08),gold,.84,7.05+i*.38,2.20,true);
 // Bronze planet and paired fins are retained from the city view.
 put(cyl(.81,1.51,6.95,12),gold,0,13.38,-.72);put(cyl(1.27,1.50,.36,12),bronze,0,10.32,-.72);put(cyl(1.08,1.21,.26,12),warm,0,15.79,-.72);
 put(box(.27,4.35,.13),strip,0,13.42,.63);
 put(ball(1.75),copper,0,18.02,-.72);put(ring(2.18,.10,36).rotateX(1.22),gold,0,18.04,-.72);put(ring(1.98,.095,36).rotateY(.40),gold,0,18.04,-.72);put(cyl(.062,.15,3,8),gold,0,20.5,-.72);put(ball(.24),ivory,0,22.08,-.72);
 for(const s of [-1,1]){
  const wing=[new T.Vector3(s*2.03,10.10,-.85),new T.Vector3(s*3.42,11.20,-1.06),new T.Vector3(s*3.55,13.30,-1.22),new T.Vector3(s*4.65,15.35,-1.47),new T.Vector3(s*5.12,16.8,-1.77)];
  put(tube(wing,.25),gold);put(tube(wing.map(p=>p.clone().add(new T.Vector3(0,0,.30))),.095),strip);
  for(let i=0;i<3;i++){const a=wing[i+1];put(box(.29,2.9-i*.27,.90).rotateZ(s*-.19),blue,a.x,a.y-1.10,a.z);put(box(.095,2.6-i*.21,.08).rotateZ(s*-.19),strip,a.x,a.y-1.10,a.z+.46,true);}
  put(cyl(.56,.12,.29,12).rotateX(Math.PI/2).rotateY(s*.28),gold,s*1.48,14.44,.07,true);
 }
 for(const [m,geos] of base){const unify=geos.some(g=>!g.index)?geos.map(g=>g.index?g.toNonIndexed():g):geos;const geo=mergeGeometries(unify);for(const g of new Set([...geos,...unify]))g.dispose();if(geo){const o=part(geo,m);o.userData.noSignature=true;}}
 for(const [m,geos] of fine){const geo=mergeGeometries(geos);geos.forEach(g=>g.dispose());if(geo){const o=new T.Mesh(geo,m);o.userData.noMerge=true;o.userData.noSignature=true;near.add(o);}}
 world.sceneDetails.push(()=>{const p=host.position;near.visible=catlishNear(Math.hypot(p.x-world.camera.position.x,p.y+12-world.camera.position.y,p.z-world.camera.position.z),near.visible);});
 host.userData.tederChannel=screen.paint;
}
