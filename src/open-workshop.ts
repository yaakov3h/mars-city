import * as T from 'three';
import type {World} from './world';

export const WORKSHOP_ID='b-open-workshop-20261214';
export const WORKSHOP_PLOT={q:7,r:2};
export const WORKSHOP_ENTRY={x:-1.45,z:-8.05};

export function buildOpenWorkshop(root:T.Group,world:World){
 const frame=new T.Group();frame.rotation.y=Math.PI;root.add(frame);
 const material=(color:string,metalness=.13)=>{const m=new T.MeshStandardMaterial({color,metalness,roughness:.67});m.userData.preserveRealismSurface=true;return m;};
 const night=material('#192741'),cyan=material('#44dac0',.29),mint=material('#9af5da'),copper=material('#d9935b',.31),rose=material('#ef637d'),purple=material('#523879'),plum=material('#7c5ab0'),cream=material('#ffe1a5'),catfur=material('#fee8bb'),catnose=material('#ea8f93'),apron=material('#3b8b8a'),wood=material('#ab6a53');
 const mesh=(g:T.BufferGeometry,m:T.Material,x:number,y:number,z:number,p:T.Object3D=frame)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;p.add(o);return o;};
 const box=(w:number,h:number,d:number,m:T.Material,x:number,y:number,z:number,p:T.Object3D=frame)=>mesh(new T.BoxGeometry(w,h,d),m,x,y,z,p);
 const cyl=(a:number,b:number,h:number,n:number,m:T.Material,x:number,y:number,z:number,p:T.Object3D=frame)=>mesh(new T.CylinderGeometry(a,b,h,n),m,x,y,z,p);
 const orb=(r:number,m:T.Material,x:number,y:number,z:number,p:T.Object3D=frame)=>mesh(new T.SphereGeometry(r,16,11),m,x,y,z,p);
 const group=(x:number,y:number,z:number,p:T.Object3D=frame)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g;};
 const face=(w:number,h:number,bg:string,paint:(c:CanvasRenderingContext2D)=>void,x:number,y:number,z:number,p:T.Object3D=frame)=>{const C=document.createElement('canvas');C.width=768;C.height=Math.max(128,Math.round(768*h/w));const ctx=C.getContext('2d')!;ctx.translate(0,0);ctx.scale(C.width/768,C.height/384);ctx.fillStyle=bg;ctx.fillRect(0,0,768,384);paint(ctx);const tex=new T.CanvasTexture(C);tex.colorSpace=T.SRGBColorSpace;const o=mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex}),x,y,z,p);o.castShadow=false;return o;};
 const segment=(a:T.Vector3,b:T.Vector3,r:number,m:T.Material,p:T.Object3D=frame)=>{const v=b.clone().sub(a),c=a.clone().lerp(b,.5),o=cyl(r,r,v.length(),8,m,c.x,c.y,c.z,p);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o;};
 // The workshop is one open-sided workbench on a routed, raised hex pad.
 cyl(7.43,8.0,.56,6,night,0,.16,0);cyl(7.57,7.58,.20,6,copper,0,.53,0);cyl(7.42,7.45,.15,6,purple,0,.69,0);
 for(let i=0;i<6;i++){const a=(i+.5)*Math.PI/3;const led=box(2.6,.09,.19,cyan,Math.sin(a)*6.52,.77,Math.cos(a)*6.52);led.rotation.y=a;}
 for(let i=0;i<6;i++)box(3.1,.13+.11*i,.38,i%2?copper:plum,1.45,.064+.055*i,7.98-i*.39);
 for(const x of [-5.55,5.55]){for(const z of [-3.9,3.5]){box(1.07,.24,1.08,copper,x,.90,z);box(.48,2.88,.55,night,x,2.18,z);box(.47,.45,.58,cyan,x,1.36,z);}box(.36,.30,7.7,copper,x,3.63,-.25);}
 box(12.0,.42,8.85,night,0,3.76,-.19);box(11.9,.20,8.65,cyan,0,4.04,-.19);box(11.45,.14,8.22,wood,0,4.20,-.23);
 for(let j=0;j<8;j++)box(11.26,.05,.025,copper,0,4.28,-3.95+j*1.02);
 // Chip drawers and the fixed nameplate sit on the front edge, not in the air.
 for(const x of [-3.78,3.78]){box(2.70,1.24,.55,plum,x,2.85,3.83);for(let i=0;i<3;i++){box(2.47,.25,.08,x<0?purple:night,x,2.53+i*.31,4.13);box(.39,.06,.075,copper,x,2.53+i*.31,4.19);}}
 box(6.2,1.22,.24,night,0,3.02,4.04);face(5.97,.98,'#20324f',c=>{c.strokeStyle='#9af5da';c.lineWidth=7;c.strokeRect(18,24,732,336);c.fillStyle='#ffe1a5';c.textAlign='center';c.font='bold 84px Arial';c.fillText('סדנת המשחקים הפתוחה',384,211);c.fillStyle='#94e7d5';c.font='bold 35px Arial';c.fillText('OPEN GAME WORKSHOP',384,300);},0,3.02,4.17);
 const board=group(-2.28,6.65,-2.86);board.rotation.x=-.095;
 for(const x of [-4.98,.26]){box(.44,6.19,.48,night,x,6.90,-3.02);box(.59,.17,.59,copper,x,10.02,-3.02);}
 box(5.74,3.74,.39,copper,0,0,0,board);box(5.61,3.58,.42,night,0,0,.04,board);
 face(5.34,3.26,'#172541',c=>{c.strokeStyle='#529b9f';c.lineWidth=5;c.strokeRect(20,18,728,348);c.fillStyle='#95f2d2';c.textAlign='center';c.font='bold 52px Arial';c.fillText('לוח ניקוד',384,84);c.fillStyle='#ffa982';c.font='bold 128px monospace';c.fillText('0 / 5',384,231);c.fillStyle='#bbabd9';c.font='bold 35px Arial';c.fillText('בחרו שנה לקלף',384,315);},0,0,.263,board);
 for(const x of [-4.5,-2.27,-.05]){cyl(.14,.14,.38,8,copper,x,8.61,-2.89);orb(.22,mint,x,8.86,-2.89);}
 // Three oversized year cards lean against the score shelf like a prototype in play.
 const backs=[['1957',rose,'#87395f'],['1969',cyan,'#23536a'],['2012',plum,'#44326a']] as const;
 for(let i=0;i<backs.length;i++){const [year,rim,bg]=backs[i];const card=group(-3.88+1.92*i,5.21,.25+Math.sin(i)*.23);card.rotation.set(-.44,.10-.13*i,.15-.16*i);box(1.52,2.26,.19,rim,0,0,0,card);
  face(1.33,2.03,bg,c=>{c.lineWidth=18;c.strokeStyle='#fbe4ad';c.strokeRect(55,25,658,332);c.fillStyle='#fbe4ad';c.textAlign='center';c.font='bold 173px monospace';c.fillText(year,384,245);c.font='100px Arial';c.fillText('✦',384,117);},0,0,.102,card);}
 for(let i=0;i<10;i++){const x=-4.9+(i%5)*.50,z=1.36+Math.floor(i/5)*.55;cyl(.17,.17,.12,10,i%3===0?rose:i%3===1?cream:cyan,x,4.34,z);}
 // The extra-large maker cat holds a blank prototype card.
 const cat=group(3.36,4.29,-.78);cat.scale.setScalar(1.85);cat.rotation.y=-.15;
 const body=orb(.77,catfur,0,.66,0,cat);body.scale.set(.93,1.18,.78);const belly=orb(.55,apron,0,.51,.44,cat);belly.scale.set(.96,1.03,.40);
 const head=orb(.75,catfur,0,1.69,.09,cat);head.scale.set(1.06,.85,.79);
 for(const side of [-1,1]){const e=cyl(0,.32,.69,3,catfur,side*.50,2.30,.01,cat);e.rotation.z=-side*.22;const k=cyl(0,.16,.42,3,catnose,side*.50,2.31,.18,cat);k.rotation.z=-side*.22;orb(.11,night,side*.29,1.76,.65,cat).scale.set(.88,1.19,.51);orb(.035,mint,side*.29-.016,1.8,.70,cat);orb(.15,cream,side*.16,1.53,.65,cat).scale.set(1,.64,.52);orb(.24,catfur,side*.43,.22,.60,cat).scale.set(1.2,.73,1);for(let i=0;i<2;i++)segment(new T.Vector3(side*.34,1.55+i*.11,.65),new T.Vector3(side*.75,1.53+i*.22,.69),.014,night,cat);}
 orb(.081,catnose,0,1.61,.73,cat).scale.set(1, .68, .55);orb(.18,copper,0,1.04,.53,cat).scale.set(1,.42,.22);
 mesh(new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(.55,.33,-.31),new T.Vector3(1.12,.62,-.36),new T.Vector3(1.32,1.17,-.34),new T.Vector3(1.19,1.50,-.20)]),18,.14,8,false),catfur,0,0,0,cat);
 const draft=group(3.62,5.27,1.09);draft.rotation.set(-.16,.09,-.17);box(1.85,1.69,.15,rose,0,0,0,draft);face(1.67,1.52,'#4c2b65',c=>{c.strokeStyle='#fee2a7';c.lineWidth=15;c.strokeRect(40,35,688,314);c.fillStyle='#fee2a7';c.textAlign='center';c.font='bold 170px Arial';c.fillText('?',384,248);},0,0,.082,draft);
 // Prototype tray at the path. Its large, physical turquoise switch opens the game.
 const k=group(1.45,1.42,5.10);box(2.08,1.46,1.38,night,0,-.10,0,k);box(2.23,.22,1.51,copper,0,.69,0,k);
 const kv=group(0,.17,.77,k);const rings=[[.56,copper],[.46,cyan],[.36,night]] as const;
 for(let i=0;i<rings.length;i++){const z=.04+i*.084;const col=cyl(rings[i][0],rings[i][0],.12,16,rings[i][1],0,0,z,kv);col.rotation.x=Math.PI/2;}
 face(.52,.52,'#192741',c=>{c.fillStyle='#9af5da';c.beginPath();c.moveTo(286,79);c.lineTo(525,192);c.lineTo(286,305);c.closePath();c.fill();},0,0,.272,kv);
 const target=box(1.27,1.27,.3,new T.MeshBasicMaterial({visible:false}),0,0,.17,kv);target.userData={experience:WORKSHOP_ID,noMerge:true,workshopKey:kv};target.castShadow=false;world.hit.push(target);root.userData.workshopControl=target;
 return target;
}
