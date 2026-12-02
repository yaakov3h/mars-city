import * as THREE from 'three';
import {Text} from 'troika-three-text';
import type {World} from './world';
import {random} from './model';
type Part=(g:THREE.BufferGeometry,m:THREE.Material,x?:number,y?:number,z?:number)=>THREE.Mesh;
// Arcade Cat Cabinet: a monument-scale arcade machine with a pixel-cat screen, cat ears, a coiled cable tail, a joystick and
// buttons, with spinning coins floating around it. Fully above ground in permanent daylight.
export const ARCADE_CAT_ID='b-arcade-cat-20261202';
export const ARCADE_CAT_PLOT=Object.freeze({q:6,r:1});
export const ARCADE_CAT_NAME='ארון המשחקים של החתול';
const NEIGHBOURHOOD=Object.freeze({padRadius:8.3,padTop:.5,shelfMaxHeight:27,houseMaxHeight:14,castleMaxHeight:24});
const matCache=new Map<string,THREE.MeshStandardMaterial>();
const enamel=(c:string,e=.12)=>{const k=c+e;let m=matCache.get(k);if(!m){m=new THREE.MeshStandardMaterial({color:c,roughness:.38,metalness:.22,emissive:new THREE.Color(c),emissiveIntensity:e});matCache.set(k,m)}return m};
const matte=(c:string,r=.8)=>{const k='m'+c+r;let m=matCache.get(k);if(!m){m=new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:.05});matCache.set(k,m)}return m};
const copper=(e=.2)=>enamel('#f0b074',e);
const glow=(c:string)=>new THREE.MeshBasicMaterial({color:c});
const stone=()=>matte('#bca07b',.9);
function signText(text:string,size:number,color='#e8d9c0'){
 const t=new Text();t.text=text;t.direction='rtl';t.font=import.meta.env.BASE_URL+'fonts/sign-hebrew.ttf';t.fontSize=size;
 t.anchorX='center';t.anchorY='middle';t.color=color;t.userData.noMerge=true;t.userData.wallSign=true;t.sync();return t;
}
let fontPromise:Promise<void>|null=null;
function signFont(){
 if(!fontPromise)fontPromise=(typeof FontFace==='undefined'?Promise.resolve():new FontFace('MarsLed',`url(${import.meta.env.BASE_URL}fonts/sign-hebrew.ttf)`).load().then(f=>{(document.fonts as any).add(f)}).catch(()=>{}));
 return fontPromise;
}
// ---------- shared pieces ----------
function pad(part:Part,group:THREE.Group,ea:number,name:string,signColor='#e8d9c0',extra=0){
 const C=NEIGHBOURHOOD,P=C.padTop,ex=Math.cos(ea),ez=Math.sin(ea);
 part(new THREE.CylinderGeometry(C.padRadius,C.padRadius+.15,P,6),stone(),0,P/2);
 const strip=part(new THREE.BoxGeometry(.5,.07,3.4),glow('#4fd8be'),ex*(C.padRadius-.5),P+.04,ez*(C.padRadius-.5));
 strip.rotation.y=-ea;strip.userData.noSignature=true;
 for(let k=0;k<4;k++)part(new THREE.BoxGeometry(.6,.06,.5),glow('#ffd166'),ex*(7.6-k*1.05),P+.03,ez*(7.6-k*1.05)).rotation.y=-ea;
 const px=ex*(5.6+extra),pz=ez*(5.6+extra);
 part(new THREE.BoxGeometry(.12,1.5,.12),copper(.15),px,P+.75,pz);
 part(new THREE.BoxGeometry(.1,.62,2.8),copper(.22),px,P+1.55,pz).rotation.y=-ea;
 part(new THREE.BoxGeometry(.07,.5,2.64),matte('#3a2c1c'),px-ex*.04,P+1.55,pz-ez*.04).rotation.y=-ea;
 const sign=signText(name,.2,signColor);sign.position.set(px-ex*.09,P+1.55,pz-ez*.09);sign.rotation.y=Math.atan2(ex,ez);group.add(sign);
}
function focus(group:THREE.Group,x:number,y:number,z:number,w:number,h:number,d:number){
 const anchor=new THREE.Group();anchor.position.set(x,y,z);(anchor as any).toJSON=()=>({});group.add(anchor);
 const vol=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({visible:false}));
 vol.visible=false;vol.userData.noMerge=true;anchor.add(vol);
 group.traverse(o=>{if((o as THREE.Mesh).isMesh&&o!==vol)o.userData.focusAnchor=anchor});
}
function driver(world:World,group:THREE.Group,fn:(t:number)=>void){
 const d=new THREE.Object3D();d.userData.dreamTick=fn;group.add(d);world.animated.push(d);
}
// ---------- the Arcade Cat Cabinet ----------
const CAT_ROWS=[
 '................',
 '..##........##..',
 '..###......###..',
 '..############..',
 '.##############.',
 '.##..######..##.',
 '.#.WW.####.WW.#.',
 '.#.WK.####.WK.#.',
 '.##############.',
 '.######PP######.',
 '.##..########..#',
 '..##..####..##..',
 '...############..',
 '....########....',
 '................',
 '................'];
