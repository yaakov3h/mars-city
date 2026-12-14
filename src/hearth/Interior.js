import * as T from 'three';
import data from './layout.json';
const {walkables,roomLabels,planSegments,partitionPlan,cal,poses,livingHinge,livingEnd}=data;
const X=n=>(n-cal[0][0])/(cal[1][0]-cal[0][0])-6.8;
const Z=n=>(n<=310?(n-cal[0][1])/(cal[2][1]-cal[0][1]):(310-cal[0][1])/(cal[2][1]-cal[0][1])+(n-310)*(8-(310-cal[0][1])/(cal[2][1]-cal[0][1]))/(cal[4][1]-310))-6.5;
const P=([x,z])=>[X(x),Z(z)];
const m=(c)=>new T.MeshStandardMaterial({color:c,roughness:.78});
const line=m(0x6d3731), sand=m(0xd8a87e), bright=m(0xf0cf9f), rust=m(0x9a4233), gold=m(0xd79444), rose=m(0xc56b61), olive=m(0x777e4c), jade=m(0x2e6867), lilac=m(0x92728d), dark=m(0x4c302f), glass=new T.MeshStandardMaterial({color:0x61bdb5,transparent:true,opacity:.37,depthWrite:false,roughness:.27});
export function startInterior(host, onDoorChange){
const scene=new T.Scene();scene.background=new T.Color('#d8a387');scene.fog=new T.Fog('#d8a387',28,75);const a=new T.HemisphereLight(0xffecd1,0xa45f5e,2.45), sun=new T.DirectionalLight(0xffdeab,2.22);sun.position.set(-7,17,-11);scene.add(a,sun);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:.2,far:45});sun.shadow.normalBias=.02;
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.04;host.append(renderer.domElement);
const ceiling=new T.Group();scene.add(ceiling);const wallSet=new T.Group(), fixtures=new T.Group(), floorSet=new T.Group(), doorSet=new T.Group(), contrast=new T.Group();scene.add(wallSet,fixtures,floorSet,doorSet,contrast);const blockers=[];const leaves=new Map();
const mesh=(g,material,x,y,z,par=fixtures)=>{const ob=new T.Mesh(g,material);ob.position.set(x,y,z);ob.castShadow=true;ob.receiveShadow=true;par.add(ob);return ob;};
const box=(x,y,z,w,h,d,mat,p)=>mesh(new T.BoxGeometry(w,h,d),mat,x,y,z,p);
const cylinder=(x,y,z,r,s,h,mat,p,N=20)=>mesh(new T.CylinderGeometry(r,s,h,N),mat,x,y,z,p);
const ball=(x,y,z,sx,sy,sz,mat,p)=>{const o=mesh(new T.SphereGeometry(1,16,12),mat,x,y,z,p);o.scale.set(sx,sy,sz);return o;};
function beam(A,B,y,h,t,mat,p=wallSet){const [x,z]=P(A),[u,v]=P(B),L=Math.hypot(u-x,v-z);if(L<.003)return;const o=box((x+u)/2,y,(z+v)/2,L+.016,h,t,mat,p);o.rotation.y=-Math.atan2(v-z,u-x);return o;}
function polyFloor(poly,y,mat,part=floorSet){const shp=new T.Shape();poly.map(P).forEach(([x,z],i)=>i?shp.lineTo(x,-z):shp.moveTo(x,-z));shp.closePath(); const o=mesh(new T.ShapeGeometry(shp),mat,0,y,0,part);o.rotation.x=-Math.PI/2;}
polyFloor(walkables[0],.005,sand);polyFloor(walkables[1],.01,olive);polyFloor(walkables[0],-.095,dark);const ceilingMat=m(0xb47458);ceilingMat.side=T.BackSide;polyFloor(walkables[0],2.58,ceilingMat,ceiling);
const terrain=box(0,-.23,0,80,.24,80,m(0xc68769),floorSet);terrain.castShadow=false;
const H=2.53;
for(const [A,B] of planSegments.walls){const [x,z]=P(A),[u,v]=P(B);blockers.push([x,z,u,v]);beam(A,B,H/2,H,.115,bright);beam(A,B,.099,.148,.135,rust);beam(A,B,H+.025,.095,.148,line);}
for(const [A,B] of planSegments.windows){const [x,z]=P(A),[u,v]=P(B);blockers.push([x,z,u,v]);beam(A,B,.46,.92,.12,bright);beam(A,B,2.35,.35,.12,bright);beam(A,B,1.53,1.22,.04,glass);for(const k of [.94,2.14])beam(A,B,k,.064,.14,jade);}
for(const [A,B] of planSegments.rails){const [x,z]=P(A),[u,v]=P(B);blockers.push([x,z,u,v]);beam(A,B,.16,.31,.09,line);beam(A,B,.98,.047,.078,jade);for(let i=0,N=Math.ceil(Math.hypot(u-x,v-z)/.43);i<=N;i++)box(x+(u-x)*i/N,.62,z+(v-z)*i/N,.044,.73,.045,jade,wallSet);}
for(const [x1,y1,x2,y2] of partitionPlan){const [x,z]=P([x1,y1]),[u,v]=P([x2,y2]);box((x+u)/2,H/2,(z+v)/2,Math.abs(u-x),H,Math.abs(v-z),bright,wallSet);blockers.push([x,z,u,v]);}
const labels={entry:'כניסה',entryBath:'רחצה ליד הכניסה',parentsBath:'רחצת הורים',closet:'ארון',parents:'חדר הורים',bedWest:'חדר א׳',bedEast:'חדר ב׳',steel:'דלת מגן',wood:'דלת פנימית',central:'רחצה מרכזית',service:'חדר שירות',corridor:'מסדרון',balcony:'ויטרינה, צד אחד',balconyOther:'ויטרינה, הצד השני'};
for(const [A,B] of planSegments.doors){beam(A,B,2.32,.42,.125,bright);for(const Q of [A,B]){const [x,z]=P(Q);box(x,1.06,z,.085,2.12,.085,jade,wallSet);}beam(A,B,2.13,.075,.138,jade);}
function makeLeaf(id, A, B, C, mat=rust, slider=false){const [x,z]=P(A),[u,v]=P(B),[i,j]=P(C);const group=new T.Group();group.position.set(x,0,z);group.rotation.y=-Math.atan2(v-z,u-x);doorSet.add(group);const length=Math.hypot(u-x,v-z); const leaf=box(length*.5,1.04,0,length,2.05,.05,mat,group);leaf.userData.door=id;for(const d of [-1,1]){const ob=box(length*.82,1.03,d*.061,.064,.15,.05,gold,group);ob.userData.door=id;const seam=box(length*.5,1.78,d*.032,length*.8,.034,.014,gold,group);seam.userData.door=id;}const r0=group.rotation.y; let a=-Math.atan2(j-z,i-x)-r0;while(a>Math.PI)a-=2*Math.PI;while(a< -Math.PI)a+=2*Math.PI;leaves.set(id,{group,x,z,u,v,i,j,r0,a,length,open:false,slider});}
for(const [id,[closed,open]] of Object.entries(poses))if(closed&&open)makeLeaf(id,...closed,open[1],id==='entry'?gold:id==='steel'?dark:id==='central'||id==='parentsBath'?jade:rust);
makeLeaf('corridor',livingHinge,livingEnd[0],livingEnd[1],lilac);
{const [A,B]=planSegments.doors[1], mid=[(A[0]+B[0])/2,A[1]];makeLeaf('balcony',mid,B,A,jade,true);makeLeaf('balconyOther',A,mid,mid,jade,true);for(const id of ['balcony','balconyOther']){const h=leaves.get(id);h.group.children[0].material=glass;h.group.children[0].castShadow=false;for(const y of [.043,2.04])box(h.length*.5,y,0,h.length,.061,.066,jade,h.group).userData.door=id;for(const x of [.025,h.length-.025])box(x,1.04,0,.059,2.05,.067,jade,h.group).userData.door=id;h.group.position.z+=(id==='balcony'?.032:-.032);h.x=h.group.position.x;h.z=h.group.position.z;h.j=h.z;}}

