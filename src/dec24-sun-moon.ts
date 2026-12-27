import * as T from 'three';
import type {World} from './world';
export const MOON_SOURCE='https://aa.usno.navy.mil/api/moon/phases/date?date=2026-12-01&nump=24';
export const MOON_CATALOGUE=[
 '2026-12-09T00:52:00Z','2027-01-07T20:24:00Z','2027-02-06T15:56:00Z','2027-03-08T09:29:00Z','2027-04-06T23:51:00Z','2027-05-06T10:58:00Z',
] as const;
const FROM=Date.parse('2026-12-01T00:00:00Z');
export function nextNewMoon(now:number){if(!Number.isFinite(now)||now<FROM)return undefined;return MOON_CATALOGUE.find(d=>Date.parse(d)>now);}
export function moonLocal(next:string,lang:'he'|'en'){
 return new Intl.DateTimeFormat(lang==='he'?'he-IL':'en-GB',{timeZone:'Asia/Jerusalem',dateStyle:'long',timeStyle:'short',hourCycle:'h23'}).format(new Date(next));
}
const brass=new T.MeshStandardMaterial({color:'#daa758',roughness:.5,metalness:.4});brass.userData.preserveRealismSurface=true;
export function sunMoonPlaques(root:T.Group,world:World){
 const panels=new T.Group();panels.name='Sun and Moon plaques';root.add(panels);
 for(const i of [0,1]){
  const x=i===0?-3.04:3.04,y=1.77,z=-2.45;
  const body=new T.Mesh(new T.BoxGeometry(2.7,1.42,.15),brass);body.position.set(x,y,z);panels.add(body);
  const canvas=document.createElement('canvas');canvas.width=448;canvas.height=224;
  const cx=canvas.getContext('2d')!,texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;
  const m=new T.MeshBasicMaterial({map:texture});m.userData.buildOwned=true;m.userData.preserveRealismSurface=true;
  const surface=new T.Mesh(new T.PlaneGeometry(2.49,1.245),m);surface.position.set(x,y,z-.084);surface.rotation.y=Math.PI;surface.userData.noMerge=true;panels.add(surface);
  for(const piece of [body,surface]){piece.userData.buildingId=root.userData.buildingId;piece.userData.noSignature=true;world.hit.push(piece);}
  function text(s:string,x:number,y:number,c:string){cx.fillStyle=c;cx.fillText(s,x,y);}
  function circle(x:number,y:number,r:number,c:string,stroke?:string){cx.fillStyle=c;cx.beginPath();cx.arc(x,y,r,0,2*Math.PI);cx.fill();if(stroke){cx.strokeStyle=stroke;cx.lineWidth=3;cx.stroke();}}
  let shown='';function paint(){const next=nextNewMoon(Date.now()),key=i===0?'arc':next??'none';if(key===shown)return;shown=key;
   cx.fillStyle=i===0?'#4c2e33':'#152d46';cx.fillRect(0,0,448,224);cx.textAlign='center';cx.font='bold 36px sans-serif';text(i===0?'SUN ARC':'NEW MOON',224,46,'#f5db89');
   if(i===0){cx.strokeStyle='#ffe291';cx.lineWidth=6;cx.beginPath();cx.moveTo(72,163);cx.quadraticCurveTo(224,16,376,163);cx.stroke();for(const j of [0,1,2])circle(72+j*152,j===1?89:163,14,'#ffb556');cx.font='bold 19px sans-serif';text('RISE',72,197,'#ffda95');text('TRANSIT',224,197,'#ffda95');text('SET',376,197,'#ffda95');}
   else{for(let j=0;j<4;j++){const px=88+j*90;circle(px,106,23,j===2?'#fff0a5':'#162134','#a3e8eb');if(j===1||j===3){cx.save();cx.beginPath();cx.arc(px,106,23,0,2*Math.PI);cx.clip();cx.fillStyle='#fff0a5';cx.fillRect(px+(j===1?0:-23),83,23,46);cx.restore()}}
    cx.font='bold 23px sans-serif';text(next?next.slice(0,10)+'   '+next.slice(11,16)+' UTC':'Refresh dates at USNO',224,168,'#b9f2f7');cx.font='18px sans-serif';text('U.S. NAVAL OBSERVATORY',224,202,'#b9f2f7');}
   texture.needsUpdate=true;
  }
  paint();if(i===1){let check=0;surface.onBeforeRender=()=>{const now=Date.now();if(now>=check){check=now+60000;paint();}};}
 }
}
