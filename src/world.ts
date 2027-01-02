import {groundRouteBatches,routeInstances,type RoutePose} from './dec27-route-instances';
import {sunMoonPlaques} from './dec24-sun-moon';
import {CHAIN_ID,CHAIN_ENTRY,chainCylinder} from './dec24-chain-cylinder';
import {VISITORS_LIGHTHOUSE_ID,visitorsLighthouse} from './jan01-visitors-lighthouse';
import {TWO_KEYS_GATE_ID,twoKeysGate} from './jan02-two-keys-gate';
import {GLASS_HALL_ID,glassHall} from './jan02-glass-hall';
import {swarmBridge} from './dec24-swarm-bridge';
import {CAT_COURTYARD_ID,CAT_COURTYARD_ENTRY,CAT_HOMES,catCourtyard} from './dec24-cat-courtyard';
import {CROSSING_HALL_ID,CROSSING_HALL_ENTRY,crossingHall} from './dec24-crossing-hall';
import {EXPLAINER_ID,explainerAnnex} from './dec24-explainer-annex';
import {opticat,OPTICAT_ID,OPTICAT_ENTRY} from './dec24-opticat';
import {tederStudio,TEDER_HOST,tederVisible} from './dec24-teder-studio';
import {catlish,CATLISH_ID,CATLISH_ENTRY} from './dec24-catlish';
import {buildProfessions,PROFESSIONS_ID,PROFESSIONS_ENTRY,PROFESSIONS_WALK} from './professions-exhibit';
import {buildLostFound,LOST_FOUND_ID,LOST_FOUND_ENTRY,LOST_FOUND_YAW} from './lost-found';
import {buildModelClinic,MODEL_CLINIC_ID,MODEL_CLINIC_ENTRY,MODEL_CLINIC_WALK,MODEL_CLINIC_YAW} from './model-clinic';
import {buildTimeCat,TIME_CAT_ID,TIME_CAT_ENTRY,TIME_CAT_YAW} from './time-cat-station';
import {buildOpenWorkshop,WORKSHOP_ID,WORKSHOP_ENTRY} from './open-workshop';
import {buildSignalStation,aimSignal,SPOTS,SIGNAL_ID,SIGNAL_ENTRY} from './signal-station';
import {buildRugPavilion,RUG_ENTRY,RUG_ID} from './rug-pavilion';
import {buildHearth,HEARTH_ID} from './hearth/exterior.js';
import {monumentsAvenue,teslaStorm} from './oct18-buildings';
import {civicAssembly} from './oct19-buildings';
import {explainerStudio} from './oct24-explainer';
import {Text} from 'troika-three-text';
import {knowledgeTree,KNOWLEDGE_TREE_ID} from './oct26-knowledge-tree';
import {dreamArchive,DREAM_ARCHIVE_ID} from './oct27-dream-archive';
import {timeRing,TIME_RING_HOST_ID} from './oct28-time-ring';
import {threeTails,THREE_TAILS_ID} from './nov01-three-tails';
import {jointMonument,monumentGroundPad,JOINT_MONUMENT_ID,MONUMENT,MONUMENT_GROUND_PAD} from './oct24-monument';
import {birthdayMonolith,BIRTHDAY_MONOLITH_ID} from './nov06-birthday-monolith';
import {planningHouse,soundsHouse} from './oct17-buildings';
import {linksHouse,launchHouse} from './oct15-evening';
import {premiereCinema} from './oct15-cinema';
import {scaleHouse,tutorialWorkshop} from './oct14-buildings';
import {professionsObservatory,frequencyIsland} from './oct13-buildings';
import {addAirship} from './airship';
import {addIsraelMapTable,ISRAEL_MAP_ID,type MapTable} from './israel-map';
import {viewHouse,spatialLab} from './oct12-buildings';
import {openingHouse} from './oct11-building';
import {preparationHouse,imageStudioAddition,presenceHouse} from './oct10-buildings';
import {cameraDamping,TapGesture} from './camera-controls';
import {journeyAcademy,agentLaboratory,travelHub,inquiryDesk,overseasLink,strategyHall,financeHourglass,toolsMagazine,toolsShelf,financeTower,cuteAirplane,scholarTower,livingArchive,gamePavilion,strataSpire,searchBuilding,monumentPyramid} from './new-buildings';

import * as THREE from 'three';
import {marsTime,type MarsTime} from './mars-time';
import {CRATERS,HEX_SIZE,EDGES,buildable,nextHex} from '../scripts/layout.mjs';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {category,districtPlots,hex,mosaicSegments,mosaicTilesInSegment,random,type Mosaic,type State,type Building,type District} from './model';
import {motifHouse,pilotQuarter,MOTIF_QUARTER} from './nov06-motif-quarter';
import {secondLookout,SECOND_LOOKOUT_ID} from './nov06-second-lookout';
import {orbitTower,catTreasury,ORBIT_TOWER_ID,CAT_TREASURY_ID} from './nov07-orbit-tower-cat-treasury';
import {connectionGate,CONNECTION_GATE_ID} from './nov10-connection-gate';
import {birthdayTower,BIRTHDAY_TOWER_ID} from './nov11-birthday-tower';
import {oxygenCafe,OXYGEN_CAFE_ID} from './nov18-oxygen-cafe';
import {storyStars,STORY_STARS_ID} from './nov19-story-stars';
import {shelfTower,SHELF_TOWER_ID} from './nov26-shelf-tower';
import {grannyHouse,GRANNY_HOUSE_ID} from './nov26-granny-house';
import {catBeacon,CAT_BEACON_ID} from './dec02-cat-beacon';
import {arcadeCat,ARCADE_CAT_ID} from './dec02-arcade-cat';
import {ribbonBridge,RIBBON_BRIDGE_ID} from './dec02-ribbon-bridge';
import {twinCastles,TWIN_CASTLES_ID} from './dec03-twin-castles';
import {skyGondola,SKY_GONDOLA_ID} from './dec06-sky-gondola';
import {mathLab,MATH_LAB_ID} from './dec06-math-lab';
import {mistakesBuilding,MISTAKES_ID} from './dec08-mistakes';
export type Quality='LOW'|'MEDIUM'|'HIGH'|'ULTRA';
const smooth=(x:number)=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
const crater=(x:number,z:number,cx:number,cz:number,r:number)=>{const d=Math.hypot(x-cx,z-cz)/r;return -4.8*(1-smooth(d/.94))+1.15*Math.exp(-( ((d-1)/.22)**2 ))};
const naturalGroundY=(x:number,z:number)=>-2.1+1.1*Math.sin(x*.066+Math.sin(z*.03)*2)*Math.cos(z*.073)+.53*Math.sin(x*.23+z*.12)+.27*Math.sin(z*.59+x*.2)+1.1*Math.pow(Math.sin(x*.11+z*.19),4)+CRATERS.reduce((n,c)=>n+crater(x,z,c.x,c.z,c.radius),0);
let leveledPads:{x:number;z:number;y:number}[]=[];
const padDistance=(x:number,z:number)=>Math.max(Math.abs(x),Math.abs(.5*x+.8660254*z),Math.abs(.5*x-.8660254*z));
const groundY=(x:number,z:number)=>{const natural=naturalGroundY(x,z);const edge=(HEX_SIZE-.06)*.8660254;for(const pad of leveledPads){const d=padDistance(x-pad.x,z-pad.z);if(d<edge+.8)return THREE.MathUtils.lerp(pad.y,natural,smooth((d-edge)/.8))}return natural};
function gardenLeaf(color:string){const canvas=document.createElement('canvas');canvas.width=canvas.height=128;const ctx=canvas.getContext('2d')!;ctx.fillStyle='#bec791';ctx.fillRect(0,0,128,128);for(let i=0;i<650;i++){ctx.fillStyle=i%2?'rgba(33,65,20,.24)':'rgba(234,245,174,.35)';ctx.fillRect(random('leafx'+i)*128,random('leafy'+i)*128,2,4)}ctx.strokeStyle='#657943';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(64,0);ctx.lineTo(64,128);for(let y=15;y<128;y+=18){ctx.moveTo(64,y);ctx.lineTo(15,y-12);ctx.moveTo(64,y);ctx.lineTo(115,y-12)}ctx.stroke();const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;const m=new THREE.MeshStandardMaterial({color,map,bumpMap:map,bumpScale:.035,roughness:.87,emissive:color,emissiveIntensity:.08});m.userData.foliage=true;return m;}
let surfaceMaps:{color:THREE.CanvasTexture;relief:THREE.CanvasTexture;rough:THREE.CanvasTexture}|undefined;
function panelMaps(){if(surfaceMaps)return surfaceMaps;const canvas=()=>{const c=document.createElement('canvas');c.width=c.height=256;return c},albedo=canvas(),relief=canvas(),rough=canvas(),a=albedo.getContext('2d')!,b=relief.getContext('2d')!,r=rough.getContext('2d')!;
 const gradient=a.createLinearGradient(0,0,230,256);gradient.addColorStop(0,'#fafcff');gradient.addColorStop(.45,'#bcc9d5');gradient.addColorStop(1,'#7b91a8');a.fillStyle=gradient;a.fillRect(0,0,256,256);b.fillStyle='#999';b.fillRect(0,0,256,256);r.fillStyle='#aaa';r.fillRect(0,0,256,256);
 for(let y=0;y<256;y+=64)for(let x=0;x<256;x+=64){const v=140+Math.floor(random('panel'+x+y)*70);a.fillStyle=`rgba(220,240,255,${random('tint'+x+y)*.17})`;a.fillRect(x+3,y+3,58,58);r.fillStyle=`rgb(${v},${v},${v})`;r.fillRect(x+2,y+2,60,60);for(const ctx of [a,b]){ctx.strokeStyle=ctx===a?'#415667':'#333';ctx.lineWidth=2;ctx.strokeRect(x+1,y+1,62,62);ctx.fillStyle=ctx===a?'#d9e4e7':'#ddd';for(const ox of [6,56])for(const oy of [6,56]){ctx.beginPath();ctx.arc(x+ox,y+oy,1.5,0,Math.PI*2);ctx.fill()}}}
 for(let i=0;i<700;i++){const x=random('grainx'+i)*256,y=random('grainy'+i)*256;a.fillStyle='rgba(30,50,70,.055)';a.fillRect(x,y,1,2)}
 const tex=(c:HTMLCanvasElement)=>{const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t};surfaceMaps={color:tex(albedo),relief:tex(relief),rough:tex(rough)};surfaceMaps.color.colorSpace=THREE.SRGBColorSpace;return surfaceMaps;
}
const material=(color:string,metalness=.2,emissiveIntensity=0,textured=true)=>{const maps=panelMaps();return new THREE.MeshStandardMaterial({color,metalness,roughness:.64,emissive:color,emissiveIntensity,map:textured?maps.color:null,bumpMap:textured?maps.relief:null,bumpScale:.055,roughnessMap:textured?maps.rough:null})};
// Warm architectural bodies are separate from the dark sculptural monument palette.
const WARM_PALETTE=['#d6b48a','#c18b68','#b89a6d','#ece0c9'];
let warmMaps:{color:THREE.CanvasTexture;glow:THREE.CanvasTexture}|undefined;
function warmPanelMaps(){if(warmMaps)return warmMaps;const a=document.createElement('canvas'),e=document.createElement('canvas');a.width=a.height=e.width=e.height=256;const c=a.getContext('2d')!,g=e.getContext('2d')!,gradient=c.createLinearGradient(0,0,256,256);gradient.addColorStop(0,'#fffaf0');gradient.addColorStop(.48,'#d8cbb6');gradient.addColorStop(1,'#958778');c.fillStyle=gradient;c.fillRect(0,0,256,256);g.fillStyle='#000';g.fillRect(0,0,256,256);for(let y=0;y<256;y+=64)for(let x=0;x<256;x+=64){c.strokeStyle='#665442';c.lineWidth=2;c.strokeRect(x+1,y+1,62,62);c.fillStyle='#f5e9ce';for(const ox of [6,56])for(const oy of [6,56]){c.beginPath();c.arc(x+ox,y+oy,1.5,0,Math.PI*2);c.fill()}g.strokeStyle='#aaa';g.lineWidth=1;g.beginPath();g.moveTo(x+5,y+1);g.lineTo(x+37,y+1);g.stroke();}const color=new THREE.CanvasTexture(a),glow=new THREE.CanvasTexture(e);color.colorSpace=THREE.SRGBColorSpace;warmMaps={color,glow};return warmMaps;}
const warmBody=(color:string,accent?:string,metalness=.38)=>{const maps=warmPanelMaps(),detail=panelMaps();const m=new THREE.MeshStandardMaterial({color,metalness,roughness:.61,map:maps.color,bumpMap:detail.relief,bumpScale:.055,roughnessMap:detail.rough,emissive:accent??'#000000',emissiveIntensity:accent?.08:0,emissiveMap:accent?maps.glow:null});m.userData.dayGlow=.08;m.userData.nightGlow=.8;return m;};
// Approved Genesis Core treatment: porous basalt and copper fractures wrap every face.
let basaltMaps:{color:THREE.CanvasTexture;glow:THREE.CanvasTexture;relief:THREE.CanvasTexture}|undefined;
function basaltSurface(){if(basaltMaps)return basaltMaps;const make=()=>{const c=document.createElement('canvas');c.width=c.height=512;return c},a=make(),e=make(),b=make(),ctx=a.getContext('2d')!,glow=e.getContext('2d')!,relief=b.getContext('2d')!;
 ctx.fillStyle='#55545a';ctx.fillRect(0,0,256,256);glow.fillStyle='#182430';glow.fillRect(0,0,256,256);relief.fillStyle='#888';relief.fillRect(0,0,256,256);
 for(let i=0;i<18000;i++){const x=random('basalt-x'+i)*256,y=random('basalt-y'+i)*256,v=55+Math.floor(random('basalt-v'+i)*65);ctx.fillStyle=`rgba(${v},${v},${v+3},.30)`;ctx.fillRect(x,y,2,2);relief.fillStyle=i%2?'#666':'#aaa';relief.fillRect(x,y,2,2)}
 for(let vein=0;vein<5;vein++){let x=45+vein*100;for(const c of [ctx,glow,relief]){c.beginPath();c.moveTo(x,0);for(let y=0;y<=512;y+=32){x=45+vein*100+Math.sin(y*.023+vein)*23+(random('vein'+vein+y)-.5)*22;c.lineTo(x,y)}c.strokeStyle=c===ctx?'#cc9261':c===glow?'#b47647':'#c8c8c8';c.lineWidth=c===ctx?4:2.5;c.stroke();}
  for(let branch=0;branch<4;branch++){const y=65+branch*115,x0=45+vein*100+Math.sin(y*.023+vein)*23;for(const c of [ctx,glow]){c.beginPath();c.moveTo(x0,y);c.lineTo(x0+(branch%2?28:-30),y+23);c.lineTo(x0+(branch%2?43:-47),y+37);c.strokeStyle=c===ctx?'#ac754c':'#95623b';c.lineWidth=1.8;c.stroke()}}}
 const tex=(c:HTMLCanvasElement)=>new THREE.CanvasTexture(c);basaltMaps={color:tex(a),glow:tex(e),relief:tex(b)};basaltMaps.color.colorSpace=THREE.SRGBColorSpace;basaltMaps.glow.colorSpace=THREE.SRGBColorSpace;return basaltMaps;}
