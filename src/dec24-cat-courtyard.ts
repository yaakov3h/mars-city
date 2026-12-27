import * as T from 'three';
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
import {catlishNear} from './dec24-catlish';
import type {World} from './world';
export const CAT_COURTYARD_ID='b-cat-courtyard-20261224';
export const CAT_COURTYARD_PLOT={q:-5,r:-1} as const;
export const CAT_COURTYARD_ENTRY={x:0,z:7.25} as const;
export const CAT_HOMES=[
 {he:'בית הנחושת',en:'Copper pod',residentHe:'ג׳ינג׳ר שומר על כרית השמש העגולה.',residentEn:'Ginger guards the round sun cushion.',x:-3.9,y:2.5,z:2.28},
 {he:'דירות הכפות',en:'Paw apartments',residentHe:'פיח חיכה ליד המדף, וענן מצא מיטה בקומה העליונה.',residentEn:'Soot waited by the shelves while Cloud found a bed upstairs.',x:0,y:4.98,z:.78},
 {he:'בית הגן',en:'Garden house',residentHe:'נענע ישנה לצד העציצים.',residentEn:'Mint naps beside the planters.',x:3.9,y:2.9,z:2.28},
] as const;
type Part=(g:T.BufferGeometry,m:T.Material,x?:number,y?:number,z?:number)=>T.Mesh;
const m=(color:string,metalness=.28)=>{const a=new T.MeshStandardMaterial({color,roughness:.59,metalness,side:T.DoubleSide});a.userData.preserveRealismSurface=true;return a;};
const cream=m('#f1c7a4'),copper=m('#bd7249',.5),pale=m('#faebc4'),gold=m('#c69e61',.5),teal=m('#4e9d94'),dark=m('#4e3d3f'),plant=m('#8bad69'),ginger=m('#f3a95e'),soot=m('#414652'),cloud=m('#ffead5'),mint=m('#b4a498'),blanket=m('#e08e77');
const glass=new T.MeshStandardMaterial({color:'#80c4bf',transparent:true,opacity:.26,metalness:.15,roughness:.33,depthWrite:false,side:T.DoubleSide});glass.userData.preserveRealismSurface=true;
const box=(x:number,y:number,z:number)=>new T.BoxGeometry(x,y,z),cyl=(a:number,b:number,h:number,n=12)=>new T.CylinderGeometry(a,b,h,n);
const ball=(x:number,y=x,z=x)=>new T.SphereGeometry(1,14,9).scale(x,y,z);
const ring=(r:number,t:number)=>new T.TorusGeometry(r,t,6,24);
const hull=(r:number,d:number)=>new T.SphereGeometry(r,20,14,0,Math.PI*2,0,Math.PI/2).scale(1,1,d);
export function catCourtyard(part:Part,root:T.Group,w:World){
 const inside=CAT_HOMES.map((h,i)=>{const g=new T.Group();g.name=`Cat courtyard room ${i+1}`;g.visible=false;root.add(g);return g;});
 const near=new T.Group();near.name='Cat courtyard near details';near.visible=false;root.add(near);
 const covers=CAT_HOMES.map(()=>[] as T.Mesh[]),groups=new Map<T.Object3D,Map<T.Material,T.BufferGeometry[]>>();let open=-1;
 function put(g:T.BufferGeometry,material:T.Material,x=0,y=0,z=0,parent:T.Object3D=root){const geo=g.index?g:mergeVertices(g);if(geo!==g)g.dispose();const bin=groups.get(parent)??new Map<T.Material,T.BufferGeometry[]>(),list=bin.get(material)??[];list.push(geo.translate(x,y,z));bin.set(material,list);groups.set(parent,bin);}
 const base=.65;
 put(cyl(7.37,7.52,.50,6),dark,0,.12);put(cyl(7.24,7.42,.32,6),cream,0,.47);put(cyl(7.19,7.31,.10,6),gold,0,.68);
 put(box(2.86,.10,5.24),pale,0,.72,3.95);for(const s of [-1,1]){put(box(4.32,.10,1.56),pale,s*2.73,.73,3.36);for(let i=0;i<4;i++)put(box(.14,.035,1.65),gold,s*(1.29+i*.68),.8,3.36,near);}
 for(let i=0;i<3;i++)put(box(2.28+i*.15,.14,.48),pale,0,.58-i*.13,6.29+.42*i);
 function partCover(i:number,g:T.BufferGeometry,material:T.Material,x:number,y:number,z:number){const a=part(g,material,x,y,z);a.userData.noMerge=true;a.userData.noSignature=true;covers[i].push(a);return a;}
 // West: a copper capsule, cut away on demand without removing the outer ring.
 put(cyl(2.12,2.35,.51,14),dark,-3.9,1.0,1.08);put(cyl(2.06,2.17,.19,14),gold,-3.9,1.35,1.08);
 put(hull(2.03,.77),copper,-3.9,2.38,.96);put(box(3.63,1.41,.21),copper,-3.9,2.05,.21);
 for(const s of [-1,1])put(box(.24,1.57,1.72),copper,-3.9+s*1.78,1.96,1.04);
 put(ring(1.03,.11),gold,-3.9,2.33,2.49);partCover(0,cyl(.94,.94,.085,24).rotateX(Math.PI/2),dark,-3.9,2.33,2.52);partCover(0,cyl(.68,.68,.09,20).rotateX(Math.PI/2),teal,-3.9,2.33,2.55);
 put(ring(.23,.047),gold,-3.9,3.45,2.22,near);put(box(1.44,.12,1.12),pale,-3.9,.86,2.92);
 // Centre: walk-up apartments, roof terrace and two furnished cutaway floors.
 put(box(3.16,7.52,.24),teal,0,4.63,-2.56);for(const s of [-1,1]){put(box(.26,7.52,3.00),cream,s*1.47,4.63,-1.15);put(box(.13,7.62,.23),gold,s*1.52,4.61,.43);}
 for(const y of [1.08,3.59,6.16,8.44])put(box(3.48,.23,3.24),cream,0,y,-1.08);
 partCover(1,box(2.92,2.28,.18),teal,0,2.34,.52);partCover(1,box(2.92,2.35,.18),pale,0,4.87,.52);partCover(1,box(2.92,2.01,.18),cream,0,7.19,.52);
 for(const y of [2.39,4.95,7.15]){partCover(1,ring(.55,.075),gold,.33,y,.647);partCover(1,cyl(.49,.49,.08,14).rotateX(Math.PI/2),teal,.33,y,.662);}
 put(box(3.61,.18,3.34),teal,0,8.59,-1.13);put(box(2.23,.22,.2),gold,0,9.04,-2.38);for(const s of [-1,1]){put(box(.12,.57,.12),gold,s*1.03,8.93,-2.38);put(cyl(.22,.28,.36,10),copper,s*1.16,8.88,-.06,near);put(ball(.28,.26,.28),plant,s*1.16,9.10,-.06,near);}
 // East: a translucent garden pod with a permanent arched frame.
 put(cyl(2.22,2.33,.43,14),teal,3.9,.95,1.00);put(cyl(2.18,2.22,.21,14),gold,3.9,1.25,1.00);
 put(hull(2.18,.83),glass,3.9,2.32,.98);for(const a of [.1,1.03,1.97])put(new T.TorusGeometry(2.16,.061,6,26,Math.PI).rotateY(a).scale(1,1,.88),gold,3.9,2.32,1.00);
 for(const i of [1,2,3,4,5,6,7]){const a=i*Math.PI/4;put(cyl(.075,.075,1,6),gold,3.9+Math.sin(a)*2.07,1.83,1+Math.cos(a)*1.77);}
 put(ring(.85,.096),teal,3.9,2.23,2.73);partCover(2,cyl(.75,.75,.095,20).rotateX(Math.PI/2),teal,3.9,2.23,2.77);put(box(1.39,.13,.8),pale,3.9,.87,3.08);
 // Four distinct cats. Coarse silhouettes remain even with interior details hidden.
 function cat(x:number,y:number,z:number,fur:T.Material,scale:number,parent:T.Object3D){const s=scale;
  put(ball(.49*s,.29*s,.32*s),fur,x,y+.27*s,z,parent);put(ball(.31*s,.33*s,.29*s),fur,x-.31*s,y+.52*s,z+.12*s,parent);
  for(const side of [-1,1]){put(new T.ConeGeometry(.118*s,.29*s,4).rotateZ(side*.23),fur,x+s*(-.31+side*.16),y+.82*s,z+.11*s,parent);put(ball(.052*s),dark,x+s*(-.31+side*.108),y+.57*s,z+.399*s,parent);}
  put(ball(.069*s),blanket,x-.30*s,y+.46*s,z+.41*s,parent);const tail=new T.CatmullRomCurve3([[.36,.28,0],[.61,.39,-.08],[.69,.66,-.1],[.58,.77,-.10]].map(([a,b,c])=>new T.Vector3(a*s,b*s,c*s)));put(new T.TubeGeometry(tail,8,.064*s,5,false),fur,x,y,z,parent);
 }
 cat(-3.9,1.53,2.16,ginger,1.08,inside[0]);cat(-.32,3.73,-.61,soot,1.13,inside[1]);cat(.53,6.29,-.71,cloud,.94,inside[1]);cat(4.31,1.50,1.63,mint,1.07,inside[2]);
 cat(-2.45,.77,4.66,ginger,.94,root);cat(2.55,.77,4.43,mint,1.03,root);
 put(cyl(1.07,1.05,.15,14),blanket,-3.9,1.50,1.70,inside[0]);put(cyl(.76,.77,.13,14),pale,-3.9,1.55,1.70,inside[0]);put(box(1.45,.18,1.20),blanket,.46,6.31,-.86,inside[1]);put(box(.60,.10,.60),pale,.99,6.45,-.95,inside[1]);put(cyl(.59,.60,.10,14),blanket,.34,1.25,-.88,inside[1]);put(ball(.14),copper,-.25,1.34,-.22,inside[1]);put(cyl(.48,.56,.14,16),teal,.60,1.30,-.89,inside[1]);
 for(let j=0;j<3;j++){put(box(1.08,.08,.28),gold,-.78,4.1+j*.48,-1.86,inside[1]);for(let k=0;k<4;k++)put(box(.10,.26,.16),k%2?blanket:teal,-1.09+k*.21,4.24+j*.48,-1.85,inside[1]);}
 for(const [x,z] of [[3.21,.38],[4.98,.51],[4.85,2.11]]){put(cyl(.30,.22,.37,9),copper,x,1.54,z,inside[2]);put(ball(.37,.31,.35),plant,x,1.84,z,inside[2]);}
 for(const x of [-5.52,-2.22,2.23,5.59]){put(cyl(.22,.16,.34,9),copper,x,.96,3.33,near);put(ball(.24,.22,.22),plant,x,1.19,3.33,near);}
 const name=document.createElement('canvas');name.width=384;name.height=96;const ctx=name.getContext('2d')!;ctx.fillStyle='#31444a';ctx.fillRect(0,0,384,96);ctx.strokeStyle='#d8ad61';ctx.lineWidth=6;ctx.strokeRect(4,4,376,88);ctx.fillStyle='#ffdf9a';ctx.font='bold 39px Arial';ctx.textAlign='center';ctx.fillText('חצר החתולים',192,62);const tex=new T.CanvasTexture(name);tex.colorSpace=T.SRGBColorSpace;
 const label=new T.MeshBasicMaterial({map:tex});label.userData.buildOwned=true;label.userData.preserveRealismSurface=true;put(box(2.32,.61,.17),dark,0,8.03,.63);put(new T.PlaneGeometry(2.17,.54),label,0,8.03,.73);
 for(const [group,bin] of groups)for(const [material,geos] of bin){const g=mergeGeometries(geos);geos.forEach(geo=>geo.dispose());if(!g)continue;if(group===root){const p=part(g,material);p.userData.noSignature=true;if(material===glass)p.userData.noMerge=true;}else{const p=new T.Mesh(g,material);p.userData.noMerge=true;group.add(p);}}
 root.userData.catRoomSelect=(i:number)=>{open=CAT_HOMES[i]?i:-1;root.userData.catRoomIndex=open;for(let j=0;j<inside.length;j++){inside[j].visible=open===j;for(const mesh of covers[j])mesh.visible=open!==j;}};
 root.userData.catRoomSelect(-1);
 w.sceneDetails.push(()=>{const p=root.position;near.visible=catlishNear(Math.hypot(p.x-w.camera.position.x,p.y+4-w.camera.position.y,p.z-w.camera.position.z),near.visible);});
}
