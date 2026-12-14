import * as T from 'three';
import type {World} from './world';

export const TIME_CAT_ID='b-time-cat-station-20261214';
export const TIME_CAT_PLOT={q:5,r:2};
export const TIME_CAT_ENTRY={x:-5.55,z:-4};
export const TIME_CAT_YAW=Math.PI*.71;
export const TIME_CAT_EDITIONS=[
 {id:'classic',he:'כללי',en:'Classic',glow:'#8ff1cb',sky:'#304675',low:'#ed9160'},
 {id:'iaf',he:'חיל האוויר',en:'Air Force',glow:'#9dcffa',sky:'#224b81',low:'#678990'},
 {id:'space',he:'החלל',en:'Space',glow:'#ddacf9',sky:'#181937',low:'#22244c'},
] as const;
export function nextTimeCat(index:number,step=1){return ((index+step)%3+3)%3;}

function windowScene(i:number,lang:'he'|'en'){
 const e=TIME_CAT_EDITIONS[i],c=document.createElement('canvas');c.width=768;c.height=464;const g=c.getContext('2d')!;
 const gradient=g.createLinearGradient(0,20,0,390);gradient.addColorStop(0,e.sky);gradient.addColorStop(1,e.low);g.fillStyle=gradient;g.fillRect(0,0,768,464);
 const poly=(col:string,...p:number[])=>{g.fillStyle=col;g.beginPath();g.moveTo(p[0],p[1]);for(let k=2;k<p.length;k+=2)g.lineTo(p[k],p[k+1]);g.closePath();g.fill();};
 const dot=(x:number,y:number,r:number,fill:string)=>{g.fillStyle=fill;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();};
 if(i===0){dot(570,92,51,'#ffe1a0');poly('#755576',0,278,102,212,207,251,324,194,453,270,612,210,768,289,768,393,0,393);poly('#553b5a',0,334,128,272,248,312,390,243,509,329,638,275,768,328,768,393,0,393);for(const [x,y,r,h] of [[188,187,63,147],[324,156,80,172],[464,206,64,127],[558,162,32,173]]){g.fillStyle='#edcc9b';g.fillRect(x,y,r,h);poly('#ffd5a6',x-6,y+1,x+r/2,y-31,x+r+6,y+1);for(let k=0;k<2;k++){g.fillStyle='#533f60';g.fillRect(x+11+k*(r/2),y+22,12,23);}}dot(374,239,33,'#275b58');g.lineWidth=6;g.strokeStyle='#d6eed3';g.beginPath();g.arc(374,239,24,Math.PI*1.15,Math.PI*2.65);g.stroke();}
 if(i===1){dot(615,81,41,'#ffe1a2');poly('#667c8d',0,265,81,217,205,258,319,214,438,254,560,218,768,258,768,390,0,390);poly('#252c48',90,381,333,205,429,205,695,381);for(let k=0;k<7;k++){const y=220+k*19;g.fillStyle='#f1d8ab';g.fillRect(383-k*1.5,y,3+k*3,5+k*1.1);}g.fillStyle='#d3b385';g.fillRect(546,186,14,109);g.fillRect(520,170,66,23);g.fillStyle='#85cddd';g.fillRect(523,162,60,18);poly('#182c59',214,157,286,126,319,70,340,72,326,120,375,103,404,115,331,144,369,161,351,167,303,154,250,172);g.strokeStyle='#9bd7e4';g.lineWidth=4;g.beginPath();g.moveTo(215,165);g.lineTo(49,219);g.stroke();}
 if(i===2){for(let n=0;n<43;n++)dot(23+(n*107)%730,11+(n*53)%270,n%8===0?3:1.6,n%3?'#fff0c9':'#9ab3e8');dot(558,128,81,'#9585d3');g.save();g.translate(558,129);g.rotate(-.22);g.lineWidth=14;g.strokeStyle='#e5b3cb';g.beginPath();g.ellipse(0,0,142,26,0,0,Math.PI*2);g.stroke();g.restore();poly('#595183',0,337,123,294,219,323,366,277,518,322,661,283,768,315,768,392,0,392);g.save();g.translate(278,185);g.rotate(-.32);g.fillStyle='#f4d39a';g.fillRect(-23,-22,46,44);g.fillStyle='#5378be';g.fillRect(-123,-14,87,28);g.fillRect(36,-14,87,28);g.strokeStyle='#8db9f2';g.lineWidth=3;for(const x of [-108,-88,-68,-48,48,68,88,108]){g.beginPath();g.moveTo(x,-14);g.lineTo(x,14);g.stroke();}g.restore();}
 g.fillStyle='#141c32';g.fillRect(0,367,768,97);g.fillStyle=e.glow;g.fillRect(0,367,768,6);g.font='bold 52px Arial';g.textAlign='center';g.textBaseline='middle';g.direction=lang==='he'?'rtl':'ltr';g.fillText(e[lang],384,414);const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex;
}

