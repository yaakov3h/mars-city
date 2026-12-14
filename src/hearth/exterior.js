import * as T from 'three';
export const HEARTH_ID='b-hearth-20261214';
export const HEARTH_PLOT={q:7,r:0};
export function buildHearth(parcel,world){const root=new T.Group();root.rotation.y=-Math.PI/2;root.position.y=-.25;parcel.add(root);
const m=(c,roughness=.68,metalness=.12)=>{const material=new T.MeshStandardMaterial({color:c,roughness,metalness});material.userData.preserveRealismSurface=true;return material;};
const copper=m(0xb36343,.57,.31),darkCopper=m(0x743325,.63,.12),brown=m(0x39282b),sand=m(0xb86d4e),pale=m(0xf4c494),teal=m(0x246f70,.55,.22),cyan=m(0x6baa9d),gold=m(0xd99538,.59,.26),black=m(0x29262c),plum=m(0x745a8c), pink=m(0xc887a0),cream=m(0xf2d5ad), green=m(0x566344),red=m(0x89443a),blue=m(0x89c3c6),grass=m(0x83874d),foam=m(0xadc9b6),eyes=m(0x211623),light=m(0xffe7a8,.4,.09);
function mesh(g, mat, x=0,y=0,z=0, par=root){const o=new T.Mesh(g,mat);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;par.add(o);return o;}
const box=(x,y,z,w,h,d,mat,par=root)=>mesh(new T.BoxGeometry(w,h,d),mat,x,y,z,par);
const cyl=(x,y,z,rt,rb,h,mat,n=24,par=root)=>mesh(new T.CylinderGeometry(rt,rb,h,n),mat,x,y,z,par);
function ell(x,y,z,rx,ry,rz,mat,par=root){const o=mesh(new T.SphereGeometry(1,20,14),mat,x,y,z,par);o.scale.set(rx,ry,rz);return o;}
function rod(a,b,r,mat,par=root){a=new T.Vector3(...a); b=new T.Vector3(...b);let o=cyl(...a.clone().lerp(b,.5).toArray(),r,r,a.distanceTo(b),mat,10,par);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.sub(a).normalize());return o;}
function tor(x,y,z,r,t, mat, par=root){return mesh(new T.TorusGeometry(r,t,10,40),mat,x,y,z,par);}
function group(x,y,z,r=0,par=root){const o=new T.Group();o.position.set(x,y,z);o.rotation.y=r;par.add(o);return o;}
let seed=1386; function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/2**32;}
const hex=cyl(0,.04,0,8.95,9.04,.27,darkCopper,6);hex.rotation.y=0;const top=cyl(0,.20,0,8.82,8.95,.18,m(0xc28d70),6);top.rotation.y=0;
const pad=new T.Shape();for(let i=0;i<6;i++){const a=i*Math.PI/3, x=8.60*Math.sin(a), z=8.60*Math.cos(a); if(i)pad.lineTo(x,z);else pad.moveTo(x,z);}pad.closePath();
const trim=mesh(new T.ShapeGeometry(pad),m(0xc99c7a),0,.302,0);trim.rotation.x=-Math.PI/2;trim.castShadow=false;
function ramp(x,w,z1,z2,y1,y2,mat){const o=box(x,(y1+y2)/2-.09,(z1+z2)/2,w,.19,Math.hypot(z2-z1,y2-y1),mat);o.rotation.x=-Math.atan2(y2-y1,z2-z1);return o;}
ramp(.35,2.6,5.0,8.47,.49,-.10,brown);ramp(.35,2.38,5.0,8.47,.60,.01,pale);
for(let i=0;i<7;i++){let z=5+i*.5;box(.35,.626-(z-5)*.168,z,2.26,.012,.021,darkCopper);for(let s of [-1,1])box(.35+s*1.14,.635-(z-5)*.168,z,.1,.017,.26,copper);}
function bollard(x,z){cyl(x,.57,z,.12,.16,.62,brown,8);cyl(x,.86,z,.125,.125,.075,cream,8);cyl(x,.92,z,.145,.13,.056,teal,8);}
for(let z of [5.8,7.6])for(let x of [-1.12,1.82])bollard(x,z);
function cornerDeck(x,y,z,w,d,mat,r=0){const q=group(x,y,z,r);box(0,.02,0,w,.32,d,mat,q);box(0,.19,0,w-.18,.045,d-.18,cream,q);return q;}
cornerDeck(-.30,.43,1.30,8.4,7.1,copper);
const mainX=-1.18, front=4.57, back=-2.13;
box(mainX,2.11,back,6.49,3.05,.28,copper);box(-4.45,2.1,1.18,.29,3.03,6.55,copper);box(2.05,2.17,.84,.26,3.09,5.76,darkCopper);
box(-2.53,1.0,front,3.85,.53,.26,copper);box(-2.53,3.31,front,3.85,.63,.26,copper);box(-4.25,2.13,front,.39,2.52,.26,copper);box(-.56,2.12,front,.25,2.8,.34,copper);box(1.76,2.12,front,.59,2.84,.32,copper);
const glass=new T.MeshPhysicalMaterial({color:0x7bb8ba,metalness:.04,roughness:.15,transparent:true,opacity:.24,side:T.DoubleSide,depthWrite:false});
const w=box(-2.48,2.13,front,3.29,1.94,.070,glass);w.castShadow=false;
for(let x of [-4.11,-3.39,-2.50,-1.56,-.82])box(x,2.13,front+.11,.073,1.95,.09,teal);for(let y of [1.16,3.10])box(-2.46,y,front+.11,3.35,.075,.13,teal);
box(.55,3.37,front,2.15,.41,.36,copper);box(.55,3.55,front+.05,2.44,.11,.46,teal);
for(let x of [-.46,1.55]){box(x,1.99,front+.12,.19,2.87,.24,teal);box(x,1.01,front+.27,.25,.54,.12,cyan);}box(.55,3.28,front+.18,2.13,.19,.25,cyan);
const door=group(-.36,.64,front+.07);const leaf=box(.90,1.24,0,1.83,2.46,.15,gold,door);box(.90,1.24,.087,1.59,2.21,.049,copper,door);box(.90,1.28,.117,1.42,1.96,.022,gold,door);
const dwin=tor(.92,1.64,.14,.40,.052,m(0x342c2a),door);const glassDisc=cyl(.92,1.64,.126,.36,.36,.043,blue,24,door);glassDisc.rotation.x=Math.PI/2;box(1.65,1.14,.147,.05,.23,.06,teal,door);tor(.92,1.64,-.095,.40,.050,black,door);const innerDisc=cyl(.92,1.64,-.098,.36,.36,.036,blue,24,door);innerDisc.rotation.x=Math.PI/2;box(1.65,1.14,-.13,.05,.23,.08,teal,door);
for(let y of [.25,2.2])cyl(-.002,y,.02,.061,.061,.23,black,10,door);
// Articulated interior from imaginary dimensions only.
box(-2.75,.69,2.02,2.8,.1,2.76,plum);for(let i=0;i<16;i++)box(-2.75,.748,.72+i*.17,2.69,.013,.026,pink);
box(-3.32,.91,1.36,1.4,.47,2.1,teal);box(-3.94,1.23,1.36,.27,.83,2.19,teal);for(let z of [.73,1.43,2.12])box(-3.60,1.24,z,.34,.61,.60,cyan);for(let z of [.30,2.42])box(-3.31,1.25,z,1.24,.38,.20,cyan);
cyl(-1.82,.83,1.59,.08,.22,.42,brown);cyl(-1.82,1.055,1.59,.55,.55,.11,gold);
box(.63,.91,-1.73,2.00,.68,.80,teal);box(.63,1.27,-1.73,2.09,.11,.90,cream);for(let x of [-.05,.59,1.25])box(x,1,.0-1.31,.35,.021,.04,copper);
for(let x of [-2.82,-2.10,-1.38,-.66])box(x,2.43,-1.966,.59,.71,.09,iColor(x));function iColor(x){return x===-2.10?pink:x===-.66?teal:gold;}
for(let x of [-3.76,.7]){const o=tor(x,2.33,-1.98,.50,.07,gold);ell(x,2.33,-1.997,.47,.47,.03,blue);}
function plant(x,y,z,s=1,par=root){cyl(x,y+.16*s,z,.23*s,.17*s,.32*s,darkCopper,10,par);for(let i=0;i<7;i++){let a=i*2.399;const o=ell(x+.18*Math.cos(a)*s,y+(.41+.07*(i%3))*s,z+.18*Math.sin(a)*s,.10*s,.26*s,.08*s,i%2?green:grass,par);o.rotation.set(Math.cos(a)*.46,0,Math.sin(a)*.46);}}
plant(1.48,.66,1.67,1.2);plant(-4.22,.46,4.90,1.0);plant(-3.72,.48,5.04,.73);
// Deep projecting copper awning over the entry and front window.
box(-1.23,3.78,4.97,6.87,.27,1.63,darkCopper);box(-1.23,3.96,4.97,7.04,.16,1.81,copper);box(-1.23,4.047,5.02,7.03,.043,1.67,teal);
for(let i=0;i<15;i++)box(-4.59+i*.47,4.09,5.03,.065,.06,1.66,copper);
for(let x of [-4.53,1.97]){rod([x,3.51,4.57],[x,3.82,5.65],.044,gold);}
for(let z of [-1.68,-.72,.24,1.20,2.16,3.12,4.04]){box(2.191,2.05,z,.038,2.56,.037,copper);for(let y of [.81,3.28])cyl(2.21,y,z,.036,.036,.025,gold,8).rotation.z=Math.PI/2;}box(2.218,2.45,2.57,.086,.73,.80,teal);for(let h=0;h<6;h++)box(2.274,2.18+.105*h,2.57,.042,.04,.61,gold);
const pendant=cyl(-2.42,3.43,1.26,.34,.44,.12,light,24);rod([-2.42,3.46,1.26],[-2.42,3.65,1.26],.026,copper);
// Fictitious stacked upper cores and wide outdoor stairs.
for(let x of [-4.16,1.88])for(let z of [-1.89,4.17])box(x,2.16,z,.23,3.44,.23,darkCopper);box(-1.16,3.71,1.21,6.62,.18,6.72,darkCopper);
const stairX=3.65; for(let i=0;i<14;i++){let z=2.99-i*.36,y=.44+i*.249;box(stairX,y,z,1.91,.28,.48,darkCopper);box(stairX,y+.158,z,1.91,.052,.452,gold);if(i%3===0)for(let s of [-1,1])cyl(stairX+s*.86,y+.56,z,.034,.04,.72,teal,9);}
for(let s of [-1,1]){rod([stairX+s*.86,1.09,3.05],[stairX+s*.86,4.35,-1.64],.049,teal);rod([stairX+s*.86,.78,3.05],[stairX+s*.86,4.04,-1.64],.028,copper);}
const mid=cornerDeck(-.19,3.94,-.32,6.03,5.38,plum);cornerDeck(3.84,3.94,-2.35,2.06,1.59,plum); const core2=group(.15,4.16,-.10,.095);
box(-1.03,1.22,-1.32,4.82,2.44,.21,plum,core2);box(-3.36,1.22,.1,.19,2.44,3.1,plum,core2);box(1.39,1.22,-.02,.22,2.44,2.72,copper,core2);
box(-1.12,.30,1.45,4.7,.59,.24,pink,core2);box(-1.12,2.17,1.45,4.70,.55,.27,plum,core2);
const uWindow=box(-1.15,1.22,1.45,4.41,1.39,.054,glass,core2);uWindow.castShadow=false;
for(let x of [-3.35,-2.68,-1.88,-1.10,-.31,.42,1.0])box(x,1.22,1.52,.071,1.44,.10,plum,core2);
box(.95,1.19,.49,1.02,2.33,.17,teal,core2);box(.95,1.17,.59,.80,2.12,.045,cyan,core2);box(1.25,1.12,.65,.064,.20,.075,gold,core2);
box(-1.12,2.52,.02,4.94,.26,3.48,plum,core2);box(-1.12,2.68,.03,5.11,.095,3.61,darkCopper,core2);for(let i=0;i<9;i++)box(.09-i*.41,2.76,1.68,.053,.10,.16,gold,core2);
box(-2.28,.34,.22,1.60,.56,.65,pink,core2);plant(-2.97,.11,-.39,1.03,core2);plant(-.69,.07,.48,1.1,core2);
function rail(points,y,par=root){for(let i=0;i<points.length;i++){const [x,z]=points[i];cyl(x,y+.43,z,.035,.045,.86,teal,8,par);if(i){const [px,pz]=points[i-1];for(let h of [.40,.82])rod([px,y+h,pz],[x,y+h,z],h>.5?.038:.024,h>.50?teal:gold,par);}}}
rail([[-2.9,-2.43],[-2.9,-1.4],[-2.9,-.4],[-2.9,.8],[-2.9,2.48],[-2.1,2.48],[-1.1,2.48],[-.1,2.48],[.9,2.48],[1.7,2.48],[2.45,2.48],[2.88,2.48],[2.88,1.55],[2.88,.75]],.24,mid); rail([[4.79,-1.61],[4.79,-2.44],[4.79,-3.07],[3.84,-3.07],[2.9,-3.07]],4.13);for(let x of [1.83,2.31,2.73])plant(x,4.17,1.96,.62);
// Round glass canopy, only on the terrace. Ribs are distinct from transparent glazing.
const tower=group(-2.43,6.78,-.54,.28);cyl(0,.10,0,2.02,1.80,.31,copper,36,tower);cyl(0,.33,0,1.92,1.99,.18,teal,36,tower);cyl(0,.45,0,1.68,1.79,.1,cream,36,tower);
const canopy=mesh(new T.SphereGeometry(1.82,32,16,0,Math.PI*2,0,Math.PI/2),glass,0,.51,0,tower);canopy.scale.y=1.16;canopy.castShadow=false;
for(let i=0;i<10;i++){const a=i*Math.PI/5, pts=[];for(let j=0;j<=18;j++){let t=Math.PI*.5*j/18;pts.push(new T.Vector3(1.82*Math.sin(t)*Math.cos(a),.51+2.11*Math.cos(t),1.82*Math.sin(t)*Math.sin(a)));}mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),20,.039,6,false),copper,0,0,0,tower);}
for(let h of [.66,1.29,1.87]){const r=1.82*Math.sqrt(1-((h-.51)/2.11)**2);tor(0,h,0,r,.035,teal,tower).rotation.x=Math.PI/2;}
for(let i=0;i<9;i++){const a=i*.7;if(i!==1&&i!==2)plant(1.08*Math.cos(a),.51,1.08*Math.sin(a),.95,tower);}
for(let z of [-1.36,0,.92])rod([-3.94,6.46,z],[-4.05,7.10,z],.056,gold);
const tank=group(2.98,.34,-3.8);cyl(0,.65,0,.89,.89,1.3,teal,16,tank);ell(0,1.29,0,.89,.34,.89,teal,tank);for(let y of [.22,.82,1.14])cyl(0,y,0,.91,.91,.068,copper,16,tank);rod([0,1.63,0],[0,2.75,0],.063,copper,tank);ell(0,2.78,0,.14,.14,.14,gold,tank);
const tallFin=group(-4.15,4.49,-1.1,.13);const spar=box(0,1.07,0,.23,5.85,.68,darkCopper,tallFin);spar.rotation.z=.17;const vane=box(.09,1.30,.33,.18,5.05,.14,gold,tallFin);vane.rotation.z=.17;rod([-.38,2.6,.03],[-.64,4.75,.12],.039,copper,tallFin);ell(-.64,4.75,.12,.105,.105,.105,teal,tallFin);
for(let i=0;i<9;i++){let x=-6.1+rand()*1.85,z=1.2+rand()*4.55;const o=mesh(new T.DodecahedronGeometry(.17+rand()*.21,0),sand,x,.39,z);o.scale.y=.6;}
function cat(x,y,z,s,a,color,mark,par=root){const q=group(x,y,z,a,par);q.scale.setScalar(s);ell(0,.54,-.16,.45,.46,.67,color,q);ell(0,.67,.21,.37,.38,.34,color,q);ell(0,.96,.52,.39,.36,.30,color,q);ell(0,.85,.745,.21,.14,.108,mark,q);
for(let k of [-1,1]){const ear=mesh(new T.ConeGeometry(.176,.36,3),color,k*.24,1.26,.45,q);ear.rotation.y=Math.PI*.18;ear.rotation.z=-k*.19;const inner=mesh(new T.ConeGeometry(.090,.22,3),pink,k*.244,1.25,.534,q);inner.rotation.y=Math.PI*.17;inner.rotation.z=-k*.19;ell(k*.146,1.003,.783,.069,.058,.025,gold,q);ell(k*.146,1.004,.805,.025,.043,.011,eyes,q);ell(k*.21,.215,.49,.164,.15,.247,color,q);ell(k*.32,.40,-.39,.22,.25,.27,color,q);for(let j=0;j<3;j++)rod([k*.12,.85-j*.034,.83],[k*(.42+.03*j),.91-j*.068,.79],.008,cream,q);}
ell(0,.879,.833,.057,.032,.028,brown,q);const tail=new T.CatmullRomCurve3([[.29,.46,-.58],[.58,.51,-.79],[.89,.69,-.71],[1.02,.93,-.52],[.93,1.05,-.3]].map(a=>new T.Vector3(...a)));mesh(new T.TubeGeometry(tail,19,.087,9,false),color,0,0,0,q);
return q;}
cat(-2.88,4.11,5.12,1.14,.78,gold,cream);cat(.29,.55,1.17,.48,.19,black,cream,tower);