function basaltBody(){const maps=basaltSurface();const m=new THREE.MeshStandardMaterial({color:'#aaa1a0',metalness:.18,roughness:.82,map:maps.color,bumpMap:maps.relief,bumpScale:.065,emissive:'#ffffff',emissiveMap:maps.glow,emissiveIntensity:.20});m.userData.dayGlow=.20;m.userData.nightGlow=.75;m.userData.preserveRealismSurface=true;return m;}
// Catalog base treatment. Approved detailed realism is permanent in the live city.
let catalogMaps:{stone:THREE.CanvasTexture;metal:THREE.CanvasTexture;ground:THREE.CanvasTexture}|undefined;
function catalogSurfaceMaps(){if(catalogMaps)return catalogMaps;const make=(kind:string)=>{const canvas=document.createElement('canvas');canvas.width=canvas.height=256;const ctx=canvas.getContext('2d')!;ctx.fillStyle=kind==='metal'?'#c6c8ca':kind==='stone'?'#c8bda8':'#9a9690';ctx.fillRect(0,0,256,256);for(let j=0;j<16000;j++){const x=random(kind+'x'+j)*256,y=random(kind+'y'+j)*256,v=60+Math.floor(random(kind+'v'+j)*170);ctx.fillStyle=`rgba(${v},${v},${v},${kind==='metal'?.09:.23})`;ctx.fillRect(x,y,kind==='metal'?10:1,kind==='stone'?2:1)}if(kind==='metal'){ctx.strokeStyle='rgba(45,50,55,.25)';ctx.lineWidth=1;for(let y=0;y<256;y+=32){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(256,y);ctx.stroke()}}else{ctx.strokeStyle='rgba(55,48,38,.45)';ctx.lineWidth=2;for(let y=0;y<256;y+=64){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(256,y);ctx.stroke();for(let x=(y%128?32:0);x<256;x+=64){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+64);ctx.stroke()}}}const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;return map};catalogMaps={stone:make('stone'),metal:make('metal'),ground:make('ground')};return catalogMaps;}
const catalogWeatheredMaps=new Map<string,THREE.CanvasTexture>();
function catalogTexture(m:THREE.Material){if(!(m instanceof THREE.MeshStandardMaterial))return m;const copy=m.clone(),maps=catalogSurfaceMaps();if(!m.transparent){const key=(m.map?.uuid??'plain')+(m.metalness>.45?'metal':'stone');let map=catalogWeatheredMaps.get(key);if(!map){const canvas=document.createElement('canvas');canvas.width=canvas.height=256;const ctx=canvas.getContext('2d')!;ctx.fillStyle='#ddd7cb';ctx.fillRect(0,0,256,256);if(m.map?.image)ctx.drawImage(m.map.image as CanvasImageSource,0,0,256,256);for(let j=0;j<6000;j++){const x=random('weather-x'+j)*256,y=random('weather-y'+j)*256;ctx.fillStyle=j%3?'rgba(32,27,23,.065)':'rgba(255,245,225,.09)';ctx.fillRect(x,y,m.metalness>.45?8:1,1);}for(let j=0;j<32;j++){const x=random('scratch-x'+j)*256,y=random('scratch-y'+j)*256;ctx.strokeStyle='rgba(55,40,30,.12)';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+8+random('scratch-l'+j)*18,y+2);ctx.stroke();}map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;catalogWeatheredMaps.set(key,map);}copy.map=map;copy.bumpMap=m.metalness>.45?maps.metal:maps.stone;copy.bumpScale=m.metalness>.45?.02:.045;copy.roughnessMap=maps.metal;copy.roughness=m.metalness>.45?.39:.67;}copy.userData={...m.userData};return copy;}
// Live detail adopted October 1 with owner approval. Catalog comparison remains reversible.
let realismMaps:{normal:THREE.CanvasTexture;rough:THREE.CanvasTexture;ground:THREE.CanvasTexture;groundNormal:THREE.CanvasTexture}|undefined;
function realismSurfaceMaps(){if(realismMaps)return realismMaps;const size=512,height=new Float32Array(size*size);for(let y=0;y<size;y++)for(let x=0;x<size;x++)height[y*size+x]=Math.sin(x*.13+y*.07)*.12+Math.sin(x*.53-y*.33)*.07+random('surface-'+x+'-'+y)*.2;const make=(kind:string)=>{const c=document.createElement('canvas');c.width=c.height=size;const ctx=c.getContext('2d')!,image=ctx.createImageData(size,size);for(let y=0;y<size;y++)for(let x=0;x<size;x++){const i=(y*size+x)*4,h=height[y*size+x],grain=random('grain-'+x+'-'+y);if(kind==='normal'||kind==='groundNormal'){const scale=kind==='normal'?36:85,dx=height[y*size+(x+1)%size]-height[y*size+(x+size-1)%size],dy=height[((y+1)%size)*size+x]-height[((y+size-1)%size)*size+x];image.data[i]=128-dx*scale;image.data[i+1]=128-dy*scale;image.data[i+2]=252;}else if(kind==='rough'){const v=145+h*80;image.data[i]=image.data[i+1]=image.data[i+2]=v;}else{const v=205+h*55-(grain>.985?45:0);image.data[i]=v;image.data[i+1]=v*.91;image.data[i+2]=v*.83;}image.data[i+3]=255;}ctx.putImageData(image,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(kind.startsWith('ground')?24:2,kind.startsWith('ground')?24:2);if(kind==='ground')t.colorSpace=THREE.SRGBColorSpace;return t};realismMaps={normal:make('normal'),rough:make('rough'),ground:make('ground'),groundNormal:make('groundNormal')};return realismMaps;}
type SurfaceKind='metal'|'stone'|'wood';
const detailedMaterialMaps=new Map<SurfaceKind,{color:THREE.CanvasTexture;normal:THREE.CanvasTexture;rough:THREE.CanvasTexture}>();
export function detailedSurface(kind:SurfaceKind){const cached=detailedMaterialMaps.get(kind);if(cached)return cached;const n=512,colors=document.createElement('canvas'),normals=document.createElement('canvas'),rough=document.createElement('canvas');for(const c of [colors,normals,rough])c.width=c.height=n;const cs=colors.getContext('2d')!,ns=normals.getContext('2d')!,rs=rough.getContext('2d')!,a=cs.createImageData(n,n),b=ns.createImageData(n,n),r=rs.createImageData(n,n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=(y*n+x)*4,v=random(kind+x+':'+y),seam=x%128<3||y%128<3,grain=kind==='wood'?Math.sin(x*.15+Math.sin(y*.027)*4)*18:kind==='metal'?Math.sin(y*1.6)*3:Math.sin(x*.3+y*.2)*8;const base=seam?110:kind==='metal'?202:kind==='stone'?199:185,shade=base+grain+(v-.5)*(kind==='stone'?55:18);a.data[i]=shade;a.data[i+1]=shade*(kind==='wood'?.82:.96);a.data[i+2]=shade*(kind==='wood'?.62:.9);a.data[i+3]=255;b.data[i]=128+(v-.5)*(kind==='stone'?55:14);b.data[i+1]=128+(seam?35:grain*.5);b.data[i+2]=250;b.data[i+3]=255;r.data[i]=r.data[i+1]=r.data[i+2]=kind==='metal'?125+v*65:205+v*35;r.data[i+3]=255;}cs.putImageData(a,0,0);ns.putImageData(b,0,0);rs.putImageData(r,0,0);const tex=(c:HTMLCanvasElement)=>{const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,1);return t},maps={color:tex(colors),normal:tex(normals),rough:tex(rough)};maps.color.colorSpace=THREE.SRGBColorSpace;detailedMaterialMaps.set(kind,maps);return maps;}
export class World {
 catalogRealism=false;private liveRealism=true;private catalogEnv?:THREE.Texture; hiddenDistricts=new Set<string>(); israelMap?:MapTable;
 renderer:THREE.WebGLRenderer;scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(48,1,.1,850);controls:OrbitControls;root=new THREE.Group();raycaster=new THREE.Raycaster();pointer=new THREE.Vector2();hit:THREE.Object3D[]=[];animated:THREE.Object3D[]=[];sceneDetails:(()=>void)[]=[];selected?:THREE.Object3D;highlight?:string;running=true;reduced=false;quality:Quality;onSelect:(id:string|undefined)=>void=()=>{};onExperience:(kind:string)=>void=()=>{};onPhase:(phase:number)=>void=()=>{};solPhase=.30;solPlaying=true;solarElevation=0;solarDusk=0;
 leafTexture?:THREE.CanvasTexture;
 private get mobileLight(){return innerWidth<800&&this.quality==='LOW'}
 private terrainMesh?:THREE.Mesh;private clock=new THREE.Clock();private hemi:THREE.HemisphereLight;private sunlight:THREE.DirectionalLight;private sky:THREE.Mesh;private skyMat:THREE.ShaderMaterial;private sunOrb:THREE.Mesh;private sunHalo:THREE.Sprite;private starfield:THREE.Points;private cityMaterials:THREE.MeshStandardMaterial[]=[];private cityLights:THREE.PointLight[]=[];private terrainMaterial:THREE.MeshStandardMaterial;
 constructor(private canvas:HTMLCanvasElement,quality:Quality){this.quality=quality;this.renderer=new THREE.WebGLRenderer({canvas,antialias:quality==='HIGH'||quality==='ULTRA',powerPreference:'high-performance'});this.renderer.outputColorSpace=THREE.SRGBColorSpace;this.renderer.toneMapping=THREE.ACESFilmicToneMapping;this.renderer.toneMappingExposure=1.45;this.renderer.shadowMap.enabled=quality!=='LOW';this.renderer.shadowMap.autoUpdate=false;this.renderer.shadowMap.needsUpdate=true;canvas.addEventListener('pointerdown',()=>{this.lastInput=performance.now()});canvas.addEventListener('pointermove',()=>{this.lastInput=performance.now()});canvas.addEventListener('wheel',()=>{this.lastInput=performance.now()},{passive:true});canvas.addEventListener('touchstart',()=>{this.lastInput=performance.now()},{passive:true});this.renderer.shadowMap.type=quality==='HIGH'||quality==='ULTRA'?THREE.PCFSoftShadowMap:THREE.PCFShadowMap;this.scene.background=new THREE.Color('#1a1d2d');this.scene.fog=new THREE.FogExp2('#8b554a',.007);this.camera.position.set(innerWidth<760?38:43,innerWidth<760?31:34,innerWidth<760?58:60);this.controls=new OrbitControls(this.camera,canvas);this.controls.enableDamping=true;this.controls.dampingFactor=cameraDamping(1/60);const orbitUpdate=this.controls.update.bind(this.controls);let orbitAt=performance.now();this.controls.update=(deltaTime?:number)=>{const now=performance.now();this.controls.dampingFactor=cameraDamping((now-orbitAt)/1000);orbitAt=now;return orbitUpdate(deltaTime)};this.controls.addEventListener('change',()=>{this.cameraMotionAt=performance.now()});this.controls.minDistance=11;this.controls.maxDistance=120;this.controls.maxPolarAngle=Math.PI*.48;this.controls.target.set(-9,3,-8);this.camera.position.set(innerWidth<760?26:22,innerWidth<760?28:25,innerWidth<760?42:35);this.controls.mouseButtons={LEFT:THREE.MOUSE.ROTATE,MIDDLE:THREE.MOUSE.DOLLY,RIGHT:THREE.MOUSE.PAN};this.controls.touches={ONE:THREE.TOUCH.ROTATE,TWO:THREE.TOUCH.DOLLY_PAN};this.hemi=new THREE.HemisphereLight('#e4d0bd','#6c3429',2.1);this.scene.add(this.hemi);this.sunlight=new THREE.DirectionalLight('#ffcca1',3.6);this.sunlight.position.set(-30,55,-65);this.sunlight.castShadow=quality!=='LOW';this.sunlight.shadow.mapSize.set(2048,2048);this.sunlight.shadow.camera.left=-85;this.sunlight.shadow.camera.right=85;this.sunlight.shadow.camera.top=85;this.sunlight.shadow.camera.bottom=-85;this.sunlight.shadow.normalBias=.035;this.scene.add(this.sunlight);this.scene.add(this.sunlight.target);this.scene.add(this.root);
 this.skyMat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{uDay:{value:1},uDusk:{value:0},uSun:{value:new THREE.Vector3(0,1,0)}},vertexShader:`varying vec3 vDir;void main(){vDir=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 vDir;uniform float uDay;uniform float uDusk;uniform vec3 uSun;void main(){float y=clamp(vDir.y,-1.,1.);float sunset=uDusk;float night=1.-uDay;vec3 dayLow=vec3(.75,.43,.29),dayHigh=vec3(.18,.31,.43);vec3 duskLow=vec3(.35,.20,.26),duskHigh=vec3(.12,.15,.30);vec3 low=mix(dayLow,duskLow,sunset),high=mix(dayHigh,duskHigh,sunset);low=mix(low,vec3(.055,.072,.14),night);high=mix(high,vec3(.014,.025,.07),night);vec3 col=mix(low,high,smoothstep(-.08,.65,y));float forward=max(0.,dot(normalize(vDir),normalize(uSun)));float blue=pow(forward,9.)*exp(-pow((y-.06)/.17,2.))*sunset*(.3+.7*uDay);col+=vec3(.08,.28,.75)*blue*3.0;gl_FragColor=vec4(col,1.);}`});this.sky=new THREE.Mesh(new THREE.SphereGeometry(330,32,20),this.skyMat);this.sky.frustumCulled=false;this.scene.add(this.sky);
 const sunMat=new THREE.MeshBasicMaterial({color:'#fff0c9',fog:false,depthTest:false});this.sunOrb=new THREE.Mesh(new THREE.SphereGeometry(1.15,20,12),sunMat);this.sunOrb.renderOrder=5;this.scene.add(this.sunOrb);const haloCanvas=document.createElement('canvas');haloCanvas.width=haloCanvas.height=128;const ctx=haloCanvas.getContext('2d')!;const g=ctx.createRadialGradient(64,64,5,64,64,64);g.addColorStop(0,'rgba(255,215,167,.6)');g.addColorStop(.3,'rgba(255,170,124,.28)');g.addColorStop(1,'rgba(255,170,124,0)');ctx.fillStyle=g;ctx.fillRect(0,0,128,128);const tex=new THREE.CanvasTexture(haloCanvas);this.sunHalo=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false,depthTest:false,fog:false}));this.sunHalo.scale.set(30,30,1);this.sunHalo.renderOrder=4;this.scene.add(this.sunHalo);
 const starGeo=new THREE.BufferGeometry(),stars:number[]=[];for(let i=0;i<450;i++){const a=random('star-a'+i)*Math.PI*2,b=random('star-b'+i)*Math.PI*.47+.06,r=270;stars.push(Math.cos(a)*Math.cos(b)*r,Math.sin(b)*r,Math.sin(a)*Math.cos(b)*r)}starGeo.setAttribute('position',new THREE.Float32BufferAttribute(stars,3));this.starfield=new THREE.Points(starGeo,new THREE.PointsMaterial({color:'#d8e4f8',size:1.25,transparent:true,opacity:0,depthWrite:false,fog:false}));this.scene.add(this.starfield);
 this.terrainMaterial=new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,side:THREE.DoubleSide});this.terrain();this.resize();new ResizeObserver(()=>this.resize()).observe(canvas.parentElement!);canvas.addEventListener('pointerdown',e=>this.tapGesture.start(e.pointerId,e.clientX,e.clientY,performance.now()));canvas.addEventListener('pointermove',e=>this.tapGesture.move(e.pointerId,e.clientX,e.clientY));canvas.addEventListener('pointercancel',e=>this.tapGesture.cancel(e.pointerId));canvas.addEventListener('lostpointercapture',e=>this.tapGesture.cancel(e.pointerId));canvas.addEventListener('pointerup',e=>{const tap=this.tapGesture.end(e.pointerId,e.clientX,e.clientY,performance.now());if(tap&&e.button===0&&!this.fixedLook){this.pick(e);if(tap==='double'){if(this.selected)this.focus(this.selected);else this.focusGround(e)}}},true);canvas.addEventListener('dblclick',e=>{if(this.fixedLook)return;this.pick(e);if(this.selected)this.focus(this.selected);else this.focusGround(e)});this.setSolPhase(this.solPhase);this.animate()}
 resize(){const box=this.canvas.parentElement!.getBoundingClientRect(),w=Math.max(1,box.width),h=Math.max(1,box.height);this.camera.aspect=w/h;this.camera.updateProjectionMatrix();this.renderer.setPixelRatio(Math.min(devicePixelRatio,this.quality==='LOW'?1:this.quality==='MEDIUM'?(innerWidth<800?1:1.3):1.8));const ms=this.quality==='HIGH'||this.quality==='ULTRA'?2048:1024;if(this.sunlight.shadow.mapSize.x!==ms){this.sunlight.shadow.mapSize.set(ms,ms);this.sunlight.shadow.map?.dispose();this.sunlight.shadow.map=null}this.renderer.setSize(w,h,false)}
 mesh(geo:THREE.BufferGeometry,mat:THREE.Material,x:number,y:number,z:number,parent:THREE.Object3D=this.root){const o=new THREE.Mesh(geo,mat);o.position.set(x,y,z);o.castShadow=mat instanceof THREE.MeshStandardMaterial;o.receiveShadow=true;parent.add(o);return o}
 terrain(){const parts=this.quality==='LOW'?96:320;const geo=new THREE.PlaneGeometry(260,260,parts,parts);geo.rotateX(-Math.PI/2);const pos=geo.attributes.position,colors:number[]=[];const low=new THREE.Color('#925943'),high=new THREE.Color('#df9b71'),shadow=new THREE.Color('#55342f');for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i),y=groundY(x,z);pos.setY(i,y);const slope=Math.abs(groundY(x+.6,z)-y)+Math.abs(groundY(x,z+.6)-y);const color=low.clone().lerp(high,.34+.23*Math.sin(x*.19+z*.31)+.18*random('soil'+i));color.lerp(shadow,smooth((slope-.28)*.6)*.42);colors.push(color.r,color.g,color.b)}geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));geo.computeVertexNormals();this.terrainMesh=this.mesh(geo,this.terrainMaterial,0,0,0,this.scene);const rockGeo=new THREE.DodecahedronGeometry(1,0),rockMat=material('#ae7560',.2,0,false);const count=this.quality==='LOW'?130:360;const inst=new THREE.InstancedMesh(rockGeo,rockMat,count),dummy=new THREE.Object3D();for(let i=0;i<count;i++){const x=(random('rx'+i)-.5)*230,z=(random('rz'+i)-.5)*230,scale=.16+random('rs'+i)*1.35,clearMosaic=padDistance(x-8.660254037844386,z-15)<10.8||Math.hypot(x-8.66,z-45)<11||Math.hypot(x+17.320508075688775,z+60)<10||Math.hypot(x,z+60)<10||Math.hypot(x-17.320508075688775,z+60)<10||Math.hypot(x-8.660254037844386,z+45)<10||Math.hypot(x+34.641016151377546,z+60)<10;dummy.position.set(x,groundY(x,z)+scale*.3,z);dummy.scale.set(clearMosaic?0:scale,clearMosaic?0:scale*(.35+random('rh'+i)*.5),clearMosaic?0:scale);dummy.rotation.set(0,random('rr'+i)*6,random('rr2'+i));dummy.updateMatrix();inst.setMatrixAt(i,dummy.matrix)}inst.userData.naturalRocks=true;inst.castShadow=qualityShadow(this.quality);inst.receiveShadow=true;this.scene.add(inst);
 // Craters are carved into the same displaced, vertex-colored dune mesh.
 // Broken rim stones follow its height; no hovering torus or surface decal.
 for(const [cx,cz,r] of CRATERS.map(c=>[c.x,c.z,c.radius]))for(let i=0;i<28;i++){const a=i*Math.PI*2/28,rad=r*(.92+random('rim'+cx+i)*.15),x=cx+Math.cos(a)*rad,z=cz+Math.sin(a)*rad,scale=.15+random('rimsize'+cx+i)*.42;const rock=this.mesh(new THREE.DodecahedronGeometry(scale,0),rockMat,x,groundY(x,z)+scale*.2,z,this.scene);rock.userData.naturalRocks=true;rock.scale.y=.45;rock.rotation.y=a;}}

 clear(){const owned=new Set<THREE.Material>();for(const o of [...this.root.children]){this.root.remove(o);o.traverse(obj=>{if((obj instanceof THREE.Mesh||obj instanceof THREE.LineSegments)){obj.geometry.dispose();if(obj instanceof THREE.InstancedMesh&&obj.userData.localRouteBatch)obj.dispose();if(!Array.isArray(obj.material)&&obj.material.userData.buildOwned)owned.add(obj.material);}})}for(const m of owned){if(m instanceof THREE.MeshBasicMaterial)m.map?.dispose();m.dispose()}this.hit=[];this.animated=[];this.sceneDetails=[];this.cityMaterials=[];for(const light of this.cityLights)this.scene.remove(light);this.cityLights=[]}
 renderCity(state:State,showCreatures=true){this.merged=false;this.stable=0;this.liveRealism=state.mode==='live';for(const o of this.scene.children)if(o.userData.naturalRocks)o.visible=state.mode!=='demo';leveledPads=state.districts.flatMap(d=>districtPlots(d).map(p=>({...d,...p}))).filter(d=>d.id.startsWith('catalog-')||['district-codesign-20260930','district-bank-regulation-20260930','district-cat-rhythm-20260930','district-transit-layers-20260930','district-images-20260930'].includes(d.id)).map(d=>{const [x,z]=hex(d.q,d.r,10);return {x,z,y:naturalGroundY(x,z)+(d.category==='FINANCE'?.32:.08)}});if(state.mode==='live'&&state.mosaic)for(const cell of this.mosaicCells(state)){const [x,z]=hex(cell.q,cell.r,10);leveledPads.push({x,z,y:naturalGroundY(x,z)+.08});}for(const kb of state.buildings)if((kb.id===KNOWLEDGE_TREE_ID||kb.id===DREAM_ARCHIVE_ID)&&kb.plot){const [x,z]=hex(kb.plot.q,kb.plot.r,10);leveledPads.push({x,z,y:naturalGroundY(x,z)+.08});}for(const kb of state.buildings)if(kb.id===THREE_TAILS_ID&&kb.plot){const [x,z]=hex(kb.plot.q,kb.plot.r,10);leveledPads.push({x,z,y:naturalGroundY(x,z)+.08});}for(const kb of state.buildings)if(kb.id===VERSION_ATLAS_ID&&kb.plot){const [x,z]=hex(kb.plot.q,kb.plot.r,10);leveledPads.push({x,z,y:naturalGroundY(x,z)+.08});}for(const kb of state.buildings)if(kb.id===GALILEO_RAMP_ID&&kb.plot){const [x,z]=hex(kb.plot.q,kb.plot.r,10);leveledPads.push({x,z,y:naturalGroundY(x,z)+.08});}for(const kb of state.buildings)if((kb.id===SECOND_LOOKOUT_ID||kb.id===ORBIT_TOWER_ID||kb.id===CAT_TREASURY_ID||kb.id===CONNECTION_GATE_ID||kb.id===BIRTHDAY_TOWER_ID||kb.id===OXYGEN_CAFE_ID||kb.id===STORY_STARS_ID||kb.id===SHELF_TOWER_ID||kb.id===GRANNY_HOUSE_ID)&&kb.plot){const [x,z]=hex(kb.plot.q,kb.plot.r,10);leveledPads.push({x,z,y:naturalGroundY(x,z)+.08});}for(const kb of state.buildings)if((kb.id===GLASS_HALL_ID||kb.id===VISITORS_LIGHTHOUSE_ID||kb.id===TWO_KEYS_GATE_ID||kb.id===CAT_BEACON_ID||kb.id===ARCADE_CAT_ID||kb.id===RIBBON_BRIDGE_ID||kb.id===TWIN_CASTLES_ID||kb.id===SKY_GONDOLA_ID||kb.id===MATH_LAB_ID||kb.id===OPTICAT_ID||kb.id===CROSSING_HALL_ID||kb.id===CAT_COURTYARD_ID||kb.id===CHAIN_ID||kb.id===MISTAKES_ID||kb.id===HEARTH_ID||kb.id===RUG_ID||kb.id===SIGNAL_ID||kb.id===WORKSHOP_ID||kb.id===TIME_CAT_ID||kb.id===MODEL_CLINIC_ID||kb.id===LOST_FOUND_ID||kb.id===PROFESSIONS_ID)&&kb.plot){const [x,z]=hex(kb.plot.q,kb.plot.r,10);leveledPads.push({x,z,y:naturalGroundY(x,z)+.08});}for(const d of state.districts)if(d.id==='district-learning-quarter-20261206')for(const p of districtPlots(d)){const [x,z]=hex(p.q,p.r,10);leveledPads.push({x,z,y:naturalGroundY(x,z)+.08});}for(const l of state.landmarks)if(l.id===JOINT_MONUMENT_ID){const [x,z]=hex(l.q,l.r,10);leveledPads.push({x,z,y:naturalGroundY(x,z)+.08-MONUMENT_GROUND_PAD.drop});}for(const l of state.landmarks)if(l.id===BIRTHDAY_MONOLITH_ID){const [x,z]=hex(l.q,l.r,10);leveledPads.push({x,z,y:naturalGroundY(x,z)+.08});}if(this.terrainMesh){const pos=this.terrainMesh.geometry.attributes.position;for(let i=0;i<pos.count;i++)pos.setY(i,groundY(pos.getX(i),pos.getZ(i)));pos.needsUpdate=true;this.terrainMesh.geometry.computeVertexNormals();}this.clear();const centers=new Map<string,THREE.Vector3>();for(const d of state.districts){for(const p of districtPlots(d)){const [x,z]=hex(p.q,p.r,10);const center=new THREE.Vector3(x,groundY(x,z),z);if(!centers.has(d.id))centers.set(d.id,center);for(const b of state.buildings.filter(b=>b.districtId===d.id&&b.plot?.q===p.q&&b.plot?.r===p.r))centers.set(b.id,center);this.zone({...d,...p},x,z)}}for(const b of state.buildings){const center=(centers.get(b.id)??centers.get(b.districtId));if(center){const bg=this.building(b,state.districts.find(d=>d.id===b.districtId)!,center,tederVisible(state.mode,state.asOf));if(b.id===TIME_RING_HOST_ID&&bg)timeRing(bg,this.animated);if(b.id===ARCADE_CAT_ID&&bg&&tederVisible(state.mode,state.asOf))swarmBridge(bg,this);if(b.id===TIME_CAT_ID&&bg&&tederVisible(state.mode,state.asOf))sunMoonPlaques(bg,this)}}if(state.mode==='live')addAirship(this.root);for(const l of state.landmarks){let x:number,z:number;[x,z]=hex(l.q,l.r,10);const y=groundY(x,z)+.6;if(l.name.en==='The Genesis Core'){const group=new THREE.Group();group.position.set(x,y,z);group.userData.landmarkId=l.id;this.root.add(group);this.originRing(group,x,y,z);group.traverse(o=>{if(o instanceof THREE.Mesh){o.userData.landmarkId=l.id;this.hit.push(o);}});}else if(l.id===JOINT_MONUMENT_ID){const y0=naturalGroundY(x,z)+.08;let low=y0;for(let k=0;k<12;k++){const a=k*Math.PI/6;low=Math.min(low,groundY(x+Math.cos(a)*MONUMENT.plinth.radius,z+Math.sin(a)*MONUMENT.plinth.radius));}const group=new THREE.Group();group.position.set(x,y0,z);group.userData.landmarkId=l.id;this.root.add(group);const tileMat=material('#33323b',.42);tileMat.side=THREE.DoubleSide;const rim=warmBody('#ac876c');rim.side=THREE.DoubleSide;monumentGroundPad(group,(px,pz)=>naturalGroundY(x+px,z+pz)-y0,{tile:tileMat,wall:rim,glow:new THREE.MeshBasicMaterial({color:'#ff9a45'}),post:material('#b47a4e',.5,.25)});jointMonument(group,this,y0-low+.6);group.traverse(o=>{if(o instanceof THREE.Mesh){o.userData.landmarkId=l.id;this.hit.push(o);}});}else if(l.id===BIRTHDAY_MONOLITH_ID){const y0=groundY(x,z);const group=new THREE.Group();group.position.set(x,y0,z);group.userData.landmarkId=l.id;this.root.add(group);const part=(geo:THREE.BufferGeometry,mat:THREE.Material,px=0,py=0,pz=0)=>{const m=new THREE.Mesh(geo,mat);m.position.set(px,py,pz);m.castShadow=true;m.receiveShadow=true;m.userData={landmarkId:l.id};group.add(m);this.hit.push(m);return m};birthdayMonolith(part,group,this);group.traverse(o=>{if(o instanceof THREE.Mesh)o.userData.landmarkId=l.id;});}else if(l.kind==='monument'){const group=new THREE.Group();group.position.set(x,y,z);group.userData.landmarkId=l.id;monumentPyramid(group);this.root.add(group);group.traverse(o=>{if(o instanceof THREE.Mesh){o.userData.landmarkId=l.id;this.hit.push(o);}});}else{const marker=new THREE.Group();marker.userData.landmarkId=l.id;this.root.add(marker);const before=new Set(this.root.children);this.mesh(new THREE.CylinderGeometry(.25,1.5,11,6),material('#ffd899',.7,.28),x,y+5.5,z);const ring=this.mesh(new THREE.TorusGeometry(2.7,.13,8,48),material('#f8c08b',.6,.55),x,y+9.3,z);ring.rotation.x=Math.PI/2.7;this.animated.push(ring);this.mesh(new THREE.IcosahedronGeometry(1.1,1),material('#fff0c2',.3,.35),x,y+11,z);for(const o of [...this.root.children])if(o instanceof THREE.Mesh&&!before.has(o)){marker.attach(o);o.userData.landmarkId=l.id;this.hit.push(o);}}}if(state.mode==='live'&&state.mosaic)this.mosaicPlaza(state);if(state.mode==='live')pilotQuarter(this,groundY);if(showCreatures)for(const c of state.creatures){const center=centers.get(c.districtId);if(!center)continue;const x=center.x+(random(c.id+'x')-.5)*8,z=center.z+(random(c.id+'z')-.5)*8;const body=this.mesh(new THREE.IcosahedronGeometry(c.size,1),material(c.rarity==='rare'?'#f7ce91':'#9ee4d7',.2,.3),x,groundY(x,z)+c.size+.55,z);body.userData.float=true;body.userData.originY=body.position.y;body.userData.phase=c.seed;this.animated.push(body)}this.connectSettlement(state,centers);this.applyCatalogRealism(state.mode==='demo');this.applyHighlight();
  // Permanent installations: the "Israel skies" live-traffic map table, only when the (possibly historic) state includes it
  this.israelMap?.dispose();this.israelMap=undefined;
  if(state.mode==='live'&&(state.installations??[]).some(i=>i.id===ISRAEL_MAP_ID)){this.israelMap=addIsraelMapTable(this);(window as unknown as Record<string,unknown>).__israelMap=this.israelMap}
  this.setSolPhase(this.solPhase);if(this.mobileLight){this.mergeCity();this.merged=true}}
 zone(d:District,x:number,z:number){const y=groundY(x,z),c=category(d.category),radius=HEX_SIZE-.06;if(leveledPads.some(p=>p.x===x&&p.z===z)){const v:number[]=[],idx:number[]=[];for(let i=0;i<48;i++){const edge=i/8,k=Math.floor(edge),t=edge-k,a=k*Math.PI/3,b=(k+1)*Math.PI/3,px=(Math.sin(a)*(1-t)+Math.sin(b)*t)*radius,pz=(Math.cos(a)*(1-t)+Math.cos(b)*t)*radius;v.push(px,y+.35,pz,px,Math.min(y-.12,naturalGroundY(x+px,z+pz)-.08),pz)}for(let i=0;i<48;i++){const a=i*2,b=((i+1)%48)*2;idx.push(a,b,a+1,b,b+1,a+1)}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));geo.setIndex(idx);geo.computeVertexNormals();const wall=warmBody('#ac876c');wall.side=THREE.DoubleSide;this.mesh(geo,wall,x,0,z);} const tileGeo=new THREE.BufferGeometry(),verts:number[]=[],uvs:number[]=[],indices:number[]=[];const rings=12,steps=48;
 for(let ring=0;ring<=rings;ring++)for(let j=0;j<steps;j++){const edge=j/8,k=Math.floor(edge),t=edge-k,a=k*Math.PI/3,b=(k+1)*Math.PI/3,px=(Math.sin(a)*(1-t)+Math.sin(b)*t)*radius*ring/rings,pz=(Math.cos(a)*(1-t)+Math.cos(b)*t)*radius*ring/rings;verts.push(px,groundY(x+px,z+pz)-y+.35,pz);uvs.push(px/(radius*2)+.5,pz/(radius*2)+.5)}
 for(let ring=0;ring<rings;ring++)for(let j=0;j<steps;j++){const a=ring*steps+j,b=ring*steps+(j+1)%steps,c=(ring+1)*steps+j,e=(ring+1)*steps+(j+1)%steps;indices.push(a,c,b,b,c,e)}tileGeo.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));tileGeo.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));tileGeo.setIndex(indices);tileGeo.computeVertexNormals();const tileMat=material('#33323b',.42);if(d.id.startsWith('catalog-')){tileMat.map=catalogSurfaceMaps().ground;tileMat.bumpMap=tileMat.map;tileMat.bumpScale=.08;tileMat.roughness=.92;}tileMat.side=THREE.DoubleSide;const surface=this.mesh(tileGeo,tileMat,x,y,z);const halo=this.mesh(new THREE.TorusGeometry(radius-.16,.095,5,6),new THREE.MeshBasicMaterial({color:c.color}),x,y+.48,z);halo.rotation.x=Math.PI/2;halo.rotation.z=Math.PI/6;const hp=halo.geometry.attributes.position;halo.updateMatrix();for(let i=0;i<hp.count;i++){const point=new THREE.Vector3(hp.getX(i),hp.getY(i),hp.getZ(i)).applyMatrix4(halo.matrix);point.y=groundY(point.x,point.z)+.39;point.applyMatrix4(halo.matrix.clone().invert());hp.setXYZ(i,point.x,point.y,point.z)}halo.geometry.computeVertexNormals();halo.userData.districtId=d.id;const ring=this.mesh(new THREE.CylinderGeometry(radius,radius,.08,6),new THREE.MeshBasicMaterial({color:c.color,transparent:true,opacity:.12}),x,y-.02,z);ring.rotation.y=0;for(let i=0;i<6;i++){const a=i*Math.PI/3,bx=x+Math.sin(a)*(radius-.8),bz=z+Math.cos(a)*(radius-.8);this.mesh(new THREE.CylinderGeometry(.09,.14,1.1,6),material(c.color,.5,.25),bx,groundY(bx,bz)+.8,bz)}}
 building(b:Building,d:District,center:THREE.Vector3,showDec24=false){const c=category(d.category),seed=random(b.id),ang=seed*6.283,dist=(b.id===GLASS_HALL_ID||b.id===TWO_KEYS_GATE_ID||b.id==='b-knowledge-tree-20261026'||b.id===DREAM_ARCHIVE_ID||b.id===THREE_TAILS_ID||b.id===BACKUP_VAULT_ID||b.id===VERSION_ATLAS_ID||b.id===GALILEO_RAMP_ID||b.id===BUILDERS_ACCORD_ID||b.id===SECOND_LOOKOUT_ID||b.id===ORBIT_TOWER_ID||b.id===CAT_TREASURY_ID||b.id===CONNECTION_GATE_ID||b.id===BIRTHDAY_TOWER_ID||b.id===OXYGEN_CAFE_ID||b.id===STORY_STARS_ID||b.id===SHELF_TOWER_ID||b.id===GRANNY_HOUSE_ID||b.id===CAT_BEACON_ID||b.id===ARCADE_CAT_ID||b.id===RIBBON_BRIDGE_ID||b.id===TWIN_CASTLES_ID||b.id===SKY_GONDOLA_ID||b.id===MATH_LAB_ID||b.id===CATLISH_ID||b.id===OPTICAT_ID||b.id===CROSSING_HALL_ID||b.id===CAT_COURTYARD_ID||b.id===CHAIN_ID||b.id===MISTAKES_ID||b.id===HEARTH_ID||b.id===RUG_ID||b.id===SIGNAL_ID||b.id===WORKSHOP_ID||b.id===TIME_CAT_ID||b.id===MODEL_CLINIC_ID||b.id===LOST_FOUND_ID||b.id===PROFESSIONS_ID||b.id==='b-explainer-studio-20261024'||b.id==='b-monuments-avenue-20261018'||b.id==='b-tesla-storm-20261018'||b.id==='b-planning-house-20261017'||b.id==='b-sounds-house-20261017'||b.id==='b-links-house-20261015'||b.id==='b-launch-house-20261015'||b.id==='b-premiere-cinema-20261015'||b.id==='b-scale-house-20261014'||b.id==='b-tutorial-workshop-20261014'||b.id==='b-professions-observatory-20261013'||b.id==='b-frequency-island-20261013'||b.id==='b-view-house-20261012'||b.id==='b-spatial-lab-20261012'||b.id==='b-opening-house-20261011'||b.id==='b-presence-house-20261010'||b.id==='b-preparation-house-20261010'||b.id==='b-genesis-20260930'||b.id==='b-codesign-20260930'||b.id==='b-bank-regulation-20260930'||b.id==='b-images-20260930'||b.id.endsWith('-20261001')||b.id==='b-tools-shelf-20261003'||b.id==='b-tools-blog-20261004'||b.id==='b-exec-strategy-doc-20261005'||b.id==='b-financial-future-20261005'||b.id==='b-overseas-link-20261006'||b.id==='b-travel-hub-20261006'||b.id==='b-inquiry-desk-20261006'||b.q===0&&b.r===0)?0:Math.min(5.8,2.3+Math.hypot(b.q,b.r)*1.4),x=center.x+Math.cos(ang)*dist,z=center.z+Math.sin(ang)*dist,y=groundY(x,z)+.45,h=c.form==='organic'&&b.complexity===5?b.height*1.568:b.complexity===5&&!b.id.includes('genesis')&&c.form!=='habitat'?Math.max(19,b.height*.82):b.height*.82,w=b.width*.75*(c.form==='organic'&&b.complexity===5?1.75:1);const group=new THREE.Group();group.position.set(x,y,z);group.userData={buildingId:b.id,districtId:d.id};this.root.add(group);const bodyColor=WARM_PALETTE[Math.floor(random(b.id+'warm-body')*WARM_PALETTE.length)],base=warmBody('#bca07b'),primary=warmBody(bodyColor,c.color),glass=warmBody('#e4d4ba',c.color,.3);this.cityMaterials.push(primary,glass);const part=(geo:THREE.BufferGeometry,mat:THREE.Material,px=0,py=0,pz=0)=>{const m=new THREE.Mesh(geo,mat);m.position.set(px,py,pz);m.castShadow=true;m.receiveShadow=true;m.userData={buildingId:b.id,districtId:d.id};group.add(m);this.hit.push(m);return m};if(b.id===GLASS_HALL_ID){glassHall(part,group,this);return group;}const motifSpec=MOTIF_QUARTER.find(m=>m.id===b.id);if(motifSpec){motifHouse(part,group,this,motifSpec);return group;}if(b.id==='b-civic-assembly-20261019'){civicAssembly(part,group,this);return group;}if(b.id==='b-knowledge-tree-20261026'){knowledgeTree(part,group,this);return group;}if(b.id===DREAM_ARCHIVE_ID){dreamArchive(part,group,this,this.animated);return group;}if(b.id===THREE_TAILS_ID){threeTails(part,group,this,this.animated);return group;}if(b.id===BACKUP_VAULT_ID){backupVault(part,group,this);return group;}if(b.id===VERSION_ATLAS_ID){versionAtlas(part,group,this);return group;}if(b.id===GALILEO_RAMP_ID){galileoRamp(part,group,this);return group;}if(b.id===BUILDERS_ACCORD_ID){buildersAccord(part,group,this);return group;}if(b.id===SECOND_LOOKOUT_ID){secondLookout(part,group,this);return group;}if(b.id===ORBIT_TOWER_ID){orbitTower(part,group,this);return group;}if(b.id===CAT_TREASURY_ID){catTreasury(part,group,this);return group;}if(b.id===CONNECTION_GATE_ID){connectionGate(part,group,this);return group;}if(b.id===BIRTHDAY_TOWER_ID){birthdayTower(part,group,this);return group;}if(b.id===OXYGEN_CAFE_ID){oxygenCafe(part,group,this);return group;}
 if(b.id===STORY_STARS_ID){storyStars(part,group,this);return group;}if(b.id===SHELF_TOWER_ID){shelfTower(part,group,this);return group;}if(b.id===GRANNY_HOUSE_ID){grannyHouse(part,group,this);return group;}if(b.id===CAT_BEACON_ID){catBeacon(part,group,this);return group;}if(b.id===ARCADE_CAT_ID){arcadeCat(part,group,this);return group;}if(b.id===RIBBON_BRIDGE_ID){ribbonBridge(part,group,this);return group;}if(b.id===TWIN_CASTLES_ID){twinCastles(part,group,this);return group;}if(b.id===SKY_GONDOLA_ID){skyGondola(part,group,this);return group;}if(b.id===MATH_LAB_ID){mathLab(part,group,this);return group;}if(b.id===VISITORS_LIGHTHOUSE_ID){visitorsLighthouse(part,group,this);return group;}if(b.id===TWO_KEYS_GATE_ID){twoKeysGate(part,group,this);return group;}if(b.id===CATLISH_ID){catlish(part,group,this);return group;}if(b.id===OPTICAT_ID){opticat(part,group,this);return group;}if(b.id===CROSSING_HALL_ID){crossingHall(part,group,this);return group;}if(b.id===CAT_COURTYARD_ID){catCourtyard(part,group,this);return group;}
  if(b.id===PROFESSIONS_ID){buildProfessions(group,this,showDec24);return group;}if(b.id===LOST_FOUND_ID){buildLostFound(group,this);return group;}if(b.id===MODEL_CLINIC_ID){buildModelClinic(group,this);return group;}if(b.id===TIME_CAT_ID){buildTimeCat(group,this);return group;}if(b.id===WORKSHOP_ID){buildOpenWorkshop(group,this);return group;}if(b.id===SIGNAL_ID){buildSignalStation(group,this);return group;}if(b.id===RUG_ID){buildRugPavilion(group,this);return group;}if(b.id===HEARTH_ID){buildHearth(group,this);return group;}if(b.id===MISTAKES_ID){mistakesBuilding(part,group,this);return group;}if(b.id===CHAIN_ID){chainCylinder(part,group,this);return group;}if(b.id===CAT_HOUSE_ID){catHouse(part,group,this);return group;}if(b.id===EXPLAINER_ID){explainerStudio(part,group,this);if(showDec24)explainerAnnex(part,group,this);return group;}if(b.id==='b-monuments-avenue-20261018'){monumentsAvenue(part,group,this);return group;}if(b.id==='b-tesla-storm-20261018'){teslaStorm(part,group,this);return group;}if(b.id==='b-planning-house-20261017'){planningHouse(part,group,this);return group;}if(b.id==='b-sounds-house-20261017'){soundsHouse(part,group,this);return group;}if(b.id==='b-links-house-20261015'){linksHouse(part,group,this);return group;}if(b.id==='b-launch-house-20261015'){launchHouse(part,group,this);return group;}if(b.id==='b-premiere-cinema-20261015'){premiereCinema(part,group,this);return group;}if(b.id==='b-scale-house-20261014'){scaleHouse(part,group,this);return group;}if(b.id==='b-tutorial-workshop-20261014'){tutorialWorkshop(part,group,this);return group;}if(b.id==='b-professions-observatory-20261013'){professionsObservatory(part,group,this);return group;}if(b.id===TEDER_HOST){frequencyIsland(part,group,this);if(showDec24)tederStudio(part,group,this);return group;}if(b.id==='b-view-house-20261012'){viewHouse(part);return group;}if(b.id==='b-spatial-lab-20261012'){spatialLab(part);return group;}if(b.id==='b-opening-house-20261011'){openingHouse(part,this.animated);return group;}if(b.id==='b-presence-house-20261010'){presenceHouse(part,group);return group;}if(b.id==='b-preparation-house-20261010'){preparationHouse(part);return group;}if(b.id==='b-journey-academy-20261007'){journeyAcademy(group,part,c.color);return group;}if(b.id==='b-agent-lab-20261007'){agentLaboratory(group,part,c.color);return group;}if(b.id==='b-travel-hub-20261006'){travelHub(group,part,c.color);const vl=new THREE.PointLight('#ffd79a',0,20,2);vl.position.set(x,y+5,z);this.cityLights.push(vl);return group;}if(b.id==='b-inquiry-desk-20261006'){inquiryDesk(group,part,c.color);const vl=new THREE.PointLight('#ffd79a',0,20,2);vl.position.set(x,y+5,z);this.cityLights.push(vl);return group;}if(b.id==='b-overseas-link-20261006'){overseasLink(group,part,c.color);const vl=new THREE.PointLight('#ffd79a',0,20,2);vl.position.set(x,y+5,z);this.cityLights.push(vl);return group;}if(b.id==='b-exec-strategy-doc-20261005'){strategyHall(group,part,c.color);const vl=new THREE.PointLight('#ffd79a',0,20,2);vl.position.set(x,y+5,z);this.cityLights.push(vl);return group;}if(b.id==='b-financial-future-20261005'){financeHourglass(group,part,c.color);const vl=new THREE.PointLight('#ffd79a',0,20,2);vl.position.set(x,y+5,z);this.cityLights.push(vl);return group;}if(b.id==='b-tools-blog-20261004'){toolsMagazine(group,part,c.color);const vl=new THREE.PointLight('#ffd79a',0,20,2);vl.position.set(x,y+5,z);this.cityLights.push(vl);return group;}if(b.id==='b-tools-shelf-20261003'){toolsShelf(group,part,c.color);const vl=new THREE.PointLight('#ffd79a',0,20,2);vl.position.set(x,y+5,z);this.cityLights.push(vl);return group;}if(b.id==='b-money-map-20261001'){financeTower(group,part,c.color);const vl=new THREE.PointLight('#ffd79a',0,22,2);vl.position.set(x,y+9,z);this.cityLights.push(vl);return group;}if(b.id==='b-claim-airplane-20261001'){cuteAirplane(group,part,c.color);const vl=new THREE.PointLight('#5f9bff',0,18,2);vl.position.set(x,y+3,z);this.cityLights.push(vl);return group;}if(b.id==='b-academic-recognition-20261001'){scholarTower(group,part,c.color);const vl=new THREE.PointLight('#ffe7a8',0,18,2);vl.position.set(x,y+8,z);this.cityLights.push(vl);return group;}if(b.id==='b-strata-spire-20261002'){strataSpire(group,part,c.color);const vl=new THREE.PointLight('#ffe2a8',0,22,2);vl.position.set(x,y+10,z);this.cityLights.push(vl);return group;}if(b.id==='b-search-building-20261002'){searchBuilding(group,part,c.color);const vl=new THREE.PointLight('#ffd79a',0,14,2);vl.position.set(x,y+4,z);this.cityLights.push(vl);return group;}if(b.id==='b-game-concept-20261001'){gamePavilion(group,part,c.color);const vl=new THREE.PointLight('#ffd79a',0,16,2);vl.position.set(x,y+4,z);this.cityLights.push(vl);return group;}if(b.id==='b-living-archive-20261001'){livingArchive(group,part,c.color);const vl=new THREE.PointLight('#ffd79a',0,24,2);vl.position.set(x,y+10,z);this.cityLights.push(vl);return group;}if(b.id==='b-transit-layers-20260930'){this.transitPavilion(group,b,c.color,part);return group;}if(b.id==='b-cat-rhythm-20260930'){this.catHouse(group,b,c.color,part);return group;}if(b.id==='b-images-20260930'){this.imageStudio(group,b,c.color,part);imageStudioAddition(part);return group;}if(b.id==='b-genesis-20260930'){this.foundingSpire(group,b,c.color,part);return group;}if(b.id==='b-bank-regulation-20260930'||b.id==='b-catalog-finance'){this.civicCitadel(group,b,c.color,part,primary,base);if(b.id.startsWith('b-catalog-')){this.catalogTextures(group);this.catalogDepth(group,b,c.color,part,primary,base);}return group;}if(b.id.startsWith('b-catalog-')){this.catalogBuilding(group,b,c.color,part,primary,base);this.catalogTextures(group);this.catalogDepth(group,b,c.color,part,primary,base);return group;}part(new THREE.CylinderGeometry(w*1.3,w*1.45,.5,6),base,0,.25);switch(c.form){case 'crystal':{part(new THREE.CylinderGeometry(w*.36,w*.84,h*.7,6),primary,0,h*.35);part(new THREE.ConeGeometry(w*.72,h*.45,6),glass,0,h*.88);for(let j=0;j<3;j++)part(new THREE.OctahedronGeometry(w*.24),glass,Math.cos(j*2.1)*w*1.1,h*(.3+j*.13),Math.sin(j*2.1)*w*1.1);break}case 'observatory':{part(new THREE.CylinderGeometry(w*.65,w*.85,h*.78,8),base,0,h*.39);part(new THREE.SphereGeometry(w*.9,16,10,0,Math.PI*2,0,Math.PI/2),glass,0,h*.8);for(let j=0;j<3;j++){const r=part(new THREE.TorusGeometry(w*1.05,.07,6,32),primary,0,h*(.29+j*.2));r.rotation.x=Math.PI/2}break}case 'habitat':{part(new THREE.SphereGeometry(w*1.25,20,12,0,Math.PI*2,0,Math.PI/2),primary,0,.25);for(let j=0;j<3;j++)part(new THREE.SphereGeometry(w*.42,10,8,0,Math.PI*2,0,Math.PI/2),glass,Math.cos(j*2.09)*w*1.2,.17,Math.sin(j*2.09)*w*1.2);part(new THREE.CylinderGeometry(.07,.07,h*.65,6),glass,0,h*.4);break}case 'frame':{for(let j=0;j<4;j++){const a=j*Math.PI/2;part(new THREE.BoxGeometry(.15,h*.9,.15),primary,Math.cos(a)*w*.72,h*.45,Math.sin(a)*w*.72)}for(let j=0;j<3;j++)part(new THREE.BoxGeometry(w*1.8,.15,w*1.8),base,0,h*(.2+j*.3));part(new THREE.ConeGeometry(w*.85,h*.22,4),glass,0,h);break}case 'organic':{for(let j=0;j<3;j++){const radius=w*(1.02-j*.12),m=part(new THREE.IcosahedronGeometry(radius,2),j%2?glass:primary,Math.sin(j*2.1+seed)*w*.24,h*(.2+j*.28),Math.cos(j*2.1+seed)*w*.12);m.scale.set(1,h*.26/radius,1);m.rotation.y=seed*j*4;}for(let j=0;j<3;j++){const a=j*2.094+seed,stem=part(new THREE.CylinderGeometry(.07,.13,h*.78,8),glass,Math.cos(a)*w*.82,h*.4,Math.sin(a)*w*.82);stem.rotation.z=Math.sin(a)*.04;}break}case 'pad':{part(new THREE.CylinderGeometry(w*1.4,w*1.4,.3,20),primary,0,.36);part(new THREE.CylinderGeometry(w*.52,w*.78,h*.58,10),base,0,h*.3);part(new THREE.TorusGeometry(w*.9,.14,8,32),glass,0,h*.58).rotation.x=Math.PI/2;break}default:{for(let j=0;j<3;j++)part(new THREE.CylinderGeometry(w*(.65-j*.1),w*(.8-j*.1),h*.28,8),j%2?primary:base,0,h*(.15+j*.29));part(new THREE.ConeGeometry(w*.5,h*.19,8),glass,0,h*.94)}}this.inhabited(group,b,c.color,h,w,c.form,part);if(b.id==='b-codesign-20260930'){
 const radius=5.8,greenGlass=new THREE.MeshPhysicalMaterial({color:'#bde6d2',transparent:true,opacity:.17,roughness:.08,metalness:.05,side:THREE.DoubleSide,depthWrite:false}),rib=new THREE.MeshBasicMaterial({color:'#f0c1d4'}),soil=warmBody('#80624a');
 const shell=part(new THREE.SphereGeometry(radius,48,24,0,Math.PI*2,0,Math.PI/2),greenGlass,0,.18);shell.scale.y=.47;
 const rim=part(new THREE.TorusGeometry(radius,.065,6,64),rib,0,.22);rim.rotation.x=Math.PI/2;
 for(let j=0;j<8;j++){const a=j*Math.PI/4,curve=new THREE.EllipseCurve(0,0,radius,radius*.47,0,Math.PI,false,0),points=curve.getPoints(32).map(p=>new THREE.Vector3(p.x,p.y+.2,0)),arch=part(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),32,.035,5,false),rib);arch.rotation.y=a;}
 const leaves=['#4c6835','#9bba68','#245341','#739548'].map(gardenLeaf);
 for(let j=0;j<12;j++){const a=j*Math.PI/6+.2,r=4.4+random('garden-radius'+j)*.45,px=Math.cos(a)*r,pz=Math.sin(a)*r,tall=.6+random('garden-height'+j)*.65;part(new THREE.CylinderGeometry(.46,.36,.28,10),soil,px,.36,pz);this.catalogTree(group,px,.51,pz,j%3,b.id+'-atelier-'+j);}
 const terrace=part(new THREE.CylinderGeometry(w*.65,w*.8,h*.085,12),primary,0,h*1.02);const crownRing=part(new THREE.TorusGeometry(w*.82,.095,8,48),rib,0,h*1.065);crownRing.rotation.x=Math.PI/2;
 for(let j=0;j<3;j++){const a=j*2.094+.4;part(new THREE.BoxGeometry(.7,.22,.38),soil,Math.cos(a)*6.5,.34,Math.sin(a)*6.5);part(new THREE.IcosahedronGeometry(.19,1),rib,Math.cos(a)*6.5,.63,Math.sin(a)*6.5);}
 }const light=new THREE.PointLight(c.color,0,16,2);light.position.set(x,y+h*.8,z);this.cityLights.push(light);group.scale.setScalar(.86+seed*.22);return group}

 transitPavilion(group:THREE.Group,b:Building,color:string,part:(g:THREE.BufferGeometry,m:THREE.Material,x?:number,y?:number,z?:number)=>THREE.Mesh){
  // A low complexity-3 exposed-frame pavilion, commemorating the tested circulation layer.
  const frame=warmBody('#b78c64',color,.52),stone=warmBody('#cbb399'),dark=warmBody('#6b655e',color,.2),accent=new THREE.MeshStandardMaterial({color:'#fae3bf',emissive:color,emissiveIntensity:.7,metalness:.3,roughness:.25});
  const glass=new THREE.MeshPhysicalMaterial({color:'#b9dfeb',roughness:.13,metalness:.1,transparent:true,opacity:.22,depthWrite:false,side:THREE.DoubleSide});this.cityMaterials.push(frame,dark,accent);
  const box=(w:number,h:number,d:number,x:number,y:number,z:number,m:THREE.Material)=>part(new THREE.BoxGeometry(w,h,d),m,x,y,z);
  box(13.2,.24,10.6,0,.13,0,stone);box(11.4,.12,3.8,0,.31,1.35,dark);
  for(const x of [-5.4,-2.9,2.9,5.4]){box(.23,4.4,.23,x,2.55,-2.5,frame);box(.23,3.2,.23,x,1.95,3.0,frame);for(const z of [-2.5,3.0]){const brace=box(.13,2.05,.13,x+(x<0?.53:-.53),3.1,z,frame);brace.rotation.z=x<0?-.58:.58;}}
  // Two offset roof planes leave a light slot above the central shaft.
  box(6.2,.22,6.5,-3.4,4.78,-.3,frame);box(6.2,.22,5.1,3.4,3.63,.7,frame);
  for(let i=0;i<7;i++){box(.06,.04,6.45,-6.12+i*.88,4.92,-.3,accent);box(.06,.04,5.08,.72+i*.88,3.77,.7,accent);}
  for(const x of [-5.4,-2.9,2.9,5.4]){const cross=box(.14,3.2,.14,x,1.8,.25,frame);cross.rotation.x=.42;}
  box(2.4,.17,2.4,0,.49,-.45,stone);for(const x of [-1.02,1.02])for(const z of [-1.47,.57])box(.12,4.5,.12,x,2.74,z,frame);
  box(2.02,4.0,.035,0,2.45,-1.47,glass);for(const x of [-1.02,1.02])box(.035,4,2.04,x,2.45,-.45,glass);
  box(1.78,.13,1.78,0,1.06,-.45,frame);box(2.42,.18,2.42,0,4.94,-.45,frame);box(.72,.06,.72,0,5.07,-.45,accent);
  // Enclosed against the Martian environment: glazed window walls set between the exposed frames.
  const wallPane=(cx:number,cy:number,cz:number,w:number,h:number,alongZ=false)=>{box(w,h,.045,cx,cy,cz,glass);if(alongZ)box(.06,h,w,cx,cy,cz,glass);const bars=Math.max(1,Math.round(w/.85));for(let i=1;i<bars;i++){const off=-w/2+i*w/bars;if(alongZ)box(.07,h,.05,cx,cy,cz+off,frame);else box(.05,h,.07,cx+off,cy,cz,frame);}if(alongZ)box(.07,.06,w,cx,cy,cz,frame);else box(w,.06,.07,cx,cy,cz,frame);};
  for(const cx of [-4.15,0,4.15])wallPane(cx,2.5,-2.5,cx===0?5.5:2.2,4.1);
  wallPane(-4.15,1.95,3.0,2.2,2.9);wallPane(4.15,1.95,3.0,2.2,2.9);
  wallPane(-1.85,1.95,3.0,1.8,2.9);wallPane(1.85,1.95,3.0,1.8,2.9);
  wallPane(-5.4,2.55,.25,5.1,4.2,true);wallPane(5.4,2.0,.25,5.1,3.0,true);
  box(1.5,2.9,.05,0,1.95,3.0,glass);box(.08,2.9,.09,-.78,1.95,3.0,frame);box(.08,2.9,.09,.78,1.95,3.0,frame);box(1.6,.1,.09,0,3.42,3.0,frame);
  for(let j=0;j<5;j++)box(2.9,.15,1.45,-3.9,.48+j*.2,-2.8+j*.23,stone);
  for(const z of [.65,2.7]){box(4.4,.045,.06,-3.55,.44,z,accent);box(4.4,.045,.06,3.55,.44,z,accent);}
  for(const x of [-3.9,3.9]){box(1.9,.16,.55,x,.73,2.3,frame);for(const dx of [-.65,.65])box(.09,.4,.4,x+dx,.53,2.3,dark);}
  const greens=['#71977b','#9aaf6d','#4f7d68'].map(c=>material(c,.02,.85));for(let i=0;i<6;i++){const x=i<3?-5.6:5.6,z=-1.4+(i%3)*1.2;box(.65,.28,.65,x,.58,z,dark);this.catalogTree(group,x,.72,z,i%3,b.id+'-transit-'+i,.58);const cap=part(new THREE.SphereGeometry(.52,16,10,0,Math.PI*2,0,Math.PI/2),glass,x,.65,z);cap.scale.y=1.5;}
  const light=new THREE.PointLight(color,0,16,2);light.position.copy(group.position).add(new THREE.Vector3(0,3,1));this.cityLights.push(light);
 }
 imageStudio(group:THREE.Group,b:Building,color:string,part:(g:THREE.BufferGeometry,m:THREE.Material,x?:number,y?:number,z?:number)=>THREE.Mesh){
  // A tiny complexity-1 studio pavilion - the creative district's image-making wing. Enclosed, with windows.
  const body=warmBody('#c9a87f',color,.35),trim=warmBody('#8a6f55',color,.25),canvasMat=new THREE.MeshStandardMaterial({color:'#f3ead6',roughness:.92}),accent=new THREE.MeshStandardMaterial({color:'#fae3bf',emissive:color,emissiveIntensity:.6,metalness:.3,roughness:.3});
  const glass=new THREE.MeshPhysicalMaterial({color:'#cfe7ef',roughness:.12,metalness:.1,transparent:true,opacity:.3,depthWrite:false,side:THREE.DoubleSide});this.cityMaterials.push(body,trim,accent);
  const box=(w:number,h:number,d:number,x:number,y:number,z:number,m:THREE.Material)=>part(new THREE.BoxGeometry(w,h,d),m,x,y,z);
  box(4.6,.55,3.6,0,-.15,0,trim);box(4.6,.18,3.6,0,.1,0,trim);box(3.2,1.5,2.4,0,.94,0,body);box(3.4,.14,2.6,0,1.76,0,trim);
  const sky=box(2.2,.07,1.4,0,1.98,0,glass);sky.rotation.x=.16;
  for(const x of [-.8,.8]){box(.62,.62,.05,x,1.08,1.21,glass);box(.7,.08,.07,x,1.43,1.22,trim);box(.7,.08,.07,x,.73,1.22,trim);box(.08,.7,.07,x-.35,1.08,1.22,trim);box(.08,.7,.07,x+.35,1.08,1.22,trim);}
  box(.78,1.18,.08,-1.05,.78,1.21,trim);box(.14,.14,.1,-.75,.95,1.24,accent);
  for(const px of [1.7,2.05]){const leg=box(.06,1.1,.06,px,.62,1.55,trim);leg.rotation.x=-.3;}box(.66,.8,.05,1.87,.75,1.42,canvasMat);
  canvasMat.userData.preserveRealismSurface=true;const pots=['#d97b5a','#5a7bd9','#e8c25a'].map((c,i)=>box(.16,.14,.16,-1.7+i*.3,.27,1.5,new THREE.MeshStandardMaterial({color:c,roughness:.8})));
  box(.9,.5,.04,0,2.15,1.05,canvasMat);box(.98,.58,.03,0,2.15,1.03,trim);
  const c=document.createElement('canvas');c.width=640;c.height=140;const ctx=c.getContext('2d')!;ctx.fillStyle='#443a32';ctx.fillRect(0,0,640,140);ctx.fillStyle='#ffe1b7';ctx.textAlign='center';ctx.font='52px sans-serif';ctx.fillText('סדנת הדימויים',320,88);const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;const sign=new THREE.Sprite(new THREE.SpriteMaterial({map:texture,depthWrite:false}));sign.position.set(0,2.75,1.5);sign.scale.set(2.5,.55,1);group.add(sign);
  const gardenGlass=new THREE.MeshPhysicalMaterial({color:'#cae8dc',transparent:true,opacity:.13,roughness:.08,side:THREE.DoubleSide,depthWrite:false}),rib=new THREE.MeshBasicMaterial({color:'#f0c1d4'});const dome=part(new THREE.SphereGeometry(8.6,48,24,0,Math.PI*2,0,Math.PI/2),gardenGlass,0,.08,0);dome.scale.y=.5;
  for(let j=0;j<6;j++){const curve=new THREE.EllipseCurve(0,0,8.6,4.3,0,Math.PI,false,0),points=curve.getPoints(40).map(p=>new THREE.Vector3(p.x,p.y+.08,0));const arch=part(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),40,.04,6,false),rib);arch.rotation.y=j*Math.PI/6;}
  const leaves=['#4c6835','#9bba68','#245341','#739548'].map(gardenLeaf),soil=warmBody('#80624a');for(let j=0;j<24;j++){const a=j*Math.PI/12,r=4.7+(j%3)*1.1,px=Math.cos(a)*r,pz=Math.sin(a)*r;part(new THREE.CylinderGeometry(.5,.43,.28,10),soil,px,.28,pz);this.catalogTree(group,px,.43,pz,j%3,b.id+'-studio-'+j);}
  const light=new THREE.PointLight(color,0,10,2);light.position.copy(group.position).add(new THREE.Vector3(0,2,1));this.cityLights.push(light);
 }

 catHouse(group:THREE.Group,b:Building,color:string,part:(g:THREE.BufferGeometry,m:THREE.Material,x?:number,y?:number,z?:number)=>THREE.Mesh){
  // A modest complexity-2 home with four lanterns and one protected planted courtyard.
  const wall=warmBody('#d4ac7c'),roof=warmBody('#916b53',color,.2),trim=warmBody('#e6c595',color,.5),soil=material('#574e42',.03,.92);
  const pane=new THREE.MeshPhysicalMaterial({color:'#b8d9cf',metalness:.05,roughness:.13,transparent:true,opacity:.24,depthWrite:false,side:THREE.DoubleSide});
  const window=new THREE.MeshStandardMaterial({color:'#d8ece0',emissive:color,emissiveIntensity:.55,metalness:.15,roughness:.24});this.cityMaterials.push(wall,roof,trim,window);
  const box=(w:number,h:number,d:number,x:number,y:number,z:number,m:THREE.Material)=>part(new THREE.BoxGeometry(w,h,d),m,x,y,z);
  box(10,.22,8,0,.12,0,trim);box(4.4,2.25,3.8,-1.8,1.35,-.6,wall);
  for(let row=0;row<5;row++)box(4.46,.035,3.85,-1.8,.45+row*.42,-.6,roof);
  const geo=new THREE.BufferGeometry(),v=[-2.45,0,-2.15,2.45,0,-2.15,0,1.05,-2.15,-2.45,0,2.15,2.45,0,2.15,0,1.05,2.15];geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));geo.setIndex([0,2,1,3,4,5,0,3,5,0,5,2,1,2,5,1,5,4,0,1,4,0,4,3]);geo.computeVertexNormals();part(geo,roof,-1.8,2.48,-.6);
  for(const dx of [-1.05,1.05])box(.9,.92,.07,-1.8+dx,1.5,1.33,window);
  box(.72,1.5,.09,-1.8,.98,1.36,roof);box(.05,.06,.08,-1.56,1.05,1.44,trim);
  box(4.3,.09,1.05,-1.8,.3,2.03,trim);
  for(const x of [-3.45,-2.35,-1.25,-.15]){part(new THREE.CylinderGeometry(.035,.05,.64,8),roof,x,.65,2.75);box(.27,.32,.27,x,1.13,2.75,window);part(new THREE.ConeGeometry(.22,.13,4),trim,x,1.36,2.75);const light=new THREE.PointLight('#ffe2a6',0,4,2);light.position.copy(group.position).add(new THREE.Vector3(x,1.2,2.75));this.cityLights.push(light);}
  // Garden cover is separate from the house, keeping the roof silhouette readable.
  box(3.5,.2,5.2,2.65,.3,-.3,soil);box(3.65,.1,5.4,2.65,.43,-.3,trim);
  const cover=part(new THREE.SphereGeometry(1,24,14,0,Math.PI*2,0,Math.PI/2),pane,2.65,.48,-.3);cover.scale.set(1.88,2.35,2.78);
  for(const z of [-2.9,-1.6,-.3,1,2.3]){const rib=part(new THREE.TorusGeometry(1,.022,6,32,Math.PI),trim,2.65,.48,z);rib.scale.set(1.86,2.3,1);}
  const greens=['#426d51','#6f925e','#9eb16d','#5c8577'].map(c=>material(c,.02,.88));
  for(let i=0;i<12;i++){const x=1.6+(i%3)*1.0,z=-2.25+Math.floor(i/3)*1.3,tall=.38+(i%4)*.14;box(.65,.17,.68,x,.57,z,soil);this.catalogTree(group,x,.66,z,i%3,b.id+'-cat-'+i);}
  for(let i=0;i<6;i++)box(.5,.035,.43,.75,.5,-2.4+i*.9,wall);
  box(1.25,.18,.48,2.55,.8,1.76,wall);for(const x of [2.05,3.05])box(.08,.48,.3,x,.6,1.76,roof);
 }

 civicCitadel(group:THREE.Group,b:Building,color:string,part:(g:THREE.BufferGeometry,m:THREE.Material,x?:number,y?:number,z?:number)=>THREE.Mesh,stone:THREE.Material,base:THREE.Material){
  // A civic banking hall: columned portico, stepped asymmetric roofs and broad vault body.
  const glow=new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.25,metalness:.35,roughness:.4});glow.userData.dayGlow=.15;glow.userData.nightGlow=.8;this.cityMaterials.push(glow);
  for(let j=0;j<3;j++)part(new THREE.BoxGeometry(8-j*.55,.28,6-j*.45),base,0,.14+j*.28,0);
  part(new THREE.BoxGeometry(6.8,3.85,4.1),stone,0,2.8,-.45);
  for(const side of [-1,1])for(let j=0;j<4;j++){const x=-2.65+j*1.76,z=side*2.12;part(new THREE.CylinderGeometry(.23,.29,3.7,12),stone,x,2.72,z);part(new THREE.CylinderGeometry(.41,.35,.23,12),base,x,.94,z);part(new THREE.BoxGeometry(.75,.26,.68),base,x,4.64,z);for(let k=0;k<8;k++){const a=k*Math.PI/4;part(new THREE.CylinderGeometry(.025,.025,3.3,5),base,x+Math.sin(a)*.24,2.7,z+Math.cos(a)*.24);}}
  part(new THREE.BoxGeometry(7.55,.42,5.35),base,0,4.95,0);
  // Civic proportions, not a literal temple icon: offset stepped copper roofs and annex.
  const copper=warmBody('#a7714c',color,.5);this.cityMaterials.push(copper);
  part(new THREE.BoxGeometry(4.65,.48,5.45),copper,-1.25,5.26,-.18);part(new THREE.BoxGeometry(3.5,.26,4.35),stone,1.9,5.05,.3);
  part(new THREE.BoxGeometry(2.15,2.7,3.05),stone,3.75,2.23,-.9);part(new THREE.BoxGeometry(2.6,.25,3.55),copper,3.75,3.72,-.9);
  for(let j=0;j<7;j++){const slat=part(new THREE.BoxGeometry(.14,.085,4.35),base,-3.1+j*.54,5.54,-.18);slat.rotation.y=.08;}
  for(let j=0;j<4;j++)part(new THREE.BoxGeometry(.65,.7,.065),glow,2.85+j*.43,2.5,.66);
  part(new THREE.BoxGeometry(1.15,2.05,.08),glow,0,1.9,1.66);for(const side of [-1,1])for(let j=0;j<3;j++)part(new THREE.BoxGeometry(.1,.7,.67),glow,side*3.43,2.8,-1.4+j*1.25);
  const seal=part(new THREE.CylinderGeometry(.43,.43,.07,24),glow,0,4.98,2.76);seal.rotation.x=Math.PI/2;
  // A patterned public forecourt and reflecting basin, not another greenhouse.
  const colors=['#ad8e6b','#725744','#d2bb91','#887957'];
  for(let row=0;row<5;row++)for(let col=0;col<9;col++){const x=(col-4)*1.45,z=3.6+row*.83;if(padDistance(x,z)<8.35){const tile=part(new THREE.BoxGeometry(1.37,.055,.75),warmBody(colors[Math.floor(random(b.id+'pave'+row+col)*4)]),x,.03,z);tile.rotation.y=(row%2)*.03;}}
  part(new THREE.BoxGeometry(2.8,.25,2.15),base,-4.6,.2,3.9);const water=new THREE.MeshStandardMaterial({color:'#548e8d',metalness:.65,roughness:.19,emissive:'#32575b',emissiveIntensity:.18});water.userData.preserveRealismSurface=true;part(new THREE.BoxGeometry(2.45,.035,1.8),water,-4.6,.35,3.9);
  const sculpture=part(new THREE.TorusGeometry(.55,.11,8,32),glow,-4.6,1.18,3.9);sculpture.rotation.y=Math.PI/6;part(new THREE.BoxGeometry(.5,.55,.5),stone,-4.6,.63,3.9);
  const leaves=['#556c34','#9db976','#2e6048'].map(gardenLeaf);
  // One shared pressurized conservatory: plants, benches and an open walking aisle.
  const plantGlass=new THREE.MeshPhysicalMaterial({color:'#b6e5df',metalness:.05,roughness:.08,transparent:true,opacity:.17,clearcoat:1,side:THREE.DoubleSide,depthWrite:false});
  const glassEdge=new THREE.MeshStandardMaterial({color:'#a6d6cd',metalness:.55,roughness:.24,emissive:color,emissiveIntensity:.16});
  const dome=part(new THREE.SphereGeometry(1,48,24,0,Math.PI*2,0,Math.PI/2),plantGlass,1,.1,5.55);dome.scale.set(4.2,2.9,1.9);
  const domeRim=part(new THREE.TorusGeometry(1,.014,6,64),glassEdge,1,.12,5.55);domeRim.rotation.x=Math.PI/2;domeRim.scale.set(4.2,1.9,1);
  for(let j=0;j<5;j++){const a=j*Math.PI/4,points=Array.from({length:33},(_,k)=>{const t=k/32*Math.PI;return new THREE.Vector3(Math.cos(t)*Math.cos(a)*4.2,Math.sin(t)*2.9+.1,Math.cos(t)*Math.sin(a)*1.9)});part(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),32,.025,5,false),glassEdge,1,0,5.55);}
  for(let j=0;j<7;j++){const a=j*Math.PI*2/7+.2,x=1+Math.cos(a)*3.15,z=5.55+Math.sin(a)*1.18;part(new THREE.CylinderGeometry(.4,.35,.32,12),base,x,.28,z);if(this.liveRealism||this.catalogRealism)this.catalogTree(group,x,.45,z,j%3,b.id+'-citadel-'+j);else{const height=.55+random('citadel-shrub'+j)*.45;part(new THREE.CylinderGeometry(.045,.065,.55,6),stone,x,.68,z);for(let k=0;k<4;k++){const leaf=part(new THREE.IcosahedronGeometry(.32,1),leaves[(j+k)%3],x+(k%2-.5)*.25,.85+height*(k/4),z+(Math.floor(k/2)-.5)*.22);leaf.scale.set(1.1,1.05,1);}}}
  for(let j=0;j<9;j++)part(new THREE.BoxGeometry(.7,.06,.72),stone,-2.1+j*.77,.09,5.5);
  for(const x of [-.3,2.3]){part(new THREE.BoxGeometry(.95,.17,.38),stone,x,.53,5.0);for(const dx of [-.3,.3])part(new THREE.BoxGeometry(.1,.45,.3),base,x+dx,.25,5.0);}
  // Small glazed airlock at the front connects the garden's common atmosphere.
  part(new THREE.BoxGeometry(1.1,1.65,.85),plantGlass,1,.94,7.12);for(const dx of [-.56,.56])part(new THREE.BoxGeometry(.055,1.7,.9),glassEdge,1+dx,.94,7.12);part(new THREE.BoxGeometry(1.15,.055,.9),glassEdge,1,1.79,7.12);
  const light=new THREE.PointLight(color,0,20,2);light.position.copy(group.position).add(new THREE.Vector3(0,3,3));this.cityLights.push(light);
 }

 catalogDepth(group:THREE.Group,b:Building,color:string,part:(g:THREE.BufferGeometry,m:THREE.Material,x?:number,y?:number,z?:number)=>THREE.Mesh,body:THREE.Material,base:THREE.Material){
  const id=this.catalogCategory(b),accent=material(color,.5,.65),copper=warmBody('#b77d55',color,.6);accent.userData.dayGlow=.12;accent.userData.nightGlow=.85;this.cityMaterials.push(accent,copper);
  // Lift low prototypes into a skyline, while each category retains its own form.
  if(!['FINANCE','ANIMALS','FAMILY','HOME'].includes(id))group.scale.y=id==='ENGINEERING'?1.75:id==='WORK'?1.8:id==='OTHER'?2.3:1.4;
  const tower=['SCIENCE','LEARNING','HEALTH','TRAVEL','PERSONAL_PROJECTS'].includes(id);
  if(tower){const r=['HOME','FAMILY','ANIMALS'].includes(id)?1.15:1.45,h=['HOME','FAMILY'].includes(id)?6.5:id==='SCIENCE'?10:8.5;
   const core=part(id==='LEARNING'?new THREE.IcosahedronGeometry(r,1):id==='HEALTH'?new THREE.CylinderGeometry(r*.9,r*.9,h,16):id==='PERSONAL_PROJECTS'?new THREE.ConeGeometry(r,h,4):new THREE.CylinderGeometry(r*.8,r,h,8),body,-2.2,h/2,-1.2);if(id==='LEARNING')core.scale.y=h*.45;core.rotation.y=random(b.id)*.8;
   for(let j=0;j<4;j++){const balcony=part(new THREE.CylinderGeometry(r*1.2,r*1.2,.18,12),j%2?copper:base,-2.2,1.3+j*h*.2,-1.2);balcony.rotation.y=j*.24;for(let k=0;k<4;k++){const a=k*Math.PI/2;const fin=part(new THREE.BoxGeometry(.1,h*.75,.22),accent,-2.2+Math.cos(a)*r*.91,h*.48,-1.2+Math.sin(a)*r*.91);fin.rotation.y=-a;}}
   const top=part(id==='SCIENCE'?new THREE.SphereGeometry(r,20,12,0,Math.PI*2,0,Math.PI/2):id==='ENTERTAINMENT'?new THREE.TorusKnotGeometry(r*.65,.12,40,6):new THREE.IcosahedronGeometry(r*.82,1),accent,-2.2,h+.6,-1.2);top.userData.spin=true;this.animated.push(top);
  }
  // Curved elevated tram rail and floating cabin, not a repeated rectangular plinth.
  const radius=id==='FINANCE'?6.5:5.7,y=id==='TECHNOLOGY'?7:id==='CREATIVE'?6.8:2.1;
  const path=Array.from({length:65},(_,j)=>{const a=j/64*Math.PI*2;return new THREE.Vector3(Math.cos(a)*radius,y+Math.sin(a)*.7,Math.sin(a)*radius*.7)});
  for(const offset of [-.1,.1]){const pts=path.map(v=>v.clone().add(new THREE.Vector3(0,offset,0)));part(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),64,.035,5,false),accent);}
  for(let j=0;j<6;j++){const a=j*Math.PI/3,x=Math.cos(a)*radius,z=Math.sin(a)*radius*.7,top=y+Math.sin(a)*.7;part(new THREE.CylinderGeometry(.055,.1,top,6),copper,x,top/2,z);}
  const cabin=new THREE.Group();this.mesh(new THREE.CapsuleGeometry(.22,.52,4,10),warmBody('#e4d4b4'),0,.12,0,cabin);const front=this.mesh(new THREE.SphereGeometry(.22,10,8),accent,0,.35,.1,cabin);front.scale.z=.6;cabin.userData={catalogRail:true,phase:random(b.id)*6.28,radius,height:y};group.add(cabin);this.animated.push(cabin);
  for(let j=0;j<3;j++){const a=j*2.1;const light=part(new THREE.SphereGeometry(.12,10,8),accent,Math.cos(a)*4.4,.7,Math.sin(a)*3);light.userData.pulse=true;this.animated.push(light);}
  // Compose a small district scene: distinct secondary uses, not a single hero building.
  const secondary=new THREE.Group();secondary.position.set(3.8,.2,-2.6);group.add(secondary);
  const add=(g:THREE.BufferGeometry,m:THREE.Material,x:number,y:number,z:number)=>this.mesh(g,m,x,y,z,secondary);
  const solar=new THREE.Group();solar.position.set(-3.8,.8,2.6);group.add(solar);for(let j=0;j<3;j++){const panel=this.mesh(new THREE.BoxGeometry(.85,.06,1.1),material('#224d64',.75),j*.95,.4,0,solar);panel.rotation.x=-.35;this.mesh(new THREE.CylinderGeometry(.035,.05,.65,6),base,j*.95,.08,0,solar);}
  if(['WORK','HOME','FAMILY','LEARNING'].includes(id)){add(new THREE.CylinderGeometry(.85,1.0,1.6,8),body,0,.8,0);add(new THREE.ConeGeometry(1.25,.6,8),copper,0,1.85,0);for(const x of [-.8,.8]){add(new THREE.CylinderGeometry(.38,.38,.08,12),base,x,.65,1.7);add(new THREE.CylinderGeometry(.04,.07,.6,6),copper,x,.3,1.7);add(new THREE.SphereGeometry(.09,8,6),accent,x,.8,1.7);}}
  else if(['SCIENCE','HEALTH','ANIMALS'].includes(id)){const pod=add(new THREE.SphereGeometry(1.25,20,12,0,Math.PI*2,0,Math.PI/2),body,0,.1,0);pod.scale.y=1.2;add(new THREE.BoxGeometry(.5,.75,.12),accent,0,.5,1.1);add(new THREE.CylinderGeometry(.05,.08,1.8,6),copper,0,1.7,0);const orbit=add(new THREE.TorusGeometry(.55,.035,5,32),accent,0,2.5,0);orbit.userData.spin=true;this.animated.push(orbit);}
  else if(['ENGINEERING','PERSONAL_PROJECTS','TRAVEL'].includes(id)){for(const x of [-.9,.9])add(new THREE.BoxGeometry(.12,2.4,.12),copper,x,1.2,0);add(new THREE.BoxGeometry(2,.16,.6),body,0,2.4,0);add(new THREE.CylinderGeometry(.35,.45,1.2,8),body,0,.8,0);const sensor=add(new THREE.OctahedronGeometry(.42),accent,0,1.65,0);sensor.userData.spin=true;this.animated.push(sensor);for(let j=0;j<3;j++)add(new THREE.BoxGeometry(.35,.1,.8),base,-1+j, .12,1.5);}
  else{add(new THREE.CylinderGeometry(1.15,1.3,.25,12),base,0,.15,0);for(let j=0;j<3;j++){const art=add(new THREE.TorusGeometry(.5+j*.1,.07,6,28),j%2?accent:copper,0,.8+j*.8,0);art.rotation.x=j*.5;art.userData.spin=true;this.animated.push(art);}add(new THREE.BoxGeometry(1.3,.15,.4),body,0,.5,1.65);}
  // Glazed workshops and echo canopy stay exclusive to the fictional catalog.
  const gardenGlass=new THREE.MeshPhysicalMaterial({color:'#b9e3df',transparent:true,opacity:.24,roughness:.09,metalness:.1,side:THREE.DoubleSide,depthWrite:false});
  if(id==='ENGINEERING'){
   part(new THREE.BoxGeometry(5.8,3.55,.055),gardenGlass,0,3.65,-2.06);
   for(const x of [-3.02,3.02]){part(new THREE.BoxGeometry(.055,3.55,3.7),gardenGlass,x,3.65,0);for(let j=0;j<3;j++)part(new THREE.BoxGeometry(.06,.065,3.75),copper,x,2+j*1.65,0);}
   for(let j=0;j<5;j++)part(new THREE.BoxGeometry(.055,3.6,.07),copper,-2.4+j*1.2,3.65,-2.1);
   part(new THREE.BoxGeometry(4.8,.07,2.8),gardenGlass,0,6.1,0);
  }
  if(id==='OTHER'){
   const cover=part(new THREE.SphereGeometry(4.1,32,20,0,Math.PI*2,0,Math.PI/2),gardenGlass,0,.12,0);cover.scale.set(1.15,1,.42);
   for(let j=0;j<5;j++){const x=-3+j*1.5;part(new THREE.BoxGeometry(.05,2.4,.05),copper,x,1.2,1.7);part(new THREE.BoxGeometry(.05,2.4,.05),copper,x,1.2,-1.7);}
  }
  // More complex or taller plots get more protected pocket gardens.
  const gardenCount=Math.min(6,2+Math.floor(b.complexity/2)+(b.height>=15?1:0));
  const gardenPositions=[[-3.8,2.8],[3.8,2.8],[-4.5,-1],[4.5,-1],[0,-4.3],[0,3.8]];
  for(let j=0;j<gardenCount;j++){
   const [x,z]=gardenPositions[j],r=.68+(b.complexity>=4?.12:0),bed=part(new THREE.CylinderGeometry(r,r+.1,.2,12),base,x,.2,z);
   part(new THREE.CylinderGeometry(r*.85,r*.85,.055,12),material('#5a4533',0),x,.33,z);
   const cover=part(new THREE.SphereGeometry(r+.13,20,12,0,Math.PI*2,0,Math.PI/2),gardenGlass,x,.31,z);cover.scale.y=1.25;
   const rim=part(new THREE.TorusGeometry(r+.13,.028,5,28),copper,x,.32,z);rim.rotation.x=Math.PI/2;
   if(this.catalogRealism){this.catalogTree(group,x,.37,z,j%3,b.id+'-'+j);}else for(let k=0;k<4;k++){const a=k*Math.PI/2,px=x+Math.cos(a)*r*.46,pz=z+Math.sin(a)*r*.46;part(new THREE.CylinderGeometry(.025,.04,.3,5),base,px,.48,pz);const leaf=part(new THREE.IcosahedronGeometry(.18+(k%2)*.05,1),gardenLeaf(k%2?'#658b49':'#376b50'),px,.72,pz);leaf.scale.y=1.3;}
  }
  // Upper-level gardens use actual flat terraces, never float above domes.
  if(['WORK','LEARNING','HEALTH','PERSONAL_PROJECTS'].includes(id)&&b.complexity>=3){
   const roofY=id==='WORK'?6.27:id==='LEARNING'?3.25:id==='HEALTH'?3.86:3.38;
   for(const x of [-1,1]){part(new THREE.BoxGeometry(.75,.18,.65),base,x,roofY,-.7);for(let j=0;j<3;j++){const leaf=part(new THREE.IcosahedronGeometry(.17,1),gardenLeaf('#5a8847'),x+(j-1)*.22,roofY+.3,-.7);leaf.scale.y=1.3;}part(new THREE.BoxGeometry(.82,.65,.72),gardenGlass,x,roofY+.32,-.7);}
  }
  if(id==='TRAVEL'){const rover=new THREE.Group();this.mesh(new THREE.BoxGeometry(.9,.35,.65),body,0,.35,0,rover);for(const x of [-.45,.45])for(const z of [-.36,.36]){const wheel=this.mesh(new THREE.CylinderGeometry(.22,.22,.12,10),base,x,.21,z,rover);wheel.rotation.z=Math.PI/2;}rover.userData={route:true,phase:0,radius:4.2};group.add(rover);this.animated.push(rover);}
 }
 addNoise(){const surf=detailedSurface('stone');this.root.traverse(o=>{if(!(o instanceof THREE.Mesh)||o instanceof THREE.InstancedMesh||Array.isArray(o.material)||o.userData.float)return;const m=o.material;if(!(m instanceof THREE.MeshStandardMaterial)||m.transparent||m.normalMap||m.bumpMap||m.roughnessMap||m.userData.foliage||m.userData.preserveRealismSurface||m.userData.noNoise||!o.geometry.attributes.uv)return;m.normalMap=surf.normal;m.normalScale.set(.16,.16);m.roughnessMap=surf.rough;m.needsUpdate=true})}
 cullMicroDetail(){const hit=new Set(this.hit),animated=new Set(this.animated),drop:THREE.Mesh[]=[];const scale=new THREE.Vector3();
  const inAnimated=(o:THREE.Object3D)=>{for(let p:THREE.Object3D|null=o;p;p=p.parent)if(animated.has(p))return true;return false};
  this.root.traverse(o=>{if(!(o instanceof THREE.Mesh)||o instanceof THREE.InstancedMesh||o.children.length)return;if(hit.has(o)||inAnimated(o))return;if(o.userData.noMerge||o.userData.float||o.userData.groundBatchKind)return;const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();o.getWorldScale(scale);const r=(g.boundingSphere?.radius??0)*Math.max(Math.abs(scale.x),Math.abs(scale.y),Math.abs(scale.z));if(r>0&&r<=MICRO_DETAIL_RADIUS)drop.push(o)});
  for(const o of drop){o.parent?.remove(o);o.geometry.dispose()}this.culledMicro=drop.length;return drop.length}
 mergeCity(){if(/nomerge/.test(location.search))return;if(this.mobileLight)this.cullMicroDetail();if(!this.mobileLight&&!/nonoise/.test(location.search))this.addNoise();const animated=new Set<THREE.Object3D>(this.animated),hitSet=new Set<THREE.Object3D>(this.hit),removed=new Set<THREE.Object3D>();this.root.updateMatrixWorld(true);
  for(const g of [...this.root.children]){if(!(g instanceof THREE.Group)||g.userData.route||g.userData.float)continue;const inv=g.matrixWorld.clone().invert(),buckets=new Map<string,THREE.Mesh[]>();
   g.traverse(o=>{if(!(o instanceof THREE.Mesh)||o instanceof THREE.InstancedMesh)return;if(animated.has(o)||o.children.length||!o.parent||o.renderOrder!==0||!o.frustumCulled||!o.visible||o.customDepthMaterial||o.userData.noMerge)return;for(let p:THREE.Object3D|null=o.parent;p&&p!==g;p=p.parent)if(animated.has(p)||p.userData.route||p.userData.float||p.userData.phase!==undefined)return;if(Array.isArray(o.material)||!(o.material instanceof THREE.MeshStandardMaterial||o.material instanceof THREE.MeshBasicMaterial)||o.material.transparent)return;const geo=o.geometry;if(!geo.attributes.position||Object.keys(geo.morphAttributes).length)return;if(o.matrixWorld.determinant()<=0)return;const m:any=o.material;
    const key=JSON.stringify([m.type,m.color.getHex(),(m as any).emissive?.getHex(),(m as any).emissiveIntensity,m.metalness,m.roughness,m.side,m.map?.uuid,m.bumpMap?.uuid,m.bumpScale,m.roughnessMap?.uuid,m.emissiveMap?.uuid,m.normalMap?.uuid,m.alphaMap?.uuid,m.opacity,m.flatShading,m.vertexColors,m.envMapIntensity,m.userData,this.cityMaterials.includes(m),o.castShadow,o.receiveShadow,hitSet.has(o),o.userData,Object.keys(geo.attributes).sort(),!!geo.index],(k,v)=>k==='focusAnchor'?undefined:v);const b=buckets.get(key);if(b)b.push(o);else buckets.set(key,[o]);});
   for(const list of buckets.values()){if(list.length<2)continue;const geos=list.map(o=>{const c=o.geometry.clone();c.applyMatrix4(inv.clone().multiply(o.matrixWorld));return c});const merged=mergeGeometries(geos,false);for(const c of geos)c.dispose();if(!merged)continue;const first=list[0],mesh=new THREE.Mesh(merged,first.material);mesh.castShadow=first.castShadow;mesh.receiveShadow=first.receiveShadow;mesh.userData={...first.userData};g.add(mesh);const wasHit=hitSet.has(first);for(const o of list){o.parent!.remove(o);o.geometry.dispose();removed.add(o)}if(wasHit)this.hit.push(mesh)}}
  if(removed.size)this.hit=this.hit.filter(o=>!removed.has(o));}

  leafCard(){if(this.leafTexture)return this.leafTexture;const cv=document.createElement('canvas');cv.width=cv.height=128;const c=cv.getContext('2d')!;c.clearRect(0,0,128,128);const leaf=(x:number,y:number,r:number,a:number,tone:string)=>{c.save();c.translate(x,y);c.rotate(a);c.fillStyle=tone;c.beginPath();c.moveTo(0,-r);c.quadraticCurveTo(r*.62,-r*.1,0,r);c.quadraticCurveTo(-r*.62,-r*.1,0,-r);c.fill();c.strokeStyle='rgba(52,84,38,.35)';c.lineWidth=1;c.beginPath();c.moveTo(0,-r*.8);c.lineTo(0,r*.8);c.stroke();c.restore()};const tones=['#8dbb5c','#79a94b','#9ac568','#6b9a41','#a8cf7a'];for(let i=0;i<14;i++)leaf(18+((i*37)%92),14+((i*53)%100),15+((i*7)%10),(i*1.7)%6.28,tones[i%tones.length]);const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;this.leafTexture=t;return t}
  catalogTree(group:THREE.Group,x:number,y:number,z:number,species:number,seed:string,scale=1){const tree=new THREE.Group();tree.position.set(x,y,z);tree.scale.setScalar(scale);tree.userData={...group.userData,catalogTree:true,species};const bark=new THREE.MeshStandardMaterial({color:species===1?'#76634b':'#63452e',map:detailedSurface('wood').color,roughness:.98}),trunks:THREE.BufferGeometry[]=[],foliage:THREE.BufferGeometry[]=[],h=species===0?.92:species===1?1.14:.76;const branch=(from:THREE.Vector3,to:THREE.Vector3,radius:number)=>{const delta=to.clone().sub(from),g=new THREE.CylinderGeometry(radius*.6,radius,delta.length(),6);g.applyMatrix4(new THREE.Matrix4().compose(from.clone().add(to).multiplyScalar(.5),new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize()),new THREE.Vector3(1,1,1)));trunks.push(g)};branch(new THREE.Vector3(),new THREE.Vector3(0,h,0),.035);for(let k=0;k<7;k++){const angle=k*2.399+random(seed)*3,level=.3+k*.075,spread=species===1?.2:.34,tip=new THREE.Vector3(Math.cos(angle)*spread,Math.min(h,level+.22),Math.sin(angle)*spread);branch(new THREE.Vector3(0,level,0),tip,.012);for(let j=0;j<10;j++){const a=angle+j*.62,v=new THREE.Vector3(tip.x+Math.cos(a)*.10,tip.y+(random(seed+k+'-'+j)-.5)*.15,tip.z+Math.sin(a)*.10),g=new THREE.PlaneGeometry(species===1?.34:.46,species===1?.28:.36);g.rotateY(a+random(seed+k+'-r'+j)*1.2);g.rotateX((random(seed+k+'-t'+j)-.5)*.6);g.translate(v.x,v.y,v.z);foliage.push(g)}}const leafMat=new THREE.MeshStandardMaterial({color:['#9ac273','#7aa887','#bcd07f'][species],map:this.leafCard(),alphaTest:.45,roughness:.85,side:THREE.DoubleSide});leafMat.userData.foliage=true;for(const [parts,m] of [[trunks,bark],[foliage,leafMat]] as Array<[THREE.BufferGeometry[],THREE.Material]>){const geometry=mergeGeometries(parts),mesh=new THREE.Mesh(geometry,m);mesh.castShadow=true;mesh.receiveShadow=true;m.userData.dayGlow=0;m.userData.nightGlow=0;mesh.userData={...group.userData};tree.add(mesh);if(group.userData.buildingId)this.hit.push(mesh);for(const g of parts)g.dispose()}group.add(tree);}
 catalogJoints(group:THREE.Group){const points:number[]=[],bolts:THREE.Vector3[]=[];const segment=(a:THREE.Vector3,b:THREE.Vector3,m:THREE.Matrix4)=>{points.push(...a.applyMatrix4(m).toArray(),...b.applyMatrix4(m).toArray())};for(const o of [...group.children]){if(!(o instanceof THREE.Mesh)||Array.isArray(o.material)||o.material.transparent)continue;o.updateMatrix();const g=o.geometry;if(g instanceof THREE.BoxGeometry){const {width:w,height:h,depth:d}=g.parameters;if(w<.8||h<.6||d<.2)continue;for(const side of [-1,1]){const z=side*(d/2+.008);for(let row=1;row<Math.ceil(h/1.25);row++){const y=-h/2+row*h/Math.ceil(h/1.25);segment(new THREE.Vector3(-w/2,y,z),new THREE.Vector3(w/2,y,z),o.matrix)}for(let col=1;col<Math.ceil(w/1.5);col++){const x=-w/2+col*w/Math.ceil(w/1.5);segment(new THREE.Vector3(x,-h/2,z),new THREE.Vector3(x,h/2,z),o.matrix)}for(const x of [-w/2+.07,w/2-.07])for(const y of [-h/2+.07,h/2-.07])bolts.push(new THREE.Vector3(x,y,z+side*.014).applyMatrix4(o.matrix))}for(const side of [-1,1])for(let row=1;row<Math.ceil(h/1.25);row++){const y=-h/2+row*h/Math.ceil(h/1.25),x=side*(w/2+.008);segment(new THREE.Vector3(x,y,-d/2),new THREE.Vector3(x,y,d/2),o.matrix)}}else if(g instanceof THREE.CylinderGeometry){const {radiusTop:rt=0,radiusBottom:rb=0,height:h}=g.parameters;if(Math.max(rt,rb)<.4||h<1.3)continue;for(let row=1;row<Math.ceil(h/1.2);row++){const t=row/Math.ceil(h/1.2),y=-h/2+t*h,r=THREE.MathUtils.lerp(rb,rt,t)+.008;for(let k=0;k<24;k++){const a=k*Math.PI/12,b=(k+1)*Math.PI/12;segment(new THREE.Vector3(Math.sin(a)*r,y,Math.cos(a)*r),new THREE.Vector3(Math.sin(b)*r,y,Math.cos(b)*r),o.matrix)}}}}if(points.length){const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(points,3));const joints=new THREE.LineSegments(geometry,new THREE.LineBasicMaterial({color:'#493c32',transparent:true,opacity:.8}));joints.userData={...group.userData,catalogPlateJoints:true};group.add(joints)}if(bolts.length){const mesh=new THREE.InstancedMesh(new THREE.SphereGeometry(.023,5,3),new THREE.MeshStandardMaterial({color:'#a7adb0',metalness:.75,roughness:.5}),bolts.length);bolts.forEach((v,i)=>mesh.setMatrixAt(i,new THREE.Matrix4().makeTranslation(v.x,v.y,v.z)));mesh.userData={...group.userData,catalogFasteners:true};group.add(mesh)}}
 applyCatalogRealism(demo:boolean){if(this.mobileLight){this.terrainMaterial.map=null;this.terrainMaterial.normalMap=null;this.terrainMaterial.needsUpdate=true;return}const active=!demo||this.catalogRealism,maps=active?realismSurfaceMaps():undefined;this.terrainMaterial.map=maps?.ground??null;this.terrainMaterial.normalMap=maps?.groundNormal??null;this.terrainMaterial.normalScale.set(.18,.18);this.terrainMaterial.needsUpdate=true;if(!active)return;if(!this.catalogEnv){const env=new RoomEnvironment(),pmrem=new THREE.PMREMGenerator(this.renderer);this.catalogEnv=pmrem.fromScene(env,.04).texture;env.dispose();pmrem.dispose();}const cache=new Map<THREE.Material,THREE.Material>();this.root.traverse(o=>{if(!(o instanceof THREE.Mesh)||Array.isArray(o.material)||!(o.material instanceof THREE.MeshStandardMaterial))return;const original=o.material;if(original instanceof THREE.MeshBasicMaterial||o.userData.float||o.userData.preserveRealismSurface)return;if(!cache.has(original)){const m=original.clone();m.userData={...original.userData};m.envMap=this.catalogEnv!;m.envMapIntensity=m.transparent?.18:.09;if(m.transparent){m.roughness=.12;m.metalness=.05;}else{if(!o.parent?.userData.catalogTree&&!m.userData.preserveRealismSurface&&!m.userData.foliage){const kind:SurfaceKind=m.metalness>.3?'metal':'stone',surface=detailedSurface(kind);m.map=surface.color;m.normalMap=surface.normal;m.normalScale.set(kind==='stone'?.5:.24,kind==='stone'?.5:.24);m.roughnessMap=surface.rough;m.roughness=kind==='metal'?.62:.98;}}this.cityMaterials.push(m);cache.set(original,m);}o.material=cache.get(original)!;});for(const group of this.root.children)if(group instanceof THREE.Group&&group.userData.buildingId)this.catalogJoints(group);}
 catalogTextures(group:THREE.Group){const cache=new Map<THREE.Material,THREE.Material>();group.traverse(o=>{if(o instanceof THREE.Mesh&&!Array.isArray(o.material)){if(!cache.has(o.material)){const next=catalogTexture(o.material);cache.set(o.material,next);if(next instanceof THREE.MeshStandardMaterial)this.cityMaterials.push(next);}o.material=cache.get(o.material)!;}});}
 catalogBuilding(group:THREE.Group,b:Building,c:string,part:(g:THREE.BufferGeometry,m:THREE.Material,x?:number,y?:number,z?:number)=>THREE.Mesh,body:THREE.Material,base:THREE.Material){
  const id=category(this.catalogCategory(b)).id,color=category(id).color,light=material(color,.35,.5,false);light.userData.dayGlow=.12;light.userData.nightGlow=.8;this.cityMaterials.push(light);
  const box=(w:number,h:number,d:number,x=0,y=h/2,z=0,m=body)=>part(new THREE.BoxGeometry(w,h,d),m,x,y,z);
  const ring=(r:number,y:number,x=0,z=0)=>{const m=part(new THREE.TorusGeometry(r,.065,6,40),light,x,y,z);m.rotation.x=Math.PI/2;return m};
  const dome=(x:number,z:number,r:number,m:THREE.Material=body)=>part(new THREE.SphereGeometry(r,24,14,0,Math.PI*2,0,Math.PI/2),m,x,.15,z);
  const glass=new THREE.MeshPhysicalMaterial({color:'#b9e5dc',transparent:true,opacity:.18,roughness:.08,side:THREE.DoubleSide,depthWrite:false});
  const greenhouse=(x:number,z:number,r:number)=>{const m=dome(x,z,r,glass);m.scale.y=.7;ring(r,.19,x,z);for(let j=0;j<5;j++){const a=j*1.25,px=x+Math.cos(a)*r*.58,pz=z+Math.sin(a)*r*.58;part(new THREE.CylinderGeometry(.035,.065,.55,6),base,px,.5,pz);const tree=part(new THREE.IcosahedronGeometry(.4+random(b.id+j)*.13,1),gardenLeaf(j%2?'#7e9d58':'#34694b'),px,.95,pz);tree.scale.y=1.3;}};
  const window=(x:number,y:number,z:number,w=.55)=>box(w,.55,.065,x,y,z,light);
  const dish=(x:number,z:number,y=1.6)=>{part(new THREE.CylinderGeometry(.065,.12,y,7),base,x,y/2,z);const m=part(new THREE.SphereGeometry(.65,18,10,0,Math.PI*2,0,Math.PI/2),body,x,y,z);m.rotation.z=.55;ring(.7,y,x,z)};
  // Same signature, deterministic variation by event identity, plus usable public spaces.
  const wood=warmBody('#916342',color,.12);box(9,.2,7,0,.1,0,base);for(let j=0;j<6;j++)box(.6,.08,.55,-3.5+j*1.4,.26,-2.9,wood);for(let j=0;j<6;j++)box(.8,.06,.7,-3+j*1.2,.23,3.35,j%2?base:body);
  switch(id){
   case 'TECHNOLOGY':{box(2.9,10,2.8);box(2.4,3,2.2,.5,11,0,base);for(let j=0;j<5;j++){box(.05,9,.08,-1+j*.5,5,1.46,light);ring(2.3+j*.2,3+j*2)}for(const x of [-3.4,3.4])dish(x,2);break;}
   case 'ENGINEERING':{for(const x of [-3,3])for(const z of [-2,2])box(.25,6,.25,x,3,z,base);for(let j=0;j<2;j++)for(const z of [-2.1,2.1])box(6.5,.2,.22,0,2+j*2.3,z,base);box(6.5,.25,4.6,0,5.9,0,base);box(.25,8,.25,3.4,4,-2.4,light);box(5,.2,.25,1.2,8,-2.4,light);box(.04,3,.04,-1.1,6.4,-2.4,light);for(let j=0;j<3;j++){const gear=part(new THREE.TorusGeometry(.9,.22,6,12),body,-2+j*2,2.4,2.5);gear.userData.spin=true;this.animated.push(gear);for(let k=0;k<8;k++){const a=k*Math.PI/4;box(.3,.3,.24,-2+j*2+Math.cos(a)*1.08,2.4+Math.sin(a)*1.08,2.5,light)}}break;}
   case 'WORK':{for(let j=0;j<4;j++){box(6-j,1.4,4.5,0,.9+j*1.5,0);box(6.5-j,.15,5.1,0,1.6+j*1.5,0,base);for(let k=0;k<4-j;k++)window(-2+k*1.1,1+j*1.5,2.3)}box(2,1,1.5,3.25,.6,2,base);for(let j=0;j<3;j++){const x=-2+j*1.6;part(new THREE.CylinderGeometry(.4,.4,.08,12),light,x,.8,3);part(new THREE.CylinderGeometry(.065,.065,.7,6),base,x,.4,3)}greenhouse(-3,-2,1.5);break;}
   case 'LEARNING':{box(6,3,3.7,0,1.7,-1);for(let j=0;j<7;j++){box(.5,2.5,.15,-2.4+j*.8,1.6,1, j%2?light:base)}for(let j=0;j<4;j++)box(6-j*.6,.3,1,-.4,.2+j*.3,3-j*.75,base);for(const x of [-3.3,3.3])dome(x,-2,1.3);break;}
   case 'HOME':case 'FAMILY':{for(let j=0;j<4;j++){const a=j*Math.PI/2,x=Math.cos(a)*2.8,z=Math.sin(a)*2.4;dome(x,z,1.65);window(x,.7,z+1.4);box(.9,.8,1.6,x,.45,z*.5,base)}greenhouse(0,0,1.9);if(id==='FAMILY'){for(const x of [-.8,.8])box(.08,1.6,.08,x,.9,3.2,light);box(1.8,.1,.1,0,1.7,3.2,light);box(.7,.07,.35,0,.65,3.2,base);}break;}
   case 'TRAVEL':{for(const x of [-2.8,2.8]){part(new THREE.CylinderGeometry(1.6,1.6,.16,24),base,x,.2,1);ring(1.5,.3,x,1);box(1.2,.45,.7,x,.65,1);for(const z of [.6,1.4])for(const dx of [-.55,.55])part(new THREE.SphereGeometry(.16,8,6),light,x+dx,.4,z);}box(.4,7,.4,0,3.5,-2);ring(1.2,6);for(const x of [-3.5,3.5])box(.3,3,.3,x,1.5,-2);box(7.3,.25,.3,0,3,-2,light);break;}
   case 'CREATIVE':{for(const x of [-2,2])for(const z of [-1.7,1.7])box(.24,9,.24,x,4.5,z,base);for(let j=0;j<3;j++){box(4.5,.18,4,0,2+j*3,0,base);const crown=ring(2.3,9.7+j*.2);crown.rotation.z=j*.2;}const sculpt=part(new THREE.TorusKnotGeometry(1,.17,56,8),light,0,3,0);sculpt.userData.spin=true;this.animated.push(sculpt);greenhouse(0,0,5.1);for(const x of [-3.3,3.3])part(new THREE.IcosahedronGeometry(.7,0),body,x,1.7,2.5);break;}
   case 'ANIMALS':{const habitat=dome(0,0,4.1,glass);habitat.scale.y=.75;ring(4.1,.2);greenhouse(-1.6,-1.5,1.5);part(new THREE.CylinderGeometry(1,1,.12,24),light,1.6,.3,1.3);for(let j=0;j<9;j++)box(.25,.05,.35,-2+j*.5,.24,1.6+Math.sin(j)*.5,base);for(const x of [-1,1]){part(new THREE.CapsuleGeometry(.2,.45,4,8),body,x,.55,.5);part(new THREE.SphereGeometry(.22,10,8),light,x+.3,.65,.5)}break;}
   case 'HEALTH':{box(5.5,3.5,4);box(4,.2,4.5,0,3.7,0,base);for(let j=0;j<5;j++)window(-2+j,2,2.04);greenhouse(-3.3,2.2,1.8);box(1.1,1.4,.9,1,.8,2.3,light);break;}
   case 'ENTERTAINMENT':{dome(0,0,3.6,glass);ring(3.6,.2);ring(2.8,2);part(new THREE.CylinderGeometry(2.3,2.5,.6,24),base,0,.4,0);for(let j=0;j<6;j++){const a=j*Math.PI/3;box(.18,3.4,.18,Math.cos(a)*3,1.8,Math.sin(a)*3,light);}box(3,.2,1.4,0,.8,1.8,light);break;}
   case 'SCIENCE':{box(3.6,4,3.6,0,2,0);const roof=dome(0,0,2.2);roof.position.y=4;const telescope=part(new THREE.CylinderGeometry(.22,.32,2.3,12),light,0,5.6,1);telescope.rotation.x=.8;for(const x of [-3.2,3.2]){box(2.1,1.8,3,x,1,0,base);window(x,1.2,1.54)}for(let j=0;j<3;j++)dish(-2.5+j*2.5,3,1.9);break;}
   case 'PERSONAL_PROJECTS':{box(5,3,4);box(5.6,.3,4.5,0,3.2,0,base);for(let j=0;j<3;j++){box(1.25,.18,.9,-1.8+j*1.8,1,2.8,base);box(.4,.5,.45,-1.8+j*1.8,1.35,2.8,light)}const ramp=box(2,.18,4,3,.7,1,base);ramp.rotation.x=-.25;box(.8,.5,1.4,3,1,1,light);greenhouse(-3,2,1.6);break;}
   default:{for(let j=0;j<5;j++){const x=-3+j*1.5,arc=part(new THREE.TorusGeometry(1.1+j*.13,.11,6,36,Math.PI),j%2?body:light,x,2.5,0);arc.rotation.y=Math.PI/2;box(.18,2.5,.18,x,1.25,-1.1,base);box(.18,2.5,.18,x,1.25,1.1,base);}part(new THREE.TorusKnotGeometry(.8,.14,48,8),light,0,2,0);greenhouse(0,2.5,1.4);}
  }
  for(let j=0;j<3;j++){const variant=random(b.id+'detail'+j);box(.45+variant*.45,.2,.8,-3.5+j*3.2,.35,-3.2,base);box(.08,.5,.08,-3.5+j*3.2,.65,-3.2,light);}
 }
 private catalogCategory(b:Building){return b.districtId.replace('catalog-','').toUpperCase();}

 // Every complexity level changes actual geometry, not only height or tint.
 // Level 5 adds a category-specific crown, hex-wide courtyard and satellite structures.
 inhabited(group:THREE.Group,b:Building,color:string,h:number,w:number,form:string,part:(g:THREE.BufferGeometry,m:THREE.Material,x?:number,y?:number,z?:number)=>THREE.Mesh){
  const level=Math.max(1,Math.min(5,Math.round(b.complexity))),warm=material(color,.2,.6,false),trim=material(color,.6,.45,false),shell=warmBody('#c9ac82');
  warm.userData.dayGlow=.06;warm.userData.nightGlow=.42;trim.userData.dayGlow=.04;trim.userData.nightGlow=.4;this.cityMaterials.push(warm,trim);const rows=level+1,columns=level<3?2:3;
  // Habitat domes get low-level habitable bays; towers get stacked inhabited floors.
  if(form==='habitat')h=Math.min(h,w*1.6);
  for(let face=0;face<4;face++){const a=face*Math.PI/2;for(let row=0;row<rows;row++)for(let col=0;col<columns;col++){
   const lit=random(b.id+'window'+face+row+col)>.22,m=part(new THREE.BoxGeometry(w*.24,.28,.08),lit?warm:shell,(col-(columns-1)/2)*w*.4,.9+row*(h*.65/rows),w*.7);
   const px=m.position.x,pz=m.position.z;m.position.x=px*Math.cos(a)+pz*Math.sin(a);m.position.z=-px*Math.sin(a)+pz*Math.cos(a);m.rotation.y=a;
  }}
  // Category-lit windows and doorway sit in a warm, habitable shell.
  part(new THREE.BoxGeometry(w*.7,.95,w*.65),shell,0,.6,w*.9);
  part(new THREE.BoxGeometry(w*.38,.67,.06),warm,0,.52,w*1.23);
  part(new THREE.BoxGeometry(w*.9,.12,w*.8),trim,0,1.12,w*.94);
  for(let j=0;j<level;j++){const belt=part(new THREE.TorusGeometry(w*.93,.035+level*.008,5,12),trim,0,h*(.17+j*.13));belt.rotation.x=Math.PI/2}
  if(level>=2){part(new THREE.BoxGeometry(w*.42,.4,w*.45),shell,-w*.8,.4,-w*.75);part(new THREE.BoxGeometry(.07,h*.18,.07),trim,-w*.8,h*.1+.6,-w*.75)}
  if(level>=3){for(let j=0;j<level-1;j++){const a=j*Math.PI*2/(level-1);part(new THREE.CylinderGeometry(w*.17,w*.22,.65,6),shell,Math.cos(a)*w*1.35,.55,Math.sin(a)*w*1.35)}}
  if(level>=4){const r=part(new THREE.TorusGeometry(w*1.16,.065,6,30),trim,0,h*.82);r.rotation.x=Math.PI/2;part(new THREE.CylinderGeometry(w*1.1,w*1.3,.25,6),shell,0,h*.56)}
  if(level===5){
   const court=part(new THREE.CylinderGeometry(w*2,w*2.05,.12,6),material('#25354a',.8),0,.04);court.rotation.y=Math.PI/6;
   const outline=part(new THREE.TorusGeometry(w*1.93,.045,5,6),trim,0,.14);outline.rotation.x=Math.PI/2;outline.rotation.z=0;
   // Crystalline TECHNOLOGY remains its own architecture. Other categories keep their form.
   for(let j=0;j<6;j++){const a=j*Math.PI/3;const fin=part(new THREE.BoxGeometry(.09,h*.35,w*.5),shell,Math.cos(a)*w*1.38,h*.3,Math.sin(a)*w*1.38);fin.rotation.y=-a;const seam=part(new THREE.BoxGeometry(.025,h*.33,.035),trim,Math.cos(a)*(w*1.38+.055),h*.3,Math.sin(a)*(w*1.38+.055));seam.rotation.y=-a;}
   const crown=part(form==='crystal'?new THREE.OctahedronGeometry(w*.5,1):form==='organic'?new THREE.IcosahedronGeometry(w*.5,2):form==='habitat'?new THREE.SphereGeometry(w*.45,16,10):new THREE.TorusGeometry(w*.6,.07,6,32),trim,0,h*1.16);crown.userData.pulse=true;this.animated.push(crown);
   if(form==='frame')for(let j=0;j<3;j++){const segment=part(new THREE.BoxGeometry(w*1.2,.09,w*1.2),trim,0,h*(1.02+j*.12));segment.rotation.y=j*.65;segment.userData.spin=true;this.animated.push(segment);}
  }
  // Small survey rovers and suited figures follow fixed walkways. These are visual simulation.
  for(let i=0;i<Math.min(level,3);i++){const actor=new THREE.Group();const vehicle=i===0;this.mesh(vehicle?new THREE.BoxGeometry(.55,.22,.32):new THREE.CapsuleGeometry(.09,.22,3,5),material(vehicle?'#d8d2c1':'#f5cf9f',.4),0,vehicle?.2:.27,0,actor);this.mesh(new THREE.BoxGeometry(vehicle?.3:.11,.065,.11),trim,0,.4,.08,actor);if(vehicle)for(const x of [-.2,.2])for(const z of [-.17,.17]){const wheel=this.mesh(new THREE.CylinderGeometry(.09,.09,.05,6),shell,x,.11,z,actor);wheel.rotation.x=Math.PI/2}
   actor.userData={route:true,phase:random(b.id+'actor'+i)*6.28,radius:w*(1.8+i*.15),districtId:group.userData.districtId};group.add(actor);this.animated.push(actor);
  }
 }
 foundingSpire(group:THREE.Group,b:Building,color:string,part:(g:THREE.BufferGeometry,m:THREE.Material,x?:number,y?:number,z?:number)=>THREE.Mesh){
  const stone=basaltBody(),copper=warmBody('#b98159',color,.5),glow=material(color,.45,.65),crystal=new THREE.MeshPhysicalMaterial({color:'#b5e0da',metalness:.2,roughness:.16,transparent:true,opacity:.62,side:THREE.DoubleSide,depthWrite:false});
  glow.userData.dayGlow=.3;glow.userData.nightGlow=1.5;this.cityMaterials.push(stone,copper,glow);
  const plaza=part(new THREE.CylinderGeometry(5.8,6,.32,6),warmBody('#ad9579'),0,.16,0);plaza.rotation.y=Math.PI/6;
  const border=part(new THREE.TorusGeometry(5.6,.055,6,6),copper,0,.35,0);border.rotation.x=Math.PI/2;border.rotation.z=Math.PI/6;
  part(new THREE.CylinderGeometry(2.35,2.85,1.65,8),stone,0,1.15,0);
  // Separate irregular facets leave real gaps onto the luminous core.
  const core=part(new THREE.CylinderGeometry(.48,.82,12.8,12),glow,0,8.1,0);
  for(let j=0;j<6;j++){const a=j*Math.PI/3,facet=part(new THREE.CylinderGeometry(.25,.78,12.6+(j%3)*.7,3),crystal,Math.cos(a)*.98,8.8,Math.sin(a)*.98);facet.rotation.y=-a;facet.rotation.z=Math.sin(a)*.04;
   const rib=part(new THREE.BoxGeometry(.2,6.7,.35),stone,Math.cos(a)*1.35,4.8,Math.sin(a)*1.35);rib.rotation.y=-a;
   const vein=part(new THREE.BoxGeometry(.055,6.4,.08),glow,Math.cos(a)*1.48,4.8,Math.sin(a)*1.48);vein.rotation.y=-a;
  }
  part(new THREE.ConeGeometry(1.1,4.5,6),crystal,0,16.1,0);
  part(new THREE.OctahedronGeometry(.55,1),glow,0,18.65,0);
  for(let j=0;j<3;j++){const orbit=new THREE.Group();orbit.position.y=5.2+j*4.1;group.add(orbit);orbit.rotation.x=.08+j*.1;
   const ring=this.mesh(new THREE.TorusGeometry(2.05+j*.15,.045,6,64),glow,0,0,0,orbit);ring.rotation.x=Math.PI/2;
   this.mesh(new THREE.SphereGeometry(.16,12,8),glow,2.05+j*.15,0,0,orbit);orbit.userData.spin=true;this.animated.push(orbit);
  }
  const beamMat=new THREE.MeshBasicMaterial({color:'#80d9ee',transparent:true,opacity:.1,depthWrite:false,blending:THREE.AdditiveBlending});
  const beam=part(new THREE.CylinderGeometry(.03,.3,12,16,1,true),beamMat,0,24.7,0);beam.castShadow=false;beam.userData.beaconBeam=true;
  const inner=part(new THREE.CylinderGeometry(.01,.075,12,10,1,true),new THREE.MeshBasicMaterial({color:'#d4f9ff',transparent:true,opacity:.38,depthWrite:false,blending:THREE.AdditiveBlending}),0,24.7,0);inner.castShadow=false;inner.userData.beaconBeam=true;
  for(let j=0;j<9;j++){const a=.25+j*Math.PI*2/9,x=Math.cos(a)*4.65,z=Math.sin(a)*4.65,h=.55+(j%3)*.16;part(new THREE.BoxGeometry(.55,h,.45),stone,x,.34+h/2,z).rotation.y=-a;part(new THREE.BoxGeometry(.59,.045,.49),copper,x,.36+h,z).rotation.y=-a;}
  for(let j=0;j<5;j++)part(new THREE.BoxGeometry(.65,.07,.55),copper,0,.35,2.5+j*.62);
  // Two crisp text faces alternate, keeping the approved public signature literal.
  for(const x of [-2.1,2.1])part(new THREE.CylinderGeometry(.035,.065,2.3,6),copper,x,1.5,5.05);
 }
 originRing(group:THREE.Group,x:number,y:number,z:number){
  const color=category('TECHNOLOGY').color,stone=basaltBody(),copper=material('#b47d54',.58,.12,false),edge=material(color,.55,.65),silver=material('#71919f',.8),floor=material('#354560',.25);
  this.cityMaterials.push(edge,stone,copper);copper.userData.dayGlow=.10;copper.userData.nightGlow=.30;group.userData.monument='Origin Ring';
  const slab=this.mesh(new THREE.CylinderGeometry(HEX_SIZE-.06,HEX_SIZE-.06,.55,6),floor,0,.12,0,group);slab.rotation.y=0;
  // Engraved hex paving: alternating radial inlays, fine concentric traces and six glyph panels.
  for(let i=0;i<6;i++){const a=i*Math.PI/3;const panel=this.mesh(new THREE.BoxGeometry(2.8,.025,2),material(i%2?'#304454':'#38425e',.25),Math.sin(a)*6.45,.413,Math.cos(a)*6.45,group);panel.rotation.y=a;
   for(let j=0;j<4;j++){const line=this.mesh(new THREE.BoxGeometry(.035,.018,1.35-j*.17),edge,Math.sin(a)*6.45+Math.cos(a)*(j-1.5)*.32,.44,Math.cos(a)*6.45-Math.sin(a)*(j-1.5)*.32,group);line.rotation.y=a;}
   const spoke=this.mesh(new THREE.BoxGeometry(.045,.026,4.9),edge,Math.sin(a)*5.1,.435,Math.cos(a)*5.1,group);spoke.rotation.y=a;
  }
  for(const radius of [3.05,5.9,8.12]){const ring=this.mesh(new THREE.TorusGeometry(radius,.045,5,radius>8?6:72),edge,0,.44,0,group);ring.rotation.x=Math.PI/2;if(radius>8)ring.rotation.z=Math.PI/6;}
  // A shallow metallic crater, with stylized reflection of the suspended core.
  const basin=this.mesh(new THREE.SphereGeometry(3,40,16,0,Math.PI*2,0,Math.PI/2),silver,0,.4,0,group);basin.rotation.x=Math.PI;basin.scale.y=.16;
  const water=new THREE.MeshPhysicalMaterial({color:'#123e51',metalness:.92,roughness:.09,transparent:true,opacity:.87,clearcoat:1});const pool=this.mesh(new THREE.CircleGeometry(2.78,64),water,0,.445,0,group);pool.rotation.x=-Math.PI/2;
  for(const r of [.8,1.25,1.8,2.4]){const wave=this.mesh(new THREE.TorusGeometry(r,.018,4,64),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.35}),0,.46,0,group);wave.rotation.x=Math.PI/2;}
  const reflection=this.mesh(new THREE.SphereGeometry(.98,24,12),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.23}),0,.47,0,group);reflection.scale.set(1,.025,1);
  // Tall, tapered monoliths form an open arc with a clear entry facing the viewer.
  for(let i=0;i<9;i++){const a=(i/10*2+.2)*Math.PI,h=16.2+Math.sin(i*.7)*1.2;
   const tower=new THREE.Group();tower.position.set(Math.sin(a)*5.35,.45,Math.cos(a)*5.35);tower.rotation.y=a;group.add(tower);
   this.mesh(new THREE.BoxGeometry(1.75,h,1.45),stone,0,h/2,0,tower);
   this.mesh(new THREE.BoxGeometry(1.24,h-.55,1.50),stone,0,h/2,0,tower);
   // Copper inlays on front, back, left and right, not a front-only shell.
   for(const side of [-1,1]){this.mesh(new THREE.BoxGeometry(.04,h-.6,.05),copper,side*.57,h/2,.765,tower);this.mesh(new THREE.BoxGeometry(.04,h-.6,.05),copper,side*.57,h/2,-.765,tower);this.mesh(new THREE.BoxGeometry(.045,h-.6,.05),copper,side*.89,h/2,.52,tower);this.mesh(new THREE.BoxGeometry(.045,h-.6,.05),copper,side*.89,h/2,-.52,tower);}

   for(const side of [-1,1])this.mesh(new THREE.BoxGeometry(.075,h-.4,1.56),edge,side*.80,h/2,0,tower);
   for(let j=0;j<5;j++)this.mesh(new THREE.BoxGeometry(1.08,.10,1.54),edge,0,1.8+j*2.3,0,tower);
   this.mesh(new THREE.BoxGeometry(2.02,.32,1.75),stone,0,h,0,tower);
   this.mesh(new THREE.BoxGeometry(.82,.035,.82),edge,0,h+.19,0,tower);
  }
  for(const i of [0,2,4,6]){const a=(i/10*2+.2)*Math.PI,b=((i+1)/10*2+.2)*Math.PI,mx=(Math.sin(a)+Math.sin(b))*2.675,mz=(Math.cos(a)+Math.cos(b))*2.675;const lintel=this.mesh(new THREE.BoxGeometry(3.65,.48,1.35),stone,mx,16.35,mz,group);lintel.rotation.y=-(a+b)/2;const trace=this.mesh(new THREE.BoxGeometry(3.35,.065,1.40),edge,mx,16.63,mz,group);trace.rotation.y=lintel.rotation.y;}
  const sphere=this.mesh(new THREE.IcosahedronGeometry(1.8,3),material('#259bc8',.32,.38),0,8.6,0,group);sphere.userData.pulse=true;this.animated.push(sphere);
  const shell=this.mesh(new THREE.IcosahedronGeometry(2.05,1),new THREE.MeshBasicMaterial({color,wireframe:true,transparent:true,opacity:.42}),0,8.6,0,group);shell.userData.spin=true;this.animated.push(shell);
  for(let j=0;j<2;j++){const orbit=this.mesh(new THREE.TorusGeometry(2.55,.035,5,80),edge,0,8.6,0,group);orbit.rotation.x=Math.PI/2+j*.8;orbit.userData.spin=true;this.animated.push(orbit);}
  const light=new THREE.PointLight(color,0,30,2);light.position.set(x,y+8.5,z);this.cityLights.push(light);
  // Interior fill spreads across lateral faces. Basalt's faint full-surface glow
  // keeps the same relief readable on LOW quality, where point lights are disabled.
  for(let i=0;i<3;i++){const a=i*Math.PI*2/3,fill=new THREE.PointLight('#ebbc95',18,22,1.6);fill.position.set(x+Math.sin(a)*2.5,y+6+i*3,z+Math.cos(a)*2.5);fill.userData.dayIntensity=18;fill.userData.nightIntensity=32;this.cityLights.push(fill);}

 }
 // Full-size mosaic floors use the same city hex footprint; colored windows fill gradually.
 mosaicCells(state:State){const m=state.mosaic!,cells=[...(m.hexes??[{q:0,r:1}])],occupied=()=>[...state.districts.flatMap(d=>districtPlots(d)),...state.landmarks,...(state.installations??[]).flatMap(i=>i.plots),...cells];while(cells.length<mosaicSegments(m)){const prev=cells[cells.length-1];const partner=cells.length%2===1?EDGES.map(([dq,dr])=>({q:prev.q+dq,r:prev.r+dr})).find(p=>buildable(p.q,p.r)&&!occupied().some(o=>o.q===p.q&&o.r===p.r)):undefined;cells.push(partner??nextHex(occupied(),[],'mosaic-pair-'+Math.floor(cells.length/2)));}return cells;}
 mosaicPlaza(state:State){const m=state.mosaic!,palette=['#e8c25a','#5a7bd9','#d97b5a','#7bc98a','#b98ad9','#e8e05a','#5ad9c9'];
  for(const [seg,cell] of this.mosaicCells(state).entries()){const [cx,cz]=hex(cell.q,cell.r,10),gy=groundY(cx,cz);this.zone({id:'mosaic-'+seg,category:'OTHER',q:cell.q,r:cell.r,demand:1,questionCount:0,foundedAt:state.foundedAt},cx,cz);const filled=mosaicTilesInSegment(m,seg);
   for(let t=0;t<7;t++){const a=((t-1)*Math.PI/3+Math.PI/6),rr=t===0?0:5.2,tx=cx+Math.cos(a)*rr,tz=cz+Math.sin(a)*rr,col=palette[(seg*7+t)%palette.length];const tile=this.mesh(new THREE.CylinderGeometry(2.95,2.95,.09,6),new THREE.MeshPhysicalMaterial({color:t<filled?col:'#6c6256',emissive:t<filled?col:'#000000',emissiveIntensity:.22,roughness:.12,transparent:true,opacity:t<filled?.62:.09,depthWrite:false,side:THREE.DoubleSide}),tx,gy+.46,tz);tile.rotation.y=Math.PI/6;tile.userData.mosaicTile=t;tile.userData.mosaicSegment=seg;const outline=this.mesh(new THREE.TorusGeometry(2.97,.035,4,6),new THREE.MeshBasicMaterial({color:'#bba68e'}),tx,gy+.52,tz);outline.rotation.x=Math.PI/2;outline.rotation.z=0;}
  }}
 connectSettlement(state:State,centers:Map<string,THREE.Vector3>){
  const points=state.buildings.map(b=>{const c=(centers.get(b.id)??centers.get(b.districtId))!;const a=random(b.id)*Math.PI*2,dist=(b.id==='b-presence-house-20261010'||b.id==='b-preparation-house-20261010'||b.id==='b-genesis-20260930'||b.id==='b-codesign-20260930'||b.id==='b-bank-regulation-20260930'||b.id==='b-images-20260930'||b.id.endsWith('-20261001')||b.q===0&&b.r===0)?0:Math.min(5.8,2.3+Math.hypot(b.q,b.r)*1.4);if(b.id===CATLISH_ID)return new THREE.Vector3(c.x+CATLISH_ENTRY.x,0,c.z+CATLISH_ENTRY.z);if(b.id===PROFESSIONS_ID)return new THREE.Vector3(c.x+PROFESSIONS_ENTRY.x,0,c.z+PROFESSIONS_ENTRY.z);if(b.id===LOST_FOUND_ID)return new THREE.Vector3(c.x+LOST_FOUND_ENTRY.x,0,c.z+LOST_FOUND_ENTRY.z);if(b.id===MODEL_CLINIC_ID)return new THREE.Vector3(c.x+MODEL_CLINIC_ENTRY.x,0,c.z+MODEL_CLINIC_ENTRY.z);if(b.id===TIME_CAT_ID)return new THREE.Vector3(c.x+TIME_CAT_ENTRY.x,0,c.z+TIME_CAT_ENTRY.z);if(b.id===WORKSHOP_ID)return new THREE.Vector3(c.x+WORKSHOP_ENTRY.x,0,c.z+WORKSHOP_ENTRY.z);if(b.id===SIGNAL_ID)return new THREE.Vector3(c.x+SIGNAL_ENTRY.x,0,c.z+SIGNAL_ENTRY.z);if(b.id===RUG_ID)return new THREE.Vector3(c.x+RUG_ENTRY.x,0,c.z+RUG_ENTRY.z);if(b.id===HEARTH_ID)return new THREE.Vector3(c.x-8.40,0,c.z+.35);return new THREE.Vector3(c.x+Math.cos(a)*dist,0,c.z+Math.sin(a)*dist)});
  for(const l of state.landmarks){const [x,z]=hex(l.q,l.r,10);points.push(new THREE.Vector3(x,0,z));}
  // Connect each building to the closest older neighbor, without crossing every hex.
  // Small opaque pieces use identical geometry and materials, in spatial batches on mobile LOW only.
  const batchGround=this.mobileLight&&state.mode==='live',plainPaving:RoutePose[]=[],waylights:RoutePose[]=[];
  for(let i=1;i<points.length;i++){if((state.buildings[i]?.id===PROFESSIONS_ID||state.buildings[i]?.id===CATLISH_ID||state.buildings[i]?.id===OPTICAT_ID||state.buildings[i]?.id===CROSSING_HALL_ID||state.buildings[i]?.id===CAT_COURTYARD_ID||state.buildings[i]?.id===CHAIN_ID))continue;const end=points[i],kiosk=state.buildings[i]?.id===LOST_FOUND_ID,clinic=centers.get(MODEL_CLINIC_ID),walk=MODEL_CLINIC_WALK.at(-1)!,start=kiosk&&clinic?new THREE.Vector3(clinic.x+walk.x,0,clinic.z+walk.z):points.slice(0,i).sort((a,b)=>a.distanceTo(end)-b.distanceTo(end))[0],length=start.distanceTo(end),steps=Math.ceil(length/.65);if(steps===0)continue;const bid=state.buildings[i]?.id,isHearth=bid===HEARTH_ID,plain=batchGround&&![HEARTH_ID,RUG_ID,SIGNAL_ID,WORKSHOP_ID,TIME_CAT_ID,MODEL_CLINIC_ID,LOST_FOUND_ID].includes(bid??'');for(let j=0;j<=steps;j++){const t=j/steps,x=THREE.MathUtils.lerp(start.x,end.x,t),z=THREE.MathUtils.lerp(start.z,end.z,t);const y=groundY(x,z)+(kiosk?.40+.12*Math.min(1,t*5)+.16*Math.pow(t,12):.17),yaw=Math.atan2(end.x-start.x,end.z-start.z);if(plain)plainPaving.push([x,y,z,yaw]);else{const paving=this.mesh(new THREE.BoxGeometry(.7,.08,.6),material(kiosk?'#768f80':'#544c4b',.2),x,y,z);if(isHearth)paving.userData.hearthRoute=true;if(state.buildings[i]?.id===RUG_ID)paving.userData.rugRoute=true;if(state.buildings[i]?.id===SIGNAL_ID)paving.userData.signalRoute=true;if(state.buildings[i]?.id===WORKSHOP_ID)paving.userData.workshopRoute=true;if(state.buildings[i]?.id===TIME_CAT_ID)paving.userData.timeCatRoute=true;if(state.buildings[i]?.id===MODEL_CLINIC_ID)paving.userData.modelClinicRoute=true;if(state.buildings[i]?.id===LOST_FOUND_ID)paving.userData.lostFoundRoute=true;paving.rotation.y=yaw;}if(j%4===0)for(const side of [-1,1]){const lx=x+side*.48,ly=groundY(x,z)+(kiosk?.72:.26);if(batchGround)waylights.push([lx,ly,z,0]);else this.mesh(new THREE.SphereGeometry(.065,5,4),new THREE.MeshBasicMaterial({color:'#ffd8a4'}),lx,ly,z);}}}
  if(batchGround){
   const pave=material('#544c4b',.2),lamps=new THREE.MeshBasicMaterial({color:'#ffd8a4'});
   for(const m of [...groundRouteBatches('paving',pave,plainPaving),...groundRouteBatches('lights',lamps,waylights)]){m.material.userData.buildOwned=true;this.root.add(m);}
  }
  const english=centers.get(CATLISH_ID),math=centers.get(MATH_LAB_ID);
  if(english&&math){const route=[new THREE.Vector2(math.x-3.60,math.z-6.24),new THREE.Vector2(english.x+CATLISH_ENTRY.x,english.z+CATLISH_ENTRY.z),new THREE.Vector2(english.x+1.95,english.z+7.05),new THREE.Vector2(english.x,english.z+7.70)];const paving=material('#647d70',.26);for(let i=1;i<route.length;i++){const a=route[i-1],b=route[i],n=Math.ceil(a.distanceTo(b)/.56);for(let j=0;j<n;j++){const t=(j+.5)/n,x=THREE.MathUtils.lerp(a.x,b.x,t),z=THREE.MathUtils.lerp(a.y,b.y,t);const tile=this.mesh(new THREE.BoxGeometry(1.08,.09,.53),paving,x,groundY(x,z)+.21,z);tile.userData.catlishRoute=true;tile.rotation.y=Math.atan2(b.x-a.x,b.y-a.y);}}}
  const ci=state.buildings.findIndex(b=>b.id===MODEL_CLINIC_ID);if(ci>=0){const c=centers.get(MODEL_CLINIC_ID)!;let start=points[ci];for(const p of MODEL_CLINIC_WALK){const end=new THREE.Vector3(c.x+p.x,0,c.z+p.z),n=Math.ceil(start.distanceTo(end)/.55);for(let j=1;j<=n;j++){const x=THREE.MathUtils.lerp(start.x,end.x,j/n),z=THREE.MathUtils.lerp(start.z,end.z,j/n),tile=this.mesh(new THREE.BoxGeometry(.62,.10,.78),material('#5b6865',.2),x,groundY(x,z)+.19,z);tile.userData.modelClinicRoute=true;tile.rotation.y=Math.atan2(end.x-start.x,end.z-start.z);}start=end;}}
  const cats=centers.get(CAT_COURTYARD_ID),oldCats=state.buildings.findIndex(b=>b.id===CAT_HOUSE_ID);
  if(cats&&oldCats>=0){const origin=points[oldCats],nodes=[[origin.x,origin.z,.19],[cats.x-6.95,cats.z-6.8,.20],[cats.x-7.2,cats.z+3.93,.21],[cats.x-4.66,cats.z+6.6,.24],[cats.x+CAT_COURTYARD_ENTRY.x,cats.z+CAT_COURTYARD_ENTRY.z,.36]],paving=material('#76816a',.24);for(let i=1;i<nodes.length;i++){const [x0,z0,h0]=nodes[i-1],[x1,z1,h1]=nodes[i],n=Math.ceil(Math.hypot(x1-x0,z1-z0)/.60);for(let j=0;j<n;j++){const t=(j+.5)/n,x=THREE.MathUtils.lerp(x0,x1,t),z=THREE.MathUtils.lerp(z0,z1,t),tile=this.mesh(new THREE.BoxGeometry(.92,.085,.58),paving,x,groundY(x,z)+THREE.MathUtils.lerp(h0,h1,t),z);tile.rotation.y=Math.atan2(x1-x0,z1-z0);tile.userData.catCourtyardRoute=true;}}}
  const lab=centers.get(PROFESSIONS_ID),kiosk=centers.get(LOST_FOUND_ID),optic=centers.get(OPTICAT_ID),hall=centers.get(CROSSING_HALL_ID);
  if(lab&&optic){const nodes=[[lab.x-4.4,lab.z+5.5],[lab.x-6.1,lab.z+5.57],[optic.x+5.7,optic.z+5.51],[optic.x+3.55,optic.z+6.53],[optic.x+OPTICAT_ENTRY.x,optic.z+OPTICAT_ENTRY.z]];const path=material('#687d77',.24);for(let i=1;i<nodes.length;i++){const [x0,z0]=nodes[i-1],[x1,z1]=nodes[i],n=Math.ceil(Math.hypot(x1-x0,z1-z0)/.57);for(let j=0;j<n;j++){const t=(j+.5)/n,x=THREE.MathUtils.lerp(x0,x1,t),z=THREE.MathUtils.lerp(z0,z1,t),tile=this.mesh(new THREE.BoxGeometry(.92,.085,.56),path,x,groundY(x,z)+.22,z);tile.rotation.y=Math.atan2(x1-x0,z1-z0);tile.userData.opticatRoute=true;}}}
  const chain=centers.get(CHAIN_ID);
  if(chain&&optic){const nodes=[[optic.x+OPTICAT_ENTRY.x,optic.z+OPTICAT_ENTRY.z],[optic.x-5.13,optic.z+7.26],[optic.x-9.25,optic.z+6.25],[chain.x+CHAIN_ENTRY.x,chain.z+CHAIN_ENTRY.z]],paving=material('#8b7753',.31);for(let i=1;i<nodes.length;i++){const [x0,z0]=nodes[i-1], [x1,z1]=nodes[i],n=Math.ceil(Math.hypot(x1-x0,z1-z0)/.56),poses:RoutePose[]=[];for(let j=0;j<n;j++){const t=(j+.5)/n,x=THREE.MathUtils.lerp(x0,x1,t),z=THREE.MathUtils.lerp(z0,z1,t);poses.push([x,groundY(x,z)+.22,z,Math.atan2(z0-z1,x1-x0)]);}this.root.add(routeInstances([.52,.075,.91],paving,'chainCylinderRoute',poses));}}
  if(hall&&kiosk){const route=[[kiosk.x+LOST_FOUND_ENTRY.x,kiosk.z+LOST_FOUND_ENTRY.z,.68],[hall.x+5.7,hall.z+5.50,.23],[hall.x+2.45,hall.z+7.39,.24],[hall.x+CROSSING_HALL_ENTRY.x,hall.z+CROSSING_HALL_ENTRY.z,.39]],paving=material('#79695e',.24);for(let i=1;i<route.length;i++){const [x0,z0,h0]=route[i-1],[x1,z1,h1]=route[i],n=Math.ceil(Math.hypot(x1-x0,z1-z0)/.57),poses:RoutePose[]=[];for(let j=0;j<n;j++){const t=(j+.5)/n,x=THREE.MathUtils.lerp(x0,x1,t),z=THREE.MathUtils.lerp(z0,z1,t);poses.push([x,groundY(x,z)+THREE.MathUtils.lerp(h0,h1,t),z,Math.atan2(x1-x0,z1-z0)]);}this.root.add(routeInstances([.88,.085,.55],paving,'crossingHallRoute',poses));}}
  if(lab&&kiosk){
   let start=new THREE.Vector3(kiosk.x+LOST_FOUND_ENTRY.x,0,kiosk.z+LOST_FOUND_ENTRY.z);
   for(const [index,p] of PROFESSIONS_WALK.entries()){
    const end=new THREE.Vector3(lab.x+p.x,0,lab.z+p.z),n=Math.ceil(start.distanceTo(end)/.60);
    for(let j=0;j<=n;j++){
     const t=j/n,x=THREE.MathUtils.lerp(start.x,end.x,t),z=THREE.MathUtils.lerp(start.z,end.z,t),raise=index===0?.68-.19*t:index===PROFESSIONS_WALK.length-1?.49+.22*t:.49;
     const tile=this.mesh(new THREE.BoxGeometry(.78,.10,.70),material(j%4===0?'#a99675':'#617d75',.25),x,groundY(x,z)+raise,z);
     tile.rotation.y=Math.atan2(end.x-start.x,end.z-start.z);tile.userData.professionsRoute=true;
    }
    start=end;
   }
  }

 }
 pick(e:MouseEvent){const rect=this.canvas.getBoundingClientRect();this.pointer.set((e.clientX-rect.left)/rect.width*2-1,-(e.clientY-rect.top)/rect.height*2+1);this.raycaster.setFromCamera(this.pointer,this.camera);const found=this.raycaster.intersectObjects(this.hit,false).find(({object})=>(!object.userData.doorKey||object.userData.doorKey.visible)&&(!object.userData.workshopKey||new THREE.Vector3().setFromMatrixColumn(object.matrixWorld,2).dot(this.raycaster.ray.direction)<-.08));if(found){if(found.object.userData.experience===SIGNAL_ID&&new THREE.Vector3().setFromMatrixColumn(found.object.matrixWorld,1).dot(this.raycaster.ray.direction)>-.08)return;if(found.object.userData.experience){this.onExperience(found.object.userData.experience);return}if(found.object.userData.storyBloom)found.object.userData.storyBloom();this.selected=found.object;this.onSelect(found.object.userData.buildingId??found.object.userData.landmarkId)}else{this.selected=undefined;this.onSelect(undefined)}}
 focus(object:THREE.Object3D){const owner=object.userData.landmarkId?this.root.children.find(o=>o.userData.landmarkId===object.userData.landmarkId):object.userData.buildingId?this.root.children.find(o=>o.userData.buildingId===object.userData.buildingId):undefined,target=(object.userData.focusAnchor as THREE.Object3D|undefined)??owner??object;const bounds=new THREE.Box3();target.updateWorldMatrix(true,true);target.traverse(o=>{if(o instanceof THREE.Mesh&&!o.userData.beaconBeam&&!o.userData.noMerge){o.geometry.computeBoundingBox();if(o.geometry.boundingBox)bounds.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld));}});if(bounds.isEmpty())bounds.setFromObject(target);const size=bounds.getSize(new THREE.Vector3()),v=bounds.getCenter(new THREE.Vector3());
  // preserve the user's current viewing direction, keeping a useful minimum elevation for flat layouts
  const dir=this.camera.position.clone().sub(this.controls.target);if(dir.lengthSq()<1)dir.set(12,10,17);dir.normalize();
  const minY=Math.sin(.32);if(dir.y<minY){const k=Math.sqrt((1-minY*minY)/Math.max(1e-6,dir.x*dir.x+dir.z*dir.z));dir.x*=k;dir.z*=k;dir.y=minY}
  // exact frustum fit: every bounds corner must land inside the usable canvas area (viewport overlays eat into it)
  const rect=this.canvas.getBoundingClientRect(),tanV=Math.tan(this.camera.fov*Math.PI/360),usableV=Math.min(1,Math.max(.6,(rect.height-120)/Math.max(1,rect.height))),usableH=Math.min(1,Math.max(.85,(rect.width-16)/Math.max(1,rect.width)));
  const tanH=tanV*this.camera.aspect,fwd=dir.clone().negate(),right=new THREE.Vector3().crossVectors(fwd,new THREE.Vector3(0,1,0)).normalize(),upv=new THREE.Vector3().crossVectors(right,fwd),c=new THREE.Vector3();
  let dist=23.24*Math.max(1,size.y/10); // legacy comfortable distance for ordinary buildings
  for(let i=0;i<8;i++){c.set(i&1?bounds.max.x:bounds.min.x,i&2?bounds.max.y:bounds.min.y,i&4?bounds.max.z:bounds.min.z).sub(v);
    dist=Math.max(dist,Math.abs(c.dot(right))/(tanH*usableH)+c.dot(dir),Math.abs(c.dot(upv))/(tanV*usableV)+c.dot(dir))}
  dist=THREE.MathUtils.clamp(dist*1.08,this.controls.minDistance,this.controls.maxDistance);
  this.controls.target.copy(v);this.camera.position.copy(v.clone().add(dir.multiplyScalar(dist)))}
  focusGround(e:MouseEvent){if(!this.terrainMesh)return;const rect=this.canvas.getBoundingClientRect();this.pointer.set((e.clientX-rect.left)/rect.width*2-1,-(e.clientY-rect.top)/rect.height*2+1);this.raycaster.setFromCamera(this.pointer,this.camera);const hit=this.raycaster.intersectObject(this.terrainMesh,false)[0];if(!hit)return;const delta=hit.point.clone().sub(this.controls.target);this.controls.target.copy(hit.point);this.camera.position.add(delta)}
 frameProfessions(){
  const g=this.root.children.find(o=>o.userData.buildingId===PROFESSIONS_ID);if(!g)return false;
  const p=g.position,k=this.camera.aspect<.47?1.41:this.camera.aspect<.7?1.19:1;
  this.camera.position.set(p.x-4.5*k,p.y+8.0*k,p.z+20.6*k);this.controls.target.set(p.x-.12,p.y+1.65,p.z+.32);
  this.camera.lookAt(this.controls.target);this.camera.updateMatrixWorld();this.controls.update();this.lastInput=performance.now();return true;
 }
 frameLostFound(){const g=this.root.children.find(o=>o.userData.buildingId===LOST_FOUND_ID);if(!g)return false;const p=g.position,k=this.camera.aspect<.47?1.18:this.camera.aspect<.7?1.08:1;const angle=LOST_FOUND_YAW-.14;this.camera.position.set(p.x-Math.sin(angle)*17*k,p.y+7.5*k,p.z-Math.cos(angle)*17*k);this.controls.target.set(p.x,p.y+2.6,p.z);this.camera.lookAt(this.controls.target);this.camera.updateMatrixWorld();this.controls.update();this.lastInput=performance.now();return true;}
 frameModelClinic(){const g=this.root.children.find(o=>o.userData.buildingId===MODEL_CLINIC_ID);if(!g)return false;const p=g.position,k=this.camera.aspect<.47?1.15:this.camera.aspect<.7?1.07:1;const angle=MODEL_CLINIC_YAW-.12;this.camera.position.set(p.x-Math.sin(angle)*30*k,p.y+11*k,p.z-Math.cos(angle)*30*k);this.controls.target.set(p.x,p.y+6.1,p.z);this.camera.lookAt(this.controls.target);this.camera.updateMatrixWorld();this.controls.update();this.lastInput=performance.now();return true;}
 frameTimeCat(){const g=this.root.children.find(o=>o.userData.buildingId===TIME_CAT_ID);if(!g)return false;const p=g.position,k=this.camera.aspect<.47?1.15:this.camera.aspect<.7?1.07:1;const angle=TIME_CAT_YAW-.12;this.camera.position.set(p.x-Math.sin(angle)*30*k,p.y+12*k,p.z-Math.cos(angle)*30*k);this.controls.target.set(p.x,p.y+5.8,p.z);this.camera.lookAt(this.controls.target);this.camera.updateMatrixWorld();this.controls.update();this.lastInput=performance.now();return true;}
 frameWorkshop(){const g=this.root.children.find(o=>o.userData.buildingId===WORKSHOP_ID);if(!g)return false;const p=g.position,k=this.camera.aspect<.47?1.26:this.camera.aspect<.7?1.14:1;this.camera.position.set(p.x+12*k,p.y+17*k,p.z-26*k);this.controls.target.set(p.x,p.y+2.25,p.z-.2);this.camera.lookAt(this.controls.target);this.camera.updateMatrixWorld();this.controls.update();this.lastInput=performance.now();return true;}
 frameSignal(){const g=this.root.children.find(o=>o.userData.buildingId===SIGNAL_ID);if(!g)return false;const p=g.position,k=this.camera.aspect<.56?1.18:1;this.camera.position.set(p.x+21*k,p.y+19*k,p.z+12*k);this.controls.target.set(p.x+.5,p.y+3.9,p.z+1.20);this.camera.lookAt(this.controls.target);this.camera.updateMatrixWorld();this.controls.update();this.lastInput=performance.now();return true;}
 aimStation(i:number){const g=this.root.children.find(o=>o.userData.buildingId===SIGNAL_ID),dish=g?.userData.signalDish;if(!dish||!SPOTS[i])return;aimSignal(dish,SPOTS[i].aim);this.lastInput=performance.now();}
 frameCatHome(index:number){const g=this.root.children.find(o=>o.userData.buildingId===CAT_COURTYARD_ID);if(!g)return false;g.userData.catRoomSelect?.(index);const home=CAT_HOMES[index],p=g.position,scale=this.camera.aspect<.65?1.12:1;const tx=p.x+(home?.x??0),ty=p.y+(home?.y??4.4),tz=p.z+(home?.z??1.0);this.controls.target.set(tx,ty,tz);this.camera.position.set(tx+(home?0:.16),ty+(home?.z===.78?1.8:home?1.3:7),tz+(home?(index===1?13:10):30)*scale);this.controls.update();this.lastInput=performance.now();return true;}
 frameRug(){const g=this.root.children.find(o=>o.userData.buildingId===RUG_ID);if(!g)return false;const p=g.position;const tall=this.camera.aspect<.87,small=this.camera.aspect<.53,k=small?1.16:1;this.camera.position.set(p.x-(tall?15*k:13),p.y+(tall?23*k:17),p.z-(tall?25*k:17));this.controls.target.set(p.x-1.3,p.y+3.55,p.z);this.camera.lookAt(this.controls.target);this.camera.updateMatrixWorld();this.controls.update();this.lastInput=performance.now();return true;}
 frameHearth(){const g=this.root.children.find(o=>o.userData.buildingId===HEARTH_ID);if(!g)return false;const p=g.position;const k=this.camera.aspect<.48?1.23:this.camera.aspect<.66?1.13:1;this.camera.position.set(p.x-17*k,p.y+13*k,p.z-13*k);this.controls.target.set(p.x-2.8,p.y+2.45,p.z-.1);this.camera.lookAt(this.controls.target);this.camera.updateMatrixWorld();this.controls.update();this.lastInput=performance.now();return true;}
 focusDistrict(id:string){const obj=this.root.children.find(o=>o.userData.districtId===id&&o instanceof THREE.Group)||this.root.children.find(o=>o.userData.districtId===id);if(obj)this.focus(obj)}
 setHighlight(id?:string){this.highlight=id;this.applyHighlight()}
 setHiddenDistricts(ids:Set<string>){this.hiddenDistricts=new Set(ids);this.applyHighlight()}
 applyHighlight(){for(const o of this.root.children){const d=o.userData.districtId;o.visible=(!this.highlight||!d||d===this.highlight||o.userData.buildingId===undefined)&&(!o.userData.buildingId||!this.hiddenDistricts.has(d))}}
 setSolPhase(phase:number){this.setSolarTime(marsTime(Date.now(),phase*24))}
 setSolarTime(time:MarsTime){this.solPhase=time.lmst/24;this.solarElevation=time.elevation;this.solarDusk=time.dusk;const elevation=time.direction.up,day=smooth((elevation+.1)/.42),dusk=time.dusk;const sunDir=new THREE.Vector3(time.direction.east,elevation,-time.direction.north).normalize();this.sunlight.position.copy(sunDir).multiplyScalar(110);this.sunlight.target.position.set(0,0,0);this.sunlight.color.set(dusk>.3?'#b0bafa':'#ffe0b4');this.sunlight.intensity=.12+3.65*day;this.hemi.intensity=.26+2.05*day;this.hemi.color.set(dusk>.35?'#a9bbef':'#edddca');this.renderer.toneMappingExposure=1.7-.32*day;this.terrainMaterial.emissive.set('#793c2b');this.terrainMaterial.emissiveIntensity=.07+.1*day;this.scene.fog!.color.set(day>.35?'#986656':dusk>.35?'#555278':'#181c34');(this.scene.fog as THREE.FogExp2).density=.0055+(1-day)*.0015;this.skyMat.uniforms.uDay.value=day;this.skyMat.uniforms.uDusk.value=dusk;this.skyMat.uniforms.uSun.value.copy(sunDir);this.sunOrb.position.copy(sunDir).multiplyScalar(170);this.sunHalo.position.copy(this.sunOrb.position);this.sunOrb.visible=elevation>-.13;this.sunHalo.visible=elevation>-.18;((this.starfield.material) as THREE.PointsMaterial).opacity=.78*(1-day);for(const m of this.cityMaterials)m.emissiveIntensity=(m.userData.dayGlow??.12)+(1-day)*((m.userData.nightGlow??.74)-(m.userData.dayGlow??.12));this.cityLights.forEach((light,i)=>{light.intensity=this.quality==='LOW'?0:light.userData.dayIntensity!==undefined?light.userData.dayIntensity*day+light.userData.nightIntensity*(1-day):(1-day)*(i===0?9:4.3)});this.onPhase(this.solPhase)}
 setQuality(q:Quality){if(this.quality===q)return;this.quality=q;this.renderer.shadowMap.enabled=q!=='LOW';this.resize()}

 private lampPool:THREE.PointLight[]=[];private lampAssign:THREE.PointLight[]=[];private lampClock=0;private hiddenByUnderground=false;
 /** Fixed pool of real lamps that follow the nearest glowing buildings; the rest are virtual (no shader cost). */
 lampUpdate(dt:number){const K=this.quality==='LOW'?0:innerWidth<800?3:6;
  while(this.lampPool.length<K){const p=new THREE.PointLight('#ffffff',0,16,2);this.scene.add(p);this.lampPool.push(p)}
  while(this.lampPool.length>K){this.scene.remove(this.lampPool.pop()!)}
  this.lampClock-=dt;
  if(this.lampClock<=0){this.lampClock=.3;const under=false;const tg=this.controls.target;
   this.lampAssign=under?[]:this.cityLights.filter(l=>l.intensity>.01).sort((a,b)=>a.position.distanceToSquared(tg)-b.position.distanceToSquared(tg)).slice(0,K);
   if(under!==this.hiddenByUnderground){this.hiddenByUnderground=under;for(const o of this.root.children)if(o.userData.buildingId)o.visible=!under;for(const p of this.lampPool)p.visible=!under}}
  this.lampPool.forEach((p,i)=>{const v=this.lampAssign[i];if(!v){p.intensity=0;return}p.position.copy(v.position);p.color.copy(v.color);p.intensity=v.intensity;p.distance=v.distance;p.decay=v.decay})}
 raf=0;setPaused(p:boolean){if(p){this.running=false;cancelAnimationFrame(this.raf);return}if(this.running)return;this.running=true;this.clock.getDelta();this.animate()}
 private lodList:THREE.Mesh[]|null=null;private lodFar=false;private lodTick=0;private lodOn=!/[?&]nolod/.test(location.search);private tapGesture=new TapGesture();public culledMicro=0;public fixedLook=false;private cameraMotionAt=0;private lastInput=performance.now();private lastShadow=0;private frameNo=0;public perf={frames:0,rendered:0,shadowUpdates:0};private merged=false;private stable=0;private lastN=-1;private animate=()=>{if(!this.running)return;this.raf=requestAnimationFrame(this.animate);if(this.liveRealism&&!this.merged){const n=this.root.children.length;if(n===this.lastN)this.stable++;else{this.lastN=n;this.stable=0}if(this.stable>=12){this.merged=true;this.mergeCity()}}const dt=this.clock.getDelta(),t=this.clock.elapsedTime;this.lampUpdate(dt);this.sky.position.copy(this.camera.position);this.starfield.position.copy(this.camera.position);this.sunOrb.position.copy(this.camera.position).add(this.sunlight.position.clone().normalize().multiplyScalar(170));this.sunHalo.position.copy(this.sunOrb.position);if(this.controls.enabled)this.controls.update();for(const updateDetails of this.sceneDetails)updateDetails();if(!this.reduced)for(const o of this.animated){if(o.userData.dreamTick){o.userData.dreamTick(t)}else if(o.userData.dreamPart){}else if(o.userData.openingScreen){o.position.x=o.userData.originX+o.userData.side*(.15+.3*(1+Math.sin(t*.45)));}else if(o.userData.foundingSign){const sign=o as THREE.Sprite;const index=0;(sign.material as THREE.SpriteMaterial).map=o.userData.signMaps[index];sign.position.y=2.55+Math.sin(t*.5)*.12;}else if(o.userData.catalogRail){const a=t*.22+o.userData.phase;o.position.set(Math.cos(a)*o.userData.radius,o.userData.height+Math.sin(a)*.7,Math.sin(a)*o.userData.radius*.7);o.rotation.y=-a;}else if(o.userData.route){const a=t*.13+o.userData.phase;o.position.set(Math.cos(a)*o.userData.radius,.55,Math.sin(a)*o.userData.radius);o.rotation.y=-a;}else if(o.userData.stepPanel){const s=(t*.5)%4,m=(o as THREE.Mesh).material as THREE.MeshStandardMaterial;m.emissiveIntensity=s>=o.userData.stepPanel?.85:.12+.08*Math.max(0,1-Math.abs(s-o.userData.stepPanel+1));}else if(o.userData.pulse){o.scale.setScalar(1+Math.sin(t*.8)*.045);o.rotation.y+=dt*.06;}else if(o.userData.spin)o.rotation.y+=dt*.08;else if(o.userData.float)o.position.y=o.userData.originY+Math.sin(t*1.25+o.userData.phase)*.18;else o.rotation.z+=dt*.16}if(this.lodOn&&this.merged&&(this.lodTick=(this.lodTick||0)+1)%6===0){const d=this.camera.position.distanceTo(this.controls.target),far=this.lodFar?d>62:d>70;if(far!==this.lodFar){this.lodFar=far;if(!this.lodList){this.lodList=[];this.root.updateMatrixWorld(true);this.root.traverse(o=>{if(!(o instanceof THREE.Mesh)||o instanceof THREE.InstancedMesh||this.animated.includes(o)||this.hit.includes(o)||Array.isArray(o.material))return;if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();if(o.geometry.boundingSphere!.radius*o.matrixWorld.getMaxScaleOnAxis()<.6)this.lodList!.push(o)})}for(const o of this.lodList)o.visible=!far;for(const o of this.root.children)if(o.userData.localRouteBatch)o.visible=!far;this.renderer.shadowMap.needsUpdate=true}}this.frameNo++;const nowMs=performance.now();this.perf.frames++;const moving=this.tapGesture.active||nowMs-this.cameraMotionAt<100||nowMs-this.lastInput<2000;if(!/noperf/.test(location.search)){if(!moving&&(this.frameNo%3))return;if(nowMs-this.lastShadow>250){this.renderer.shadowMap.needsUpdate=true;this.lastShadow=nowMs;this.perf.shadowUpdates++}}else this.renderer.shadowMap.autoUpdate=true;this.perf.rendered++;this.renderer.render(this.scene,this.camera)}
 dispose(){this.running=false;this.controls.dispose();this.renderer.dispose()}
}
const qualityShadow=(q:Quality)=>q!=='LOW';
/** Parts smaller than this (world units) are skipped on mobile LOW: at phone size they cover well under a pixel. */
const MICRO_DETAIL_RADIUS=.035;

