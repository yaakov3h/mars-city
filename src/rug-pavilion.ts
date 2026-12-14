import * as T from 'three';
import type {World} from './world';
export const RUG_ID='b-rug-hole-20261214';
export const RUG_PLOT={q:7,r:1};
export const RUG_ENTRY={x:-8.0,z:-1.25};
export const RUG_DECK=4.6, RUG_FLOOR=.8;
export function buildRugPavilion(root:T.Group,world:World){
 const surface=(color:string,metalness=0)=>{const m=new T.MeshStandardMaterial({color,metalness,roughness:.73});m.userData.preserveRealismSurface=true;return m;};
 const teal=surface('#247a79',.36),mint=surface('#64e5cb',.12),ink=surface('#23233d',.2),brass=surface('#f3aa60',.35),clay=surface('#87447c',.2),cream=surface('#f1d298'),rose=surface('#d56993'),black=surface('#18132b');
 const glow=new T.MeshBasicMaterial({color:'#73ffdb'});
 const mesh=(g:T.BufferGeometry,m:T.Material,x:number,y:number,z:number,p:T.Object3D=root)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.receiveShadow=true;p.add(o);return o;};
 const box=(w:number,h:number,d:number,m:T.Material,x:number,y:number,z:number,p:T.Object3D=root)=>mesh(new T.BoxGeometry(w,h,d),m,x,y,z,p);
 const ball=(r:number,m:T.Material,x:number,y:number,z:number,p:T.Object3D=root)=>mesh(new T.SphereGeometry(r,16,10),m,x,y,z,p);
 box(10,.42,9.4,ink,0,.24,0);box(9.7,.16,9.15,teal,0,RUG_FLOOR-.10,0);
 for(const x of [-4.75,4.75])for(const z of [-4.45,4.45]){box(.48,4.6,.48,teal,x,2.32,z);box(.65,.25,.65,brass,x,.4,z);box(.61,.2,.61,brass,x,4.39,z);}
 box(9.7,3.55,.19,ink,0,2.55,4.48);box(.18,3.55,9,teal,4.72,2.55,0);box(.14,2.7,5.7,ink,-4.7,2.16,1.55);
 for(const x of [-3,3]){const m=box(1.35,.25,1.35,clay,x,.92,2.66);m.rotation.y=Math.PI/4;}
 // The lower gallery is a finished room, not an unlit gap beneath the platform.
 const noteFace=document.createElement('canvas');noteFace.width=720;noteFace.height=240;
 const n=noteFace.getContext('2d')!;n.fillStyle='#ffdfaa';n.fillRect(0,0,720,240);n.strokeStyle='#805235';n.lineWidth=8;n.strokeRect(12,12,696,216);n.strokeStyle='#b7794d';n.lineWidth=2;n.strokeRect(26,26,668,188);
 n.fillStyle='#5c3045';for(const x of [48,672])for(const y of [49,191]){n.beginPath();n.arc(x,y,7,0,Math.PI*2);n.fill();}
 n.textAlign='center';n.textBaseline='middle';n.direction='rtl';n.font='bold 61px Arial';n.fillText('נא לא להאכיל את החור',360,88,580);n.fillText('ברהיטים. שוב.',360,159,580);
 const nt=new T.CanvasTexture(noteFace);nt.colorSpace=T.SRGBColorSpace;nt.anisotropy=4;
 const nm=new T.MeshBasicMaterial({map:nt});nm.userData.preserveRealismSurface=true;
 box(3.43,1.21,.15,brass,-.15,2.96,4.24);
 const warning=mesh(new T.PlaneGeometry(3.32,1.11),nm,-.15,2.96,4.152);warning.rotation.y=Math.PI;warning.name='rug-furniture-note';
 const floorMat=surface('#408984'),floorPink=surface('#a95184'),wallPanel=surface('#59466e');
 for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++){box(.82,.035,.82,(a+b)%2===0?floorMat:teal,a*.86,RUG_FLOOR+.025,b*.86);}
 box(9.1,.09,.09,glow,0,4.10,4.26);box(.09,.09,8.4,glow,4.52,4.10,0);box(8.7,.08,.08,brass,0,3.98,4.28);
 box(8.9,2.56,.075,wallPanel,0,2.54,4.37);

 for(const x of [-2.55,2.55]){box(.12,.075,7.6,glow,x,4.14,0);box(.32,.19,.4,brass,x,4.18,-2.65);}
 mesh(new T.CylinderGeometry(1.14,1.24,.12,32),floorPink,0,RUG_FLOOR+.055,0);const padRing=mesh(new T.TorusGeometry(.98,.032,6,40),mint,0,RUG_FLOOR+.122,0);padRing.rotation.x=Math.PI/2;
 // Studio props, remodeled for the pavilion from the game: sofa goal, cup, book and ball.
 const group=(id:string,x:number,y:number,z:number)=>{const node=new T.Group();node.name=id;node.position.set(x,y,z);root.add(node);return node};
 const round=(r:number,m:T.Material,x:number,y:number,z:number,sx:number,sy:number,sz:number,p:T.Object3D)=>{const b=ball(r,m,x,y,z,p);b.scale.set(sx,sy,sz);return b};
 const toyCoral=surface('#ed8267'),sofaBase=surface('#bf513f'),sofaSide=surface('#df6a53'),stitch=surface('#ffb58c'),lemon=surface('#f4bd59'),pillowMint=surface('#75bdb0'),page=surface('#fff3dc'),bookMat=surface('#58a4ae'),tea=surface('#764337');
 const sofa=group('studio-sofa',-.28,RUG_FLOOR+.02,2.9);sofa.rotation.y=Math.PI;sofa.scale.setScalar(.94);
 for(const x of [-1.35,1.35])for(const z of [-.5,.5])box(.18,.24,.18,ink,x,.12,z,sofa);
 box(3.2,.5,1.37,sofaBase,0,.40,0,sofa);box(3.12,1.13,.37,sofaSide,0,.82,-.5,sofa);
 for(const x of [-.97,0,.97]){round(.5,toyCoral,x,.66,.10,.91,.31,1.0,sofa);round(.52,toyCoral,x,1.00,-.36,.96,.63,.42,sofa);box(.67,.035,.028,stitch,x,.69,.57,sofa);}
 for(const x of [-1.47,1.47]){box(.34,.38,1.35,sofaSide,x,.63,.02,sofa);round(.5,toyCoral,x,.81,.02,.39,.38,1.35,sofa);}
 round(.47,lemon,-.99,.99,-.02,.66,.68,.35,sofa).rotation.z=.26;round(.47,pillowMint,1,.98,-.01,.63,.66,.34,sofa).rotation.z=-.24;
 const rugMini=group('studio-rug',-.42,RUG_FLOOR+.025,.87);box(3.1,.04,1.98,cream,0,0,0,rugMini);box(2.92,.042,1.82,teal,0,.015,0,rugMini);box(2.68,.044,1.57,pillowMint,0,.027,0,rugMini);for(const x of [-1,1])for(let i=0;i<11;i++)box(.15,.035,.036,cream,x*1.59,.013,-.78+i*.155,rugMini);
 const book=group('studio-teal-book',-1.07,RUG_FLOOR+.10,1.04);book.rotation.y=-.38;box(.66,.07,.47,bookMat,0,0,0,book);box(.60,.081,.424,page,.019,.057,0,book);box(.65,.06,.47,bookMat,0,.121,0,book);box(.08,.18,.473,bookMat,-.28,.062,0,book);box(.30,.01,.029,lemon,.028,.157,.029,book);
 const mug=group('studio-gold-mug',-.03,RUG_FLOOR+.075,.57);mug.rotation.y=.2;const profile=[[0,0],[.16,0],[.21,.035],[.22,.40],[.18,.4],[.17,.09],[0,.09]].map(([a,b])=>new T.Vector2(a,b));mesh(new T.LatheGeometry(profile,28),lemon,0,0,0,mug);mesh(new T.CylinderGeometry(.174,.174,.014,24),tea,0,.30,0,mug);mesh(new T.TorusGeometry(.13,.044,8,24),lemon,.234,.227,0,mug).scale.y=1.13;
 const toy=group('studio-striped-ball',.42,RUG_FLOOR+.30,1.11);ball(.29,toyCoral,0,0,0,toy);const belt=mesh(new T.TorusGeometry(.285,.028,8,40),page,0,0,0,toy);belt.rotation.set(Math.PI/2,.35,.48);
 // The enchanted rival turns back into a gray mouse and runs under a doorway in the game.
 const mouse=group('rival-turned-mouse',.28,RUG_FLOOR+.06,1.83);mouse.rotation.y=Math.PI*.89;mouse.scale.setScalar(.92);const gray=surface('#817b8b'),fur=surface('#908798'),earPink=surface('#dc9ba9'),tailPink=surface('#ac7c91');
 round(.32,gray,0,.31,-.20,1.05,.78,1.65,mouse);round(.29,fur,0,.33,.22,.8,.77,1.01,mouse);round(.12,earPink,0,.31,.51,.59,.61,.55,mouse);
 for(const side of [-1,1]){round(.14,fur,side*.20,.54,.17,1,1.13,.55,mouse);round(.10,earPink,side*.20,.56,.23,.91,1.08,.35,mouse);round(.055,black,side*.13,.40,.38,1,.95,.95,mouse);}
 const mouseTail=new T.CatmullRomCurve3([new T.Vector3(0,.19,-.6),new T.Vector3(.06,.10,-.79),new T.Vector3(.30,.074,-.99),new T.Vector3(.62,.099,-.99),new T.Vector3(.74,.15,-.84)]);mesh(new T.TubeGeometry(mouseTail,24,.03,7,false),tailPink,0,0,0,mouse);
 const chute=mesh(new T.CylinderGeometry(1.78,2.30,.34,48,1,true),new T.MeshStandardMaterial({color:'#339b90',roughness:.6,side:T.DoubleSide}),0,4.40,0);chute.material.userData.preserveRealismSurface=true;
 const path=new T.Shape();path.moveTo(-5,-4.7);path.lineTo(5,-4.7);path.lineTo(5,4.7);path.lineTo(-5,4.7);path.closePath();const aperture=new T.Path();aperture.absarc(0,0,1.8,0,Math.PI*2,true);path.holes.push(aperture);
 const deck=mesh(new T.ExtrudeGeometry(path,{depth:.24,bevelEnabled:false,curveSegments:40}),ink,0,RUG_DECK-.2,0);deck.rotation.x=-Math.PI/2;
 const texture=document.createElement('canvas');texture.width=512;texture.height=480;const c=texture.getContext('2d')!;
 c.fillStyle='#843d70';c.fillRect(0,0,512,480);for(let y=0;y<480;y+=3){c.fillStyle=y%9===0?'#a55278':'#71395f';c.fillRect(0,y,512,1);}
 for(let i=0;i<4;i++){let k=12+i*12;c.strokeStyle=['#e8b664','#472c58','#7be2cf','#dd8178'][i];c.lineWidth=i===0?8:5;c.strokeRect(k,k,512-k*2,480-k*2);}
 for(let x=72;x<=440;x+=46)for(let y=70;y<=410;y+=48){if(Math.hypot(x-256,y-240)<115)continue;c.save();c.translate(x,y);c.rotate(Math.PI/4);c.fillStyle=(x+y)%4===0?'#efaa72':'#61b7b1';c.fillRect(-8,-8,16,16);c.strokeStyle='#53284f';c.strokeRect(-4,-4,8,8);c.restore();}
 c.globalCompositeOperation='destination-out';c.beginPath();c.arc(256,240,92,0,Math.PI*2);c.fill();
 const tex=new T.CanvasTexture(texture);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;const rugmat=new T.MeshStandardMaterial({map:tex,alphaTest:.5,roughness:.94,side:T.DoubleSide});rugmat.userData.preserveRealismSurface=true;const rug=mesh(new T.PlaneGeometry(10,9.4),rugmat,0,RUG_DECK+.06,0);rug.rotation.x=-Math.PI/2;
 for(const s of [-1,1])for(let i=0;i<23;i++){const x=-4.6+i*.42;box(.085,.042,.33,i%3===0?mint:cream,x,RUG_DECK+.06,s*4.75);}
 for(const [r,t,m] of [[1.81,.085,brass],[1.98,.035,glow],[2.1,.037,rose]] as const){const ring=mesh(new T.TorusGeometry(r,t,8,64),m,0,RUG_DECK+.10,0);ring.rotation.x=-Math.PI/2;}
 // Ramped bridge rises onto the rug, not into an excavated space.
 const dx=2.95,dy=RUG_DECK-.2,L=Math.hypot(dx,dy);const ramp=box(L,.24,2.25,teal,-6.47,RUG_DECK/2,-1.25);ramp.rotation.z=Math.atan2(dy,dx);
 const steps=11;for(let i=0;i<steps;i++){const a=(i+.5)/steps;box(.12,.10,2.23,i%3===0?mint:brass,-7.95+dx*a,.24+dy*a,-1.25);}
 for(const z of [-2.38,-.12]){const rail=box(L,.085,.13,mint,-6.47,RUG_DECK/2+.68,z);rail.rotation.z=Math.atan2(dy,dx);}
 const sign=document.createElement('canvas');sign.width=512;sign.height=120;const q=sign.getContext('2d')!;q.fillStyle='#211c35';q.fillRect(0,0,512,120);q.strokeStyle='#6ddbc9';q.lineWidth=6;q.strokeRect(6,6,500,108);q.fillStyle='#ffe1a9';q.font='bold 62px Arial';q.textAlign='center';q.textBaseline='middle';q.fillText('החור בשטיח',256,62);const st=new T.CanvasTexture(sign);st.colorSpace=T.SRGBColorSpace;
 const plate=mesh(new T.PlaneGeometry(4.15,.97),new T.MeshBasicMaterial({map:st,side:T.DoubleSide}),.07,3.94,-4.63);plate.rotation.y=Math.PI;plate.material.userData.preserveRealismSurface=true;box(4.25,1.07,.25,teal,.07,3.94,-4.48);
 // Wizard cat stands over the opening, with an open sight line to the rug.
 const cat=new T.Group();root.add(cat);cat.position.set(2.75,RUG_DECK+.49,2.60);cat.rotation.y=.24;cat.userData={phase:0,originY:cat.position.y,float:true};world.animated.push(cat);
 const torso=ball(.78,rose,0,1.05,0,cat);torso.scale.set(.92,1.38,.78);const head=ball(.66,cream,0,2.24,-.10,cat);head.scale.set(1,.88,.87); 
 for(const s of [-1,1]){const ear=mesh(new T.ConeGeometry(.30,.78,3),cream,s*.44,2.93,-.07,cat);ear.rotation.z=s*-.16;const inner=mesh(new T.ConeGeometry(.175,.44,3),rose,s*.45,2.94,-.24,cat);inner.rotation.z=s*-.16;const eye=ball(.125,black,s*.24,2.25,-.61,cat);eye.scale.z=.45;ball(.033,mint,s*.24+.026,2.28,-.666,cat);const arm=ball(.19,cream,s*.52,1.37,-.56,cat);arm.scale.set(1,1,2.4);for(let j=0;j<3;j++){const whisk=box(.33,.023,.023,cream,s*.56,2.06+j*.085,-.55,cat);whisk.rotation.z=s*(j-1)*.19;}}
 ball(.085,rose,0,2.03,-.668,cat);const tail=new T.CatmullRomCurve3([new T.Vector3(.45,.6,.21),new T.Vector3(.92,.7,.47),new T.Vector3(1.32,1.11,.65),new T.Vector3(1.53,1.54,.71),new T.Vector3(1.43,2,.56)]);mesh(new T.TubeGeometry(tail,18,.125,8,false),cream,0,0,0,cat);
 for(let i=0;i<5;i++){const v=tail.getPoint(.3+i*.14);const band=mesh(new T.TorusGeometry(.127,.045,6,12),clay,v.x,v.y,v.z,cat);band.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),tail.getTangent(.3+i*.14));}
 const star=new T.Group();cat.add(star);star.position.set(0,3.54,-.11);const pts=Array.from({length:6},(_,i)=>{const a=i*Math.PI*4/5;return new T.Vector3(Math.sin(a)*.48,Math.cos(a)*.48,0)});mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),30,.035,5,false),glow,0,0,0,star);
 // The entry control is bolted to the rim and leaves the opening clear.
 const button=new T.Group();button.name='rug-rim-control';button.position.set(-1.52,RUG_DECK+.12,-1.52);root.add(button);
 const darkMetal=surface('#316f72',.38),brightMetal=surface('#ffd291',.35),cap=surface('#3fe2cb',.23);
 mesh(new T.CylinderGeometry(.57,.61,.15,20),darkMetal,0,.045,0,button);
 mesh(new T.CylinderGeometry(.52,.56,.11,24),brass,0,.165,0,button);
 mesh(new T.CylinderGeometry(.37,.44,.17,24),cap,0,.24,0,button);
 const border=mesh(new T.TorusGeometry(.43,.035,6,24),brightMetal,0,.259,0,button);border.rotation.x=-Math.PI/2;
 box(.21,.023,.06,ink,0,.335,-.13,button);box(.043,.023,.28,ink,0,.335,.01,button);
 for(const x of [-1,1])box(.042,.023,.16,ink,x*.053,.335,.10,button).rotation.y=x*Math.PI/4;
 for(const x of [-1,1])ball(.036,brightMetal,x*.48,.22,0,button);
 const hit=mesh(new T.CylinderGeometry(.64,.64,.37,18),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}),0,.18,0,button);hit.userData={experience:RUG_ID,noMerge:true};world.hit.push(hit);
 root.userData.rugControl=button;
 return {hit};
}
