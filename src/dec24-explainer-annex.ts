import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import type {World} from './world';
import {catlishNear} from './dec24-catlish';

export const EXPLAINER_ID='b-explainer-studio-20261024';
export const STORYBOARD=[
 {he:'רעיון',en:'Idea',noteHe:'מתחילים בשאלה: איך נראה גשר מעל קניון?',noteEn:'Start with a question: what would a bridge across a canyon look like?'},
 {he:'סקיצה',en:'Sketch',noteHe:'מסמנים שתי גדות ואת הקשת שמחברת ביניהן.',noteEn:'Draw the two rims and the arch that connects them.'},
 {he:'המחשה',en:'Illustration',noteHe:'מוסיפים עומק, תאורה וצבע כדי להראות את הגשר בתוך הנוף.',noteEn:'Add depth, light and colour to show the bridge in its landscape.'},
] as const;
type Part=(g:T.BufferGeometry,m:T.Material,x?:number,y?:number,z?:number)=>T.Mesh;
const mat=(color:string,metalness=.35)=>{const m=new T.MeshStandardMaterial({color,roughness:.53,metalness});m.userData.preserveRealismSurface=true;return m};
const gold=mat('#eac071',.52), silver=mat('#deddd5'), black=mat('#283036'), brass=mat('#9c6b41',.55);
const pale=new T.MeshBasicMaterial({color:'#a1fff0'});
const box=(x:number,y:number,z:number)=>new T.BoxGeometry(x,y,z);
const cyl=(x:number,y:number,z:number,n=14)=>new T.CylinderGeometry(x,y,z,n);
function connector(a:number[],b:number[],r:number){const p=new T.Vector3(...a),q=new T.Vector3(...b),v=q.clone().sub(p),g=cyl(r,r,v.length(),6);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()));p.lerp(q,.5);return g.translate(p.x,p.y,p.z);}
export function explainerAnnex(part:Part,root:T.Group,world:World){
 const core=new Map<T.Material,T.BufferGeometry[]>(),fine=new Map<T.Material,T.BufferGeometry[]>();
 const put=(g:T.BufferGeometry,m:T.Material,x=0,y=0,z=0,small=false)=>{const key=small?fine:core,list=key.get(m)??[];list.push(g.translate(x,y,z));key.set(m,list);};
 // Stylised Voyager model on a roof plinth, clear of the original glass dome and hatch.
 put(box(2.72,.28,2.35),brass,1.86,7.29,-.4);put(box(2.28,.18,1.75),black,1.86,7.46,-.4);
 put(cyl(.57,.68,1.42),brass,1.86,8.23,-.4);put(cyl(.93,.93,.70,10),gold,1.86,9.22,-.4);
 const profile=[new T.Vector2(0,0),new T.Vector2(.48,.035),new T.Vector2(1.01,.18),new T.Vector2(1.49,.48),new T.Vector2(1.62,.60),new T.Vector2(1.66,.55),new T.Vector2(1.49,.38),new T.Vector2(1.01,.08),new T.Vector2(.48,-.065),new T.Vector2(0,-.10)];
 const tilt=-Math.PI*.39;const dish=new T.LatheGeometry(profile,32).rotateX(tilt).rotateY(Math.PI);
 put(cyl(.15,.22,.89,9),black,1.86,9.84,-.39);put(dish,silver,1.86,10.30,-.39);put(cyl(.12,.16,.83,9).rotateX(-tilt),black,1.86,10.55,.0);
 for(const x of [-1,1])put(connector([1.86+x*1.30,10.33,.21],[1.86,10.67,.31],.029),black,0,0,0,true);
 put(connector([1.23,9.32,-.39],[-.95,10.13,-.81],.047),black);put( new T.SphereGeometry(.12,8,5),pale,-.95,10.13,-.81);
 put(connector([2.22,9.13,-.35],[3.83,8.78,-.52],.09),brass);put(box(.53,.40,.42),silver,3.85,8.79,-.52);
 put(cyl(.42,.42,.08,22).rotateX(Math.PI/2),gold,1.86,9.16,.51);put(cyl(.32,.32,.10,18).rotateX(Math.PI/2),brass,1.86,9.16,.55);put(cyl(.24,.24,.12,18).rotateX(Math.PI/2),gold,1.86,9.16,.56);
 for(let i=0;i<5;i++)put(box(.14,.30,.1),black,2.37+i*.19,7.45,.79,true);
 // An extra flat screen above the original panel row; it adds no animation loop or network requests.
 const canvas=document.createElement('canvas');canvas.width=384;canvas.height=192;const c=canvas.getContext('2d')!;
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;const screen=new T.MeshBasicMaterial({map:tex});screen.userData.buildOwned=true;screen.userData.preserveRealismSurface=true;
 put(box(3.38,1.72,.24),brass,0,7.67,2.04);put(box(3.16,1.55,.09),black,0,7.67,2.20);put(new T.PlaneGeometry(3.02,1.47),screen,0,7.67,2.25);
 function paint(i:number){const step=STORYBOARD[i];if(!step)return;root.userData.storyboardStage=i;c.fillStyle='#182f3c';c.fillRect(0,0,384,192);c.fillStyle='#fee0a2';c.font='bold 22px sans-serif';c.textAlign='left';c.fillText(`0${i+1} / ${step.en.toUpperCase()}`,16,29);
  if(i===0){c.fillStyle='#76d4c8';c.font='bold 100px sans-serif';c.textAlign='center';c.fillText('?',192,151);}
  else{c.fillStyle=i===1?'#526978':'#b66c47';c.beginPath();c.moveTo(0,101);c.lineTo(111,86);c.lineTo(132,126);c.lineTo(168,190);c.lineTo(211,190);c.lineTo(247,112);c.lineTo(283,94);c.lineTo(384,119);c.lineTo(384,192);c.lineTo(0,192);c.fill();c.strokeStyle=i===1?'#9af2e3':'#ffe298';c.lineWidth=i===1?4:9;c.beginPath();c.moveTo(107,88);c.quadraticCurveTo(191,30,280,94);c.stroke();if(i===2){c.strokeStyle='#f8aa6d';c.lineWidth=3;for(let x=132;x<261;x+=22){c.beginPath();c.moveTo(x,84);c.lineTo(x,78-Math.sin((x-130)/130*Math.PI)*19);c.stroke();}}}
  tex.needsUpdate=true;
 }
 root.userData.storyboardPaint=paint;paint(0);
 const details=new T.Group();details.name='Explainer annex near details';details.visible=false;root.add(details);
 for(const [m,geos] of [...core,...fine]){const g=mergeGeometries(geos);geos.forEach(v=>v.dispose());if(!g)continue;if(fine.get(m)===geos){const o=new T.Mesh(g,m);o.userData.noMerge=true;details.add(o);}else{const o=part(g,m);o.userData.noSignature=true;if(m===screen)o.userData.noMerge=true;}}
 world.sceneDetails.push(()=>{const p=root.position;details.visible=catlishNear(Math.hypot(p.x-world.camera.position.x,p.y+8-world.camera.position.y,p.z-world.camera.position.z),details.visible);});
}