// Backup Vault (ארכיון הגיבויים), hex q=-1 r=7 (own plot, office claim #453), Alon's daily build of 26.10.2026: a squat amber-copper vault for
// the day's backup work - a nightly backup, an archive where the newest version stays in front and older ones move
// behind it, a restore test that passed, and a lock on the roof. Alon built the surface; the room below is Noa's to
// build if she wants it: the reserved shaft point on the pad is sealed with a hatch, not cut, until then.
// Local frame: origin = plot centre, y=0 = the group's ground. The vault door faces +z, toward the street.
export const BACKUP_VAULT_ID='b-backup-vault-20261026';
export const BACKUP_VAULT_SHAFT_POINT=Object.freeze({x:-5,z:-3.2});
export const BACKUP_VAULT=Object.freeze({pad:{radius:8.3,top:.35},plinth:{radius:4.7,height:.6},drum:{radius:3.6,height:5.2},dome:{rise:1},lock:{top:8.75}});
type VaultPart=(g:THREE.BufferGeometry,m:THREE.Material,x?:number,y?:number,z?:number)=>THREE.Mesh;
export function backupVault(part:VaultPart,g:THREE.Group,_w:World){
 const mat=(color:string,kind:'stone'|'metal'='stone',metal=.06,rough=.75)=>{const s=detailedSurface(kind);return new THREE.MeshStandardMaterial({color,map:s.color,normalMap:s.normal,roughnessMap:s.rough,normalScale:new THREE.Vector2(.12,.12),roughness:rough,metalness:metal});};
 const stone=mat('#c7ab86'),dark=mat('#2f2d2f'),copper=mat('#d08a4c','metal',.6,.38),brass=mat('#d9a35a','metal',.7,.3),patina=mat('#8a5a3a','metal',.55,.5);
 const glass=new THREE.MeshPhysicalMaterial({color:'#d3e6dd',transparent:true,opacity:.2,roughness:.1,side:THREE.DoubleSide,depthWrite:false});
 const glow=new THREE.MeshBasicMaterial({color:'#fff1d2'}),amber=new THREE.MeshBasicMaterial({color:'#ffad4d'}),ok=new THREE.MeshBasicMaterial({color:'#7dffa8'}),leaf=new THREE.MeshStandardMaterial({color:'#5f8f4e',roughness:.8});
 const box=(a:number,b:number,c:number,x:number,y:number,z:number,m:THREE.Material=stone)=>part(new THREE.BoxGeometry(a,b,c),m,x,y,z);
 const cyl=(rt:number,rb:number,h:number,seg:number,m:THREE.Material,x:number,y:number,z:number)=>part(new THREE.CylinderGeometry(rt,rb,h,seg),m,x,y,z);
 const {pad,plinth,drum,dome}=BACKUP_VAULT,P0=pad.top,D0=P0+plinth.height,D1=D0+drum.height;
 // Hex pad shared by every bespoke building of the colony, with the reserved shaft point sealed by a copper hatch.
 part(new THREE.CylinderGeometry(pad.radius,pad.radius+.2,.3,6),stone,0,.2,0);
 cyl(1.25,1.25,.06,24,dark,BACKUP_VAULT_SHAFT_POINT.x,P0+.03,BACKUP_VAULT_SHAFT_POINT.z);
 const hatch=part(new THREE.TorusGeometry(1.25,.07,8,24),copper,BACKUP_VAULT_SHAFT_POINT.x,P0+.07,BACKUP_VAULT_SHAFT_POINT.z);hatch.rotation.x=Math.PI/2;
 // Plinth: a low stone hexagon; the vault sits on it at the same base height as the neighbouring houses.
 part(new THREE.CylinderGeometry(plinth.radius,plinth.radius+.15,plinth.height,6),stone,0,P0+plinth.height/2,0);
 // The vault drum: one squat amber-copper cylinder, cladding seams every 1.3 and riveted vertical straps (visible joints, not just a tint).
 cyl(drum.radius,drum.radius,drum.height,32,copper,0,D0+drum.height/2,0);
 for(let k=1;k<4;k++){const s=part(new THREE.TorusGeometry(drum.radius+.02,.05,6,40),patina,0,D0+k*1.3,0);s.rotation.x=Math.PI/2;}
 for(let k=0;k<12;k++){const a=k*Math.PI/6;if(Math.abs(Math.sin(a)-1)<.3)continue;const x=Math.cos(a)*(drum.radius+.04),z=Math.sin(a)*(drum.radius+.04);const strap=box(.16,drum.height,.08,x,D0+drum.height/2,z,patina);strap.rotation.y=-a+Math.PI/2;
  for(let r=0;r<5;r++)part(new THREE.SphereGeometry(.05,8,6),brass,x*1.012,D0+.5+r*1.05,z*1.012);}
 // Warm slit windows between the straps: the vault is staffed.
 for(const a of [Math.PI*.95,Math.PI*1.25,Math.PI*1.75,Math.PI*.05]){const x=Math.cos(a)*(drum.radius+.03),z=Math.sin(a)*(drum.radius+.03);const s=box(.5,1.5,.05,x,D0+3.4,z,glow);s.rotation.y=-a+Math.PI/2;}
 // Roof: a shallow copper dome and a brass rim.
 const cap=new THREE.SphereGeometry(drum.radius,32,8,0,Math.PI*2,0,Math.PI/2);cap.scale(1,dome.rise/drum.radius,1);part(cap,copper,0,D1,0);
 const rim=part(new THREE.TorusGeometry(drum.radius+.05,.09,8,40),brass,0,D1,0);rim.rotation.x=Math.PI/2;
 // The lock emblem on the roof: a brass padlock body with a keyhole, its shackle closed. The amber point on top is Alon's roof signature.
 const LY=D1+dome.rise-.05;box(1.3,1,.5,0,LY+.5,0,brass);box(.15,.38,.05,0,LY+.42,.26,dark);part(new THREE.SphereGeometry(.11,10,8),dark,0,LY+.62,.26);
 part(new THREE.TorusGeometry(.42,.1,8,20,Math.PI),patina,0,LY+1,0);
 part(new THREE.SphereGeometry(.12,12,10),amber,0,BACKUP_VAULT.lock.top-.12,0);
 // The round vault door: a stone portal projecting from the drum toward the street, a thick brass disc with six locking bolts and a wheel handle.
 const FZ=drum.radius+.35,DY=D0+2.15;
 box(4.4,4.5,1.1,0,D0+2.25,drum.radius-.15,stone);box(4.6,.2,1.2,0,D0+4.6,drum.radius-.15,copper);
 const door=part(new THREE.CylinderGeometry(1.7,1.7,.36,40),brass,0,DY,FZ+.05);door.rotation.x=Math.PI/2;
 for(const r of [1.35,.95]){const t=part(new THREE.TorusGeometry(r,.045,6,40),patina,0,DY,FZ+.25);}
 for(let k=0;k<6;k++){const a=k*Math.PI/3,b=part(new THREE.CylinderGeometry(.11,.11,.5,10),patina,Math.cos(a)*1.55,DY+Math.sin(a)*1.55,FZ+.15);b.rotation.x=Math.PI/2;}
 part(new THREE.TorusGeometry(.5,.06,8,24),dark,0,DY,FZ+.42);
 for(let k=0;k<3;k++){const s=box(1,.07,.07,0,DY,FZ+.42,dark);s.rotation.z=k*Math.PI/3;}
 part(new THREE.SphereGeometry(.12,10,8),brass,0,DY,FZ+.46);
 // Entrance strip in amber under the door (Alon's builder signature) and a green lamp beside it: the restore test passed.
 box(3.2,.08,.08,0,D0+.25,FZ+.3,amber);
 part(new THREE.SphereGeometry(.13,12,10),ok,1.9,DY+1.2,FZ+.25);box(.36,.36,.12,1.9,DY+1.2,FZ+.18,dark);
 // Name strip: a physical bronze-framed plate fixed to the portal above the door, never floating.
 box(3.4,.55,.1,0,D0+4.15,FZ+.2,dark);box(3.56,.05,.12,0,D0+4.45,FZ+.2,brass);box(3.56,.05,.12,0,D0+3.85,FZ+.2,brass);
 const t=new Text();t.text='ארכיון הגיבויים';t.direction='rtl';t.font=import.meta.env.BASE_URL+'fonts/sign-hebrew.ttf';t.fontSize=.3;t.anchorX='center';t.anchorY='middle';t.color='#ffd899';t.position.set(0,D0+4.15,FZ+.27);t.userData.noMerge=true;g.add(t);t.sync();
 // Steps from the door down to the pad.
 box(2.6,.2,.8,0,P0+.5,FZ+.75,stone);box(2.2,.2,.7,0,P0+.25,FZ+1.4,stone);
 // Archive drums: six horizontal data drums in a copper rack on the east side, one per night; the newest sits at the front, lit.
 const RX=drum.radius+1.6,RZ=.4;
 for(const z of [RZ-1.05,RZ+1.05])for(const y of [P0+.05,P0+2.45])box(.12,.12,.12,RX,y,z,copper);
 for(const dx of [-.75,.75])for(const z of [RZ-1.05,RZ+1.05])box(.12,2.5,.12,RX+dx,P0+1.25,z,copper);
 for(let i=0;i<6;i++){const col=i%2,row=Math.floor(i/2),x=RX+(col?.38:-.38),y=P0+.5+row*.78,dr=part(new THREE.CylinderGeometry(.33,.33,1.9,20),i===0?brass:patina,x,y,RZ);dr.rotation.x=Math.PI/2;
  part(new THREE.SphereGeometry(.06,8,6),i===0?amber:glow,x,y,RZ+.98);}
 // The archive annex on the west side: five shelf slots; the newest version stays in front and lit, older ones step back into the archive.
 const AX=-(drum.radius+1.2);box(1.4,2.2,3,AX,P0+1.1,.6,stone);box(1.5,.12,3.1,AX,P0+2.26,.6,copper);
 for(let i=0;i<5;i++){const z=1.7-i*.55;box(.08,1.5,.42,AX-.72+(i===0?-.06:i*.03),P0+1.15,z,i===0?brass:dark);if(i===0)box(.04,.08,.3,AX-.84,P0+1.95,z,amber);}
 // A small geodesic glass dome behind the vault (Mars rule: anything green lives under a hex-panelled geodesic dome):
 // the only plants on the plot live under its shared glazing.
 const GZ=-(drum.radius+1.75);
 geodesicDome(part,1.5,0,P0,GZ,glass,brass);
 cyl(1.5,1.55,.12,24,dark,0,P0+.06,GZ);
 for(let i=0;i<5;i++){const a=i*Math.PI*2/5;part(new THREE.SphereGeometry(.24+(i%2)*.06,10,8),leaf,Math.cos(a)*.7,P0+.32,GZ+Math.sin(a)*.7);}
}

