import * as T from 'three';
import type {World} from './world';

export const MODEL_CLINIC_ID='b-model-clinic-20261215';
export const MODEL_CLINIC_PLOT={q:6,r:3};
export const MODEL_CLINIC_ENTRY={x:6.45,z:-3.25};
export const MODEL_CLINIC_WALK=[{x:6.45,z:3.3},{x:4.3,z:5.7},{x:1,z:6.4}];
export const MODEL_CLINIC_YAW=Math.PI*.99;
export const MODEL_CLINIC_SIDES=[
 {id:'front',he:'חזית',en:'Front'},
 {id:'right',he:'ימין',en:'Right'},
 {id:'back',he:'גב',en:'Back'},
 {id:'left',he:'שמאל',en:'Left'},
] as const;
export function nextClinicSide(index:number,step=1){return ((index+step)%4+4)%4;}

const mat0=(h:string,m=.25)=>{const s=new T.MeshStandardMaterial({color:h,metalness:m,roughness:.69});s.userData.preserveRealismSurface=true;return s;};
const lit0=(color:string)=>{const m=new T.MeshBasicMaterial({color});m.userData.preserveRealismSurface=true;return m;};

// The clinic tower core, shared by the real building and the workbench miniature in the vitrine.
function clinicTowerCore(){
 const g=new T.Group();
 const pearl=mat0('#f1e9d6',.05),mint=mat0('#79d9c6'),brass=mat0('#dfa65c',.45),rose=mat0('#c96f83'),basalt=mat0('#2b2a40'),cream=mat0('#e4d7bd',.08);
 const mesh=(geo:T.BufferGeometry,m:T.Material,x:number,y:number,z:number)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);o.receiveShadow=true;return o;};
 const box=(w:number,h:number,d:number,m:T.Material,x:number,y:number,z:number)=>mesh(new T.BoxGeometry(w,h,d),m,x,y,z);
 box(8.6,.5,5.6,basalt,0,.25,0);
 box(8.2,7.6,5.2,pearl,0,4.05,0);
 box(6.2,3.4,4.2,cream,0,9.55,0);
 box(6.6,.42,4.6,brass,0,11.4,0);
 // The glowing clinic plus on the upper facade.
 box(.95,2.9,.3,lit0('#7ef0d4'),0,9.6,-2.24);box(2.9,.95,.3,lit0('#7ef0d4'),0,9.6,-2.24);
 // Front windows on the base tier.
 for(let r=0;r<3;r++)for(let k=0;k<4;k++)box(.82,.95,.16,(r+k)%2?lit0('#ffd9a0'):mint,-2.7+k*1.8,2.45+r*1.75,-2.68);
 // Bandage stripes with brass crosses wrapping the base tier.
 for(let r=0;r<2;r++){
  const y=3.3+r*3.5;box(8.34,.52,5.34,mat0('#e8dcc4',.06),0,y,0);
  for(const sx of [-1,1])for(let k=0;k<3;k++){box(.3,.3,.1,brass,sx*4.22,y,-1.7+k*1.7);box(.3,.3,.1,brass,-1.7+k*1.7,y,sx*2.72);}
 }
 for(const side of [-1,1]) { const ear=mesh(new T.ConeGeometry(1.16,2.6,4),rose,side*2.1,12.05,0);ear.rotation.y=Math.PI/4; }
 return g;
}

