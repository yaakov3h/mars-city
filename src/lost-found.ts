import * as T from 'three';
import type {World} from './world';

export const LOST_FOUND_ID='b-lost-found-20261216';
export const LOST_FOUND_PLOT={q:5,r:3};
export const LOST_FOUND_ENTRY={x:1.3,z:4.65};
export const LOST_FOUND_YAW=Math.PI;
export const LOST_FOUND_STATES=[
 {id:'closed',he:'המגירה סגורה',en:'Drawer closed'},
 {id:'open',he:'המגירה פתוחה: כפפה, מפתח וגרב. נמצאה בתוך השטיח. לא לשאול.',en:'Drawer open: a glove, a key and a sock. Found inside the rug. Don’t ask.'},
] as const;
export function nextLostFoundState(open:boolean){return !open;}

const mat0=(h:string,m=.25)=>{const s=new T.MeshStandardMaterial({color:h,metalness:m,roughness:.69});s.userData.preserveRealismSurface=true;return s;};
const lit0=(color:string)=>{const m=new T.MeshBasicMaterial({color});m.userData.preserveRealismSurface=true;return m;};

// A canvas label, Hebrew first, mounted flat on a wall or a tag.
function label(text:string,w:number,h:number,fg:string,bg:string,border:string,font=56){
 const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*h/w);const q=c.getContext('2d')!;
 q.fillStyle=bg;q.fillRect(0,0,c.width,c.height);q.lineWidth=8;q.strokeStyle=border;q.strokeRect(8,8,c.width-16,c.height-16);
 q.fillStyle=fg;q.font=`bold ${font}px Arial`;q.direction='rtl';q.textAlign='center';q.textBaseline='middle';
 const lines=text.split('\n');lines.forEach((l,i)=>q.fillText(l,c.width/2,c.height*(i+.5)/lines.length,c.width-44));
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const m=new T.MeshBasicMaterial({map:t});m.userData.preserveRealismSurface=true;
 return new T.Mesh(new T.PlaneGeometry(w,h),m);
}

// The lost astronaut glove: white padded palm, four fingers and a thumb, grey cuff.
function astronautGlove(){
 const g=new T.Group();
 const fabric=mat0('#efe9df',.04),joint=mat0('#cfc6b8',.04),cuff=mat0('#8d93a4',.3);
 const mesh=(geo:T.BufferGeometry,m:T.Material,x:number,y:number,z:number)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o;};
 mesh(new T.SphereGeometry(.34,12,9),fabric,0,.3,0).scale.set(1,.62,1.2);
 for(let k=0;k<4;k++){const f=mesh(new T.CapsuleGeometry(.075,.22,3,8),fabric,-.19+k*.125,.34,-.42);f.rotation.x=-1.25;}
 const thumb=mesh(new T.CapsuleGeometry(.07,.18,3,8),fabric,.34,.28,-.12);thumb.rotation.z=-.9;
 mesh(new T.CylinderGeometry(.26,.3,.22,14),cuff,0,.3,.42);
 mesh(new T.TorusGeometry(.27,.035,6,20),joint,0,.3,.32).rotation.x=Math.PI/2;
 for(let k=0;k<3;k++)mesh(new T.BoxGeometry(.56,.02,.05),joint,0,.44,-.16+k*.14);
 return g;
}

// The Time Station key: brass bow, shaft and two teeth.
function stationKey(){
 const g=new T.Group();
 const brass=mat0('#dfa65c',.55);
 const mesh=(geo:T.BufferGeometry,m:T.Material,x:number,y:number,z:number)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o;};
 mesh(new T.TorusGeometry(.17,.05,8,24),brass,-.32,.12,0).rotation.x=Math.PI/2;
 const shaft=mesh(new T.CylinderGeometry(.05,.05,.62,10),brass,.12,.12,0);shaft.rotation.z=Math.PI/2;
 mesh(new T.BoxGeometry(.1,.14,.06),brass,.36,.05,0);
 mesh(new T.BoxGeometry(.1,.1,.06),brass,.24,.07,0);
 mesh(new T.SphereGeometry(.06,10,8),lit0('#7ef0d4'),-.32,.12,0);
 return g;
}

