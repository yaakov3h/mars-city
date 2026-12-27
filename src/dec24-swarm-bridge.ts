import * as T from 'three';
import type {World} from './world';
import {catlishNear} from './dec24-catlish';
export const SWARM_STEPS=[
 {he:'גדות',en:'Banks',noteHe:'הצוותים מתחילים בשתי גדות נפרדות ומכינים את נקודות העיגון.',noteEn:'The teams start on opposite banks and prepare the anchor points.'},
 {he:'תמיכות',en:'Supports',noteHe:'כל צוות מרים תמיכה ומתקדם לכיוון המרכז.',noteEn:'Each team raises a support and works toward the middle.'},
 {he:'חיבור',en:'Link',noteHe:'הסיפון נסגר באמצע והצוותים יכולים להיפגש.',noteEn:'The deck locks together in the middle and the teams can meet.'},
] as const;
const material=(color:string,metalness=.1)=>{const m=new T.MeshStandardMaterial({color,metalness,roughness:.55});m.userData.preserveRealismSurface=true;return m};
const bronze=material('#e79d58',.45),rock=material('#9d554e'),edge=material('#272142',.72),deck=material('#7fefca',.38),pink=material('#ff77bc'),orange=material('#ffca64');
export function swarmBridge(root:T.Group,world:World){
 const table=new T.Group();table.position.set(-4.7,2.77,0);table.rotation.y=-Math.PI/2;table.name='Swarm bridge table';root.add(table);
 const support=new T.Group(),link=new T.Group(),detail=new T.Group();table.add(support,link,detail);
 for(const [g,name] of [[support,'Swarm supports'],[link,'Swarm link'],[detail,'Swarm near details']] as const)g.name=name;
 const part=(g:T.BufferGeometry,m:T.Material,x=0,y=0,z=0,to=table)=>{const p=new T.Mesh(g,m);p.position.set(x,y,z);p.userData.noSignature=true;p.userData.noMerge=true;to.add(p);return p;};
 const box=(w:number,h:number,d:number,m:T.Material,x=0,y=0,z=0,to=table)=>part(new T.BoxGeometry(w,h,d),m,x,y,z,to);
 box(6.4,.27,2.4,bronze);box(6.18,.11,2.13,edge,0,.18);box(.34,2.21,1.2,edge,0,-1.08,-.2);
 for(const s of [-1,1]){
  box(1.35,.42,1.95,rock,2.37*s,.40);box(.97,.15,1.38,bronze,2.28*s,.66);
  box(.22,.77,.23,pink,2.63*s,.95,.53);
  box(.26,1.10,.32,bronze,1.37*s,.72,0,support);box(1.55,.14,.68,deck,1.39*s,1.24,0,link);
  box(.10,.22,.70,orange,2.07*s,1.27,0,link);
  part(new T.IcosahedronGeometry(.22,0),s>0?orange:pink,2.70*s,.93,0,detail);
  for(let i=0;i<3;i++)box(.15,.076,.15,pink,(.47+i*.32)*s,.24,.79,detail);
 }
 box(1.34,.17,.78,orange,0,1.24,0,link);box(4.5,.07,.06,deck,0,1.43,.41,link);box(4.5,.07,.06,deck,0,1.43,-.41,link);
 root.userData.swarmSetStage=(i:number)=>{if(!SWARM_STEPS[i])return;root.userData.swarmStage=i;support.visible=i>=1;link.visible=i>=2;};
 root.userData.swarmSetStage(0);
 detail.visible=false;world.sceneDetails.push(()=>{const p=root.position;detail.visible=catlishNear(Math.hypot(p.x-world.camera.position.x-4.7,p.y+3-world.camera.position.y,p.z-world.camera.position.z),detail.visible);});
}