const fixtureBlocks=[];
let sr=104;const rnd=()=>((sr=(sr*1664525+1013904223)>>>0)/2**32);for(let j=0;j<40;j++){let ang=rnd()*6.283,r=9+rnd()*14;const ob=mesh(new T.DodecahedronGeometry(.15+rnd()*.6,0),j%4?rust:line,r*Math.cos(ang),-.07,r*Math.sin(ang),floorSet);ob.scale.y=.4+rnd()*.6;ob.rotation.y=ang;}
for(let j=0;j<10;j++){const ang=j*.63+.45,r=28+rnd()*13;const ob=mesh(new T.ConeGeometry(3+rnd()*4,1+rnd()*4,5),sand,r*Math.cos(ang),.3,r*Math.sin(ang),floorSet);ob.scale.z=.49+rnd()*.5;ob.rotation.y=ang;}
function rug(x,z,w,d,palette=[lilac,rose,gold]){const [u,v]=P([x,z]);const g=new T.Group();g.position.set(u,.02,v);fixtures.add(g);const r=ball(0,.014,0,w*.5,.019,d*.5,palette[0],g);for(let i=0;i<15;i++){const a=i/7-1;box(0,.035,a*d*.43,Math.sqrt(1-a*a)*w*.94,.013,.023,i%2?palette[1]:palette[2],g);}}
function cushion(x,z,rx,rz,color){const [u,v]=P([x,z]);ball(u,.21,v,rx,.17,rz,color);for(let i=0;i<4;i++)ball(u+(i-1.5)*rx*.35,.364,v,.014,.013,.014,bright);}
function plant(x,z,s){const [u,v]=P([x,z]);cylinder(u,.135*s,v,.24*s,.19*s,.27*s,rust);for(let i=0;i<9;i++){const a=i*2.4;const o=ball(u+.14*Math.cos(a)*s,(.34+(i%4)*.09)*s,v+.14*Math.sin(a)*s,.095*s,.24*s,.07*s,i%2?olive:jade);o.rotation.set(Math.cos(a)*.52,0,Math.sin(a)*.52);}}
function lamp(x,z,drop=1){const [u,v]=P([x,z]);const y=2.20-drop*.21; const orb=ball(u,y,v,.145,.145,.145,bright);orb.material=bright.clone();orb.material.emissive.set(0xffb569);orb.material.emissiveIntensity=.32;cylinder(u,(y+2.5)*.5,v,.013,.013,2.5-y,dark);const r=mesh(new T.TorusGeometry(.181,.013,6,24),gold,u,y,v);r.rotation.x=.9;}
function pendant(x,z,kind,drop=0){
 const g=local(x,z,0), y=2.32-drop;const glow=bright.clone();glow.emissive.set(0xffab58);glow.emissiveIntensity=.52;
 cylinder(0,2.54,0,.091,.105,.058,gold,g,12);cylinder(0,(2.53+y)*.5,0,.015,.015,2.53-y,dark,g,8);
 if(kind==='lantern'){cylinder(0,y,0,.15,.20,.26,glow,g,8);for(const v of [-.123,.01,.12]){const r=tor(v<0?.20:.155,.015,0,y+v,0,jade,g);r.rotation.x=Math.PI*.5;}for(let i=0;i<8;i++){const a=i*Math.PI/4;const c=cylinder(.175*Math.cos(a),y,.175*Math.sin(a),.014,.014,.255,rope,g,6);c.rotation.z=.15*Math.cos(a);c.rotation.x=-.15*Math.sin(a);}}
 else if(kind==='halo'){const ring=tor(.285,.027,0,y,0,gold,g);ring.rotation.x=Math.PI*.5;const inner=tor(.251,.019,0,y-.027,0,glow,g);inner.rotation.x=Math.PI*.5;ball(0,y,0,.13,.068,.13,jade,g);}
 else if(kind==='shell'){cylinder(0,y+.04,0,.095,.26,.17,rust,g,12);cylinder(0,y-.047,0,.219,.219,.033,glow,g,12);const r=tor(.244,.02,0,y-.045,0,gold,g);r.rotation.x=Math.PI*.5;}
 else{for(let i=0;i<3;i++){const a=i*2*Math.PI/3;const u=.17*Math.cos(a),v=.17*Math.sin(a);ball(u,y-.085*i,v,.084,.099,.084,glow,g);cylinder(u,(y-.085*i+2.45)*.5,v,.009,.009,2.45-y+.085*i,gold,g,6);} }
}
function table(x,z,r=.35,h=.32){const [u,v]=P([x,z]);cylinder(u,h*.51,v,r*.44,r*.62,h*.92,dark);cylinder(u,h,v,r,r*.94,.11,gold);cylinder(u,h+.065,v,r*.63,r*.61,.023,jade,fixtures,16);fixtureBlocks.push([u,v,r*.8]);}
function bed(x,z,palette,turn=false){const [u,v]=P([x,z]);const g=new T.Group();g.position.set(u,0,v);g.rotation.y=turn?Math.PI/2:0;fixtures.add(g);const style=z<600?'orbit':x>800?'dune':'leaf';box(0,.16,0,1.55,.30,1.87,dark,g);box(0,.37,0,1.47,.23,1.81,bright,g);box(0,.543,.22,1.47,.137,1.28,palette,g);box(0,.62,.57,1.45,.024,.12,gold,g);for(const x of [-.35,.35])ball(x,.54,-.59,.26,.115,.17,lilac,g);const rim=mesh(new T.TorusGeometry(.54,.043,9,40,style==='orbit'?Math.PI*1.18:Math.PI),style==='orbit'?gold:style==='dune'?rose:jade,0,.64,-.848,g);rim.scale.set(1.24,style==='dune'?.69:1.09,1);rim.rotation.z=style==='orbit'?-.19:0;for(let n=0;n<7;n++){const c=style==='orbit'?(n%2?lilac:rose):style==='dune'?(n%2?olive:rose):(n%2?jade:olive);const el=box(0,.623,.03+n*.163,1.30,.019,.032,c,g);el.rotation.y=(n%2?1:-1)*.07;}fixtureBlocks.push([u,v,.64]);}
function cabinet(x,z,w,d,palette){const [u,v]=P([x,z]);box(u,.45,v,w,.89,d,palette);box(u,.93,v,w+.077,.09,d+.065,gold);for(let k=0;k<3;k++)box(u+(k-1)*w/3,.6,v+d*.5+.016,w*.16,.03,.026,dark);fixtureBlocks.push([u,v,Math.min(w,d)*.43]);}
function tor(r,t,x,y,z,mat,par){return mesh(new T.TorusGeometry(r,t,8,28),mat,x,y,z,par);}
function local(x,z,y=0,rot=0,par=fixtures){const [u,v]=P([x,z]); const g=new T.Group(); g.position.set(u,y,v);g.rotation.y=rot;par.add(g);return g;}
function curved(points,r,mat,par){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),22,r,7,false),mat,0,0,0,par);}
const pearl=m(0xf7d6b6), ash=m(0x483143), aqua=new T.MeshStandardMaterial({color:0x4cdad2,roughness:.29,metalness:.22,emissive:0x14565a,emissiveIntensity:.65}), white=m(0xffdfc4), rope=m(0xc6a06c);
function kitchenBuild(){
 const sink=local(437,68);box(0,.44,0,1.48,.86,.61,jade,sink);box(0,.86,0,1.50,.075,.63,gold,sink);for(let i=0;i<4;i++){box(-.55+i*.36,.47,.316,.305,.60,.042,i%2?jade:olive,sink);box(-.55+i*.36,.62,.343,.13,.032,.028,gold,sink);}
 ball(0,.94,.035,.38,.15,.235,pearl,sink);ball(0,1.01,.043,.332,.082,.192,aqua,sink);ball(0,1.087,.043,.30,.025,.172,aqua,sink);
 curved([[-.275,.908,-.154],[-.275,1.234,-.154],[-.23,1.407,-.143],[-.08,1.485,-.054],[.012,1.448,.029]],.043,gold,sink);
 const plume=curved([[.012,1.411,.032],[.035,1.361,.080],[.057,1.29,.100],[.078,1.18,.103],[.087,1.07,.104]],.015,aqua,sink),drops=Array.from({length:17},(_,i)=>ball(.02,1.42,.04,.013+(i%3)*.004,.023,.013,aqua,sink));
 const ripple=tor(.102,.012,.084,1.075,.105,aqua,sink);ripple.rotation.x=-Math.PI/2;
 fixtureBlocks.push([...P([437,68]),.275]);
 const oven=local(554,77,0,-.12);box(0,.44,0,.90,.85,.67,ash,oven);box(0,.83,0,.94,.097,.72,rose,oven);cylinder(0,.90,0,.24,.24,.055,ash,oven,30);cylinder(0,.935,0,.158,.158,.036,rust,oven,30);
 box(0,.40,.342,.64,.62,.061,copperOven(),oven);const watcher=tor(.231,.04,0,.42,.386,gold,oven);ball(0,.42,.380,.185,.185,.035,ash,oven);for(let i=0;i<4;i++)box(-.102+i*.065,.42,.415,.024,.175,.014,rose,oven);
 curved([[-.26,.67,.367],[-.24,.746,.426],[.24,.746,.426],[.26,.67,.367]],.028,gold,oven);for(const x of [-.31,.30]){const knob=cylinder(x,.72,.369,.041,.041,.064,gold,oven,12);knob.rotation.x=Math.PI/2;}
 for(let j=0;j<7;j++)box(-.33+j*.11,.11,.39,.053,.065,.025,rust,oven);fixtureBlocks.push([...P([554,77]),.29]);
 return {plume,drops,ripple};
}
function copperOven(){return m(0xa35039);}
const water=kitchenBuild();
function animateWater(t,on){water.plume.visible=water.ripple.visible=on;water.drops.forEach((o,i)=>{o.visible=on;if(!on)return;const k=(t*2.4+i*.072)%1;o.position.set(.012+.079*k+.012*Math.sin(11*k+i),1.411-.31*k*k,.032+.074*Math.sin(k*1.45));});const n=1+.27*Math.sin(t*7);water.ripple.scale.set(n,n,n);}
function fitBath(x,z,s,rot,tub){const g=local(x,z,0,rot);g.scale.setScalar(s);
 box(0,.41,.30,.59,.76,.42,lilac,g);box(0,.80,.29,.66,.09,.50,rose,g);ball(0,.856,.29,.23,.076,.155,pearl,g);ball(0,.926,.29,.166,.014,.113,jade,g);curved([[-.14,.82,.09],[-.14,1.067,.09],[-.08,1.105,.15],[0,1.077,.20]],.024,gold,g);
 tor(.224,.028,0,1.32,.096,gold,g);ball(0,1.32,.093,.197,.197,.015,aqua,g);
 box(.88,.68,.16,.323,.55,.185,pearl,g);ball(.88,.375,.36,.208,.146,.258,pearl,g);const seat=tor(.176,.024,.88,.513,.382,pearl,g);seat.rotation.x=Math.PI/2;seat.scale.set(1,1.25,1);ball(.88,.479,.382,.150,.020,.185,jade,g);ball(.88,.18,.31,.128,.15,.145,pearl,g);
 if(tub){const t=local(x+64,z+52);t.scale.setScalar(s);box(0,.22,0,.68,.43,1.43,rose,t);box(0,.424,0,.74,.075,1.52,pearl,t);ball(0,.457,0,.299,.059,.625,jade,t);curved([[.29,.42,-.58],[.29,.67,-.58],[.23,.725,-.58],[.15,.70,-.50]],.028,gold,t);}
 else{const sh=local(x-5,z+55);sh.scale.setScalar(s);box(0,.062,0,.81,.12,.79,lilac,sh);box(0,.132,0,.72,.04,.70,pearl,sh);box(-.38,.94,0,.065,1.75,.77,glass,sh).castShadow=false;for(let i=0;i<2;i++)box(-.405,.88,-.34+i*.68,.037,1.56,.044,gold,sh);curved([[.29,.74,-.31],[.29,1.78,-.31],[.22,1.82,-.28],[.14,1.81,-.22]],.026,gold,sh);cylinder(.13,1.79,-.206,.085,.10,.042,pearl,sh);}
 pendant(x+20,z+32,tub?'halo':'shell',.04);
}
function catToy(x,z,h,s,rot,coat){const g=local(x,z,h,rot);g.scale.setScalar(s);const stripe=coat===dark?lilac:gold;
 ball(0,.32,-.07,.216,.255,.343,coat,g);ball(0,.55,.193,.210,.205,.191,coat,g);ball(0,.505,.331,.128,.085,.066,pearl,g);ball(0,.532,.396,.029,.020,.018,ash,g);
 for(const k of [-1,1]){const ear=mesh(new T.ConeGeometry(.090,.195,3),coat,k*.125,.737,.165,g);ear.rotation.y=.49;ear.rotation.z=-k*.18;ball(k*.094,.594,.353,.035,.031,.015,gold,g);ball(k*.094,.594,.366,.012,.026,.010,ash,g);ball(k*.103,.075,.206,.092,.074,.15,coat,g);for(let j=0;j<3;j++)curved([[k*.057,.504-j*.022,.368],[k*.17,.54-j*.041,.41],[k*(.235+.006*j),.555-j*.056,.39]],.003,pearl,g);}
 curved([[.105,.25,-.25],[.30,.17,-.42],[.424,.30,-.391],[.438,.47,-.283],[.368,.56,-.204]],.042,coat,g);box(0,.427,.259,.247,.042,.028,stripe,g);}