export function buildModelClinic(root:T.Group,world:World){
 root.rotation.y=MODEL_CLINIC_YAW;
 const mat=mat0,lit=lit0;
 const basalt=mat('#2b2a40'),brass=mat('#dfa65c',.45),mint=mat('#79d9c6'),teal=mat('#3d8a82'),rose=mat('#c96f83'),pearl=mat('#f4ead6',.05),umber=mat('#233047'),bench=mat('#8a5f43',.12);
 const mesh=(geo:T.BufferGeometry,m:T.Material,x:number,y:number,z:number,p:T.Object3D=root)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);p.add(o);o.receiveShadow=true;return o;};
 const box=(w:number,h:number,d:number,m:T.Material,x:number,y:number,z:number,p:T.Object3D=root)=>mesh(new T.BoxGeometry(w,h,d),m,x,y,z,p);
 const ball=(r:number,m:T.Material,x:number,y:number,z:number,p:T.Object3D=root)=>mesh(new T.SphereGeometry(r,15,10),m,x,y,z,p);
 const disk=(ro:number,h:number,m:T.Material,x:number,y:number,z:number,p:T.Object3D=root,vertical=true,segments=32)=>{const o=mesh(new T.CylinderGeometry(ro,ro,h,segments),m,x,y,z,p);if(vertical)o.rotation.x=Math.PI/2;return o;};
 const ring=(r:number,t:number,m:T.Material,x:number,y:number,z:number,p:T.Object3D=root)=>mesh(new T.TorusGeometry(r,t,6,28),m,x,y,z,p);
 const plinth=mesh(new T.CylinderGeometry(7.3,7.3,.5,6),basalt,0,.34,0);plinth.rotation.y=Math.PI/6;
 const terrace=mesh(new T.CylinderGeometry(6.96,7.15,.28,6),teal,0,.68,0);terrace.rotation.y=Math.PI/6;
 for(let n=0;n<15;n++) box(.35,.045,1.17,n%3===0?mint:basalt,-2.85+n*.58,.85,-5.5);
 // The clinic itself.
 const tower=clinicTowerCore();tower.position.set(0,.88,.75);root.add(tower);
 // The giant workbench magnifier leaning on the right side of the tower.
 const loupe=new T.Group();loupe.position.set(5.15,3.1,-1.5);loupe.rotation.z=-.34;loupe.rotation.y=.25;root.add(loupe);
 ring(1.55,.22,brass,0,1.6,0,loupe);
 const glassMat=new T.MeshStandardMaterial({color:'#bfe8ff',transparent:true,opacity:.34,roughness:.12,metalness:.05,side:T.DoubleSide});glassMat.userData.preserveRealismSurface=true;
 disk(1.42,.08,glassMat,0,1.6,0,loupe).userData.noMerge=true;
 box(.34,3.1,.34,umber,0,-.55,0,loupe);
 // The display window: a workbench vitrine with the rotating miniature.
 const vitrine=new T.Group();vitrine.position.set(0,3.0,-3.52);root.add(vitrine);
 box(6.2,.5,2.5,bench,0,-.98,0,vitrine); // the bench top
 for(const sx of [-1,1])for(const sz of [-1,1])box(.4,1.6,.4,umber,sx*2.8,-2.15,sz*.95,vitrine); // bench legs
 box(5.6,.3,2.1,brass,0,-.62,0,vitrine); // brass tray
 const turntable=new T.Group();turntable.name='model-clinic-turntable';turntable.position.set(0,-.4,-.18);turntable.userData.phase=0;vitrine.add(turntable);
 disk(1.6,.22,basalt,0,0,0,turntable,false);
 disk(1.42,.14,brass,0,.17,0,turntable,false);
 const mini=clinicTowerCore();mini.scale.setScalar(.205);mini.position.set(0,.24,0);turntable.add(mini);
 mini.traverse(o=>{o.userData.noMerge=true;});
 const caseGlass=new T.MeshStandardMaterial({color:'#cfeef7',transparent:true,opacity:.2,roughness:.1,metalness:.06,side:T.DoubleSide});caseGlass.userData.preserveRealismSurface=true;
 box(5.3,3.34,.22,umber,0,.96,.97,vitrine);
 const pane=box(5.3,3.3,.045,caseGlass,0,.92,-1.19,vitrine);pane.userData.noMerge=true;
 for(const x of [-2.65,2.65]){box(.16,3.3,2.15,teal,x,.94,-.12,vitrine);box(.15,3.3,.11,brass,x,.94,-1.22,vitrine);}
 box(5.4,.13,.15,brass,0,-.71,-1.22,vitrine);
 box(5.5,.22,2.2,brass,0,2.68,0,vitrine); // vitrine cap
 for(const sx of [-1,1]){const lamp=ball(.16,lit('#ffd9a0'),sx*2.45,2.45,-.85,vitrine);lamp.userData.noMerge=true;}
 // The brass dial on the bench front edge turns the miniature.
 const dial=new T.Group();dial.name='model-clinic-dial';dial.position.set(2.2,-.15,-1.7);vitrine.add(dial);
 box(1.45,1.15,1.45,umber,0,-.42,.3,dial);disk(.85,.26,basalt,0,0,0,dial);disk(.74,.17,brass,0,0,-.18,dial);
 for(let k=0;k<16;k++){const a=k*Math.PI/8,o=box(.06,.19,.1,k%2===0?brass:teal,Math.sin(a)*.72,Math.cos(a)*.72,-.28,dial);o.rotation.z=-a;}
 const rotor=new T.Group();rotor.name='model-clinic-rotor';rotor.userData.phase=0;dial.add(rotor);rotor.position.z=-.27;
 disk(.54,.18,teal,0,0,0,rotor);disk(.4,.15,mat('#ffba6e'),0,0,-.085,rotor);box(.12,.56,.09,pearl,0,.09,-.18,rotor);ball(.05,mint,0,.345,-.23,rotor);
 const hit=mesh(new T.SphereGeometry(.9,16,8),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}),0,0,-.25,dial);hit.scale.z=.28;hit.rotation.y=Math.PI;hit.userData={experience:MODEL_CLINIC_ID,noMerge:true,workshopKey:true};world.hit.push(hit);
 // Wall-mounted sign above the vitrine.
 const sign=document.createElement('canvas');sign.width=800;sign.height=105;const q=sign.getContext('2d')!;q.fillStyle='#241c37';q.fillRect(0,0,800,105);q.lineWidth=6;q.strokeStyle='#7ef0d4';q.strokeRect(7,7,786,91);q.fillStyle='#ffda9d';q.font='bold 62px Arial';q.direction='rtl';q.textAlign='center';q.textBaseline='middle';q.fillText('מרפאת הדגמים',400,55,730);const st=new T.CanvasTexture(sign);st.colorSpace=T.SRGBColorSpace;
 const title=mesh(new T.PlaneGeometry(6.4,.84),new T.MeshBasicMaterial({map:st}),0,6.17,-2.24);title.rotation.y=Math.PI;title.material.userData.preserveRealismSurface=true;
 // The model-keeper cat on the bench, holding a tiny spare tower.
 const cat=new T.Group();cat.position.set(-4.35,1.12,-3.3);cat.scale.setScalar(1.15);cat.rotation.y=.12;root.add(cat);cat.userData={phase:0,originY:cat.position.y,float:true};world.animated.push(cat);
 ball(1.05,pearl,0,.92,0,cat).scale.set(1,1.12,.82);ball(1.06,pearl,0,2.36,-.22,cat).scale.set(1.1,.85,.75);ball(.44,pearl,0,1.12,-.77,cat).scale.set(1.35,1.3,.46);
 for(const s of [-1,1]){const ear=mesh(new T.ConeGeometry(.48,1.35,3),pearl,s*.75,3.16,-.2,cat);ear.rotation.z=s*-.22;const inset=mesh(new T.ConeGeometry(.27,.9,3),rose,s*.75,3.17,-.47,cat);inset.rotation.z=s*-.22;ball(.22,umber,s*.39,2.41,-.94,cat).scale.z=.51;ball(.06,mint,s*.39+.06,2.475,-1.04,cat);for(let k=0;k<3;k++)box(.5,.028,.026,umber,s*.85,2.18-k*.09,-.83,cat).rotation.z=s*(k-1)*.16;}
 ball(.12,rose,0,2.19,-1.0,cat).scale.set(1.14,.72,.6);
 // Doctor's reflector headband.
 ring(.62,.07,brass,0,2.72,-.2,cat).rotation.x=Math.PI/2.4;disk(.2,.06,lit('#dff6ff'),0,2.78,-.8,cat);
 // Stethoscope: a brass tube loop with a chestpiece.
 const scope=new T.CatmullRomCurve3([new T.Vector3(-.4,1.95,-.55),new T.Vector3(-.62,1.3,-.8),new T.Vector3(0,.95,-.95),new T.Vector3(.55,1.25,-.8)]);mesh(new T.TubeGeometry(scope,16,.05,6,false),umber,0,0,0,cat);disk(.17,.07,brass,.58,1.18,-.82,cat);
 const tail=new T.CatmullRomCurve3([new T.Vector3(.7,.55,.14),new T.Vector3(1.35,.6,.26),new T.Vector3(1.9,.95,.42),new T.Vector3(2.2,1.65,.6),new T.Vector3(1.95,2.1,.6)]);mesh(new T.TubeGeometry(tail,20,.2,8,false),pearl,0,0,0,cat);
 // The spare miniature tower it is checking.
 const spare=clinicTowerCore();spare.scale.setScalar(.075);spare.position.set(.62,1.6,-.7);cat.add(spare);
 let animation=0,target=0;
 const turn=(side:number,step=0,reduced=true)=>{
  const quarter=Math.PI/2;
  target=step?target+step*quarter:side*quarter;
  cancelAnimationFrame(animation);
  const from=turntable.rotation.y, end=target, start=performance.now();
  const pose=(a:number)=>{turntable.rotation.y=a;rotor.rotation.z=-a;};
  if(reduced)pose(end);
  else { const spin=(now:number)=>{ const t=Math.min(1,(now-start)/320);pose(from+(end-from)*t*t*(3-2*t));if(t<1&&root.parent)animation=requestAnimationFrame(spin); };animation=requestAnimationFrame(spin); }
  root.userData.clinicSide=MODEL_CLINIC_SIDES[side].id;
 };
 root.userData.modelClinicControl=dial;root.userData.turnClinicModel=turn;turn(0);
}
