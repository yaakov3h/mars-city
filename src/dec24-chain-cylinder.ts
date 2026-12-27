import * as T from 'three';
import type {World} from './world';
import {catlishNear} from './dec24-catlish';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
export const CHAIN_ID='b-chain-cylinder-20261224';
export const CHAIN_ENTRY={x:5.72,z:4.52};
export const CHAIN_SWING={period:5.4,amplitude:.47,length:6.4};
export function swingAngle(time:number,animate=true){return animate?CHAIN_SWING.amplitude*Math.sin(time*Math.PI*2/CHAIN_SWING.period):0;}
const make=(color:string,metalness=.25)=>{const m=new T.MeshStandardMaterial({color,metalness,roughness:.42});m.userData.preserveRealismSurface=true;return m};
const orange=make('#ce6c32'),dark=make('#22303d',.53),gold=make('#ffd061',.52),cream=make('#eadbaf'),blue=make('#59d5cd');
const cylinders=(a:number,b:number,h:number,n=36)=>new T.CylinderGeometry(a,b,h,n);
const ring=(r:number,k:number)=>new T.TorusGeometry(r,k,7,40).rotateX(Math.PI/2);
type Part=(g:T.BufferGeometry,m:T.Material,x?:number,y?:number,z?:number)=>T.Mesh;
export function chainCylinder(part:Part,root:T.Group,world:World){
 const map=new Map<T.Material,T.BufferGeometry[]>(),near=new Map<T.Material,T.BufferGeometry[]>();
 const put=(g:T.BufferGeometry,m:T.Material,x=0,y=0,z=0,fine=false)=>{const set=fine?near:map,l=set.get(m)??[];l.push(g.translate(x,y,z));set.set(m,l);};
 const box=(w:number,h:number,d:number,m:T.Material,x=0,y=0,z=0,fine=false)=>put(new T.BoxGeometry(w,h,d),m,x,y,z,fine);
 put(cylinders(7.55,7.76,.65,6),cream,0,.32);put(cylinders(4.9,5.2,1.0),dark,0,1.14);put(cylinders(4.62,4.62,6.0),orange,0,4.65);put(cylinders(4.87,4.98,.43),gold,0,7.87);
 put(ring(4.68,.15),dark,0,3.98);put(ring(4.76,.22),gold,0,6.64);put(ring(4.71,.26),dark,0,15.84);put(ring(4.81,.15),gold,0,16.15);
 put(cylinders(3.8,4.5,.49),orange,0,16.4);put(cylinders(2.15,3.72,.53),dark,0,16.91);
 put(cylinders(1.4,2.1,.19),blue,0,17.22);
 for(let i=0;i<10;i++){const a=i*Math.PI/5, x=Math.cos(a),z=Math.sin(a);put(cylinders(.12,.18,7.65,8),i%2===0?dark:gold,x*4.62,11.98,z*4.62);put(cylinders(.15,.15,.52,8),blue,x*4.68,7.65,z*4.68);for(let j=0;j<4;j++)put(cylinders(.055,.055,.08,6).rotateX(Math.PI/2).rotateY(-a),cream,x*4.66,2.33+j*.38,z*4.66,true);}
 box(2.43,2.95,.16,dark,0,2.15,4.49);box(1.75,2.61,.20,blue,0,2.05,4.57);box(2.26,.37,.21,gold,0,3.93,4.59);
 for(let i=0;i<6;i++)box(.55,.085,.52,i%2?gold:dark,3.02+i*.47,.698,4.40);
 const detail=new T.Group();detail.name='Chain cylinder near details';detail.visible=false;root.add(detail);
 for(const [m,geos] of [...map,...near]){const g=mergeGeometries(geos);geos.forEach(v=>v.dispose());if(!g)continue;if(near.get(m)===geos){const mesh=new T.Mesh(g,m);mesh.userData.noMerge=true;detail.add(mesh);}else{const mesh=part(g,m);mesh.userData.noSignature=true;}}
 const pivot=new T.Group();pivot.name='Chain ball swing';pivot.position.y=16.05;pivot.userData.phase=0;root.add(pivot);
 const cable=new T.Mesh(cylinders(.09,.09,CHAIN_SWING.length,8),cream);cable.position.y=-CHAIN_SWING.length/2;
 const ball=new T.Mesh(new T.IcosahedronGeometry(1.43,1),dark);ball.position.y=-CHAIN_SWING.length;
 const stripe=new T.Mesh(ring(1.39,.12),gold);stripe.position.copy(ball.position);pivot.add(cable,ball,stripe);
 for(const x of pivot.children){x.userData.noMerge=true;x.userData.noSignature=true;}
 const reduce=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)');let within=false;
 pivot.userData.dreamTick=(t:number)=>{if(within)pivot.rotation.z=swingAngle(t,!reduce||!reduce.matches);};world.animated.push(pivot);
 world.sceneDetails.push(()=>{const p=root.position,d=Math.hypot(p.x-world.camera.position.x,p.y+7-world.camera.position.y,p.z-world.camera.position.z);detail.visible=catlishNear(d,detail.visible);within=d<100;if(!within)pivot.rotation.z=0;});
}