// Geodesic glass dome: a subdivided icosahedron cut to its upper half, with the frame drawn on the dual edges so the
// glazing reads as hexagonal (and five pentagonal) panels - the dome type every Mars plant lives under.
type DomePart=(g:THREE.BufferGeometry,m:THREE.Material,x?:number,y?:number,z?:number)=>THREE.Mesh;
export function geodesicDome(part:DomePart,radius:number,x:number,y:number,z:number,glass:THREE.Material,frame:THREE.Material){
 const ico=new THREE.IcosahedronGeometry(radius,2),pos=ico.getAttribute('position'),n=pos.count/3;
 const key=(v:THREE.Vector3)=>v.toArray().map(c=>Math.round(c*1e4)).join(',');
 const faces:{c:THREE.Vector3;k:string[]}[]=[];
 for(let f=0;f<n;f++){const vs=[0,1,2].map(i=>new THREE.Vector3().fromBufferAttribute(pos,f*3+i));faces.push({c:vs[0].clone().add(vs[1]).add(vs[2]).normalize().multiplyScalar(radius),k:vs.map(key)});}
 const shell=new THREE.SphereGeometry(radius*.995,32,12,0,Math.PI*2,0,Math.PI/2);part(shell,glass,x,y,z);
 const byEdge=new Map<string,number[]>();
 faces.forEach((f,i)=>{for(let e=0;e<3;e++){const a=f.k[e],b=f.k[(e+1)%3],k=a<b?a+'|'+b:b+'|'+a;(byEdge.get(k)??byEdge.set(k,[]).get(k)!).push(i);}});
 const up=new THREE.Vector3(0,1,0);
 for(const [i,j] of byEdge.values()){const a=faces[i].c,b=faces[j].c;if(a.y<-.02||b.y<-.02)continue;const len=a.distanceTo(b),mid=a.clone().add(b).multiplyScalar(.5);
  const strut=part(new THREE.CylinderGeometry(.025,.025,len,5),frame,x+mid.x,y+Math.max(mid.y,0),z+mid.z);strut.quaternion.setFromUnitVectors(up,b.clone().sub(a).normalize());}
 const base=part(new THREE.TorusGeometry(radius,.05,6,40),frame,x,y+.02,z);base.rotation.x=Math.PI/2;
}

