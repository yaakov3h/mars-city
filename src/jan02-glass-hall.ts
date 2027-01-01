// Hall of Motifs (היכל המוטיבים) — one glass hall that keeps the 45 themed rooms of the motif quarter
// above ground: the floor is a colour-zoned map of the nine houses, and every motif sits on its zone as a
// small recognisable miniature. Visual only, no buttons and no entry.
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {MOTIF_QUARTER} from './nov06-motif-quarter';
import type {World} from './world';
export const GLASS_HALL_ID='b-glass-hall-20270102';

type Part=(g:THREE.BufferGeometry,m:THREE.Material,x?:number,y?:number,z?:number)=>THREE.Mesh;

// one small silhouette per motif theme, so a guest can name the room from the floor
const KIND:Record<string,string>={
 library:'books',academy:'cap',tutorial:'cap',explainer:'steps',knowledge:'tree',
 presence:'screen',frequency:'waves',cinema:'screen',sounds:'waves',radio:'antenna',
 monuments:'column',civic:'table',dreams:'moon',atlas:'map',accord:'arch',
 overseas:'globe',travel:'globe',view:'scope',professions:'scope',launch:'rocket',
 imagery:'frame',shelf:'books',magazine:'books',spatial:'ruler',scale:'ruler',
 plaza:'ring',desk:'table',links:'arch',partnership:'arch',tails:'heart',
 search:'lens',strategy:'grid',finance:'coin',agents:'lens',preparation:'door',
 pavilion:'heart',mosaic:'hex',core:'star',spire:'spire',pyramid:'pyramid',
 opening:'door',planning:'grid',tesla:'bolt',ramp:'steps',hall:'steps'
};

