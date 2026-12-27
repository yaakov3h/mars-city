import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {catlishNear} from './dec24-catlish';
import type {World} from './world';
import {PROFESSIONS_ID} from './professions-exhibit';
export const OPTICAT_ID='b-opticat-20261224';
export const OPTICAT_PLOT={q:4,r:4} as const;
export const OPTICAT_ENTRY={x:0,z:7.17} as const;
export const OPTICAT_COLORS=['#ff754d','#ffb448','#fff278','#a4e76d','#5bf0dc','#6e9bff','#b983f7'] as const;
export const VOLTCAT_CIRCUIT={he:'וולטקאט: מעגל סגור',en:'Voltcat: closed circuit',heOff:'המעגל פתוח, הנורות כבויות.',enOff:'The circuit is open. The lamps are off.',heOn:'המעגל נסגר, והנורות נדלקו.',enOn:'The circuit closed and the lamps lit.'} as const;
type Part=(g:T.BufferGeometry,m:T.Material,x?:number,y?:number,z?:number)=>T.Mesh;
const mat=(color:string,metalness=.31)=>{const m=new T.MeshStandardMaterial({color,metalness,roughness:.55});m.userData.preserveRealismSurface=true;return m};
const brass=mat('#d3a65f',.52),navy=mat('#1d3752'),stone=mat('#dec5a0'),copper=mat('#75452e'),turq=mat('#267b86');
const anode=new T.MeshBasicMaterial({color:'#c5ffe5'});
function bar(a:T.Vector3,b:T.Vector3,r:number,n=7){const delta=b.clone().sub(a),mid=a.clone().add(b).multiplyScalar(.5);const g=new T.CylinderGeometry(r,r,delta.length(),n);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize()));return g.translate(mid.x,mid.y,mid.z);}
const v=(x:number,y:number,z:number)=>new T.Vector3(x,y,z);
export function opticat(part:Part,root:T.Group,world:World){
 const near=new T.Group();near.name='Opticat near details';near.visible=false;root.add(near);
 const outgoing=new Set<T.Material>(),rays:T.Mesh[]=[];
 const core=new Map<T.Material,T.BufferGeometry[]>(),fine=new Map<T.Material,T.BufferGeometry[]>();
 const push=(g:T.BufferGeometry,m:T.Material,x=0,y=0,z=0,isNear=false)=>{if(x||y||z)g.translate(x,y,z);const b=isNear?fine:core,list=b.get(m)??[];list.push(g);b.set(m,list);};
 const cyl=(a:number,b:number,h:number,n=14)=>new T.CylinderGeometry(a,b,h,n), box=(a:number,b:number,c:number)=>new T.BoxGeometry(a,b,c), ring=(r:number,t:number)=>new T.TorusGeometry(r,t,6,27);
 push(cyl(6.05,6.25,.70,6),navy,0,.14);push(cyl(5.97,6.16,.24,6),brass,0,.53);push(cyl(4.17,5.05,4.60,8),stone,0,2.83);push(cyl(3.88,4.29,.37,14),copper,0,5.22);push(cyl(3.83,3.88,.24,14),brass,0,5.44);
 for(let i=0;i<5;i++){const top=.63-i*.12;push(box(2.35,.24,.48),i%2?copper:stone,0,top-.12,5.26+i*.42);}
 push(box(2.31,3,.24),brass,0,2.3,5.09);push(box(1.81,2.49,.1),navy,0,2.22,5.24);push(box(.13,2.4,.10),anode,-.70,2.22,5.30);push(box(.13,2.4,.10),anode,.70,2.22,5.30);
 // Pavilion supports define a triangular silhouette even at low quality.
 for(const z of [-2.71,2.64])for(const side of [-1,1]){
  const a=v(side*4.73,.74,z),b=v(0,13.5,z);push(bar(a,b,.24,6),brass);push(bar(v(side*4.48,.86,z+.09),v(0,13.22,z+.09),.08,6),anode);
  push(box(.68,1.09,.65),copper,side*4.75,1.17,z);
 }
 push(bar(v(0,13.5,-2.79),v(0,13.5,2.74),.22,6),brass);
 const prism=new T.Shape();prism.moveTo(-2.26,0);prism.lineTo(2.26,0);prism.lineTo(.09,4.18);prism.closePath();
 const prismMat=new T.MeshStandardMaterial({color:'#91c8eb',transparent:true,opacity:.64,roughness:.25,metalness:.13,side:T.DoubleSide,depthWrite:false});prismMat.userData.buildOwned=true;prismMat.userData.preserveRealismSurface=true;
 push(new T.ExtrudeGeometry(prism,{depth:2.07,bevelEnabled:false}),prismMat,0,6.25,-1.04);
 for(const z of [-1.04,1.03])for(const [a,b] of [[v(-2.26,6.25,z),v(2.26,6.25,z)],[v(-2.26,6.25,z),v(.09,10.43,z)],[v(2.26,6.25,z),v(.09,10.43,z)]])push(bar(a,b,.064),anode);
 push(bar(v(-4.90,.60,0),v(-4.90,8.59,0),.108,7),copper);push(box(.55,.20,.60),brass,-4.90,.72,0);push(cyl(.47,.61,1.04).rotateZ(Math.PI/2),navy,-4.90,8.57,0);push(cyl(.31,.38,.14).rotateZ(Math.PI/2),anode,-4.34,8.57,0);
 push(bar(v(-4.25,8.57,0),v(-1.01,8.22,0),.072),anode);
 for(const [i,color] of OPTICAT_COLORS.entries()){
  const m=new T.MeshBasicMaterial({color});m.userData.buildOwned=true;outgoing.add(m);
  push(bar(v(.92,8.04,0),v(6.35,9.0-i*.66,-.89+i*.27),.043,5),m);
 }
 const label=document.createElement('canvas');label.width=384;label.height=96;const ctx=label.getContext('2d')!;ctx.fillStyle='#192f43';ctx.fillRect(0,0,384,96);ctx.strokeStyle='#c7a571';ctx.lineWidth=5;ctx.strokeRect(4,4,376,88);ctx.font='bold 44px Arial';ctx.textAlign='center';ctx.fillStyle='#ffe4ab';ctx.fillText('אופטיקאט',192,64);const tex=new T.CanvasTexture(label);tex.colorSpace=T.SRGBColorSpace;
 const title=new T.MeshBasicMaterial({map:tex});title.userData.buildOwned=true;title.userData.preserveRealismSurface=true;push(box(3.08,.77,.28),brass,0,4.06,4.97);push(new T.PlaneGeometry(2.94,.69),title,0,4.06,5.115);
 for(let k=0;k<8;k++){const a=Math.PI*k*.25,b=v(Math.sin(a)*4.16,1.18,Math.cos(a)*4.16),d=v(Math.sin(a)*3.88,5.2,Math.cos(a)*3.88);push(bar(b,d,.078),brass,0,0,0,true);push(new T.SphereGeometry(.11,8,5),anode,b.x,b.y+.22,b.z,true);}
 for(const x of [-1,1]){push(ring(.42,.045),brass,x*2.60,3.4,3.16,true);push(ring(.34,.025),anode,x*2.60,3.4,3.18,true);}
 for(const [m,geos] of [...core,...fine]){
  const isNear=fine.get(m)===geos,g=mergeGeometries(geos);geos.forEach(v=>v.dispose());if(!g)continue;
  if(isNear){const p=new T.Mesh(g,m);p.userData.noMerge=true;near.add(p);}else{const p=part(g,m);p.userData.noSignature=true;if(outgoing.has(m)){p.userData.noMerge=true;rays.push(p);}}
 }
 const lab=world.root.children.find(o=>o.userData.buildingId===PROFESSIONS_ID);
 world.sceneDetails.push(()=>{const p=root.position;near.visible=catlishNear(Math.hypot(p.x-world.camera.position.x,p.y+6-world.camera.position.y,p.z-world.camera.position.z),near.visible);const inspectLab=lab&&lab.position.distanceToSquared(world.controls.target)<36&&lab.position.distanceToSquared(world.camera.position)<1225;for(const ray of rays)ray.visible=!inspectLab;});
}