box(-2.45,3.34,front+.151,2.1,.42,.075,brown);
box(-2.45,3.19,front+.199,1.94,.026,.011,cyan);
const canvas=document.createElement('canvas');canvas.width=512;canvas.height=104;const ctx=canvas.getContext('2d');ctx.direction='rtl';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#f8dcac';ctx.font='bold 61px Arial';ctx.fillText('בית הסף',256,54);const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;
mesh(new T.PlaneGeometry(2.02,.409),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}),-2.45,3.34,front+.196);
// The turquoise/brass entrance key occupies the original porthole on the door leaf.
const key=group(.92,1.64,.15,0,door);key.visible=false;
const rim=m(0xd18b54,.63,.41),mint=m(0x47d8c1,.63,.32),navy=m(0x1f3147,.63,.15);
for(const [z,rt,rb,h,mat] of [[.015,.62,.49,.11,navy],[.115,.54,.62,.09,rim],[.185,.46,.51,.09,mint]])cyl(0,0,z,rt,rb,h,mat,12,key).rotation.x=Math.PI/2;
const keyArt=document.createElement('canvas');keyArt.width=keyArt.height=128;
const g=keyArt.getContext('2d');g.fillStyle='#133744';g.fillRect(0,0,128,128);g.strokeStyle='#f9d99c';g.lineWidth=4;g.beginPath();g.arc(64,64,57,0,Math.PI*2);g.stroke();
g.strokeStyle='#a1ffe1';g.lineWidth=6;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(72,36);g.lineTo(96,36);g.lineTo(96,92);g.lineTo(72,92);g.moveTo(35,64);g.lineTo(77,64);g.moveTo(63,51);g.lineTo(77,64);g.lineTo(63,77);g.stroke();
const keyTex=new T.CanvasTexture(keyArt);keyTex.colorSpace=T.SRGBColorSpace;
mesh(new T.CircleGeometry(.442,36),new T.MeshBasicMaterial({map:keyTex}),0,0,.234,key);
key.traverse(o=>{o.userData.noMerge=true;});
const target=cyl(0,0,.14,.69,.69,.24,new T.MeshBasicMaterial({visible:false}),24,key);target.rotation.x=Math.PI/2;
target.userData={...parcel.userData,experience:HEARTH_ID,noMerge:true,doorKey:key};world.hit.push(target);
return {root,door,target};
                                         }