function catClimb(x,z){const g=local(x,z,0,.23);cylinder(0,.10,0,.44,.51,.19,ash,g,8);for(const [a,b,h] of [[-.21,-.13,1.46],[.204,.185,.97],[.31,-.19,.52]]){cylinder(a,h*.5,b,.065,.066,h,rope,g,12);for(let j=0;j<(h-.20)/.055;j++){const o=tor(.067,.008,a,.17+j*.055,b,rose,g);o.rotation.x=Math.PI/2;}cylinder(a,h+.023,b,.292,.301,.084,lilac,g,9);}
 tor(.198,.043,-.21,1.55,-.13,gold,g).rotation.x=Math.PI/2;
 fixtureBlocks.push([...P([x,z]),.31]);}
catClimb(300,758);catToy(283,750,1.51,.51,3.3,rust);catToy(380,634,.012,.52,2.65,dark);catToy(425,924,.012,.43,.58,gold);
for(const [i,z] of [594,617,639].entries()){const g=local(249,z,.62+i*.31,Math.PI/2);box(0,0,0,.38,.071,.31,lilac,g);box(0,-.086,-.09,.045,.18,.057,gold,g);}

// All display furniture below was modeled for this scene. No furnishings are taken from the reference model.
rug(396,678,3.30,2.67);table(399,683,.47,.27);for(const [i,[x,z]] of [[332,690],[362,742],[421,751],[462,703],[468,644],[363,627]].entries())cushion(x,z,.32,.30,[rust,rose,lilac,olive,gold,jade][i]);plant(275,771,1.22);plant(535,752,1.22);pendant(389,674,'halo',.27);pendant(436,673,'lantern',.12);pendant(340,628,'cluster',.09);
rug(489,405,1.5,1.42,[jade,bright,olive]);table(488,401,.43,.56);for(const [x,z] of [[453,403],[522,403],[488,365]])cushion(x,z,.24,.24,rust);pendant(488,401,'lantern',.22);
plant(362,103,.60);pendant(468,151,'shell',.06);pendant(525,151,'shell',.10);
rug(214,298,1.03,1.32,[rust,bright,jade]);plant(169,322,.72);pendant(214,290,'cluster',.07);
rug(116,645,1.71,2.1,[olive,gold,rose]);cushion(83,683,.47,.35,lilac);cushion(149,684,.45,.34,rust);table(102,628,.32,.24);plant(58,707,.97);pendant(119,646,'lantern',.13);
bed(967,454,rose);rug(862,473,1.36,1.8,[lilac,bright,rust]);plant(1011,361,.78);pendant(949,442,'halo',.08);plant(999,525,.58);cabinet(899,388,.55,.48,lilac);
bed(674,762,jade);rug(743,765,1.05,1.60,[rust,gold,bright]);pendant(697,706,'lantern',.12);plant(755,832,.58);
bed(935,751,lilac);rug(872,773,1.26,1.58,[jade,gold,bright]);pendant(916,706,'cluster',.09);cabinet(983,797,.57,.48,olive);
fitBath(653,335,.88,0,true);fitBath(802,184,.76,0,false);fitBath(94,356,.69,0,false);
plant(715,250,.57);cabinet(692,224,.63,.41,olive);plant(386,937,1.24);plant(548,944,1.23);rug(413,901,1.72,1.2);cushion(462,927,.42,.36,rust);cushion(464,874,.38,.33,lilac);table(419,903,.28,.24);
function textile(x1,z1,y){const [x,z]=P([x1,z1]);box(x,y,z,1.10,.74,.045,lilac);for(let j=0;j<7;j++){const a=box(x-.40+j*.134,y,z+.032,.062,.38,.016,j%2?rose:gold);a.rotation.z=(j%2?1:-1)*.44;}for(let j=0;j<13;j++)box(x-.47+j*.077,y-.42,z+.035,.023,.12,.01,bright);box(x,y+.39,z,1.18,.055,.075,dark);}
textile(902,540,1.60);const mural=new T.Group();fixtures.add(mural);const [mx,mz]=P([247,703]);mural.position.set(mx,1.68,mz);mural.rotation.y=Math.PI/2;box(0,0,0,1.05,.69,.038,lilac,mural);for(let j=0;j<7;j++){const a=box(-.38+j*.125,0,.031,.068,.41,.018,j%2?rose:gold,mural);a.rotation.z=(j%2?1:-1)*.44;}