// The sock: a knit tube with heel and toe, plus a tied tag that says where it was found.
function taggedSock(){
 const g=new T.Group();
 const knit=mat0('#f3ede2',.02),stripe=mat0('#79d9c6',.02),rose=mat0('#c96f83',.02);
 const mesh=(geo:T.BufferGeometry,m:T.Material,x:number,y:number,z:number)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o;};
 mesh(new T.CylinderGeometry(.14,.15,.5,12),knit,0,.25,0);
 mesh(new T.CylinderGeometry(.15,.15,.1,12),stripe,0,.47,0);
 mesh(new T.CylinderGeometry(.145,.145,.07,12),rose,0,.38,0);
 const foot=mesh(new T.CapsuleGeometry(.14,.3,4,10),knit,.2,.08,0);foot.rotation.z=Math.PI/2;
 mesh(new T.SphereGeometry(.145,10,8),stripe,.38,.08,0).scale.set(.9,.8,.9);
 // The claim tag on a short string.
 const string=mesh(new T.CylinderGeometry(.012,.012,.22,4),mat0('#8a5f43',.1),-.12,.42,.08);string.rotation.z=.5;
 const tag=label('נמצאה בתוך השטיח.\nלא לשאול.',.62,.34,'#3a2c22','#f6ecd4','#dfa65c',44);
 tag.position.set(-.04,.28,-.29);tag.rotation.set(-2.28,.15,Math.PI);g.add(tag);
 return g;
}