export function buildTimeCat(root:T.Group,world:World){
 root.rotation.y=TIME_CAT_YAW;
 const mat=(h:string,m=.25)=>{const s=new T.MeshStandardMaterial({color:h,metalness:m,roughness:.69});s.userData.preserveRealismSurface=true;return s;};
 const basalt=mat('#27253f'),rack=mat('#394770'),teal=mat('#397e7b'),mint=mat('#73ddc4'),gold=mat('#e4a95e',.42),rose=mat('#ad607d'),pearl=mat('#fff0cb',.03),umber=mat('#1a2d43'),amber=mat('#ffba6e');
 const lit=(color:string)=>{const m=new T.MeshBasicMaterial({color});m.userData.preserveRealismSurface=true;return m;};
 const mesh=(geo:T.BufferGeometry,m:T.Material,x:number,y:number,z:number,p:T.Object3D=root)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);p.add(o);o.receiveShadow=true;return o;};
 const box=(w:number,h:number,d:number,m:T.Material,x:number,y:number,z:number,p:T.Object3D=root)=>mesh(new T.BoxGeometry(w,h,d),m,x,y,z,p);
 const ball=(r:number,m:T.Material,x:number,y:number,z:number,p:T.Object3D=root)=>mesh(new T.SphereGeometry(r,15,10),m,x,y,z,p);
 const disk=(ro:number,h:number,m:T.Material,x:number,y:number,z:number,p:T.Object3D=root,segments=32)=>{const o=mesh(new T.CylinderGeometry(ro,ro,h,segments),m,x,y,z,p);o.rotation.x=Math.PI/2;return o;};
 const ring=(r:number,t:number,m:T.Material,x:number,y:number,z:number,p:T.Object3D=root)=>mesh(new T.TorusGeometry(r,t,6,28),m,x,y,z,p);
 const plinth=mesh(new T.CylinderGeometry(7.3,7.3,.5,6),basalt,0,.34,0);plinth.rotation.y=Math.PI/6;
 const terrace=mesh(new T.CylinderGeometry(6.96,7.15,.28,6),teal,0,.68,0);terrace.rotation.y=Math.PI/6;
 for(let n=0;n<15;n++) box(.35,.045,1.17,n%3===0?mint:rack,-2.85+n*.58,.85,-5.5);
 box(10.7,.4,5.4,rack,0,1.02,.16);box(9.5,7.45,4.9,basalt,0,4.73,.65);
 box(8.95,1.17,5.12,teal,0,8.62,.63);box(9.8,.26,5.47,gold,0,9.29,.63);
 for(const x of [-4.65,4.65]){
  box(.64,8.63,5.4,teal,x,5.15,.65);box(.23,8.6,5.6,rose,x*1.045,5.17,.65);
  box(.16,7.88,.07,mint,x,4.92,-2.16);box(.67,.21,5.53,gold,x,1.16,.65);
  for(let k=0;k<7;k++)box(.13,.13,3.9,k%3===0?mint:gold,x*1.074,2.0+k*.85,.7);
 }
 box(9.2,3.41,.37,gold,0,4.87,-2.06);box(8.73,3.04,.33,umber,0,4.87,-2.3);
 const panel=new T.MeshBasicMaterial({side:T.FrontSide});panel.userData.preserveRealismSurface=true;
 const glass=mesh(new T.PlaneGeometry(8.46,2.76),panel,0,4.87,-2.50);glass.rotation.y=Math.PI;glass.name='time-cat-edition-window';glass.userData.noMerge=true;
 const lamps:T.Mesh[]=[],clockTrims:T.Mesh[]=[];
 for(let i=0;i<3;i++){
  const x=(i-1)*3.05,y=7.64+(i===1?.25:0),g=new T.Group();g.position.set(x,y,-2.19);root.add(g);
  disk(1.32,.29,rose,0,0,0,g);disk(1.22,.24,gold,0,0,-.20,g);disk(1.05,.15,pearl,0,0,-.38,g);
  ring(1.046,.027,umber,0,0,-.469,g);const activeTrim=ring(1.205,.035,lit(TIME_CAT_EDITIONS[i].glow),0,0,-.335,g);activeTrim.userData.noMerge=true;clockTrims.push(activeTrim);
  for(let k=0;k<12;k++){const a=k*Math.PI/6,o=box(k%3===0?.072:.035,k%3===0?.19:.11,.028,umber,Math.sin(a)*.85,Math.cos(a)*.85,-.48,g);o.rotation.z=-a;}
  const hour=box(.08,.63,.042,umber,0,0,-.52,g);hour.rotation.z=-(i+2)*Math.PI/6;hour.position.set(-Math.sin(hour.rotation.z)*.23,Math.cos(hour.rotation.z)*.23,-.52);
  const minute=box(.043,.87,.044,rose,0,0,-.545,g);minute.rotation.z=(i+1)*Math.PI/4;minute.position.set(-Math.sin(minute.rotation.z)*.32,Math.cos(minute.rotation.z)*.32,-.545);
  disk(.109,.046,teal,0,0,-.572,g);const lamp=ball(.103,lit(TIME_CAT_EDITIONS[i].glow),0,-1.18,-.38,g);lamp.userData.noMerge=true;lamps.push(lamp);
 }
 const sign=document.createElement('canvas');sign.width=800;sign.height=105;const q=sign.getContext('2d')!;q.fillStyle='#241c37';q.fillRect(0,0,800,105);q.lineWidth=6;q.strokeStyle='#78d8bd';q.strokeRect(7,7,786,91);q.fillStyle='#ffda9d';q.font='bold 59px Arial';q.direction='rtl';q.textAlign='center';q.textBaseline='middle';q.fillText('תחנת הזמן של החתול',400,55,730);const st=new T.CanvasTexture(sign);st.colorSpace=T.SRGBColorSpace;const title=mesh(new T.PlaneGeometry(6.86,.90),new T.MeshBasicMaterial({map:st}),0,2.81,-2.48);title.rotation.y=Math.PI;title.material.userData.preserveRealismSurface=true;
 // The visible control, glass, and lamps are on the facade, not in a menu.
 const dial=new T.Group();dial.name='time-cat-dial';dial.position.set(.04,1.99,-3.60);root.add(dial);
 box(1.62,1.3,1.64,rack,0,-.46,.37,dial);disk(.95,.27,basalt,0,0,0,dial);disk(.83,.18,gold,0,0,-.20,dial);
 for(let k=0;k<20;k++){const a=k*Math.PI/10,o=box(.07,.21,.11,k%2===0?gold:teal,Math.sin(a)*.797,Math.cos(a)*.797,-.31,dial);o.rotation.z=-a;}
 const turner=new T.Group();turner.name='time-cat-rotor';turner.userData.phase=0;dial.add(turner);turner.position.z=-.30;
 disk(.61,.20,teal,0,0,0,turner);disk(.47,.17,amber,0,0,-.095,turner);box(.135,.62,.10,umber,0,.106,-.198,turner);ball(.055,mint,0,.385,-.253,turner);
 const hit=mesh(new T.SphereGeometry(.99,16,8),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}),0,0,-.28,dial);hit.scale.z=.28;hit.rotation.y=Math.PI;hit.userData={experience:TIME_CAT_ID,noMerge:true,workshopKey:true};world.hit.push(hit);
 // Clockkeeper cat, perched on the roof with a pointed brass winding key on the tail.
 const cat=new T.Group();root.add(cat);cat.position.set(.22,9.5,.20);cat.rotation.y=-.14;cat.userData={phase:0,originY:cat.position.y,float:true};world.animated.push(cat);
 ball(1.25,rose,0,1.1,0,cat).scale.set(1,1.15,.84);ball(1.26,pearl,0,2.83,-.26,cat).scale.set(1.12,.86,.77);ball(.52,pearl,0,1.34,-.92,cat).scale.set(1.35,1.3,.46);
 for(const s of [-1,1]){const ear=mesh(new T.ConeGeometry(.58,1.64,3),pearl,s*.89,3.8,-.24,cat);ear.rotation.z=s*-.22;const inset=mesh(new T.ConeGeometry(.33,1.08,3),rose,s*.89,3.81,-.56,cat);inset.rotation.z=s*-.22;ball(.26,umber,s*.46,2.89,-1.127,cat).scale.z=.51;ball(.07,mint,s*.46+.07,2.965,-1.243,cat);ball(.31,pearl,s*.87,.56,-.71,cat).scale.set(1,1,1.55);for(let k=0;k<3;k++)box(.60,.033,.031,umber,s*1.02,2.61-k*.105,-.99,cat).rotation.z=s*(k-1)*.16;}
 ball(.145,rose,0,2.62,-1.20,cat).scale.set(1.14,.72,.60);disk(.44,.10,gold,0,1.45,-1.33,cat);disk(.32,.105,umber,0,1.45,-1.40,cat);box(.039,.31,.036,pearl,.06,1.48,-1.47,cat).rotation.z=-.37;
 const tail=new T.CatmullRomCurve3([new T.Vector3(.83,.64,.16),new T.Vector3(1.60,.70,.31),new T.Vector3(2.25,1.11,.50),new T.Vector3(2.65,1.94,.72),new T.Vector3(2.30,2.53,.71)]);mesh(new T.TubeGeometry(tail,23,.25,9,false),rose,0,0,0,cat);ring(.39,.09,gold,2.28,2.93,.71,cat);ring(.25,.065,mint,2.28,2.93,.69,cat);
 const cached=new Map<string,T.CanvasTexture>();let stamp='';
 const change=(index:number,lang:'he'|'en')=>{const k=index+lang;if(k===stamp)return;stamp=k;let tex=cached.get(k);if(!tex){tex=windowScene(index,lang);cached.set(k,tex);}panel.map=tex;panel.needsUpdate=true;turner.rotation.z=index*2*Math.PI/3;lamps.forEach((l,i)=>l.scale.setScalar(i===index?1.45:.63));clockTrims.forEach((l,i)=>l.visible=i===index);root.userData.timeCatEdition=TIME_CAT_EDITIONS[index].id;};
 root.userData.timeCatControl=dial;root.userData.changeTimeCatEdition=change;change(0,'he');
}