const camera=new T.PerspectiveCamera(62,1,.065,100);const ray=new T.Raycaster(), mouse=new T.Vector2();let mode='entry',yaw=0,pitch=0,frame,drag,dx=0,dy=0;let xyz=P([218,239]);let moving=new Set(), stick=[0,0], lastTime=0, waterOn=true;
const spots={entry:[[218,239],[301,292]],lounge:[[307,525],[434,704]],terrace:[[306,1009],[456,903]],bed:[[834,516],[954,453]],kitchen:[[494,234],[492,77]],bath:[[727,451],[696,375]],smallBath:[[131,470],[105,395]],parentsBath:[[884,284],[816,223]],catRoom:[[297,591],[318,731]],bedWest:[[711,639],[680,760]],bedEast:[[870,643],[936,753]],balconyDoor:[[349,722],[349,833]]};
const poly=walkables.map(r=>r.map(P));const inPoly=([x,z],a)=>a.reduce((inside,p,i)=>{const q=a[(i+1)%a.length];return (p[1]>z)!==(q[1]>z)&&x<(q[0]-p[0])*(z-p[1])/(q[1]-p[1])+p[0]?!inside:inside;},false);
const distance=(x,z,a,b,c,d)=>{const t=Math.max(0,Math.min(1,((x-a)*(c-a)+(z-b)*(d-b))/((c-a)**2+(d-b)**2||1)));return Math.hypot(x-a-t*(c-a),z-b-t*(d-b));};
const canWalk=(x,z)=> poly.some(r=>inPoly([x,z],r))&&!blockers.some(p=>distance(x,z,...p)<.13)&&![...leaves.values()].some(h=>{const ty=h.group.rotation.y;const {x:a,z:b}=h.group.position;return distance(x,z,a,b,a+h.length*Math.cos(ty),b-h.length*Math.sin(ty))<.136;})&&!fixtureBlocks.some(([a,b,r])=>Math.hypot(x-a,z-b)<r+.11);
function place(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;camera.aspect=w/h;const aspect=w/h;const base=['kitchen','bath','smallBath','parentsBath'].includes(mode)?79:68;const mobileWide=2*Math.atan(Math.tan(34*Math.PI/180)/aspect)*180/Math.PI;camera.fov=mode==='overview'?(aspect<.73?71:aspect<.87?64:51):aspect<1.05?Math.min(102,Math.max(base,mobileWide)):base;camera.updateProjectionMatrix();renderer.setSize(w,h,false);}
const observer=new ResizeObserver(place);observer.observe(host);
function toggle(id){const o=leaves.get(id);if(!o)return;o.open=!o.open;if(o.slider&&o.open){const other=id==='balcony'?'balconyOther':'balcony';if(leaves.get(other).open){leaves.get(other).open=false;onDoorChange(other,false);}}onDoorChange(id,o.open);}
function setMode(v){clear();mode=v;ceiling.visible=v!=='overview';if(v==='overview'){}else{const [A,B]=spots[v]||spots.entry;xyz=P(A);const [x,z]=P(B);yaw=Math.atan2(x-xyz[0],z-xyz[1]);pitch=({lounge:-.21,terrace:-.32,bed:-.29,entry:-.20,kitchen:-.41,bath:-.44,smallBath:-.47,parentsBath:-.43,catRoom:-.17,bedWest:-.41,bedEast:-.41,balconyDoor:-.22})[v]??-.19;}place();}
renderer.domElement.addEventListener('pointerdown',e=>{drag=[e.offsetX,e.offsetY,e.offsetX,e.offsetY];renderer.domElement.setPointerCapture(e.pointerId);});
renderer.domElement.addEventListener('pointermove',e=>{if(!drag||mode==='overview')return;const a=e.offsetX-drag[0],b=e.offsetY-drag[1];if(Math.hypot(e.offsetX-drag[2],e.offsetY-drag[3])>4){yaw-=a*.009;pitch=Math.max(-1,Math.min(.84,pitch+b*.008));drag[0]=e.offsetX;drag[1]=e.offsetY;}});
renderer.domElement.addEventListener('pointercancel',()=>{drag=null;});
renderer.domElement.addEventListener('pointerup',e=>{if(drag&&Math.hypot(e.offsetX-drag[2],e.offsetY-drag[3])<=4){mouse.set(e.offsetX/host.clientWidth*2-1,-2*e.offsetY/host.clientHeight+1);ray.setFromCamera(mouse,camera);const hit=ray.intersectObjects([doorSet,wallSet,fixtures],true)[0];if(hit?.object.userData.door)toggle(hit.object.userData.door);}drag=null;});
function key(e){const k=({ArrowUp:'forward',w:'forward',ArrowDown:'back',s:'back',ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right'})[e.key];if(k&&mode!=='overview'&&host.contains(document.activeElement)){e.preventDefault();if(e.type==='keydown')moving.add(k);else moving.delete(k);}}host.addEventListener('keydown',key);host.addEventListener('keyup',key);const clear=()=>{moving.clear();stick=[0,0];};addEventListener('blur',clear);
function loop(t=0){const dt=lastTime?Math.min(.061,(t-lastTime)/1000):.016;lastTime=t;animateWater(t*.001,waterOn);for(const h of leaves.values()){if(h.slider){h.group.position.x+=( (h.open?h.i:h.x)-h.group.position.x)*.17;h.group.position.z+=( (h.open?h.j:h.z)-h.group.position.z)*.17;}else h.group.rotation.y+=((h.r0+(h.open?h.a:0))-h.group.rotation.y)*.18;}
if(mode==='overview'){camera.position.set(10,host.clientWidth/host.clientHeight<.74?25:20,14);camera.lookAt(0,.25,0);}else{let f=Number(moving.has('forward'))-Number(moving.has('back'))-stick[1], l=Number(moving.has('right'))-Number(moving.has('left'))+stick[0];const n=Math.max(1,Math.hypot(f,l));f/=n;l/=n;const [x,z]=xyz;dx=1.96*dt*(f*Math.sin(yaw)-l*Math.cos(yaw));dy=1.96*dt*(f*Math.cos(yaw)+l*Math.sin(yaw));if(canWalk(x+dx,z))xyz[0]+=dx;if(canWalk(xyz[0],z+dy))xyz[1]+=dy;camera.position.set(xyz[0],1.55,xyz[1]);camera.lookAt(xyz[0]+Math.sin(yaw)*Math.cos(pitch),1.55+Math.sin(pitch),xyz[1]+Math.cos(yaw)*Math.cos(pitch));}renderer.render(scene,camera);frame=requestAnimationFrame(loop);}
setMode('entry');loop();return {setMode,toggle,labels,joystick(x,y){stick=[x,y];},setWater(v){waterOn=v;},state(){return {pose:[...xyz],mode,waterOn,plume:water.drops[0]?.position.toArray(),doorStates:Object.fromEntries([...leaves].map(([k,v])=>[k,v.open]))};},move(k,v){if(v)moving.add(k);else moving.delete(k);},clear,clean(){cancelAnimationFrame(frame);observer.disconnect();removeEventListener('blur',clear);host.removeEventListener('keyup',key);host.removeEventListener('keydown',key);scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose();});renderer.dispose();renderer.domElement.remove();}};
                                                                                      }