export function buildLostFound(root:T.Group,world:World){
 root.rotation.y=LOST_FOUND_YAW;
 const mat=mat0,lit=lit0;
 const basalt=mat('#2b2a40'),brass=mat('#dfa65c',.45),mint=mat('#79d9c6'),teal=mat('#3d8a82'),rose=mat('#c96f83'),pearl=mat('#f4ead6',.05),umber=mat('#233047'),wood=mat('#8a5f43',.12);
 const mesh=(geo:T.BufferGeometry,m:T.Material,x:number,y:number,z:number,p:T.Object3D=root)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);p.add(o);o.receiveShadow=true;return o;};
 const box=(w:number,h:number,d:number,m:T.Material,x:number,y:number,z:number,p:T.Object3D=root)=>mesh(new T.BoxGeometry(w,h,d),m,x,y,z,p);
 const ball=(r:number,m:T.Material,x:number,y:number,z:number,p:T.Object3D=root)=>mesh(new T.SphereGeometry(r,15,10),m,x,y,z,p);
 const disk=(ro:number,h:number,m:T.Material,x:number,y:number,z:number,p:T.Object3D=root,vertical=true,segments=28)=>{const o=mesh(new T.CylinderGeometry(ro,ro,h,segments),m,x,y,z,p);if(vertical)o.rotation.x=Math.PI/2;return o;};

 // Plot base: a small hexagonal pad with a brass kerb.
 const plinth=mesh(new T.CylinderGeometry(5.1,5.1,.42,6),basalt,0,.3,0);plinth.rotation.y=Math.PI/6;
 const terrace=mesh(new T.CylinderGeometry(4.86,5,.24,6),teal,0,.58,0);terrace.rotation.y=Math.PI/6;

 // The one-storey kiosk booth, front facing -z.
 const booth=new T.Group();booth.position.set(0,.72,.35);root.add(booth);
 box(5.4,3.1,.18,teal,0,1.55,1.46,booth);
 for(const sx of [-1,1])box(.45,3.1,3.1,pearl,sx*2.47,1.55,0,booth);
 box(4.5,.94,.3,pearl,0,.47,-1.38,booth);
 box(5.5,.5,3.2,mint,0,.25,0,booth); // skirt band
 for(const sx of [-1,1]){box(.22,3.1,.22,brass,sx*2.6,1.55,-1.45,booth);box(.22,3.1,.22,brass,sx*2.6,1.55,1.45,booth);}
 box(5.9,.34,3.6,brass,0,3.26,0,booth); // roof slab
 box(5.3,.3,3.0,teal,0,3.56,0,booth);
 // Open serving window with a striped awning and a soft canvas valance.
 for(let k=0;k<9;k++){
  const cloth=box(.59,.12,1.05,k%2?mint:pearl,-2.36+k*.59,3.03,-1.94,booth);cloth.rotation.x=-.17;
  const flap=box(.59,.26,.07,k%2?mint:pearl,-2.36+k*.59,2.85,-2.46,booth);flap.rotation.x=-.12;
 }
 // Wall-mounted sign above the awning.
 const sign=label('אבידות ומציאות',4.6,.72,'#ffda9d','#241c37','#7ef0d4',84);sign.position.set(0,3.87,-1.79);sign.rotation.y=Math.PI;booth.add(sign);
 box(4.8,.9,.12,brass,0,3.87,-1.72,booth);
 // A little roof bell silhouette on a brass post.
 box(.14,.9,.14,brass,2.1,4.05,0,booth);
 const roofBell=ball(.34,brass,2.1,4.6,0,booth);roofBell.scale.set(1,1.05,1);ball(.09,lit('#ffda9d'),2.1,4.28,0,booth);

 // The counter in front of the window.
 box(4.9,.22,1.05,wood,0,1.12,-2.15,booth);
 box(4.9,.08,1.1,brass,0,1.25,-2.15,booth);
 for(const sx of [-1,1])box(.18,1.12,.9,umber,sx*2.3,.56,-2.12,booth);

 // The brass bell on the counter, on a small wooden base.
 const bell=new T.Group();bell.name='lost-found-bell';bell.position.set(1.7,1.33,-2.2);booth.add(bell);
 disk(.42,.1,wood,0,.05,0,bell,false);
 const dome=mesh(new T.SphereGeometry(.34,18,12,0,Math.PI*2,0,Math.PI/2),brass,0,.12,0,bell);dome.userData.noMerge=true;
 ball(.08,lit('#ffda9d'),0,.5,0,bell);
 const bellHit=mesh(new T.SphereGeometry(.62,14,10),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}),0,.2,0,bell);
 bellHit.rotation.y=Math.PI;bellHit.userData={experience:LOST_FOUND_ID,noMerge:true,workshopKey:true};world.hit.push(bellHit);

 // The drawer under the counter front: slides toward -z when the bell rings.
 const drawer=new T.Group();drawer.name='lost-found-drawer';drawer.position.set(-.45,.76,-2.52);drawer.userData.phase=0;booth.add(drawer);
 box(2.9,.13,1.38,wood,0,-.22,.5,drawer);
 const front=box(3.1,.44,.14,brass,0,0,-.12,drawer);front.userData.noMerge=true;
 disk(.09,.1,lit('#ffda9d'),0,0,-.22,drawer);
 const tray=box(2.7,.07,1.1,teal,0,-.12,.5,drawer);tray.userData.noMerge=true;
 // The inventory.
 const glove=astronautGlove();glove.position.set(-.88,-.24,.43);glove.rotation.y=.5;glove.scale.setScalar(.96);drawer.add(glove);
 const key=stationKey();key.position.set(.08,.06,.42);key.scale.setScalar(1.18);key.rotation.y=-.3;drawer.add(key);
 const sock=taggedSock();sock.position.set(.96,-.06,.47);sock.scale.setScalar(1.08);sock.rotation.y=-.6;drawer.add(sock);
 glove.name="lost-found-glove";key.name="lost-found-key";sock.name="lost-found-sock";
 drawer.traverse(o=>{if(o instanceof T.Mesh)o.userData.noMerge=true;});

 // A pinned-notes board on the right side wall.
 const board=box(1.5,1.1,.1,wood,2.72,1.9,.3,booth);board.rotation.y=0;
 for(let k=0;k<3;k++){const note=box(.42,.5,.03,k===1?lit('#ffd9a0'):lit('#9df0dd'),2.78,2.05-k*.02,-.05+k*.42,booth);note.rotation.y=Math.PI/2;note.rotation.z=(k-1)*.09;note.userData.noMerge=true;}

 // The clerk cat behind the counter, ticket in paw.
 const cat=new T.Group();cat.position.set(-.45,.85,-.8);cat.scale.setScalar(.65);cat.rotation.y=0;booth.add(cat);cat.userData={phase:0,originY:cat.position.y,float:true};world.animated.push(cat);
 ball(.78,pearl,0,.72,0,cat).scale.set(1,1.08,.85);
 ball(.8,pearl,0,1.86,-.16,cat).scale.set(1.08,.86,.78);
 ball(.34,pearl,0,.85,-.58,cat).scale.set(1.3,1.25,.5);
 for(const s of [-1,1]){
  const ear=mesh(new T.ConeGeometry(.36,1.02,3),pearl,s*.56,2.44,-.14,cat);ear.rotation.z=s*-.22;
  const inset=mesh(new T.ConeGeometry(.2,.68,3),rose,s*.56,2.45,-.34,cat);inset.rotation.z=s*-.22;
  ball(.17,umber,s*.3,1.9,-.72,cat).scale.z=.5;ball(.05,mint,s*.3+.05,1.94,-.8,cat);
  for(let k=0;k<3;k++)box(.4,.022,.022,umber,s*.66,1.72-k*.07,-.63,cat).rotation.z=s*(k-1)*.16;
 }
 ball(.1,rose,0,1.73,-.76,cat).scale.set(1.14,.72,.6);
 // The clerk's brass visor.
 mesh(new T.TorusGeometry(.5,.05,6,24),brass,0,2.18,-.14,cat).rotation.x=Math.PI/2.3;
 box(.7,.06,.3,brass,0,2.14,-.62,cat);
 // Turquoise bandana.
 mesh(new T.TorusGeometry(.42,.12,8,20),mint,0,1.28,-.05,cat).rotation.x=Math.PI/2.1;
 // A claim ticket held up in the left paw.
 const ticket=label('מספר\nתביעה 7',.4,.5,'#3a2c22','#f6ecd4','#dfa65c',60);ticket.position.set(-.62,1.32,-.5);ticket.rotation.y=Math.PI;cat.add(ticket);ticket.userData.noMerge=true;
 const tail=new T.CatmullRomCurve3([new T.Vector3(.55,.4,.2),new T.Vector3(1.05,.45,.3),new T.Vector3(1.45,.8,.42),new T.Vector3(1.6,1.3,.5),new T.Vector3(1.4,1.6,.5)]);
 mesh(new T.TubeGeometry(tail,16,.16,8,false),pearl,0,0,0,cat);

 // Two warm counter lamps.
 for(const sx of [-1,1]){const lamp=ball(.13,lit('#ffd9a0'),sx*2.5,2.9,-2.0,booth);lamp.userData.noMerge=true;}

 // Drawer + bell motion.
 let animation=0;
 const setDrawer=(open:boolean,reduced=true)=>{
  const end=open?-4.12:-2.52;
  cancelAnimationFrame(animation);
  const from=drawer.position.z,start=performance.now();
  const pose=(t:number)=>{drawer.position.z=from+(end-from)*t;bell.rotation.z=Math.sin(t*Math.PI*3)*.14*(1-t);};
  if(reduced)pose(1);
  else{const slide=(now:number)=>{const t=Math.min(1,(now-start)/360);pose(t*t*(3-2*t));if(t<1&&root.parent)animation=requestAnimationFrame(slide);};animation=requestAnimationFrame(slide);}
  if(open){glove.visible=true;key.visible=true;sock.visible=true;}
  else {glove.visible=false;key.visible=false;sock.visible=false;}
  root.userData.lostFoundState=LOST_FOUND_STATES[open?1:0].id;
 };
 const clapper=new T.Object3D();clapper.position.set(0,.31,0);bell.add(clapper);root.userData.lostFoundControl=clapper;root.userData.toggleLostFoundDrawer=setDrawer;setDrawer(false);
}