// the real building behind each motif: its own id, size, complexity and district, so the city's own builder can draw it
const REAL:Record<string,{id:string;he:string;en:string;h:number;w:number;c:number;d:string;cat:string}> = {
 academy:{"id": "b-journey-academy-20261007", "he": "אקדמיית המסע", "en": "Journey Academy", "h": 22, "w": 2.2, "c": 5, "d": "district-exec-strategy-doc-20261005", "cat": "WORK"},
 tutorial:{"id": "b-tutorial-workshop-20261014", "he": "סדנת ההדרכה", "en": "Tutorial Workshop", "h": 6, "w": 7.2, "c": 3, "d": "district-codesign-20260930", "cat": "CREATIVE"},
 explainer:{"id": "b-explainer-studio-20261024", "he": "סטודיו ההסבר", "en": "Explainer Studio", "h": 8.2, "w": 1.8, "c": 3, "d": "district-genesis-20260930", "cat": "TECHNOLOGY"},
 knowledge:{"id": "b-knowledge-tree-20261026", "he": "עץ הידע", "en": "Knowledge Tree", "h": 14, "w": 1.8, "c": 4, "d": "district-genesis-20260930", "cat": "TECHNOLOGY"},
 presence:{"id": "b-presence-house-20261010", "he": "בית הנוכחות", "en": "Presence House", "h": 15, "w": 6.2, "c": 4, "d": "district-tools-blog-20261004", "cat": "PERSONAL_PROJECTS"},
 frequency:{"id": "b-frequency-island-20261013", "he": "אי התדרים", "en": "Frequency Island", "h": 7, "w": 7.2, "c": 3, "d": "district-genesis-20260930", "cat": "TECHNOLOGY"},
 cinema:{"id": "b-premiere-cinema-20261015", "he": "קולנוע הבכורה", "en": "Premiere Cinema", "h": 8, "w": 8, "c": 3, "d": "district-codesign-20260930", "cat": "CREATIVE"},
 sounds:{"id": "b-sounds-house-20261017", "he": "בית הצלילים", "en": "House of Sounds", "h": 8, "w": 8, "c": 3, "d": "district-codesign-20260930", "cat": "CREATIVE"},
 monuments:{"id": "b-monuments-avenue-20261018", "he": "בית האנדרטאות", "en": "Monument Avenue House", "h": 7.5, "w": 8, "c": 3, "d": "district-academic-recognition-20261001", "cat": "LEARNING"},
 civic:{"id": "b-civic-assembly-20261019", "he": "בית האסיפה האזרחית", "en": "Civic Assembly House", "h": 8, "w": 8, "c": 3, "d": "district-bank-regulation-20260930", "cat": "FINANCE"},
 dreams:{"id": "b-dream-archive-20261027", "he": "ארכיון החלומות של מאדים", "en": "Mars Dream Archive", "h": 8, "w": 1.8, "c": 3, "d": "district-genesis-20260930", "cat": "TECHNOLOGY"},
 atlas:{"id": "b-version-atlas-20261027", "he": "אטלס הגרסאות", "en": "Version Atlas", "h": 8, "w": 1.8, "c": 3, "d": "district-genesis-20260930", "cat": "TECHNOLOGY"},
 accord:{"id": "b-builders-accord-20261104", "he": "אמנת הבונים", "en": "The Builders' Accord", "h": 7, "w": 1.7, "c": 2, "d": "district-genesis-20260930", "cat": "TECHNOLOGY"},
 overseas:{"id": "b-overseas-link-20261006", "he": "קשר חו\"ל", "en": "The Overseas Link", "h": 9.5, "w": 1.8, "c": 4, "d": "district-exec-strategy-doc-20261005", "cat": "WORK"},
 travel:{"id": "b-travel-hub-20261006", "he": "מרכז תיאום מסעות", "en": "The Travel Coordination Hub", "h": 8.6, "w": 1.8, "c": 3, "d": "district-exec-strategy-doc-20261005", "cat": "WORK"},
 view:{"id": "b-view-house-20261012", "he": "בית המבט", "en": "View House", "h": 8, "w": 6.2, "c": 3, "d": "district-exec-strategy-doc-20261005", "cat": "WORK"},
 professions:{"id": "b-professions-observatory-20261013", "he": "מצפה המקצועות", "en": "Professions Observatory", "h": 7, "w": 7.2, "c": 3, "d": "district-exec-strategy-doc-20261005", "cat": "WORK"},
 launch:{"id": "b-launch-house-20261015", "he": "בית העלייה לאוויר", "en": "Publishing House", "h": 11.5, "w": 8, "c": 4, "d": "district-genesis-20260930", "cat": "TECHNOLOGY"},
 imagery:{"id": "b-images-20260930", "he": "סדנת הדימויים", "en": "The Imagery Studio", "h": 5.2, "w": 2.6, "c": 3, "d": "district-codesign-20260930", "cat": "CREATIVE"},
 shelf:{"id": "b-tools-shelf-20261003", "he": "מדף הכלים", "en": "The Tools Shelf", "h": 8.8, "w": 1.8, "c": 3, "d": "district-genesis-20260930", "cat": "TECHNOLOGY"},
 magazine:{"id": "b-tools-blog-20261004", "he": "מגזין הכלים", "en": "The Tools Magazine", "h": 7.9, "w": 1.8, "c": 3, "d": "district-tools-blog-20261004", "cat": "PERSONAL_PROJECTS"},
 spatial:{"id": "b-spatial-lab-20261012", "he": "מעבדת המרחב", "en": "Spatial Laboratory", "h": 8, "w": 6.2, "c": 3, "d": "district-genesis-20260930", "cat": "TECHNOLOGY"},
 scale:{"id": "b-scale-house-20261014", "he": "בית המידות", "en": "Scale House", "h": 12, "w": 7.2, "c": 4, "d": "district-academic-recognition-20261001", "cat": "LEARNING"},
 desk:{"id": "b-inquiry-desk-20261006", "he": "שולחן פנייה ומעקב", "en": "The Inquiry Desk", "h": 9.2, "w": 1.8, "c": 2, "d": "district-exec-strategy-doc-20261005", "cat": "WORK"},
 links:{"id": "b-links-house-20261015", "he": "בית הקישורים", "en": "House of Connections", "h": 6.5, "w": 8, "c": 3, "d": "district-codesign-20260930", "cat": "CREATIVE"},
 tails:{"id": "b-three-tails-20261101", "he": "שלושת הזנבות", "en": "Three Tails", "h": 12, "w": 1.8, "c": 3, "d": "district-genesis-20260930", "cat": "TECHNOLOGY"},
 agents:{"id": "b-agent-lab-20261007", "he": "מעבדת הסוכנים", "en": "Agent Laboratory", "h": 10, "w": 1.8, "c": 3, "d": "district-genesis-20260930", "cat": "TECHNOLOGY"},
 search:{"id": "b-search-building-20261002", "he": "בניין החיפוש", "en": "The Search Building", "h": 8, "w": 1.6, "c": 2, "d": "district-academic-recognition-20261001", "cat": "LEARNING"},
 strategy:{"id": "b-exec-strategy-doc-20261005", "he": "מסמך אסטרטגי למנהלים", "en": "The Executive Strategy Brief", "h": 7.8, "w": 1.8, "c": 3, "d": "district-exec-strategy-doc-20261005", "cat": "WORK"},
 preparation:{"id": "b-preparation-house-20261010", "he": "בית ההכנה", "en": "Preparation House", "h": 12.5, "w": 6.8, "c": 4, "d": "district-exec-strategy-doc-20261005", "cat": "WORK"},
 pavilion:{"id": "b-opticat-20261224", "he": "אופטיקאט: ביתן המנסרה", "en": "Opticat: Prism Pavilion", "h": 14, "w": 13, "c": 3, "d": "district-professions-exhibit-20261216", "cat": "ENGINEERING"},
 spire:{"id": "b-strata-spire-20261002", "he": "חוד השכבות", "en": "Strata Spire", "h": 34, "w": 2, "c": 5, "d": "district-transit-layers-20260930", "cat": "ENGINEERING"},
 opening:{"id": "b-opening-house-20261011", "he": "בית הפתיחה", "en": "Opening House", "h": 8.1, "w": 6.2, "c": 3, "d": "district-codesign-20260930", "cat": "CREATIVE"},
 planning:{"id": "b-planning-house-20261017", "he": "בית תכנון הערים", "en": "City Planning House", "h": 12.5, "w": 8, "c": 4, "d": "district-genesis-20260930", "cat": "TECHNOLOGY"},
 tesla:{"id": "b-tesla-storm-20261018", "he": "בית סופות טסלה", "en": "Tesla Storm House", "h": 16, "w": 8, "c": 4, "d": "district-transit-layers-20260930", "cat": "ENGINEERING"},
 ramp:{"id": "b-galileo-ramp-20261103", "he": "מצפה המדרון", "en": "Galileo Ramp Observatory", "h": 7, "w": 1.7, "c": 2, "d": "district-genesis-20260930", "cat": "TECHNOLOGY"},
 hall:{"id": "b-crossing-hall-20261224", "he": "היכל המעבר", "en": "Crossing Hall", "h": 14, "w": 13, "c": 3, "d": "district-twin-castles-20261203", "cat": "PERSONAL_PROJECTS"},
};

