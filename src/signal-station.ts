import * as T from 'three';
import type {World} from './world';
export const SIGNAL_ID='b-local-signal-20261214';
export const SIGNAL_PLOT={q:7,r:-1};
export const SIGNAL_ENTRY={x:1.5,z:7.4};
export const SPOTS=[
 {id:'rim',he:'שפת המכתש',en:'Crater rim',x:25,y:27,level:4,aim:[-35,40,21]},
 {id:'relay',he:'מגדל הממסר',en:'Relay tower',x:69,y:24,level:5,aim:[24,24,32]},
 {id:'valley',he:'עמק הצל',en:'Shadow valley',x:61,y:70,level:2,aim:[28,12,-26]},
] as const;
export function buildSignalStation(root:T.Group,world:World){
 const mat=(color:string,metalness=.15)=>{const m=new T.MeshStandardMaterial({color,metalness,roughness:.63});m.userData.preserveRealismSurface=true;return m;};
 const ink=mat('#1f3147'),plum=mat('#59437e'),mint=mat('#47d8c1',.32),cream=mat('#ecc9a0'),orange=mat('#d18b54',.41),ear=mat('#dc8caa'),stripes=mat('#7768ab'),black=mat('#101728');const lamp=new T.MeshBasicMaterial({color:'#97ffe4'});
 const mesh=(g:T.BufferGeometry,m:T.Material,x:number,y:number,z:number,p:T.Object3D=root)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.receiveShadow=true;p.add(o);return o;};
 const box=(w:number,h:number,d:number,m:T.Material,x:number,y:number,z:number,p:T.Object3D=root)=>mesh(new T.BoxGeometry(w,h,d),m,x,y,z,p);
 const orb=(r:number,m:T.Material,x:number,y:number,z:number,p:T.Object3D=root)=>mesh(new T.SphereGeometry(r,14,9),m,x,y,z,p);
 mesh(new T.CylinderGeometry(5.8,6.25,.52,6),ink,0,.22,0);mesh(new T.CylinderGeometry(5.55,5.8,.24,6),orange,0,.59,0);
 const body=mesh(new T.CylinderGeometry(3.85,4.26,3.2,8),plum,0,2.10,0);body.rotation.y=Math.PI/8;
 for(let i=0;i<8;i++){const a=i*Math.PI/4,x=Math.sin(a)*3.65,z=Math.cos(a)*3.65;const window=box(1.82,1.60,.29,ink,x,2.40,z);window.rotation.y=a;const strip=box(1.51,.23,.32,lamp,x*1.023,2.76,z*1.023);strip.rotation.y=a;const rib=box(.19,2.3,.37,mint,x*1.027,2.23,z*1.027);rib.rotation.y=a;rib.translateX(-.98);}
 mesh(new T.CylinderGeometry(4.22,3.83,.33,8),mint,0,3.83,0).rotation.y=Math.PI/8;
 const stairs=9;for(let i=0;i<stairs;i++){const f=i/(stairs-1);box(2.38,.20+.35*f,.34,i%3?orange:mint,1.5,.1+.18*f,7.34-2.21*f);}
 for(const x of [.27,2.73])box(.11,.11,2.48,mint,x,.84,6.19).rotation.x=.18;
 const sign=document.createElement('canvas');sign.width=512;sign.height=136;const c=sign.getContext('2d')!;c.fillStyle='#192b42';c.fillRect(0,0,512,136);c.strokeStyle='#82dfcd';c.lineWidth=5;c.strokeRect(5,5,502,126);c.textAlign='center';c.textBaseline='middle';c.fillStyle='#f8e4bc';c.font='bold 61px Arial';c.fillText('קליטה מקומית',256,69);const tex=new T.CanvasTexture(sign);tex.colorSpace=T.SRGBColorSpace;
 box(2.45,2.56,.55,ink,1.49,1.89,4.34);box(1.88,2.18,.14,mint,1.49,1.78,4.69);box(1.71,2.03,.19,plum,1.49,1.71,4.72);box(3.10,.86,.18,ink,1.40,3.17,4.715);const plate=mesh(new T.PlaneGeometry(3.02,.79),new T.MeshBasicMaterial({map:tex}),1.40,3.17,4.818);plate.material.userData.preserveRealismSurface=true;const sideSign=box(2.90,.78,.14,ink,3.39,3.06,2.05);sideSign.rotation.y=Math.PI/4;const sidePlate=mesh(new T.PlaneGeometry(2.79,.71),plate.material,3.45,3.06,2.11);sidePlate.rotation.y=Math.PI/4;
 mesh(new T.CylinderGeometry(.90,1.52,.60,12),ink,0,4.16,0);mesh(new T.CylinderGeometry(.70,.83,2.33,12),orange,0,5.53,0);
 const dish=new T.Group();dish.position.set(0,6.81,0);dish.userData={phase:0,dreamPart:true};root.add(dish);world.animated.push(dish);root.userData.signalDish=dish;
 const bowl=mat('#7285b2',.45);bowl.side=T.DoubleSide;
 const curves=Array.from({length:15},(_,i)=>{const r=3.35*i/14;return new T.Vector2(r,.097*r*r)});mesh(new T.LatheGeometry(curves,52),bowl,0,0,0,dish);
 const rim=mesh(new T.TorusGeometry(3.35,.087,8,64),mint,0,1.089,0,dish);rim.rotation.x=Math.PI/2;
 for(let i=0;i<8;i++){const a=i*Math.PI/4;const pts=curves.map(v=>new T.Vector3(Math.cos(a)*v.x,v.y+.05,Math.sin(a)*v.x));mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),12,.035,5,false),stripes,0,0,0,dish);}
 for(let i=0;i<3;i++){const a=i*Math.PI*2/3;const x=Math.cos(a)*2.7,z=Math.sin(a)*2.7;const lo=new T.Vector3(x,.78,z),hi=new T.Vector3(0,2.43,0),mid=lo.clone().add(hi).multiplyScalar(.5);const rod=mesh(new T.CylinderGeometry(.047,.047,lo.distanceTo(hi),8),orange,mid.x,mid.y,mid.z,dish);rod.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),hi.sub(lo).normalize());}
 // The feed at the end of the support struts is the physical map button.
 const collar=mesh(new T.CylinderGeometry(.95,.75,.33,12),ink,0,2.42,0,dish);
 collar.rotation.y=Math.PI/12;
 mesh(new T.CylinderGeometry(.81,.95,.16,12),orange,0,2.645,0,dish).rotation.y=Math.PI/12;
 mesh(new T.CylinderGeometry(.65,.75,.19,12),mint,0,2.80,0,dish).rotation.y=Math.PI/12;
 const keyArt=document.createElement('canvas');keyArt.width=keyArt.height=128;
 const g=keyArt.getContext('2d')!;g.fillStyle='#133744';g.fillRect(0,0,128,128);g.strokeStyle='#f9d99c';g.lineWidth=4;g.beginPath();g.arc(64,64,57,0,2*Math.PI);g.stroke();
 g.strokeStyle='#a1ffe1';g.lineCap='round';g.lineWidth=6;
 for(const radius of [17,29,41]){g.beginPath();g.arc(64,79,radius,Math.PI*1.20,Math.PI*1.80);g.stroke();}
 g.fillStyle='#ffd295';g.beginPath();g.arc(64,81,6,0,2*Math.PI);g.fill();
 const keyTex=new T.CanvasTexture(keyArt);keyTex.colorSpace=T.SRGBColorSpace;
 const keyFace=mesh(new T.CircleGeometry(.62,36),new T.MeshBasicMaterial({map:keyTex}),0,2.900,0,dish);keyFace.rotation.x=-Math.PI/2;keyFace.rotation.z=.64;
 const control=mesh(new T.CylinderGeometry(1.07,1.05,.39,24),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}),0,2.76,0,dish);
 control.userData={experience:SIGNAL_ID,noMerge:true};root.userData.signalControl=control;world.hit.push(control);

 const cat=new T.Group();cat.position.set(3.10,3.98,1.52);cat.rotation.y=.82;cat.scale.setScalar(1.30);root.add(cat);cat.userData={phase:0};const ct=orb(.55,cream,0,.58,0,cat);ct.scale.set(.77,1.15,.79);orb(.47,cream,0,1.21,.12,cat);
 for(const s of [-1,1]){const e=mesh(new T.ConeGeometry(.20,.49,3),cream,s*.30,1.64,.08,cat);e.rotation.z=-s*.18;const n=mesh(new T.ConeGeometry(.11,.28,3),ear,s*.30,1.64,.19,cat);n.rotation.z=-s*.16;orb(.075,black,s*.165,1.26,.55,cat);orb(.14,ink,s*.45,1.25,.12,cat).scale.set(.85,1.35,1.2);for(let j=0;j<2;j++){const whisker=box(.24,.017,.02,cream,s*.32,1.105+j*.08,.56,cat);whisker.rotation.z=s*(j-.5)*.15;}}
 orb(.061,ear,0,1.10,.585,cat);const arc=mesh(new T.TorusGeometry(.45,.044,7,24,Math.PI*1.22),mint,0,1.27,.13,cat);arc.rotation.z=-.32;mesh(new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(.34,.4,-.19),new T.Vector3(.71,.43,-.27),new T.Vector3(.9,.78,-.33),new T.Vector3(.88,1.05,-.24)]),16,.085,7,false),cream,0,0,0,cat);
 aimSignal(dish,SPOTS[1].aim);return control;
}
export function aimSignal(dish:T.Object3D,direction:readonly number[]){dish.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(direction[0],direction[1],direction[2]).normalize());}