function screenTexture(){
 const cv=document.createElement('canvas');cv.width=cv.height=256;const g=cv.getContext('2d')!;
 g.fillStyle='#14103a';g.fillRect(0,0,256,256);
 for(let i=0;i<30;i++){g.fillStyle=['#ffd166','#7ff5dc','#ff9fc4'][i%3];g.fillRect(Math.floor(random('as'+i)*250),Math.floor(random('at'+i)*250),4,4)}
 const px=11,ox=40,oy=16;
 const col:Record<string,string>={'#':'#a56be8',W:'#ffffff',K:'#1a1040',P:'#ff9fc4'};
 CAT_ROWS.forEach((row,y)=>[...row].forEach((ch,x)=>{if(col[ch]){g.fillStyle=col[ch];g.fillRect(ox+x*px,oy+y*px,px,px)}}));
 g.fillStyle='#ffd166';g.font='bold 22px monospace';g.textAlign='center';g.fillText('INSERT COIN',128,232);
 const t=new THREE.CanvasTexture(cv);t.magFilter=THREE.NearestFilter;t.colorSpace=THREE.SRGBColorSpace;return t;
}
function marqueeTexture(){
 const cv=document.createElement('canvas');cv.width=512;cv.height=128;const g=cv.getContext('2d')!;
 g.fillStyle='#2a1450';g.fillRect(0,0,512,128);
 for(let i=0;i<16;i++){g.fillStyle=i%2?'#ffd166':'#ff8a4c';g.fillRect(i*32+8,6,16,8);g.fillRect(i*32+8,114,16,8)}
 g.fillStyle='#7ff5dc';g.font='bold 76px monospace';g.textAlign='center';g.textBaseline='middle';g.fillText('ARCADE',256,66);
 const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;return t;
}
export function arcadeCat(part:Part,group:THREE.Group,world:World){
 const C=NEIGHBOURHOOD,P=C.padTop;
 pad(part,group,Math.PI/3,ARCADE_CAT_NAME,'#ffe7b0');
 const body=new THREE.Group();body.rotation.y=-Math.PI/2;group.add(body);
 const add=(g:THREE.BufferGeometry,m:THREE.Material,x=0,y=0,z=0,to:THREE.Object3D=body)=>{const mesh=part(g,m,x,y,z);to.add(mesh);return mesh};
 const mag=enamel('#d63a8c',.14),magDark=enamel('#8f1f63',.14),teal=enamel('#2fb8a0',.2),orange=enamel('#ff8a4c',.25);
 // Stepped plinth, then the cabinet in local space with its front toward +z.
 add(new THREE.BoxGeometry(9.6,.8,7.6),stone(),0,P+.4);
 add(new THREE.BoxGeometry(8.8,.6,6.8),matte('#d7b98e',.85),0,P+1.1);
 const y0=P+1.4;
 add(new THREE.BoxGeometry(8,12,5.6),mag,0,y0+6,0);                          // lower body
 add(new THREE.BoxGeometry(8.3,.5,5.9),teal,0,y0+.25);                         // kick strip
 for(const s of [-1,1]){add(new THREE.BoxGeometry(.12,10,4.6),glow(s>0?'#7ff5dc':'#ffd166'),s*4.04,y0+6,0);}
 for(let k=0;k<4;k++)for(const s of [-1,1])add(new THREE.BoxGeometry(.14,.7,5),k%2?orange:teal,s*4.05,y0+2.5+k*2.4,0);
 // Coin door on the front of the lower body.
 add(new THREE.BoxGeometry(2.6,3.2,.2),magDark,0,y0+4.6,2.85);
 add(new THREE.BoxGeometry(.28,1.1,.1),glow('#ffd166'),-.6,y0+5.2,3);add(new THREE.BoxGeometry(.28,1.1,.1),glow('#ffd166'),.6,y0+5.2,3);
 add(new THREE.BoxGeometry(1.6,.5,.1),glow('#7ff5dc'),0,y0+3.4,3);
 // Sloped control panel with a joystick and six buttons.
 const panel=add(new THREE.BoxGeometry(8,.7,3.6),teal,0,y0+12.2,3.4);panel.rotation.x=.28;
 add(new THREE.CylinderGeometry(.14,.14,1.8,8),matte('#e8e8f0',.3),-2.2,y0+13.3,3.5);
 add(new THREE.SphereGeometry(.62,14,10),enamel('#e8332f',.3),-2.2,y0+14.3,3.55);
 ['#ffd166','#ff8a4c','#7ff5dc','#ff9fc4','#9a70e0','#ffffff'].forEach((c,i)=>{const bx=.6+(i%3)*1.35,bz=3.2+Math.floor(i/3)*1.1;add(new THREE.CylinderGeometry(.42,.42,.3,12),enamel(c,.35),bx,y0+12.75-Math.floor(i/3)*.1+(.0),bz+.35)});
 // Screen housing, tilted back slightly, with a pixel-cat screen.
 add(new THREE.BoxGeometry(8,.6,5),magDark,0,y0+12.15,-.2);
 const hous=add(new THREE.BoxGeometry(8,13.6,4.6),mag,0,y0+19.2,-.6);
 const bezel=add(new THREE.BoxGeometry(7,10.6,.4),enamel('#2a1450',.1),0,y0+19.2,1.75);bezel.rotation.x=-.06;
 const scr=add(new THREE.PlaneGeometry(6.2,9.8),new THREE.MeshBasicMaterial({map:screenTexture()}),0,y0+19.2,1.98);scr.rotation.x=-.06;
 // Marquee and a glowing neon frame.
 add(new THREE.BoxGeometry(8.4,4.6,5),enamel('#3a1a70',.12),0,y0+28,-.5);
 add(new THREE.PlaneGeometry(7.6,3.8),new THREE.MeshBasicMaterial({map:marqueeTexture()}),0,y0+28,2.02);
 add(new THREE.BoxGeometry(8.7,.3,5.3),glow('#ffd166'),0,y0+30.45,-.5);add(new THREE.BoxGeometry(8.7,.3,5.3),glow('#ffd166'),0,y0+25.55,-.5);
 // Cat ears on top, plus whiskers either side of the marquee.
 for(const s of [-1,1]){
  add(new THREE.ConeGeometry(1.9,4.2,4),enamel('#7a4fc4',.2),s*2.9,y0+33,-.5).rotation.y=Math.PI/4;
  add(new THREE.ConeGeometry(1.1,2.8,4),enamel('#ff9fc4',.25),s*2.9,y0+32.6,.4).rotation.y=Math.PI/4;
  for(let k=-1;k<=1;k++){const w=add(new THREE.CylinderGeometry(.07,.07,5.2,5),matte('#f5ecff'),s*6.7,y0+28+k*.7,1.6);w.rotation.z=Math.PI/2;w.rotation.y=-s*.3+k*.15}
 }
 // Coiled cable tail from the back, ending in a glowing plug.
 const tail:THREE.Vector3[]=[];for(let i=0;i<=24;i++){const t=i/24;tail.push(new THREE.Vector3(Math.sin(t*9)*.9,y0+2+t*13,-2.9-Math.sin(t*3.1)*3.2-Math.cos(t*9)*.3))}
 add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tail),80,.32,8),enamel('#ff8a4c',.3));
 add(new THREE.BoxGeometry(.9,1.4,.7),glow('#7ff5dc'),Math.sin(9)*.9,y0+15.4,-2.9-Math.sin(3.1)*3.2-Math.cos(9)*.3);
 // Floating coins, hearts and pixel invaders (animated pivots; never merged).
 const floats:THREE.Object3D[]=[];
 for(let i=0;i<7;i++){const a=i*0.9,r=8.5+random('ac'+i)*3;const m=part(new THREE.CylinderGeometry(.85,.85,.16,14),glow(i%2?'#ffd166':'#ffe9a0'),Math.cos(a)*r,y0+6+random('ah'+i)*26,Math.sin(a)*r);m.rotation.x=Math.PI/2;m.userData.noMerge=true;m.userData.phase=0;body.add(m);floats.push(m)}
 for(let i=0;i<4;i++){const a=i*1.57+.5,r=10+random('ai'+i)*2;const m=part(new THREE.BoxGeometry(1.2,1.2,.3),glow(['#ff9fc4','#7ff5dc','#9a70e0','#ff8a4c'][i]),Math.cos(a)*r,y0+10+i*6,Math.sin(a)*r);m.userData.noMerge=true;m.userData.phase=0;body.add(m);floats.push(m)}
 driver(world,group,t=>{floats.forEach((m,i)=>{m.rotation.y=t*1.6+i;m.position.y+=Math.sin(t*1.2+i)*.003})});
 group.traverse(o=>{const m=(o as THREE.Mesh).material as THREE.Material|undefined;if(m)m.userData.preserveRealismSurface=true});
 focus(group,0,20,0,24,42,22);
}
