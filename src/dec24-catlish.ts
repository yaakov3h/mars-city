import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import type {World} from './world';

export const CATLISH_ID='b-catlish-20261224';
export const CATLISH_PLOT={q:-3,r:-1} as const;
// East-neighbour approach, distinct from the entrance at the south facade.
export const CATLISH_ENTRY={x:3.75,z:6.50} as const;
export const CATLISH_NEAR={enter:61,exit:70} as const;
export const CATLISH_LESSONS=[
 {id:'read',he:'קריאה',en:'Read',example:'I can read the map.',heHint:'אני יכול לקרוא את המפה.',enHint:'Find the action word: read.'},
 {id:'write',he:'כתיבה',en:'Write',example:'The cat ___ the book.',heHint:'השלימו: The cat opens the book.',enHint:'Complete it: The cat opens the book.'},
 {id:'speak',he:'דיבור',en:'Speak',example:'Can you say: “Good morning, Mars”?',heHint:'אמרו את המשפט בקול, בקצב שלכם.',enHint:'Say the sentence aloud at your own pace.'},
] as const;
export function catlishNear(distance:number,wasNear:boolean){return distance<(wasNear?CATLISH_NEAR.exit:CATLISH_NEAR.enter);}

type Part=(g:T.BufferGeometry,m:T.Material,x?:number,y?:number,z?:number)=>T.Mesh;
const metal=(color:string,metalness=.29,roughness=.54)=>{const m=new T.MeshStandardMaterial({color,metalness,roughness});m.userData.preserveRealismSurface=true;return m};
const glow=(color:string)=>new T.MeshBasicMaterial({color});
const gold=metal('#cb9141',.58),brass=metal('#864d23',.50),cream=metal('#ecd2a3'),sand=metal('#a98968'),teal=metal('#237b79'),marine=metal('#132c40'),red=metal('#872e32'),sky=glow('#5deeee'),ambre=glow('#ffc974'),fur=metal('#bd742f'),pale=metal('#ffdb98'),stripe=metal('#62361f'),ink=metal('#1a202d'),leaf=metal('#416740');
function atlas(){
 const c=document.createElement('canvas');c.width=1024;c.height=512;const ctx=c.getContext('2d')!;
 const tile=(i:number,bg:string,line:string,size:number,small:string)=>{const x=(i%4)*256,y=Math.floor(i/4)*256;ctx.fillStyle=bg;ctx.fillRect(x,y,256,256);ctx.strokeStyle='#d58e49';ctx.lineWidth=5;ctx.beginPath();ctx.roundRect(x+13,y+17,230,222,[90,90,18,18]);ctx.stroke();ctx.textAlign='center';ctx.fillStyle='#ffdca1';ctx.font=`bold ${size}px Georgia,serif`;ctx.fillText(line,x+128,y+(size>80?185:133));ctx.font='bold 22px system-ui';ctx.fillText(small,x+128,y+216);};
 tile(0,'#705435','C',165,'READ');tile(1,'#722727','E',165,'WRITE');tile(2,'#135758','G',165,'SPEAK');tile(3,'#102d36','קטליש',63,'CATLISH');
 tile(4,'#563c28','READ',51,'THE MAP');tile(5,'#512937','WRITE',43,'ONE LINE');tile(6,'#153b41','SPEAK',46,'SAY HELLO');tile(7,'#153b41','ABC',62,'MARS');
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=2;
 const m=new T.MeshBasicMaterial({map:tex});m.userData.preserveRealismSurface=true;return m;
}
function plaque(i:number,w:number,h:number){const g=new T.PlaneGeometry(w,h);const uv=g.attributes.uv;const x=i%4/4,y=(1-Math.floor(i/4))/2;for(let k=0;k<uv.count;k++)uv.setXY(k,x+.002+uv.getX(k)*.246,y+.003+uv.getY(k)*.494);return g;}
function batch(parent:T.Group,material:T.Material,geometries:T.BufferGeometry[]){const geo=mergeGeometries(geometries);geometries.forEach(g=>g.dispose());if(!geo)return;const m=new T.Mesh(geo,material);m.userData.noSignature=true;m.userData.noMerge=true;parent.add(m);}
export function catlish(part:Part,root:T.Group,world:World){
 const signMat=atlas();signMat.userData.buildOwned=true;
 const near=new T.Group();near.name='Catlish near details';near.visible=false;root.add(near);
 const bins=new Map<T.Material,T.BufferGeometry[]>();
 const nearAdd=(g:T.BufferGeometry,m:T.Material,x:number,y:number,z:number,ry=0)=>{if(ry)g.rotateY(ry);g.translate(x,y,z);const list=bins.get(m)??[];list.push(g);bins.set(m,list);};
 const shell=new Map<T.Material,T.BufferGeometry[]>();
 const add=(g:T.BufferGeometry,m:T.Material,x=0,y=0,z=0,ry=0)=>{if(ry)g.rotateY(ry);g.translate(x,y,z);const list=shell.get(m)??[];list.push(g);shell.set(m,list);};
 const box=(x:number,y:number,z:number)=>new T.BoxGeometry(x,y,z);
 const cyl=(top:number,bottom:number,h:number,seg=12)=>new T.CylinderGeometry(top,bottom,h,seg);
 const ball=(r:number,sx=1,sy=1,sz=1)=>new T.SphereGeometry(r,14,9).scale(sx,sy,sz);
 const band=(r:number,t:number)=>new T.TorusGeometry(r,t,6,28).rotateX(Math.PI/2);
 const pipe=(points:T.Vector3[],r:number,n=24)=>new T.TubeGeometry(new T.CatmullRomCurve3(points),n,r,6,false);
 add(cyl(6.43,6.64,.74,6),sand,0,.06);add(cyl(6.28,6.49,.28,6),gold,0,.48);add(cyl(5.17,5.45,.31),brass,0,.76);
 for(let k=0;k<6;k++){const top=.77-k*.15;add(box(3.15,.27,.52),k%2===0?cream:sand,0,top-.135,5.04+k*.48);}
 add(cyl(4.63,4.96,5.05),marine,0,3.44);add(cyl(4.82,4.96,.8),gold,0,6.21);add(band(4.86,.12),sky,0,6.59);
 // C/E/G drum silhouette and plates are retained at every viewing distance.
 const levels=[{y:10.2,r:4.43,color:cream},{y:17.25,r:4.26,color:red},{y:24.3,r:4.11,color:teal}];
 for(const [i,l] of levels.entries()){
  add(cyl(l.r-.26,l.r,6.67),l.color,0,l.y);add(cyl(l.r+.40,l.r+.5,.63),brass,0,l.y-3.32);add(cyl(l.r+.31,l.r+.38,.23),gold,0,l.y-2.96);add(cyl(l.r+.32,l.r+.38,.31),gold,0,l.y+3.23);add(band(l.r+.3,.085),i===1?ambre:sky,0,l.y+3.31);
  for(const a of [0,Math.PI/2,Math.PI,Math.PI*1.5]){
   const sx=Math.sin(a),sz=Math.cos(a);add(box(4.5,5.55,.33),gold,sx*l.r,l.y,sz*l.r,a);add(plaque(i,4.24,5.24),signMat,sx*(l.r+.19),l.y,sz*(l.r+.19),a);
  }
  for(let k=0;k<8;k++){
   const a=Math.PI*(k+.5)/4,x=Math.sin(a)*(l.r-.04),z=Math.cos(a)*(l.r-.04);
   add(cyl(.112,.195,5.55,6),gold,x,l.y,z);
   nearAdd(box(.12,2.6,.20),sky,x*1.05,l.y+.52,z*1.05,a);
   for(const oy of [-2.25,2.25])nearAdd(ball(.15),gold,x*1.065,l.y+oy,z*1.065);
  }
 }
 // Ground-floor facade reads as a warm book room without a stack of transparent layers.
 add(box(3.22,4.21,.33),gold,0,3.09,4.48);add(box(2.86,3.82,.12),ink,0,3.08,4.67);
 add(box(3.67,1.36,.24),gold,0,5.32,4.77);add(plaque(3,3.39,1.16),signMat,0,5.32,4.91);
 for(const x of [-3.3,3.3]){add(box(1.15,3.77,.38),gold,x,3.35,3.46);add(box(.82,3.47,.16),teal,x,3.35,3.71);nearAdd(box(.10,3.2,.11),sky,x,3.4,3.82);}
 for(let k=0;k<4;k++){
  const y=1.72+k*.57;nearAdd(box(2.63,.095,.2),gold,0,y,4.745);
  for(let j=0;j<10;j++){const h=.25+((k*7+j*13)%6)*.034;nearAdd(box(.135+(j%3)*.03,h,.14),[red,teal,cream,gold][(j+k)%4],(j-4.5)*.24,y+h*.5+.07,4.77);}
 }
 for(let i=0;i<3;i++){
  const h=10.2+i*7.05,z=2.95-i*.11;nearAdd(cyl(1.30,1.52,.40),brass,3.75,h-1.70,z);
  nearAdd(cyl(1.26,1.26,2.35,8).scale(1.12,1,.78),[teal,red,marine][i],3.72,h-.32,z);
  nearAdd(plaque(i+4,1.46,1.6),signMat,3.73,h-.22,z+1.00);
  nearAdd(cyl(1.33,1.44,.23,8),gold,3.75,h+.99,z);
 }
 // Roof: copper observatory dome and a large tabby, integrated into the skyline.
 add(cyl(4.39,4.47,.75),gold,0,27.98);add(ball(2.38,1,1.18,1),teal,.38,29.82,-1.14);add(band(2.35,.11),gold,.38,29.67,-1.14);add(band(1.79,.092),gold,.38,31.38,-1.14);
 add(cyl(.07,.12,2.05,8),gold,.38,32.73,-1.14);add(ball(.17),ambre,.38,33.8,-1.14);
 add(ball(2.07,1.13,.62,.79),fur,0,28.96,1.63);add(ball(1.80,1.10,.83,.8),fur,0,30.80,1.95);
 for(const side of [-1,1]){
  add(new T.ConeGeometry(.79,1.54,3).rotateZ(side*-.21),fur,side*1.29,32.05,1.94);
  add(new T.ConeGeometry(.39,.87,3).rotateZ(side*-.21),red,side*1.31,32.09,2.43);
  add(ball(.55,1.10,.69,.62),pale,side*.50,30.29,3.19);
  add(ball(.32,1.15,.62,.30),ink,side*.77,30.90,3.17);
  add(ball(.16,1.05,.79,.38),sky,side*.76,30.91,3.267);
  add(ball(.66,1.04,.60,1.18),pale,side*1.19,28.66,3.18);
  for(let k=0;k<3;k++){
   nearAdd(box(.58,.035,.032).rotateZ(side*(k-1)*.16),cream,side*1.38,30.1+k*.19,3.41);
   nearAdd(box(.075,.10,.36),brass,side*1.17+(k-1)*.19,28.57,3.68);
  }
 }
 add(ball(.23,1,.72,.58),red,0,30.55,3.49);add(ball(.35,1,1,.22),gold,0,29.31,3.11);add(ball(.22,1,1,.29),sky,0,29.31,3.23);
 add(pipe([new T.Vector3(1.34,28.77,.98),new T.Vector3(3.0,29.14,.72),new T.Vector3(3.7,30.82,.69),new T.Vector3(3.53,32.05,.54),new T.Vector3(2.83,32.46,.63)],.31),fur);
 for(const s of [-1,1])for(let i=0;i<3;i++){
  const x=s*(3.4+i*.70),z=4.54-i*.8;nearAdd(cyl(.47,.39,.47,8),brass,x,1.05,z);
  for(let j=0;j<4;j++)nearAdd(ball(.22,.78,1.43,1),leaf,x+Math.sin(j*1.57)*.22,1.40+j*.08,z+Math.cos(j*1.57)*.22);
 }
 for(const [m,g] of shell){const geo=mergeGeometries(g);g.forEach(x=>x.dispose());if(geo){const piece=part(geo,m);piece.userData.noSignature=true;}}
 for(const [m,g] of bins)batch(near,m,g);
 for(const o of near.children)o.userData.nearDecoration=true;
 const driver=new T.Object3D();driver.userData.phase=0;driver.userData.sceneDetail=()=>{const p=root.position;near.visible=catlishNear(Math.hypot(p.x-world.camera.position.x,p.y+12-world.camera.position.y,p.z-world.camera.position.z),near.visible);};root.add(driver);world.sceneDetails.push(driver.userData.sceneDetail);
}