// Version Atlas (אטלס הגרסאות): an abstract map of apps and their versions. An amber-copper hexagonal tower on plot
// q=0 r=-4. On the roof, six app pedestals (one per app family) each send a lit "version line" to the central mast; the
// beads on each line are its versions, and the amber beacon on the mast is the builder's roof signature.
// A glass lift stands on the shaft point (pad local x=0 z=-5.4): the pad is open there, the lift runs down to the map room
// below (atlasRoom, wired in review-underground.ts as the 'atlas' room) and joins the tower through two enclosed glass
// bridges, so nobody steps outside.
// The loose natural stones that the terrain scatters on this hex are cleared in terrain() (radius 10 around the plot centre).
// Local frame: origin = plot centre, y=0 = the group's ground. The door faces +z.
export const VERSION_ATLAS_ID='b-version-atlas-20261027';
export const VERSION_ATLAS_PLOT=Object.freeze({q:0,r:-4});
export const VERSION_ATLAS_SHAFT_POINT=Object.freeze({x:0,z:-5.4});
export const VERSION_ATLAS=Object.freeze({pad:{radius:8.3,top:.35},plinth:{radius:4.6,height:.6},body:{radius:3.4,height:6},roof:{slab:.3},mast:{top:9.6},beacon:{y:9.85,r:.3},apps:6,lift:{radius:1.1,top:7.7,well:1.05},room:{fy:-8.6}});
type AtlasPart=(g:THREE.BufferGeometry,m:THREE.Material,x?:number,y?:number,z?:number)=>THREE.Mesh;
export function versionAtlas(part:AtlasPart,g:THREE.Group,_w:World){
 const mat=(color:string,kind:'stone'|'metal'='stone',metal=.06,rough=.75)=>{const s=detailedSurface(kind);return new THREE.MeshStandardMaterial({color,map:s.color,normalMap:s.normal,roughnessMap:s.rough,normalScale:new THREE.Vector2(.12,.12),roughness:rough,metalness:metal});};
 const stone=mat('#c7ab86'),dark=mat('#2f2d2f'),copper=mat('#d08a4c','metal',.6,.38),brass=mat('#d9a35a','metal',.7,.3),patina=mat('#8a5a3a','metal',.55,.5);
 const glass=new THREE.MeshPhysicalMaterial({color:'#d3e6dd',transparent:true,opacity:.22,roughness:.1,side:THREE.DoubleSide,depthWrite:false});
 const glow=new THREE.MeshBasicMaterial({color:'#fff1d2'}),amber=new THREE.MeshBasicMaterial({color:'#ffad4d'}),line=new THREE.MeshBasicMaterial({color:'#ffc477'});
 const screens=['#ffd08a','#ffb36b','#f6c38f','#ffd9a8','#f0a35e','#ffe0b0'].map(c=>new THREE.MeshBasicMaterial({color:c}));
 const box=(a:number,b:number,c:number,x:number,y:number,z:number,m:THREE.Material=stone)=>part(new THREE.BoxGeometry(a,b,c),m,x,y,z);
 const rod=(a:THREE.Vector3,b:THREE.Vector3,r:number,m:THREE.Material)=>{const d=b.clone().sub(a),o=part(new THREE.CylinderGeometry(r,r,d.length(),8),m,...a.clone().add(b).multiplyScalar(.5).toArray() as [number,number,number]);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize());return o;};
 const {pad,plinth,body,roof,mast,beacon,lift}=VERSION_ATLAS,P0=pad.top,B0=P0+plinth.height,B1=B0+body.height,R1=B1+roof.slab,ap=body.radius*Math.cos(Math.PI/6);
 const S=VERSION_ATLAS_SHAFT_POINT;
 // Shared hex pad, the same stone and size as the other bespoke houses, with a real round opening (the lift well) at the
 // shaft point, so the lift goes through the pad into the terrain opening and down to the map room. A copper rim edges it.
 const padShape=new THREE.Shape();for(let k=0;k<6;k++){const a=k*Math.PI/3,px=Math.sin(a)*pad.radius,py=-Math.cos(a)*pad.radius;k?padShape.lineTo(px,py):padShape.moveTo(px,py);}padShape.closePath();
 const well=new THREE.Path();well.absarc(S.x,-S.z,lift.well,0,Math.PI*2,true);padShape.holes.push(well);
 const padGeo=new THREE.ExtrudeGeometry(padShape,{depth:.3,bevelEnabled:false,curveSegments:24});padGeo.rotateX(-Math.PI/2);
 const padMesh=part(padGeo,stone,0,P0-.3,0);padMesh.userData.atlasPad=true;
 const rimRing=part(new THREE.TorusGeometry(lift.well+.08,.07,8,24),copper,S.x,P0+.03,S.z);rimRing.rotation.x=Math.PI/2;
 // Plinth and body: a low stone hexagon, then a hexagonal amber-copper tower turned so one face looks at the street (+z).
 // Base height is the vault's (pad .35 + plinth .6), so the Atlas stands level with the neighbouring houses.
 const pl=part(new THREE.CylinderGeometry(plinth.radius,plinth.radius+.15,plinth.height,6),stone,0,P0+plinth.height/2,0);pl.rotation.y=Math.PI/6;
 const tw=part(new THREE.CylinderGeometry(body.radius*.96,body.radius,body.height,6),copper,0,B0+body.height/2,0);tw.rotation.y=Math.PI/6;
 // Cladding joints: a patina band every 1.5 and a brass strap on every corner, so the plates read as built, not tinted.
 for(let k=1;k<4;k++){const r=body.radius*(1-.04*k*1.5/body.height)+.03,s=part(new THREE.CylinderGeometry(r,r,.09,6),patina,0,B0+k*1.5,0);s.rotation.y=Math.PI/6;}
 for(let k=0;k<6;k++){const a=Math.PI/6+k*Math.PI/3,x=Math.sin(a)*(body.radius-.05),z=Math.cos(a)*(body.radius-.05);box(.14,body.height,.14,x,B0+body.height/2,z,brass);}
 // Warm windows: two tall slits on each face except the door face and the lift face; the Atlas is staffed.
 for(let k=0;k<6;k++){const a=k*Math.PI/3;if(k===0||k===3)continue;for(const off of [-.7,.7]){const nx=Math.sin(a),nz=Math.cos(a),tx=Math.cos(a),tz=-Math.sin(a),x=nx*(ap+.04)+tx*off,z=nz*(ap+.04)+tz*off;const s=box(.42,2.2,.05,x,B0+3.4,z,glow);s.rotation.y=a;}}
 // Door on the street face with the builder's amber entrance light strip above it (colour signature).
 box(1.5,2.4,.12,0,B0+1.2,ap+.03,dark);box(1.7,.12,.14,0,B0+2.5,ap+.05,brass);box(1.4,.14,.1,0,B0+2.75,ap+.08,amber);
 // Sign over the door: the building's name on a copper plate, lit from inside.
 const cv=typeof document!=='undefined'?document.createElement('canvas'):null;
 if(cv){cv.width=512;cv.height=128;const x=cv.getContext('2d')!;x.fillStyle='#2a1a10';x.fillRect(0,0,512,128);x.strokeStyle='#d9a35a';x.lineWidth=8;x.strokeRect(4,4,504,120);x.fillStyle='#ffd9a8';x.font='bold 64px Heebo, Arial, sans-serif';x.textAlign='center';x.textBaseline='middle';x.direction='rtl';x.fillText('אטלס הגרסאות',256,66,480);
  const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;const sign=part(new THREE.PlaneGeometry(2.4,.6),new THREE.MeshBasicMaterial({map:tex}),0,B0+3.35,ap+.1);sign.userData.noMerge=true;}
 // Roof slab with a brass rim.
 const rs=part(new THREE.CylinderGeometry(body.radius*.96+.25,body.radius*.96+.25,roof.slab,6),copper,0,B1+roof.slab/2,0);rs.rotation.y=Math.PI/6;
 const rim=part(new THREE.CylinderGeometry(body.radius*.96+.3,body.radius*.96+.3,.08,6),brass,0,R1,0);rim.rotation.y=Math.PI/6;
 // Central mast and the amber beacon: every version line ends here.
 part(new THREE.CylinderGeometry(.16,.24,mast.top-R1,10),brass,0,R1+(mast.top-R1)/2,0);
 part(new THREE.CylinderGeometry(.42,.42,.12,16),copper,0,R1+1.55,0);
 part(new THREE.SphereGeometry(beacon.r,16,12),amber,0,beacon.y,0);part(new THREE.SphereGeometry(beacon.r*.5,10,8),glow,0,beacon.y,0);
 // Six app pedestals on the roof, one per app family; each holds a lit screen facing out and sends a version line to the mast.
 // The beads on a line are that app's versions (3 to 5), from the screen (oldest) to the mast (newest).
 const hub=new THREE.Vector3(0,R1+1.6,0);
 for(let k=0;k<VERSION_ATLAS.apps;k++){const a=Math.PI/6+k*Math.PI/3,r=2.25,x=Math.sin(a)*r,z=Math.cos(a)*r;
  part(new THREE.CylinderGeometry(.22,.28,.5,8),copper,x,R1+.25,z);
  const sc=box(.72,.5,.08,x,R1+.78,z,screens[k]);sc.rotation.y=a;const fr=box(.82,.6,.05,x-Math.sin(a)*.05,R1+.78,z-Math.cos(a)*.05,dark);fr.rotation.y=a;
  const from=new THREE.Vector3(x*.9,R1+.95,z*.9);rod(from,hub,.035,line);
  const beads=3+(k%3);for(let j=1;j<=beads;j++){const t=j/(beads+1),p=from.clone().lerp(hub,t);part(new THREE.SphereGeometry(.07+.02*t,8,6),j===beads?amber:glow,p.x,p.y,p.z);}}
 // Glass lift on the shaft point: a glass tube in a copper frame over the open well, the cab parked at the top landing.
 // The underground part of the shaft (glass walls, platform, posts) is drawn by the room wiring, so the two meet at the well.
 const LH=lift.top-P0;part(new THREE.CylinderGeometry(lift.radius,lift.radius,LH,20,1,true),glass,S.x,P0+LH/2,S.z);
 for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4;box(.1,LH,.1,S.x+Math.cos(a)*lift.radius,P0+LH/2,S.z+Math.sin(a)*lift.radius,copper);}
 part(new THREE.CylinderGeometry(lift.radius+.08,lift.radius+.08,.16,20),copper,S.x,lift.top,S.z);
 box(1.1,1.7,1.1,S.x,B1-.9,S.z,patina);box(.9,1.3,.05,S.x,B1-.9,S.z+.56,glow);
 // Two enclosed glass bridges on the lift face (-z): one at the ground floor, one at the top floor. Nobody goes outside.
 const z0=-ap,z1=S.z+lift.radius*.6,bz=(z0+z1)/2,bl=z0-z1;
 for(const[y,h] of [[B0+1.1,2.2],[B1-.9,1.9]] as const){box(1.3,h,bl,0,y,bz,glass);box(1.4,.1,bl,0,y-h/2,bz,copper);box(1.4,.1,bl,0,y+h/2,bz,copper);}
 return g;
}
// Atlas map room, below the Version Atlas (theme 'atlas' in review-underground.ts, hex q=0 r=-4, floor -8.6). The lift lands
// at local (0,-5.4) under the tower's glass lift; the door at 180 opens a level passage west to the neighbouring room.
// A hexagonal map table repeats the roof: six lit app tiles, a version line from each to the amber centre, beads = versions.
// The table stands off the door-to-lift route, so the walk from the passage to the lift stays clear.
export const ATLAS_TABLE=Object.freeze({x:1.7,z:1.5,radius:1.35,height:.85});
export function atlasRoom(root:THREE.Group,cx:number,fy:number,cz:number){
 const mat=(c:string,metal=0,rough=.75)=>new THREE.MeshStandardMaterial({color:c,roughness:rough,metalness:metal});
 const copper=mat('#d08a4c',.6,.38),brass=mat('#d9a35a',.7,.3),dark=mat('#2f2d2f',.1,.6);
 const amber=new THREE.MeshBasicMaterial({color:'#ffad4d'}),glow=new THREE.MeshBasicMaterial({color:'#fff1d2'}),line=new THREE.MeshBasicMaterial({color:'#ffc477'});
 const tiles=['#ffd08a','#ffb36b','#f6c38f','#ffd9a8','#f0a35e','#ffe0b0'].map(c=>new THREE.MeshBasicMaterial({color:c}));
 const add=(g:THREE.BufferGeometry,m:THREE.Material,x:number,y:number,z:number)=>{const o=new THREE.Mesh(g,m);o.position.set(cx+x,fy+y,cz+z);root.add(o);return o;};
 const T=ATLAS_TABLE,top=T.height;
 const base=add(new THREE.CylinderGeometry(T.radius*.82,T.radius*.9,top-.08,6),copper,T.x,(top-.08)/2,T.z);base.rotation.y=Math.PI/6;
 const slab=add(new THREE.CylinderGeometry(T.radius,T.radius,.08,6),dark,T.x,top-.04,T.z);slab.rotation.y=Math.PI/6;
 const rim=add(new THREE.CylinderGeometry(T.radius+.05,T.radius+.05,.05,6),brass,T.x,top-.1,T.z);rim.rotation.y=Math.PI/6;
 add(new THREE.CylinderGeometry(.12,.16,.32,10),brass,T.x,top+.16,T.z);add(new THREE.SphereGeometry(.13,14,10),amber,T.x,top+.38,T.z);
 const hub=new THREE.Vector3(T.x,top+.36,T.z);
 for(let k=0;k<6;k++){const a=Math.PI/6+k*Math.PI/3,x=T.x+Math.sin(a)*.9,z=T.z+Math.cos(a)*.9;
  const tile=add(new THREE.CylinderGeometry(.2,.2,.04,6),tiles[k],x,top+.02,z);tile.rotation.y=Math.PI/6;
  const from=new THREE.Vector3(x,top+.08,z),d=hub.clone().sub(from);const rod=add(new THREE.CylinderGeometry(.018,.018,d.length(),6),line,(from.x+hub.x)/2,(from.y+hub.y)/2,(from.z+hub.z)/2);rod.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());
  const beads=3+(k%3);for(let j=1;j<=beads;j++){const t=j/(beads+1),p=from.clone().lerp(hub,t);add(new THREE.SphereGeometry(.04+.012*t,8,6),j===beads?amber:glow,p.x,p.y,p.z);}}
 // A copper lamp ring hangs over the table; a low bench faces it from the lift side.
 const ring=add(new THREE.TorusGeometry(.75,.04,8,6),copper,T.x,3.25,T.z);ring.rotation.x=Math.PI/2;add(new THREE.SphereGeometry(.18,12,10),glow,T.x,3.1,T.z);
 add(new THREE.CylinderGeometry(.015,.015,.7,6),brass,T.x,3.6,T.z);
 add(new THREE.BoxGeometry(1.6,.42,.45),copper,T.x,.21,T.z-2.1);
 const lamp=new THREE.PointLight('#ffc98a',10,7,2);lamp.position.set(cx+T.x,fy+2.6,cz+T.z);root.add(lamp);
}
// Galileo Ramp Observatory (מצפה המדרון): a small physics observatory for the day two hands-on physics labs went public
// (what falls faster, and Galileo's inclined plane). Plot q=1 r=-4, east of the Version Atlas.
// An amber-copper drum with a copper dome and a telescope, on the same pad and base height as the neighbouring houses.
// East of the drum stands Galileo's inclined plane: a long bronze ramp with a groove, a ball parked at the top and five small
// bells hung over the groove at 1, 4, 9, 16 and 25 parts of its length, so a rolling ball rings them at equal time steps.
// West of the drum, a slim leaning drop tower holds two balls of different size at the same height: they land together.
// A glass lift on the shaft point (pad local x=0 z=-5.4) runs down to the lab room below (rampRoom, theme 'ramp' in
// review-underground.ts) and joins the drum through two enclosed glass bridges, so nobody steps outside.
// The loose natural stones on this hex are cleared in terrain() (radius 10 around the plot centre).
// Local frame: origin = plot centre, y=0 = the group's ground. The door faces +z.
export const GALILEO_RAMP_ID='b-galileo-ramp-20261103';
export const GALILEO_RAMP_PLOT=Object.freeze({q:1,r:-4});
export const GALILEO_RAMP_SHAFT_POINT=Object.freeze({x:0,z:-5.4});
export const GALILEO_RAMP=Object.freeze({pad:{radius:8.3,top:.35},plinth:{radius:4.2,height:.6},body:{radius:3,height:4.4},dome:{radius:3.05},ramp:{x:5.1,z0:-3.6,z1:3.6,high:2.5,low:.35},bells:[1,4,9,16,25],tower:{x:-5,z:1.2,height:4.6,lean:.07},lift:{radius:1.1,top:5.6,well:1.05},room:{fy:-8.6}});
export function galileoRamp(part:AtlasPart,g:THREE.Group,_w:World){
 const mat=(color:string,kind:'stone'|'metal'='stone',metal=.06,rough=.75)=>{const s=detailedSurface(kind);return new THREE.MeshStandardMaterial({color,map:s.color,normalMap:s.normal,roughnessMap:s.rough,normalScale:new THREE.Vector2(.12,.12),roughness:rough,metalness:metal});};
 const stone=mat('#c7ab86'),dark=mat('#2f2d2f'),copper=mat('#d08a4c','metal',.6,.38),brass=mat('#d9a35a','metal',.7,.3),patina=mat('#8a5a3a','metal',.55,.5),bronze=mat('#a8703f','metal',.65,.35);
 const glass=new THREE.MeshPhysicalMaterial({color:'#d3e6dd',transparent:true,opacity:.22,roughness:.1,side:THREE.DoubleSide,depthWrite:false});
 const glow=new THREE.MeshBasicMaterial({color:'#fff1d2'}),amber=new THREE.MeshBasicMaterial({color:'#ffad4d'}),groove=new THREE.MeshBasicMaterial({color:'#3a2618'});
 const box=(a:number,b:number,c:number,x:number,y:number,z:number,m:THREE.Material=stone)=>part(new THREE.BoxGeometry(a,b,c),m,x,y,z);
 const rod=(a:THREE.Vector3,b:THREE.Vector3,r:number,m:THREE.Material)=>{const d=b.clone().sub(a),o=part(new THREE.CylinderGeometry(r,r,d.length(),8),m,...a.clone().add(b).multiplyScalar(.5).toArray() as [number,number,number]);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize());return o;};
 const {pad,plinth,body,dome,ramp,tower,lift}=GALILEO_RAMP,P0=pad.top,B0=P0+plinth.height,B1=B0+body.height,S=GALILEO_RAMP_SHAFT_POINT;
 // Shared hex pad, the same stone and size as the Atlas next door, with a real round opening (the lift well) at the shaft point.
 const padShape=new THREE.Shape();for(let k=0;k<6;k++){const a=k*Math.PI/3,px=Math.sin(a)*pad.radius,py=-Math.cos(a)*pad.radius;k?padShape.lineTo(px,py):padShape.moveTo(px,py);}padShape.closePath();
 const well=new THREE.Path();well.absarc(S.x,-S.z,lift.well,0,Math.PI*2,true);padShape.holes.push(well);
 const padGeo=new THREE.ExtrudeGeometry(padShape,{depth:.3,bevelEnabled:false,curveSegments:24});padGeo.rotateX(-Math.PI/2);
 const padMesh=part(padGeo,stone,0,P0-.3,0);padMesh.userData.rampPad=true;
 const rimRing=part(new THREE.TorusGeometry(lift.well+.08,.07,8,24),copper,S.x,P0+.03,S.z);rimRing.rotation.x=Math.PI/2;
 // Plinth and drum: base height = pad .35 + plinth .6, level with the Atlas and the other houses.
 part(new THREE.CylinderGeometry(plinth.radius,plinth.radius+.15,plinth.height,24),stone,0,P0+plinth.height/2,0);
 part(new THREE.CylinderGeometry(body.radius*.97,body.radius,body.height,32),copper,0,B0+body.height/2,0);
 // Cladding joints: patina bands and brass ribs, so the plates read as built, not tinted.
 for(let k=1;k<3;k++)part(new THREE.CylinderGeometry(body.radius+.02,body.radius+.02,.09,32),patina,0,B0+k*1.47,0);
 for(let k=0;k<8;k++){const a=k*Math.PI/4+Math.PI/8;box(.12,body.height,.12,Math.sin(a)*(body.radius-.02),B0+body.height/2,Math.cos(a)*(body.radius-.02),brass);}
 // Warm windows: a ring of tall slits, skipping the door (+z) and the lift side (-z); the observatory is staffed.
 for(const deg of [55,90,125,235,270,305]){const a=deg*Math.PI/180,s=box(.4,1.9,.05,Math.sin(a)*(body.radius+.02),B0+2.4,Math.cos(a)*(body.radius+.02),glow);s.rotation.y=a;}
 // Door on the street face with the builder's amber entrance strip (colour signature) and a lit name plate.
 const fz=body.radius+.03;box(1.4,2.3,.14,0,B0+1.15,fz,dark);box(1.6,.12,.16,0,B0+2.4,fz+.02,brass);box(1.3,.14,.1,0,B0+2.62,fz+.06,amber);
 const cv=typeof document!=='undefined'?document.createElement('canvas'):null;
 if(cv){cv.width=512;cv.height=128;const x=cv.getContext('2d')!;x.fillStyle='#2a1a10';x.fillRect(0,0,512,128);x.strokeStyle='#d9a35a';x.lineWidth=8;x.strokeRect(4,4,504,120);x.fillStyle='#ffd9a8';x.font='bold 64px Heebo, Arial, sans-serif';x.textAlign='center';x.textBaseline='middle';x.direction='rtl';x.fillText('מצפה המדרון',256,66,480);
  const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;const sign=part(new THREE.PlaneGeometry(2.2,.55),new THREE.MeshBasicMaterial({map:tex}),0,B0+3.2,fz+.1);sign.userData.noMerge=true;}
 // Cornice, copper dome with an open slit and the telescope looking out of it toward the sky.
 part(new THREE.CylinderGeometry(body.radius+.22,body.radius+.22,.24,32),brass,0,B1+.12,0);
 // The slit faces +x (phi = pi in three's sphere): the dome shell skips 0.16 pi around it, edged by two brass ribs.
 const domeMat=mat('#d08a4c','metal',.6,.38);domeMat.side=THREE.DoubleSide;part(new THREE.SphereGeometry(dome.radius,32,16,Math.PI*1.08,Math.PI*1.84,0,Math.PI/2),domeMat,0,B1+.24,0);
 for(const s of [-1,1]){const rib=part(new THREE.TorusGeometry(dome.radius+.03,.06,6,24,Math.PI/2),brass,0,B1+.24,0);rib.rotation.y=s*Math.PI*.08;}
 const scopeA=new THREE.Vector3(.2,B1+1.2,.2),scopeB=new THREE.Vector3(1.9,B1+3.2,.2);rod(scopeA,scopeB,.26,patina);rod(scopeB,scopeB.clone().add(new THREE.Vector3(.17,.2,0)),.3,brass);
 part(new THREE.SphereGeometry(.18,12,10),amber,0,B1+dome.radius+.36,0);part(new THREE.CylinderGeometry(.05,.05,.3,8),brass,0,B1+dome.radius+.12,0);
 // Galileo's inclined plane: a bronze beam on brass posts, a dark groove on top, a ball parked at the high end.
 const top=new THREE.Vector3(ramp.x,P0+ramp.high,ramp.z0),bot=new THREE.Vector3(ramp.x,P0+ramp.low,ramp.z1),dir=bot.clone().sub(top),len=dir.length();
 const beam=part(new THREE.BoxGeometry(.6,.22,len),bronze,...top.clone().add(bot).multiplyScalar(.5).toArray() as [number,number,number]);beam.rotation.x=-Math.atan2(dir.y,dir.z);
 const gr=part(new THREE.BoxGeometry(.16,.03,len),groove,...top.clone().add(bot).multiplyScalar(.5).add(new THREE.Vector3(0,.12,0)).toArray() as [number,number,number]);gr.rotation.x=beam.rotation.x;
 for(const t of [0,.5,1]){const p=top.clone().lerp(bot,t);box(.12,p.y-P0-.1,.12,ramp.x-.22,P0+(p.y-P0-.1)/2,p.z,brass);box(.12,p.y-P0-.1,.12,ramp.x+.22,P0+(p.y-P0-.1)/2,p.z,brass);}
 part(new THREE.SphereGeometry(.16,16,12),brass,top.x,top.y+.28,top.z+.12);box(.5,.3,.08,top.x,top.y+.2,top.z-.05,dark);
 // Five bells on little arches over the groove, at the squares 1,4,9,16,25 of 25 parts: equal times, growing gaps.
 for(const n of GALILEO_RAMP.bells){const p=top.clone().lerp(bot,n/25),h=p.y+.95;rod(new THREE.Vector3(p.x-.38,p.y,p.z),new THREE.Vector3(p.x-.38,h,p.z),.03,brass);rod(new THREE.Vector3(p.x+.38,p.y,p.z),new THREE.Vector3(p.x+.38,h,p.z),.03,brass);rod(new THREE.Vector3(p.x-.38,h,p.z),new THREE.Vector3(p.x+.38,h,p.z),.03,brass);
  part(new THREE.ConeGeometry(.13,.2,12,1,true),brass,p.x,h-.16,p.z);part(new THREE.SphereGeometry(.04,8,6),amber,p.x,h-.28,p.z);}
 // A water clock at the low end (Galileo timed the rolls by weighing water) and a catch box for the ball.
 part(new THREE.CylinderGeometry(.32,.26,.7,16),copper,ramp.x,P0+.35,ramp.z1+.75);part(new THREE.CylinderGeometry(.27,.27,.04,16),glow,ramp.x,P0+.69,ramp.z1+.75);
 box(.7,.2,.4,ramp.x,P0+.1,ramp.z1+.1,dark);
 // The leaning drop tower: a slim open copper frame, two balls (large and small) held at the same height on a release bar.
 const T=tower,tb=new THREE.Vector3(T.x,P0,T.z),tt=new THREE.Vector3(T.x+T.height*T.lean,P0+T.height,T.z);
 for(const[dx,dz] of [[-.45,-.45],[.45,-.45],[-.45,.45],[.45,.45]] as const)rod(tb.clone().add(new THREE.Vector3(dx,0,dz)),tt.clone().add(new THREE.Vector3(dx,0,dz)),.06,copper);
 for(const f of [.33,.66,1]){const c=tb.clone().lerp(tt,f);box(1.02,.08,1.02,c.x,c.y,c.z,brass);}
 const bar=tt.clone().add(new THREE.Vector3(.75,-.05,0));rod(tt,bar,.04,brass);part(new THREE.SphereGeometry(.22,14,10),bronze,bar.x-.05,bar.y-.3,bar.z-.2);part(new THREE.SphereGeometry(.1,12,8),bronze,bar.x-.05,bar.y-.3,bar.z+.2);
 part(new THREE.SphereGeometry(.09,10,8),amber,tt.x,tt.y+.12,tt.z);
 // Glass lift on the shaft point over the open well, cab parked at the top, joined to the drum by two enclosed glass bridges.
 const LH=lift.top-P0;part(new THREE.CylinderGeometry(lift.radius,lift.radius,LH,20,1,true),glass,S.x,P0+LH/2,S.z);
 for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4;box(.1,LH,.1,S.x+Math.cos(a)*lift.radius,P0+LH/2,S.z+Math.sin(a)*lift.radius,copper);}
 part(new THREE.CylinderGeometry(lift.radius+.08,lift.radius+.08,.16,20),copper,S.x,lift.top,S.z);
 box(1.1,1.7,1.1,S.x,B1-.9,S.z,patina);box(.9,1.3,.05,S.x,B1-.9,S.z+.56,glow);
 const z0=-body.radius+.1,z1=S.z+lift.radius*.6,bz=(z0+z1)/2,bl=z0-z1;
 for(const[y,h] of [[B0+1.1,2.2],[B1-.9,1.9]] as const){box(1.3,h,bl,0,y,bz,glass);box(1.4,.1,bl,0,y-h/2,bz,copper);box(1.4,.1,bl,0,y+h/2,bz,copper);}
 return g;
}
// Ramp lab room, below the Galileo Ramp Observatory (theme 'ramp' in review-underground.ts, hex q=1 r=-4, floor -8.6). The
// lift lands at local (0,-5.4); the door at 180 opens a level passage west to the Atlas map room. A workbench carries a small
// inclined plane with bells and, beside it, a pendulum on a brass stand. The bench stands off the door-to-lift route.
export const RAMP_BENCH=Object.freeze({x:1.9,z:1.7,w:2.8,d:.8,height:.85});
export function rampRoom(root:THREE.Group,cx:number,fy:number,cz:number){
 const mat=(c:string,metal=0,rough=.75)=>new THREE.MeshStandardMaterial({color:c,roughness:rough,metalness:metal});
 const copper=mat('#d08a4c',.6,.38),brass=mat('#d9a35a',.7,.3),dark=mat('#2f2d2f',.1,.6),bronze=mat('#a8703f',.65,.35);
 const amber=new THREE.MeshBasicMaterial({color:'#ffad4d'}),glow=new THREE.MeshBasicMaterial({color:'#fff1d2'});
 const add=(g:THREE.BufferGeometry,m:THREE.Material,x:number,y:number,z:number)=>{const o=new THREE.Mesh(g,m);o.position.set(cx+x,fy+y,cz+z);root.add(o);return o;};
 const B=RAMP_BENCH,h=B.height;
 add(new THREE.BoxGeometry(B.w,.08,B.d),dark,B.x,h-.04,B.z);for(const dx of [-B.w/2+.1,B.w/2-.1])for(const dz of [-B.d/2+.1,B.d/2-.1])add(new THREE.BoxGeometry(.08,h-.08,.08),copper,B.x+dx,(h-.08)/2,B.z+dz);
 const r=add(new THREE.BoxGeometry(1.9,.06,.18),bronze,B.x-.2,h+.3,B.z);r.rotation.z=-.3;add(new THREE.SphereGeometry(.06,10,8),brass,B.x-1.05,h+.62,B.z);
 for(const n of [1,4,9,16,25]){const t=n/25,x=B.x-1.08+t*1.75,y=h+.58-t*.55;add(new THREE.ConeGeometry(.05,.08,10,1,true),brass,x,y+.14,B.z);}
 add(new THREE.BoxGeometry(.06,1.3,.06),brass,B.x+1.1,h+.65,B.z);add(new THREE.BoxGeometry(.5,.05,.06),brass,B.x+.9,h+1.3,B.z);
 const s=add(new THREE.CylinderGeometry(.008,.008,.95,4),brass,B.x+.72,h+.84,B.z);s.rotation.z=.18;add(new THREE.SphereGeometry(.08,12,8),amber,B.x+.81,h+.38,B.z);
 add(new THREE.BoxGeometry(1.6,.42,.45),copper,B.x,.21,B.z-1.6);
 const ring=add(new THREE.TorusGeometry(.7,.04,8,24),copper,B.x,3.25,B.z);ring.rotation.x=Math.PI/2;add(new THREE.SphereGeometry(.16,12,10),glow,B.x,3.1,B.z);
 const lamp=new THREE.PointLight('#ffc98a',10,7,2);lamp.position.set(cx+B.x,fy+2.6,cz+B.z);root.add(lamp);
}
// Builders Accord (אמנת הבונים): one bridge for the building rule settled on 4.11 - each builder walks their own
// build over to the other side. Two pairs of leaning copper legs rise from stone abutments and meet in a single beam
// high over the deck: two builders, one meeting point. A parabolic arch rib carries the deck span, brass hangers tie
// the deck edges up to the leaning legs, and a front stair climbs from the pad to the deck. An enclosed glass bridge
// runs from beneath the deck back to the glass lift on the shaft point (pad local x=0 z=-5.4), which runs down to
// the accord hall below (accordRoom, theme 'accord' in review-underground.ts), so nobody steps outside.
// The loose natural stones on this hex are cleared in terrain() (radius 10 around the plot centre).
// Local frame: origin = plot centre, y=0 = the group's ground. The stair faces +z.
export const BUILDERS_ACCORD_ID='b-builders-accord-20261104';
export const BUILDERS_ACCORD_PLOT=Object.freeze({q:2,r:-4});
export const BUILDERS_ACCORD_SHAFT_POINT=Object.freeze({x:0,z:-5.4});
export const BUILDERS_ACCORD=Object.freeze({pad:{radius:8.3,top:.35},deck:{half:3.6,width:2.4,top:3.4,thick:.32,z:.5},pylon:{base:4.2,apex:.2,height:11,rise:8.8},stair:{steps:9,depth:.5,width:1.7},lift:{radius:1.1,top:5.2,well:1.05},room:{fy:-8.6}});
export function buildersAccord(part:AtlasPart,g:THREE.Group,_w:World){
 const mat=(color:string,kind:'stone'|'metal'='stone',metal=.06,rough=.75)=>{const s=detailedSurface(kind);return new THREE.MeshStandardMaterial({color,map:s.color,normalMap:s.normal,roughnessMap:s.rough,normalScale:new THREE.Vector2(.12,.12),roughness:rough,metalness:metal});};
 const stone=mat('#c7ab86'),copper=mat('#d08a4c','metal',.6,.38),brass=mat('#d9a35a','metal',.7,.3),patina=mat('#8a5a3a','metal',.55,.5);
 const glass=new THREE.MeshPhysicalMaterial({color:'#d3e6dd',transparent:true,opacity:.22,roughness:.1,side:THREE.DoubleSide,depthWrite:false});
 const glow=new THREE.MeshBasicMaterial({color:'#fff1d2'}),amber=new THREE.MeshBasicMaterial({color:'#ffad4d'}),teal=new THREE.MeshBasicMaterial({color:'#7fe3cf'});
 const box=(a:number,b:number,c:number,x:number,y:number,z:number,m:THREE.Material=stone)=>part(new THREE.BoxGeometry(a,b,c),m,x,y,z);
 const rod=(a:THREE.Vector3,b:THREE.Vector3,r:number,m:THREE.Material)=>{const d=b.clone().sub(a),o=part(new THREE.CylinderGeometry(r,r,d.length(),8),m,...a.clone().add(b).multiplyScalar(.5).toArray() as [number,number,number]);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize());return o;};
 const {pad,deck,pylon,stair,lift}=BUILDERS_ACCORD,P0=pad.top,S=BUILDERS_ACCORD_SHAFT_POINT,D=deck.top,ZC=deck.z,EZ=deck.width/2,PY=pylon.height,AB=P0+1.85;
 // Shared hex pad, the same stone and size as the neighbouring houses, with a real round opening (the lift well) at the shaft point.
 const padShape=new THREE.Shape();for(let k=0;k<6;k++){const a=k*Math.PI/3,px=Math.sin(a)*pad.radius,py=-Math.cos(a)*pad.radius;k?padShape.lineTo(px,py):padShape.moveTo(px,py);}padShape.closePath();
 const well=new THREE.Path();well.absarc(S.x,-S.z,lift.well,0,Math.PI*2,true);padShape.holes.push(well);
 const padGeo=new THREE.ExtrudeGeometry(padShape,{depth:.3,bevelEnabled:false,curveSegments:24});padGeo.rotateX(-Math.PI/2);
 part(padGeo,stone,0,P0-.3,0);
 const rimRing=part(new THREE.TorusGeometry(lift.well+.08,.07,8,24),copper,S.x,P0+.03,S.z);rimRing.rotation.x=Math.PI/2;
 // Stone abutments at both ends: each carries one leaning leg pair and lands one end of the arch.
 for(const sx of [-1,1]){box(1.1,1.5,3.8,sx*pylon.base,P0+.75,ZC);box(1.5,.18,4.1,sx*pylon.base,AB-.09,ZC,patina);}
 // The deck between the abutments.
 box(deck.half*2,deck.thick,deck.width,0,D-deck.thick/2,ZC);
 box(deck.half*2+.4,.1,deck.width+.4,0,D+.05,ZC,patina);
 // A parabolic arch rib under each side of the deck, with a centre strut up to the deck.
 const archY=(x:number)=>1.15+(D-.55-1.15)*(1-(x/pylon.base)**2);
 for(const rz of [ZC-EZ+.3,ZC+EZ-.3]){
  let prev=new THREE.Vector3(-pylon.base,archY(-pylon.base),rz);
  for(let k=1;k<=10;k++){const x=-pylon.base+2*pylon.base*k/10,next=new THREE.Vector3(x,archY(x),rz);rod(prev,next,.13,copper);prev=next;}
  box(.24,D-.32-archY(0)+.1,.24,0,(D-.32+archY(0))/2,rz,copper);
 }
 // Two pairs of leaning legs, one pair per builder, meeting in a single beam high over the deck centre.
 const legZ=[ZC-EZ-.7,ZC+EZ+.7];
 for(const sx of [-1,1]){
  const A=new THREE.Vector3(sx*pylon.apex,PY,ZC);
  for(const lz of legZ){
   const B=new THREE.Vector3(sx*pylon.base,AB,lz);
   rod(B,A,.24,copper);
   // Brass hangers fan from the deck edges up to the leaning leg.
   for(const hx of [1.2,2.4,3.2]){
    const t=(hx-pylon.base)/(pylon.apex-pylon.base),ze=lz<ZC?ZC-EZ:ZC+EZ;
    rod(new THREE.Vector3(sx*hx,D,ze),new THREE.Vector3(sx*hx,AB+(PY-AB)*t,lz),.045,brass);
   }
  }
  // Cross braces tie the pair's two legs together over the deck.
  for(const t of [.33,.55,.77]){
   const x=sx*pylon.base+(sx*pylon.apex-sx*pylon.base)*t,y=AB+(PY-AB)*t;
   rod(new THREE.Vector3(x,y,legZ[0]),new THREE.Vector3(x,y,legZ[1]),.06,brass);
  }
 }
 // The meeting beam all four legs carry; one lantern and one sign hang from it - the point where the two sides meet.
 box(1.5,.34,4.3,0,PY+.17,ZC,copper);
 rod(new THREE.Vector3(0,PY,ZC),new THREE.Vector3(0,PY-.5,ZC),.05,brass);
 part(new THREE.SphereGeometry(.18,12,10),amber,0,PY-.68,ZC);part(new THREE.SphereGeometry(.1,10,8),glow,0,PY-.68,ZC);
 const cv=typeof document!=='undefined'?document.createElement('canvas'):null;
 if(cv){cv.width=512;cv.height=128;const x=cv.getContext('2d')!;x.fillStyle='#2a1a10';x.fillRect(0,0,512,128);x.strokeStyle='#d9a35a';x.lineWidth=8;x.strokeRect(4,4,504,120);x.fillStyle='#ffd9a8';x.font='bold 60px Heebo, Arial, sans-serif';x.textAlign='center';x.textBaseline='middle';x.direction='rtl';x.fillText('אמנת הבונים',256,66,480);
  const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;const sign=part(new THREE.PlaneGeometry(2.6,.65),new THREE.MeshBasicMaterial({map:tex}),0,PY-1.1,ZC+2.16);sign.userData.noMerge=true;
  for(const sx of [-1,1])rod(new THREE.Vector3(sx*1.15,PY,ZC+2.1),new THREE.Vector3(sx*1.15,PY-.75,ZC+2.14),.03,brass);}
 // Deck railings.
 for(const ze of [ZC-EZ,ZC+EZ]){for(let k=0;k<7;k++)box(.09,.85,.09,-3.5+k*1.17,D+.42,ze,brass);box(deck.half*2,.07,.07,0,D+.88,ze,brass);box(deck.half*2,.06,.06,0,D+.5,ze,copper);}
 // The front stair climbs from the pad to the deck; two lit bollards guard its foot, one amber, one teal.
 const drop=D-P0;
 for(let k=0;k<stair.steps;k++){const top=D-(k+1)*drop/stair.steps;box(stair.width,.26,stair.depth,0,top-.13,ZC+EZ+.25+k*stair.depth);}
 for(const sx of [-1,1]){rod(new THREE.Vector3(sx*stair.width/2,D-.05,ZC+EZ),new THREE.Vector3(sx*stair.width/2,P0+.2,ZC+EZ+stair.steps*stair.depth),.07,copper);
  box(.12,.9,.12,sx*(stair.width/2+.25),P0+.45,ZC+EZ+stair.steps*stair.depth+.35,brass);part(new THREE.SphereGeometry(.09,10,8),sx<0?amber:teal,sx*(stair.width/2+.25),P0+.95,ZC+EZ+stair.steps*stair.depth+.35);}
 // An enclosed glass bridge from beneath the deck back to the lift, so nobody steps outside.
 const bz0=ZC-EZ,bz1=S.z+lift.radius*.6,bl=bz0-bz1;
 box(1.3,2.1,bl,0,P0+1.15,(bz0+bz1)/2,glass);box(1.4,.1,bl,0,P0+.1,(bz0+bz1)/2,copper);box(1.4,.1,bl,0,P0+2.2,(bz0+bz1)/2,copper);
 // Glass lift on the shaft point over the open well, cab parked at the top.
 const LH=lift.top-P0;part(new THREE.CylinderGeometry(lift.radius,lift.radius,LH,20,1,true),glass,S.x,P0+LH/2,S.z);
 for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4;box(.1,LH,.1,S.x+Math.cos(a)*lift.radius,P0+LH/2,S.z+Math.sin(a)*lift.radius,copper);}
 part(new THREE.CylinderGeometry(lift.radius+.08,lift.radius+.08,.16,20),copper,S.x,lift.top,S.z);
 box(1.1,1.7,1.1,S.x,lift.top-1,S.z,patina);box(.9,1.3,.05,S.x,lift.top-1,S.z+.56,glow);
 return g;
}
// Accord hall, below the Builders Accord (theme 'accord' in review-underground.ts, hex q=2 r=-4, floor -8.6). The lift
// lands at local (0,-5.4); the door at 180 opens a passage west to the ramp lab. Two workbenches face one shared round
// planning table with a tiny lit city model; the table stands off the door-to-lift route.
export const ACCORD_TABLE=Object.freeze({x:1.9,z:1.7,r:1.05,height:.8});
export function accordRoom(root:THREE.Group,cx:number,fy:number,cz:number){
 const mat=(c:string,metal=0,rough=.75)=>new THREE.MeshStandardMaterial({color:c,roughness:rough,metalness:metal});
 const copper=mat('#d08a4c',.6,.38),brass=mat('#d9a35a',.7,.3),dark=mat('#2f2d2f',.1,.6);
 const amber=new THREE.MeshBasicMaterial({color:'#ffad4d'}),teal=new THREE.MeshBasicMaterial({color:'#7fe3cf'}),glow=new THREE.MeshBasicMaterial({color:'#fff1d2'});
 const add=(g:THREE.BufferGeometry,m:THREE.Material,x:number,y:number,z:number)=>{const o=new THREE.Mesh(g,m);o.position.set(cx+x,fy+y,cz+z);root.add(o);return o;};
 const T=ACCORD_TABLE,h=T.height;
 add(new THREE.CylinderGeometry(T.r,T.r,.08,24),dark,T.x,h-.04,T.z);add(new THREE.CylinderGeometry(.12,.16,h-.08,12),copper,T.x,(h-.08)/2,T.z);
 for(let k=0;k<3;k++){const a=k*2.1;add(new THREE.BoxGeometry(.22,.3+k*.12,.22),k%2?brass:copper,T.x+Math.cos(a)*.55,h+.19+k*.06,T.z+Math.sin(a)*.55);}
 add(new THREE.SphereGeometry(.09,10,8),amber,T.x,h+.62,T.z);
 for(const side of [-1,1]){const bx=T.x+side*2.1;
  add(new THREE.BoxGeometry(1.4,.08,.6),dark,bx,h-.04,T.z);for(const dx of [-.6,.6])for(const dz of [-.2,.2])add(new THREE.BoxGeometry(.08,h-.08,.08),copper,bx+dx,(h-.08)/2,T.z+dz);
  add(new THREE.BoxGeometry(.3,.06,.1),brass,bx-.2,h+.06,T.z);const hd=add(new THREE.CylinderGeometry(.03,.03,.3,8),side<0?amber:teal,bx+.25,h+.1,T.z);hd.rotation.z=.5;}
 const pl=add(new THREE.BoxGeometry(.9,.5,.06),copper,T.x,2.2,T.z+4.4);for(const s of [-1,1]){const r=add(new THREE.CylinderGeometry(.05,.05,.7,8),brass,T.x+s*.14,2.2,T.z+4.44);r.rotation.z=s*.6;}
 const ring=add(new THREE.TorusGeometry(.7,.04,8,24),copper,T.x,3.25,T.z);ring.rotation.x=Math.PI/2;add(new THREE.SphereGeometry(.16,12,10),glow,T.x,3.1,T.z);
 const lamp=new THREE.PointLight('#ffc98a',10,7,2);lamp.position.set(cx+T.x,fy+2.6,cz+T.z);root.add(lamp);
}
// Cat House (בית החתולים), hex q=-5 r=-2, Alon's second build of 26.10.2026, reshaped the same evening at Yaakov's
// request (approval of PR 27): a GIANT CAT SCRATCHING TOWER. Thick sisal-rope posts rise from a carpeted base, carry
// staggered carpeted perches, a little ladder and two dangling toy balls, and on the top deck sits the cozy cat house:
// a pitched roof with two cat ears, a round cat door, a cat asleep on the ridge and one small window with warm light.
// A symbol only: nothing on it describes anything beyond a home and a playground for cats.
// Own hex, chosen at random among the free edge plots after a full occupancy check (office claim #452).
// Local frame: origin = plot centre, y=0 = the group's ground. The cat door faces +z, toward the street. Surface only.
export const CAT_HOUSE_ID='b-cat-house-20261026';
export const CAT_HOUSE=Object.freeze({pad:{radius:6.5,top:.35},plinth:{radius:3.6,height:.6},tower:{deck:11.2,scale:.72,post:.55,base:2.95},walls:{width:4.2,depth:3.4,height:3.3},roof:{rise:2},ears:{top:6.55}});
// Highest point of the tower: the tips of the cat ears on the house at the top.
export const CAT_TOWER_APEX=CAT_HOUSE.tower.deck+CAT_HOUSE.tower.scale*CAT_HOUSE.ears.top;
type CatPart=(g:THREE.BufferGeometry,m:THREE.Material,x?:number,y?:number,z?:number)=>THREE.Mesh;
class SisalWrap extends THREE.Curve<THREE.Vector3>{
 constructor(private r:number,private y0:number,private y1:number,private turns:number){super();}
 getPoint(t:number,target=new THREE.Vector3()){const a=t*this.turns*Math.PI*2;return target.set(Math.cos(a)*this.r,this.y0+(this.y1-this.y0)*t,Math.sin(a)*this.r);}
}
export function catHouse(part:CatPart,g:THREE.Group,_w:World){
 const mat=(color:string,kind:'stone'|'metal'='stone',metal=.06,rough=.75)=>{const s=detailedSurface(kind);return new THREE.MeshStandardMaterial({color,map:s.color,normalMap:s.normal,roughnessMap:s.rough,normalScale:new THREE.Vector2(.12,.12),roughness:rough,metalness:metal});};
 const stone=mat('#c7ab86'),wall=mat('#d2a477'),dark=mat('#2f2d2f'),copper=mat('#c97f45','metal',.55,.42),brass=mat('#d9a35a','metal',.7,.3),patina=mat('#8a5a3a','metal',.55,.5),fur=mat('#3a312d','stone',.02,.9);
 const sisal=mat('#d9bf8e','stone',0,.98),sisalCore=mat('#c2a173','stone',0,.95),sisalBand=mat('#9a7448','stone',0,.9),carpet=mat('#b9673f','stone',0,1),carpetLight=mat('#cf8a55','stone',0,1),toy=mat('#e8893a','stone',.05,.6);
 const glow=new THREE.MeshBasicMaterial({color:'#ffd9a0'}),amber=new THREE.MeshBasicMaterial({color:'#ffad4d'});
 const box=(a:number,b:number,c:number,x:number,y:number,z:number,m:THREE.Material=stone)=>part(new THREE.BoxGeometry(a,b,c),m,x,y,z);
 const up=new THREE.Vector3(0,1,0);
 const rod=(a:THREE.Vector3,b:THREE.Vector3,r:number,m:THREE.Material)=>{const len=a.distanceTo(b),mid=a.clone().add(b).multiplyScalar(.5),s=part(new THREE.CylinderGeometry(r,r,len,8),m,mid.x,mid.y,mid.z);s.quaternion.setFromUnitVectors(up,b.clone().sub(a).normalize());return s;};
 const {pad,plinth,tower}=CAT_HOUSE,P0=pad.top,D0=P0+plinth.height,B0=D0+.22,DECK=tower.deck;
 // Hex pad like every bespoke building of the colony, and a low stone plinth at the same base height as the neighbouring houses.
 part(new THREE.CylinderGeometry(pad.radius,pad.radius+.2,.3,6),stone,0,.2,0);
 part(new THREE.CylinderGeometry(plinth.radius,plinth.radius+.15,plinth.height,6),stone,0,P0+plinth.height/2,0);
 // Carpeted base board of the scratching tower, with a copper lip, sitting on the plinth.
 part(new THREE.CylinderGeometry(tower.base,tower.base,.22,6),carpet,0,D0+.11,0);
 part(new THREE.CylinderGeometry(tower.base+.06,tower.base+.06,.06,6),copper,0,D0+.03,0);
 // Sisal-rope posts: a core wrapped in one continuous helix of rope, with darker rope bands at both ends and every few metres.
 const sisalPost=(x:number,z:number,r:number,y0:number,y1:number)=>{
  part(new THREE.CylinderGeometry(r,r,y1-y0,20),sisalCore,x,(y0+y1)/2,z);
  const rope=.07,turns=Math.round((y1-y0)/(rope*2.1));
  part(new THREE.TubeGeometry(new SisalWrap(r+rope*.55,y0+rope,y1-rope,turns),turns*10,rope,5,false),sisal,x,0,z);
  const bands=Math.max(2,Math.round((y1-y0)/2.6)+1);
  for(let i=0;i<bands;i++){const y=y0+.12+(y1-y0-.24)*i/(bands-1),b=part(new THREE.TorusGeometry(r+rope*1.1,rope*1.3,6,24),sisalBand,x,y,z);b.rotation.x=Math.PI/2;}
 };
 // A carpeted perch: a round carpet disc with a copper edge ring.
 const perch=(x:number,y:number,z:number,r:number)=>{part(new THREE.CylinderGeometry(r,r,.22,28),carpetLight,x,y-.11,z);const e=part(new THREE.TorusGeometry(r,.05,6,36),copper,x,y-.11,z);e.rotation.x=Math.PI/2;};
 // The giant main post in the middle, from the base board up to the top deck.
 sisalPost(0,0,tower.post,B0,DECK-.3);
 // Several staggered carpeted platforms, each on its own sisal post, climbing around the main post.
 const PA={x:1.9,y:4.2,z:1.25,r:1.2},PB={x:-1.95,y:7,z:-1.05,r:1.25},PC={x:1.8,y:9.1,z:-1.35,r:1};
 for(const p of [PA,PB,PC]){sisalPost(p.x,p.z,.3,B0,p.y-.22);perch(p.x,p.y,p.z,p.r);}
 // A cat bed rim on the middle perch, and short copper arms tying each perch to the main post.
 const bed=part(new THREE.TorusGeometry(.78,.17,8,28),carpet,PB.x,PB.y+.1,PB.z);bed.rotation.x=Math.PI/2;
 for(const p of [PA,PB,PC])rod(new THREE.Vector3(p.x*.32,p.y-.35,p.z*.32),new THREE.Vector3(p.x*.85,p.y-.24,p.z*.85),.06,copper);
 // A little ladder from the ground up to the first perch: two copper rails and brass rungs.
 const LF=new THREE.Vector3(1.3,P0,4.3),LT=new THREE.Vector3(1.65,PA.y,2.4),side=new THREE.Vector3(.36,0,0);
 for(const s of [-1,1])rod(LF.clone().addScaledVector(side,s),LT.clone().addScaledVector(side,s),.06,copper);
 for(let i=1;i<9;i++){const p=LF.clone().lerp(LT,i/9);rod(p.clone().sub(side),p.clone().add(side),.045,brass);}
 // Two toy balls dangling on strings: one from the edge of the middle perch, one from the top deck.
 const dangle=(x:number,yTop:number,z:number,len:number)=>{part(new THREE.CylinderGeometry(.015,.015,len,5),dark,x,yTop-len/2,z);part(new THREE.SphereGeometry(.26,16,12),toy,x,yTop-len-.24,z);part(new THREE.SphereGeometry(.09,10,8),brass,x,yTop-len-.02,z);};
 dangle(PB.x-1.05,PB.y-.22,PB.z+.45,1.6);dangle(-1.75,DECK-.3,1.55,1.9);
 // The top deck: a big carpeted hex platform with a copper lip, held by the main post and three copper braces.
 part(new THREE.CylinderGeometry(2.75,2.75,.3,6),carpet,0,DECK-.15,0);
 part(new THREE.CylinderGeometry(2.82,2.82,.08,6),copper,0,DECK-.32,0);
 for(let j=0;j<3;j++){const a=Math.PI/2+j*2.094;rod(new THREE.Vector3(Math.cos(a)*tower.post,DECK-2.1,Math.sin(a)*tower.post),new THREE.Vector3(Math.cos(a)*1.9,DECK-.34,Math.sin(a)*1.9),.07,copper);}
 // Name strip: a physical bronze-framed plate strapped to the main post at eye height, never floating.
 const SY=B0+1.35,SZ=tower.post+.06;
 box(1.7,.44,.08,0,SY,SZ,dark);box(1.8,.05,.1,0,SY+.24,SZ+.01,brass);box(1.8,.05,.1,0,SY-.24,SZ+.01,brass);
 for(const dy of [-.3,.3]){const st=part(new THREE.TorusGeometry(tower.post+.09,.03,6,24),brass,0,SY+dy,0);st.rotation.x=Math.PI/2;}
 const t=new Text();t.text='בית החתולים';t.direction='rtl';t.font=import.meta.env.BASE_URL+'fonts/sign-hebrew.ttf';t.fontSize=.25;t.anchorX='center';t.anchorY='middle';t.color='#ffd899';t.position.set(0,SY,SZ+.06);t.userData.noMerge=true;g.add(t);t.sync();
 // Entrance strip in amber at the foot of the ladder (Alon's builder signature).
 box(1.1,.07,.07,LF.x,P0+.04,LF.z+.25,amber);
 // Paw prints on the path: little dark pads walking across the pad to the foot of the ladder.
 for(let i=0;i<6;i++){const k=i/5,x=-1.9+k*2.8+(i%2?.14:-.14),pz=5.15-k*.6;
  const pd=part(new THREE.CylinderGeometry(.09,.1,.02,12),dark,x,P0+.01,pz);pd.scale.z=.8;
  for(const [tx,tz] of [[-.09,-.12],[-.03,-.16],[.03,-.16],[.09,-.12]])part(new THREE.CylinderGeometry(.03,.03,.02,8),dark,x+tx,P0+.01,pz+tz);}
 // ---- The cat house at the top of the tower (the house built first, scaled onto the deck by mesh scale, so plate joints follow it). ----
 const S=tower.scale,hp=(geo:THREE.BufferGeometry,m:THREE.Material,x=0,y=0,z=0)=>{const mesh=part(geo,m,x*S,DECK+y*S,z*S);mesh.scale.setScalar(S);return mesh;};
 const hbox=(a:number,b:number,c:number,x:number,y:number,z:number,m:THREE.Material=stone)=>hp(new THREE.BoxGeometry(a,b,c),m,x,y,z);
 const {walls,roof}=CAT_HOUSE,W1=walls.height,FZ=walls.depth/2,HW=walls.width/2;
 // Walls: warm sandstone with copper corner posts and a copper eave band (visible joints, not just a tint).
 hbox(walls.width,walls.height,walls.depth,0,walls.height/2,0,wall);
 for(const sx of [-1,1])for(const sz of [-1,1])hbox(.22,walls.height,.22,sx*(HW-.02),walls.height/2,sz*(FZ-.02),copper);
 hbox(walls.width+.2,.14,walls.depth+.2,0,W1-.05,0,copper);hbox(walls.width+.1,.12,walls.depth+.1,0,.06,0,patina);
 // Pitched roof: two copper slopes meeting on a ridge that runs left to right, closed by gable triangles at both sides.
 const slope=Math.hypot(FZ+.35,roof.rise),tilt=Math.atan2(roof.rise,FZ+.35);
 for(const sz of [-1,1]){const r=hbox(walls.width+.5,.16,slope,0,W1+roof.rise/2,sz*(FZ+.35)/2,copper);r.rotation.x=sz*tilt;}
 const gable=new THREE.Shape();gable.moveTo(-FZ,0);gable.lineTo(FZ,0);gable.lineTo(0,roof.rise);gable.closePath();
 for(const sx of [-1,1]){const gg=new THREE.ExtrudeGeometry(gable,{depth:.12,bevelEnabled:false});gg.rotateY(Math.PI/2);const m=hp(gg,wall,sx*HW-(sx>0?.12:0),W1,0);m.userData.gable=sx;}
 const RY=W1+roof.rise;hbox(walls.width+.6,.12,.18,0,RY+.02,0,brass);
 // The two cat ears: four-sided copper cones on the ridge, each with a darker inner face - from the street the roof reads as a cat's head.
 const EH=CAT_HOUSE.ears.top-RY;
 for(const sx of [-1,1]){const ear=hp(new THREE.ConeGeometry(.62,EH,4),copper,sx*1.45,RY+EH/2,0);ear.rotation.y=Math.PI/4;
  const inner=hp(new THREE.ConeGeometry(.34,EH*.66,3),patina,sx*1.45,RY+EH*.36,.3);inner.rotation.x=-.12;}
 // A cat asleep on the ridge between the ears: a dark curled silhouette (body, head tucked in, tail wrapped round).
 const body=hp(new THREE.SphereGeometry(.42,16,10),fur,.05,RY+.32,0);body.scale.set(1.25*S,.62*S,.8*S);
 const head=hp(new THREE.SphereGeometry(.22,14,10),fur,-.48,RY+.3,.12);head.scale.set(S,.85*S,S);
 for(const ex of [-.56,-.4]){const e=hp(new THREE.ConeGeometry(.07,.16,4),fur,ex,RY+.5,.12);e.rotation.z=.15;}
 const tail=hp(new THREE.TorusGeometry(.42,.06,6,20,Math.PI*1.1),fur,.05,RY+.12,.05);tail.rotation.x=Math.PI/2;
 // The round cat door in the middle of the front wall: a brass ring, a dark opening and a little flap left slightly open.
 const CY=.75;
 hp(new THREE.TorusGeometry(.62,.08,10,32),brass,0,CY,FZ+.04);
 hp(new THREE.CylinderGeometry(.6,.6,.06,32),dark,0,CY,FZ+.01).rotation.x=Math.PI/2;
 const flap=hp(new THREE.CylinderGeometry(.5,.5,.04,32),copper,0,CY+.04,FZ+.1);flap.rotation.x=Math.PI/2+.28;
 // One small window with warm light: a lit pane behind a copper cross frame, with a brass sill.
 const WX=1.15,WY=2.15;hbox(.8,.8,.05,WX,WY,FZ+.02,glow);hbox(.92,.08,.1,WX,WY,FZ+.06,copper);hbox(.08,.92,.1,WX,WY,FZ+.06,copper);
 for(const dy of [-.44,.44])hbox(.96,.07,.1,WX,WY+dy,FZ+.06,copper);hbox(1,.08,.2,WX,WY-.5,FZ+.1,brass);
 // A small bronze plate with a paw mark above the cat door (the full name is on the post below, readable from the street).
 hbox(1.6,.42,.08,-.6,2.15,FZ+.04,dark);hbox(1.7,.05,.1,-.6,2.38,FZ+.05,brass);hbox(1.7,.05,.1,-.6,1.92,FZ+.05,brass);
 hp(new THREE.CylinderGeometry(.1,.11,.03,12),brass,-.6,2.12,FZ+.1).rotation.x=Math.PI/2;
 for(const [tx,ty] of [[-.12,.12],[-.04,.17],[.04,.17],[.12,.12]])hp(new THREE.CylinderGeometry(.035,.035,.03,8),brass,-.6+tx,2.12+ty,FZ+.1).rotation.x=Math.PI/2;
 // Amber strip at the cat door and the amber point on the ridge end is Alon's roof signature.
 hbox(1.6,.07,.07,0,.06,FZ+.1,amber);
 hbox(.1,.42,.1,HW+.22,RY-.05,0,brass);hp(new THREE.SphereGeometry(.12,12,10),amber,HW+.22,RY+.24,0);
 // A short carpet porch strip in front of the cat door on the deck.
 part(new THREE.BoxGeometry(1.4,.04,.6),carpetLight,0,DECK+.02,FZ*S+.35);}
