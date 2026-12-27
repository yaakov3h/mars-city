import * as T from 'three';
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
import type {World} from './world';
import {catlishNear} from './dec24-catlish';
export const CROSSING_HALL_ID='b-crossing-hall-20261224';
export const CROSSING_HALL_PLOT={q:4,r:3} as const;
export const CROSSING_HALL_ENTRY={x:0,z:7.34} as const;
export const CROSSING_BANNERS=['#1d6684','#ae392f','#457952','#79538c'] as const;
type Part=(g:T.BufferGeometry,m:T.Material,x?:number,y?:number,z?:number)=>T.Mesh;
const stone='#ad8c73', gold='#d2aa61', dark='#3f3339', warm='#e4c99f', teal='#31d9db';
const mk=(color:string,metalness=.30)=>{const m=new T.MeshStandardMaterial({color,roughness:.55,metalness,side:T.DoubleSide});m.userData.preserveRealismSurface=true;return m;};
const mat={stone:mk(stone),gold:mk(gold,.52),dark:mk(dark),warm:mk(warm),teal:new T.MeshBasicMaterial({color:teal}),crystal:mk('#6dd8f5',.44),banners:CROSSING_BANNERS.map(c=>mk(c))};
const box=(a:number,b:number,c:number)=>new T.BoxGeometry(a,b,c), cyl=(a:number,b:number,h:number,n=12)=>new T.CylinderGeometry(a,b,h,n);
const point=(a:number,r:number,y:number)=>new T.Vector3(Math.sin(a)*r,y,Math.cos(a)*r);
const band=(r:number,t:number)=>new T.TorusGeometry(r,t,5,40).rotateX(Math.PI/2);
export function crossingHall(part:Part,root:T.Group,world:World){
 const core=new Map<T.Material,T.BufferGeometry[]>(),detail=new Map<T.Material,T.BufferGeometry[]>();
 const near=new T.Group();near.name='Crossing Hall near details';near.visible=false;root.add(near);
 function put(g:T.BufferGeometry,m:T.Material,x=0,y=0,z=0,fine=false){const geo=g.index?g:mergeVertices(g);if(geo!==g)g.dispose();geo.translate(x,y,z);const bins=fine?detail:core;const list=bins.get(m)??[];list.push(geo);bins.set(m,list);}
 const step=cyl(6.35,6.5,.7,10);put(step,mat.dark,0,.19);put(cyl(6.08,6.35,.43,10),mat.stone,0,.64);put(cyl(5.92,6.13,.17,10),mat.gold,0,.94);put(cyl(5.58,5.78,.20,14),mat.warm,0,1.10);
 for(let j=0;j<5;j++)put(box(2.28+(j*.16),.21,.49),j===4?mat.dark:mat.stone,0,.69-j*.16,5.52+j*.41);
 const roof=8.58;
 for(let i=0;i<8;i++){
  const a=(i+.5)*Math.PI/4,p=point(a,5.0,0);put(cyl(.52,.66,7.12,5),mat.stone,p.x,4.70,p.z);put(cyl(.72,.80,.38,5),mat.dark,p.x,1.39,p.z);put(cyl(.69,.63,.27,5),mat.gold,p.x,7.96,p.z);
  const outer=point(a,5.52,0);put(cyl(.09,.09,6.1,6),mat.gold,outer.x,4.72,outer.z,true);
 }
 put(band(5.02,.37),mat.dark,0,roof);put(band(5.12,.105),mat.gold,0,roof+.29);put(band(5.20,.08),mat.teal,0,roof-.19);
 function arc(a:number,points:[number,number][],m:T.Material,thickness:number,fine=false){const curve=new T.CatmullRomCurve3(points.map(([r,y])=>point(a,r,y)));put(new T.TubeGeometry(curve,16,thickness,5,false),m,0,0,0,fine);}
 for(let i=0;i<8;i++){const a=i*Math.PI/4;arc(a,[[4.99,roof],[4.42,10.48],[3.37,12.06],[1.93,13.05],[.69,13.49]],mat.gold,.135);arc(a+.042,[[4.72,roof+.18],[4.13,10.38],[3.14,11.86],[1.80,12.85],[.64,13.31]],mat.teal,.044,true);}
 put(cyl(.43,.68,.35,8),mat.gold,0,13.53);put(new T.OctahedronGeometry(.94).scale(.80,1.88,.8),mat.crystal,0,11.57);put(cyl(.08,.08,.59,6),mat.gold,0,12.99);
 put(cyl(1.96,2.39,.36,12),mat.dark,0,1.61);put(cyl(1.99,1.99,.19,12),mat.gold,0,1.88);put(cyl(1.76,1.80,.14,16),mat.teal,0,1.99);put(new T.OctahedronGeometry(.71).scale(1.49,.74,1.03),mat.warm,-.52,2.37,-.16);put(new T.OctahedronGeometry(.55).scale(1.43,.83,1.32),mat.warm,.51,2.30,.38);for(const x of [-1,1])put(box(.069,.035,2.04),mat.gold,x*.79,2.07,0,true);put(box(1.60,.032,.05),mat.gold,0,2.10,.40,true);
 const crest=(i:number)=>{
  const sh=new T.Shape();sh.moveTo(-.92,1.38);sh.lineTo(.92,1.38);sh.lineTo(.92,-.77);sh.lineTo(0,-1.43);sh.lineTo(-.92,-.77);sh.closePath();
  const a=[-.64,.64,-2.50,2.50][i],p=point(a,5.19,0),rot=(g:T.BufferGeometry)=>g.rotateY(a);
  put(rot(new T.ShapeGeometry(sh)),mat.banners[i],p.x,6.40,p.z);put(rot(box(1.99,.12,.11)),mat.gold,p.x,7.82,p.z);
  const v=point(a,5.24,0);const sigils=[new T.OctahedronGeometry(.36).scale(1,1.47,.11),new T.ConeGeometry(.40,.77,3).scale(1,1,.12),new T.TorusGeometry(.29,.073,5,19),new T.CircleGeometry(.32,7)];
  const sigil=sigils[i];sigils.forEach(g=>{if(g!==sigil)g.dispose();});put(rot(sigil),mat.gold,v.x,6.56,v.z);
  for(const x of [-.72,.72]){const pp=point(a,5.21,0);put(rot(box(.06,1.74,.06).translate(x,0,0)),mat.gold,pp.x,6.63,pp.z,true);}
 };
 CROSSING_BANNERS.forEach((_,i)=>crest(i));
 const label=document.createElement('canvas');label.width=384;label.height=96;const ctx=label.getContext('2d')!;ctx.fillStyle='#2f2934';ctx.fillRect(0,0,384,96);ctx.strokeStyle='#d2aa61';ctx.lineWidth=6;ctx.strokeRect(4,4,376,88);ctx.font='bold 39px Arial';ctx.textAlign='center';ctx.fillStyle='#ffe7b3';ctx.fillText('היכל המעבר',192,62);const tex=new T.CanvasTexture(label);tex.colorSpace=T.SRGBColorSpace;
 const lettering=new T.MeshBasicMaterial({map:tex});lettering.userData.buildOwned=true;lettering.userData.preserveRealismSurface=true;put(box(2.46,.65,.19),mat.dark,0,7.65,5.37);put(new T.PlaneGeometry(2.32,.56),lettering,0,7.65,5.48);
 for(const [m,geos] of [...core,...detail]){const g=mergeGeometries(geos);geos.forEach(x=>x.dispose());if(!g)continue;if(detail.get(m)===geos){const mesh=new T.Mesh(g,m);mesh.userData.noMerge=true;near.add(mesh);}else{const mesh=part(g,m);mesh.userData.noSignature=true;}}
 world.sceneDetails.push(()=>{const p=root.position;near.visible=catlishNear(Math.hypot(p.x-world.camera.position.x,p.y+6-world.camera.position.y,p.z-world.camera.position.z),near.visible);});
}