// build one motif from the real building's own geometry, then shrink it to a floor model
function realMini(world:World,parent:THREE.Group,theme:string,x:number,y:number,z:number,targetH:number){
 const spec=REAL[theme];if(!spec)return false;
 const b:any={id:spec.id,name:{he:spec.he,en:spec.en},plot:{q:1,r:7},districtId:spec.d,height:spec.h,width:spec.w,complexity:spec.c,activity:1,questionCount:0,createdAt:'2027-01-01T00:00:00+02:00'};
 const d:any={id:spec.d,category:spec.cat,q:1,r:7,demand:1,questionCount:0,foundedAt:'2026-11-06T18:00:00+02:00'};
 const g=(world as any).building(b,d,new THREE.Vector3(0,0,0),false) as THREE.Group|undefined;
 if(!g)return false;
 g.removeFromParent();
 g.scale.setScalar(targetH/Math.max(spec.h,spec.w));
 g.position.set(x,y,z);
 g.userData={miniature:true,realSource:spec.id};
 parent.add(g);
 return true;
}

export function glassHall(part:Part,root:THREE.Group,world:World){
 const tex=(draw:(c:CanvasRenderingContext2D,w:number,h:number)=>void,w:number,h:number)=>{
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;draw(cv.getContext('2d')!,w,h);
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;
 };
 const mat=(o:THREE.MeshStandardMaterialParameters)=>{const m=new THREE.MeshStandardMaterial(o);m.userData.preserveRealismSurface=true;return m};
 const stone=mat({color:'#c9c0ae',roughness:.85,metalness:.05});
 const frame=mat({color:'#e9e3d6',roughness:.55,metalness:.15});
 const teal=mat({color:'#1d4a4f',roughness:.5,metalness:.2});
 const gold=mat({color:'#d8a94b',roughness:.4,metalness:.5});
 const glass=mat({color:'#d8eef0',roughness:.04,metalness:.35,transparent:true,opacity:.13,side:THREE.DoubleSide});
 const roofGlass=mat({color:'#d8eef0',roughness:.05,metalness:.3,transparent:true,opacity:.17,side:THREE.DoubleSide});
 const doorGlass=mat({color:'#3f6068',roughness:.15,metalness:.1,transparent:true,opacity:.72});

 // the merged static body, per material
 const bands=new Map<THREE.Material,THREE.BufferGeometry[]>();
 const put=(g:THREE.BufferGeometry,m:THREE.Material,x=0,y=0,z=0)=>{const l=bands.get(m)??[];l.push(g.translate(x,y,z));bands.set(m,l)};
 const box=(w:number,h:number,d:number)=>new THREE.BoxGeometry(w,h,d);

 // plinth and floor slab
 put(new THREE.CylinderGeometry(9.6,10.0,.7,6),stone,0,.35);
 put(new THREE.CylinderGeometry(9.65,9.65,.06,6),gold,0,.72);
 const floorY=1.05;
 put(box(14.2,.35,14.2),stone,0,floorY-.18);

 // nine colour zones: one per motif house, the middle floor colour of each house is the zone colour
 const zoneX=[-4.75,0,4.75],zoneZ=[4.75,0,-4.75];
 MOTIF_QUARTER.forEach((house:any,hi:number)=>{
  const x=zoneX[hi%3],z=zoneZ[Math.floor(hi/3)];
  const colour=house.floors[2].color;
  const zoneMat=mat({color:colour,roughness:.75,metalness:.05});
  put(box(4.6,.1,4.6),zoneMat,x,floorY+.05,z);
  put(box(4.7,.05,4.7),teal,x,floorY+.02,z);
  // the house name, lying on the floor at the front edge of its zone
  const label=tex((c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#20302f';c.font='bold 34px system-ui,sans-serif';
   c.textAlign='center';c.textBaseline='middle';c.fillText(house.he,w/2,h/2)},256,64);
  const labelMat=new THREE.MeshStandardMaterial({map:label,transparent:true,roughness:.9});labelMat.userData.preserveRealismSurface=true;
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(4.0,1.0),labelMat);
  sign.rotation.x=-Math.PI/2;sign.position.set(x,floorY+.12,z+1.62);
  sign.userData={buildingId:GLASS_HALL_ID,noMerge:true};root.add(sign);
  // five miniatures on the zone, one per motif of that house
  houseModel(part,house,colour,x,floorY+.12,z-1.45,.85);
  const spots=[[-1.45,.35],[0,.35],[1.45,.35],[-.78,1.55],[.78,1.55]];
  house.floors.forEach((floor:any,fi:number)=>{
   const [dx,dz]=spots[fi];
   if(!realMini(world,root,floor.theme,x+dx,floorY+.12,z+dz,1.2))miniature(part,floor.theme,floor.color,x+dx,floorY+.12,z+dz,1.15);
  });
 });

 // glass walls with cream mullions and a teal sill
 const half=7.05,hgt=6.4,wallY=floorY+hgt/2;
 for(const s of [-1,1]){
  put(box(.12,hgt,14.1),glass,s*half,wallY,0);
  put(box(14.1,hgt,.12),glass,0,wallY,s*half);
  put(box(.34,.28,14.4),teal,s*half,floorY+.14,0);
  put(box(14.4,.28,.34),teal,0,floorY+.14,s*half);
  put(box(.3,.32,14.4),frame,s*half,floorY+hgt,0);
  put(box(14.4,.32,.3),frame,0,floorY+hgt,s*half);
  for(let i=-2;i<=2;i++){
   put(box(.2,hgt,.2),frame,s*half,wallY,i*2.82);
   put(box(.2,hgt,.2),frame,i*2.82,wallY,s*half);
  }
 }
 for(const sx of [-1,1])for(const sz of [-1,1])put(box(.34,hgt,.34),frame,sx*half,wallY,sz*half);

 // roof: cream beams and glass panels, so the floor map also reads from above
 const roofY=floorY+hgt+.16;
 for(const s of [-1,1]){put(box(.34,.34,14.4),frame,s*half,roofY,0);put(box(14.4,.34,.34),frame,0,roofY,s*half)}
 for(const x of [-3.5,0,3.5])put(box(.18,.22,14.1),frame,x,roofY,0);
 put(box(14.1,.1,14.1),roofGlass,0,roofY+.06);

 // entrance: a real door on the front face, steps, a canopy and the wall plaque
 const front=half;
 for(const s of [-1,1])put(box(.34,3.9,.4),frame,s*2.05,floorY+1.95,front+.1);
 put(box(4.7,.4,.5),frame,0,floorY+4.05,front+.1);
 put(box(1.02,3.2,.1),doorGlass,-.55,floorY+1.6,front+.22);
 put(box(1.02,3.2,.1),doorGlass,.55,floorY+1.6,front+.22);
 for(const s of [-1,1])put(new THREE.CylinderGeometry(.05,.05,.5,8),gold,s*.16,floorY+1.6,front+.3);
 put(box(5.6,.18,1.9),frame,0,floorY+4.5,front+.75);
 for(let i=0;i<3;i++)put(box(6.0-i*.35,.16,.55),stone,0,floorY-.2-i*.16,front+1.05+i*.55);
 const sign=tex((c,w,h)=>{c.fillStyle='#22303d';c.fillRect(0,0,w,h);c.strokeStyle='#d8a94b';c.lineWidth=7;c.strokeRect(6,6,w-12,h-12);
  c.fillStyle='#f2ead9';c.font='bold 44px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('היכל המוטיבים',w/2,h/2)},512,128);
 const signMat=new THREE.MeshStandardMaterial({map:sign,roughness:.55,metalness:.1});signMat.userData.preserveRealismSurface=true;
 const plaque=new THREE.Mesh(new THREE.PlaneGeometry(2.9,.72),signMat);
 plaque.position.set(4.4,floorY+3.5,front+.16);plaque.userData={buildingId:GLASS_HALL_ID,noMerge:true};root.add(plaque);

 for(const [m,geos] of bands){const g=mergeGeometries(geos);geos.forEach(v=>v.dispose());if(!g)continue;part(g,m)}
}

// each motif's original above-ground building: height, width and the silhouette family it belongs to
const ORIGINAL:Record<string,[number,number,'house'|'tower'|'pavilion'|'ring'|'arch'|'hex'|'star'|'pyramid']>={
 library:[7,6,'house'],
 academy:[22,2.2,'tower'],
 tutorial:[6,7.2,'house'],
 explainer:[8.2,1.8,'tower'],
 knowledge:[14,1.8,'tower'],
 presence:[15,6.2,'house'],
 frequency:[7,7.2,'house'],
 cinema:[8,8,'house'],
 sounds:[8,8,'house'],
 radio:[9,1.8,'tower'],
 monuments:[7.5,8,'house'],
 civic:[8,8,'house'],
 dreams:[8,1.8,'tower'],
 atlas:[8,1.8,'tower'],
 accord:[7,1.7,'tower'],
 overseas:[9.5,1.8,'tower'],
 travel:[8.6,1.8,'tower'],
 view:[8,6.2,'house'],
 professions:[7,7.2,'house'],
 launch:[11.5,8,'house'],
 imagery:[5.2,2.6,'tower'],
 shelf:[8.8,1.8,'tower'],
 magazine:[7.9,1.8,'tower'],
 spatial:[8,6.2,'house'],
 scale:[12,7.2,'house'],
 plaza:[2,8,'ring'],
 desk:[9.2,1.8,'tower'],
 links:[6.5,8,'house'],
 partnership:[7,8,'arch'],
 tails:[12,1.8,'tower'],
 search:[8,1.6,'tower'],
 strategy:[7.8,1.8,'tower'],
 finance:[8,6,'house'],
 agents:[12,2,'tower'],
 preparation:[12.5,6.8,'house'],
 pavilion:[14,13,'pavilion'],
 mosaic:[6,8,'hex'],
 core:[9,8,'star'],
 spire:[34,2,'tower'],
 pyramid:[8,8,'pyramid'],
 opening:[8.1,6.2,'house'],
 planning:[12.5,8,'house'],
 tesla:[16,8,'house'],
 ramp:[7,1.7,'tower'],
 hall:[14,13,'pavilion'],
};

// a small model of one motif's original building: same silhouette family and proportions, its own colour
function miniature(part:Part,theme:string,colour:string,x:number,y:number,z:number,s:number){
 const [h,w,fam]=ORIGINAL[theme]??[8,6,'house'];
 const mh=Math.min(2.1,Math.max(.75,h*.085))*s,mw=Math.min(1.0,Math.max(.34,w*.075))*s;
 const body=new THREE.MeshStandardMaterial({color:new THREE.Color(colour).lerp(new THREE.Color('#20302f'),.45),roughness:.5,metalness:.12});
 body.userData.preserveRealismSurface=true;
 const pale=new THREE.MeshStandardMaterial({color:'#f6efe0',roughness:.75});pale.userData.preserveRealismSurface=true;
 const dark=new THREE.MeshStandardMaterial({color:'#26343a',roughness:.6});dark.userData.preserveRealismSurface=true;
 const at=(g:THREE.BufferGeometry,dx=0,dy=0,dz=0,m=body)=>{part(g,m,x+dx,y+dy,z+dz)};
 const box=(a:number,b:number,c:number)=>new THREE.BoxGeometry(a*s,b*s,c*s);
 at(new THREE.CylinderGeometry(.3*s,.34*s,.09*s,10),0,-.03,0,pale);
 switch(fam){
  case 'tower':
   at(new THREE.CylinderGeometry(mw*.5,mw*.62,mh,10),0,mh/2,0);
   at(new THREE.ConeGeometry(mw*.55,mh*.22,10),0,mh*1.08,0,pale);
   at(new THREE.CylinderGeometry(.02*s,.02*s,mh*.2,6),0,mh*1.24,0,dark);
   break;
  case 'pavilion':
   at(box(mw*1.5,mh*.62,mw*1.25),0,mh*.31,0);
   at(new THREE.SphereGeometry(mw*.62,12,8,0,Math.PI*2,0,Math.PI/2),0,mh*.62,0,pale);
   at(box(mw*.42,mh*.4,.06*s),0,mh*.2,mw*.64,dark);
   break;
  case 'ring':
   at(new THREE.TorusGeometry(mw*.85,.09*s,8,20),0,mh*.35,0);
   at(new THREE.CylinderGeometry(.06*s,.06*s,mh*.5,8),0,mh*.2,0,pale);
   break;
  case 'arch':
   at(new THREE.TorusGeometry(mw*.7,.09*s,8,18,Math.PI),0,mh*.55,0);
   for(const sx of [-1,1])at(new THREE.BoxGeometry(.1*s,mh*.55,.1*s),sx*mw*.7,mh*.28,0,pale);
   break;
  case 'hex':
   at(new THREE.CylinderGeometry(mw*.8,mw*.8,mh*.5,6),0,mh*.25,0);
   at(new THREE.ConeGeometry(mw*.8,mh*.35,6),0,mh*.66,0,pale);
   break;
  case 'star':
   at(new THREE.OctahedronGeometry(mw*.85),0,mh*.55,0);
   break;
  case 'pyramid':
   at(new THREE.ConeGeometry(mw*.95,mh*.85,4),0,mh*.42,0);
   at(box(mw*1.5,.06*s,mw*1.5),0,.02,0,pale);
   break;
  default:
   at(box(mw,mh,mw*.92),0,mh/2,0);
   at(box(mw*1.12,.07*s,mw),0,mh,0,pale);
   at(box(mw*.34,mh*.42,.05*s),0,mh*.21,mw*.47,dark);
   at(box(mw*.2,mh*.2,.05*s),-mw*.26,mh*.62,mw*.47,pale);
   at(box(mw*.2,mh*.2,.05*s),mw*.26,mh*.62,mw*.47,pale);
 }
}

// the motif house itself: five floors of bands in its own palette, standing at the back of its zone
function houseModel(part:Part,house:any,colour:string,x:number,y:number,z:number,s:number){
 const mh=2.0*s,mw=.95*s;
 const pale=new THREE.MeshStandardMaterial({color:'#f6efe0',roughness:.75});pale.userData.preserveRealismSurface=true;
 const dark=new THREE.MeshStandardMaterial({color:'#26343a',roughness:.6});dark.userData.preserveRealismSurface=true;
 const at=(g:THREE.BufferGeometry,dx=0,dy=0,dz=0,m:THREE.Material)=>{part(g,m,x+dx,y+dy,z+dz)};
 at(new THREE.CylinderGeometry(.34*s,.38*s,.09*s,10),0,-.03,0,pale);
 for(let f=0;f<5;f++){
  const band=new THREE.MeshStandardMaterial({color:new THREE.Color(house.floors[f].color).lerp(new THREE.Color('#20302f'),.3),roughness:.55,metalness:.1});
  band.userData.preserveRealismSurface=true;
  at(new THREE.BoxGeometry(mw,mh/5*.92,mw*.8),0,mh*(f+.5)/5,0,band);
  at(new THREE.BoxGeometry(mw*.3,mh/5*.45,.04*s),0,mh*(f+.5)/5,mw*.42,dark);
 }
 at(new THREE.BoxGeometry(mw*1.16,.07*s,mw*.94),0,mh,0,pale);
}
