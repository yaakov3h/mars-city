import * as T from 'three';
import type {World} from './world';

export const PROFESSIONS_ID='b-professions-exhibit-20261216';
export const PROFESSIONS_PLOT={q:5,r:4};
export const PROFESSIONS_WALK=[{x:-6.35,z:-5.2},{x:-6.1,z:2.9},{x:-4.4,z:5.5},{x:-1.15,z:5.5},{x:-1.15,z:4.02}];
export const PROFESSIONS_ENTRY=PROFESSIONS_WALK.at(-1)!;
export const PROFESSIONS=[
 {id:'wing',he:'אווירונאוטיקה',en:'Aeronautics',heNote:'כנף מנהרת הרוח: בודקים אילו כנפיים יישאו רחפנים מעל דיונות מאדים.',enNote:'Wind-tunnel wing: test which wings can carry drones over the Martian dunes.',color:'#8be4ff'},
 {id:'bridge',he:'הנדסה אזרחית',en:'Civil',heNote:'גשר קשת מיניאטורי: מנסים לחבר את שני צדי הערוץ בלי להזיז את הסלע שעל הקרקעית.',enNote:'Miniature arch bridge: join both sides of the ravine without moving the rock below.',color:'#ffc47c'},
 {id:'pump',he:'מכונות',en:'Mechanical',heNote:'משאבה בחתך: רואים את המאיץ שמעביר מים מהמאגר אל החממה.',enNote:'Pump cutaway: see the impeller that carries water from the tank to the greenhouse.',color:'#f7a0c0'},
 {id:'power',he:'חשמל',en:'Electrical',heNote:'לוח חלוקת חשמל: מפצלים את האנרגיה הסולארית בין הרחוב, החממה ותחנת הטעינה.',enNote:'Power board: split solar energy between the street, greenhouse and charging station.',color:'#f8dd77'},
 {id:'rover',he:'תוכנה',en:'Software',heNote:'לוח ניווט לרובר: מתכננים מסלול לדגימת סלעים, מסביב למכתש ולא דרכו.',enNote:'Rover route console: plan a route to collect rock samples around a crater, not through it.',color:'#93f1bd'},
 {id:'tiles',he:'חומרים',en:'Materials',heNote:'אריחי דגימה: משווים שלושה חומרים לחיפוי מבנה מול אבק ושינויי טמפרטורה.',enNote:'Sample tiles: compare three cladding materials against dust and temperature swings.',color:'#c4b2ff'},
] as const;

function placard(text:string,w:number,h:number,color:string,font=58){
 const c=document.createElement('canvas');c.width=640;c.height=Math.round(640*h/w);const q=c.getContext('2d')!;
 q.fillStyle='#172841';q.fillRect(0,0,c.width,c.height);q.strokeStyle=color;q.lineWidth=7;q.strokeRect(7,7,c.width-14,c.height-14);
 q.fillStyle=color;q.font=`bold ${font}px Arial`;q.textAlign='center';q.textBaseline='middle';q.direction='rtl';q.fillText(text,c.width/2,c.height/2,c.width-38);
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;const m=new T.MeshBasicMaterial({map:tex});m.userData.preserveRealismSurface=true;return new T.Mesh(new T.PlaneGeometry(w,h),m);
}
export function buildProfessions(root:T.Group, world:World,showVoltcat=false){
 const mat=(color:string,metalness=.18)=>{const m=new T.MeshStandardMaterial({color,roughness:.66,metalness});m.userData.preserveRealismSurface=true;return m;};
 const light=(color:string)=>{const m=new T.MeshBasicMaterial({color});m.userData.preserveRealismSurface=true;return m;};
 const skin=mat('#e5d2ab'),teal=mat('#2b857e'),ink=mat('#293a56'),brass=mat('#da9c56',.38),ice=light('#c6ffed'),rose=mat('#d17a87'),white=mat('#fff2d9',.04);
 const mesh=(s:T.BufferGeometry,m:T.Material,x:number,y:number,z:number,p:T.Object3D=root)=>{const o=new T.Mesh(s,m);o.position.set(x,y,z);o.receiveShadow=true;p.add(o);return o;};
 const box=(w:number,h:number,d:number,m:T.Material,x:number,y:number,z:number,p:T.Object3D=root)=>mesh(new T.BoxGeometry(w,h,d),m,x,y,z,p);
 const orb=(r:number,m:T.Material,x:number,y:number,z:number,p:T.Object3D=root)=>mesh(new T.SphereGeometry(r,13,8),m,x,y,z,p);
 const ring=(r:number,t:number,m:T.Material,x:number,y:number,z:number,p:T.Object3D=root)=>mesh(new T.TorusGeometry(r,t,6,20),m,x,y,z,p);
 const line=(a:T.Vector3,b:T.Vector3,r:number,m:T.Material,p:T.Object3D)=>{const d=b.clone().sub(a),o=mesh(new T.CylinderGeometry(r,r,d.length(),7),m,(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2,p);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o;};
 const V=(x:number,y:number,z:number)=>new T.Vector3(x,y,z);
 const pad=mesh(new T.CylinderGeometry(6.45,6.6,.35,6),ink,0,.34,0);pad.rotation.y=Math.PI/6;
 box(9.8,.3,7.1,teal,0,.56,0);box(9.3,.14,6.75,skin,0,.76,0);
 box(9.7,4.2,.24,ink,0,2.95,-3.55);box(9.95,.32,1.25,teal,0,5,-3.1);
 for(const x of [-4.75,4.75]){
  box(.32,4.5,.32,brass,x,3.02,2.5);box(.28,4.17,.3,teal,x,2.92,-3.3);
  box(.12,.10,6,ice,x,4.82,-.27);box(.20,.4,6.45,teal,x,4.7,-.28);
 }
 for(let i=0;i<5;i++){const fin=box(2,.18,2.2,i%2?skin:teal,(i-2)*1.95,5.16,.92);fin.rotation.x=.28;}
 box(10.03,.69,.29,brass,0,5.04,2.22);box(8.5,.13,.15,ice,0,4.63,2.35);
 const title=placard('מעבדות מאדים',7.55,.90,'#ffe7b5',72);title.position.set(0,5.22,2.405);root.add(title);
 for(const x of [-4.4,4.4]){orb(.24,ice,x,4.94,2.53);box(.4,.17,.24,ink,x,4.87,2.5);}
 for(let i=0;i<5;i++)box(.65,.035,.36,i%2?brass:teal,-1.14,0.845,2.5+i*.33);
 // Each object sits on a separate plinth. Back row is stepped up so all six silhouettes read from the entrance.
 const anchors:T.Group[]=[];
 for(let i=0;i<PROFESSIONS.length;i++){
  const row=i<3, x=(1-(i%3))*2.82, z=row?-.98:1.79, y=row?2.79:1.81, spec=PROFESSIONS[i], hi=mat(spec.color,.25), lit=light(spec.color);
  const p=new T.Group();p.name='profession-'+spec.id;p.position.set(x,y,z);root.add(p);anchors.push(p);
  box(2.3,y-.84,1.75,ink,x,(y+.84)/2,z);box(2.38,.12,1.84,teal,x,y-.04,z);box(2.29,.06,.07,lit,x,y-.13,z+.91);
  const label=placard(spec.he,2.13,.36,spec.color,72);label.position.set(x,y-.40,z+.89);root.add(label);
  if(spec.id==='wing'){
   const shape=new T.Shape();shape.moveTo(-1.0,.15);shape.lineTo(-.50,-.36);shape.lineTo(.88,-.5);shape.lineTo(.42,.23);shape.lineTo(-1,.15);
   const wing=mesh(new T.ExtrudeGeometry(shape,{depth:.10,bevelEnabled:false}),hi,0,.68,.23,p);wing.rotation.x=-.65;
   for(const dx of [-.6,.6]){box(.12,.58,.12,brass,dx,.33,.06,p);box(.34,.04,.45,skin,dx,.08,.06,p);}
   for(let j=0;j<3;j++)line(V(-.90,.33+j*.17,.53),V(.91,.33+j*.17,.53),.018,lit,p);
  }else if(spec.id==='bridge'){
   box(2.08,.15,.52,hi,0,.64,.03,p);
   for(const z0 of [-.26,.33]){for(let j=0;j<9;j++){const t=j/8,x0=2*t-1,h=.10+.51*Math.sin(Math.PI*t);if(j){const a=(j-1)/8;line(V(2*a-1,.10+.51*Math.sin(Math.PI*a),z0),V(x0,h,z0),.045,brass,p);}box(.045,Math.max(.07,.65-h),.045,hi,x0,(.65+h)/2,z0,p);}line(V(-1,.87,z0),V(1,.87,z0),.042,hi,p);}
   for(const x0 of [-.96,.96])box(.25,.25,.73,skin,x0,.16,.04,p);
  }else if(spec.id==='pump'){
   const casing=mesh(new T.CylinderGeometry(.57,.57,.39,20),hi,0,.55,-.08,p);casing.rotation.x=Math.PI/2;
   ring(.45,.08,brass,0,.55,.16,p);orb(.11,lit,0,.55,.22,p);
   for(let j=0;j<7;j++){const a=j*Math.PI*2/7;const vane=box(.34,.10,.08,skin,Math.cos(a)*.23,.55+Math.sin(a)*.23,.19,p);vane.rotation.z=a+.45;}
   line(V(.49,.55,-.08),V(1,.55,-.08),.14,hi,p);line(V(-.05,1,-.08),V(-.05,1.25,-.08),.14,brass,p);
  }else if(spec.id==='power'){
   const panel=new T.Group();panel.rotation.x=-.20;panel.position.set(0,.5,.07);p.add(panel);box(1.82,.94,.09,ink,0,0,0,panel);
   for(const yy of [-.24,0,.24]){box(1.42,.04,.033,lit,0,yy,.062,panel);orb(.073,lit,-.63,yy,.12,panel);box(.22,.14,.07,brass,.20,yy,.08,panel);box(.23,.16,.13,hi,.65,yy,.11,panel);}
   for(const dx of [-.6,.6])box(.14,.20,.16,brass,dx,.14,-.1,p);
   if(showVoltcat){
    const lampOn=light('#8affe0'),lampOff=mat('#30514e'),lamps:T.Mesh[]=[];
    const toggle=box(.29,.09,.09,brass,-.72,-.355,.135,panel);toggle.name='voltcat-switch';
    for(const x of [-.34,.06,.46]){const bulb=orb(.07,lampOff,x,-.355,.139,panel);bulb.userData.noMerge=true;lamps.push(bulb);}
    toggle.userData.noMerge=true;root.userData.voltcatOn=false;
    root.userData.setVoltcat=(on:boolean)=>{root.userData.voltcatOn=on;toggle.rotation.z=on?0:.43;for(const lamp of lamps)lamp.material=on?lampOn:lampOff;};
    root.userData.setVoltcat(false);
   }
  }else if(spec.id==='rover'){
   box(1.82,.15,1.28,ink,0,.18,0,p);const crater=ring(.33,.065,rose,.34,.28,-.05,p);crater.rotation.x=-Math.PI/2;
   const points=[V(-.65,.31,.45),V(-.29,.31,.39),V(-.17,.31,-.25),V(.25,.31,-.49),V(.61,.31,-.46)];
   const lengths=points.slice(1).map((v,i)=>v.distanceTo(points[i])),distance=lengths.reduce((a,b)=>a+b,0);
   const reached=lit,waiting=mat('#426c62');
   const trail=points.slice(1).map((v,i)=>line(points[i],v,.025,waiting,p));
   const rover=new T.Group();rover.name='labs-sample-rover';rover.userData.phase=0;p.add(rover);
   box(.38,.17,.25,skin,0,.135,0,rover);box(.32,.065,.24,teal,0,.242,0,rover);
   for(const side of [-1,1])for(const x of [-.125,.125])orb(.077,hi,x,.068,side*.138,rover);
   box(.04,.22,.04,brass,-.10,.33,.04,rover);orb(.063,lit,-.10,.47,.04,rover);
   const arm=new T.Group();arm.name='labs-sample-arm';arm.position.set(.13,.21,0);rover.add(arm);
   box(.25,.041,.048,brass,.11,0,0,arm);orb(.047,brass,.235,0,0,arm);
   const vial=orb(.079,light('#ffd17a'),.015,.33,.07,rover);vial.name='labs-sample-capsule';vial.scale.set(.68,1.03,.68);
   const dock=ring(.112,.023,brass,.704,.282,-.43,p);dock.rotation.x=-Math.PI/2;
   rover.traverse(o=>{o.userData.noMerge=true;});trail.forEach(o=>{o.userData.noMerge=true;});
   const place=(fraction:number)=>{
    let d=fraction*distance,i=0;while(i<lengths.length-1&&d>lengths[i]){d-=lengths[i++];}
    rover.position.lerpVectors(points[i],points[i+1],Math.min(1,d/lengths[i]));rover.position.y=.259;
    rover.rotation.y=-Math.atan2(points[i+1].z-points[i].z,points[i+1].x-points[i].x);
    trail.forEach((o,j)=>{const color=j<i||fraction===1?reached:waiting;if(o.material!==color)o.material=color;});
   };
   let frame=0;
   const pose=(t:number)=>{
    place(Math.min(1,t/2.45));const u=T.MathUtils.clamp((t-2.45)/1.4,0,1);arm.rotation.z=-Math.sin(Math.PI*u)*1.07;
    vial.visible=t>=3.31;
   };
   root.userData.sampleStage='idle';pose(0);
   root.userData.runSample=(reduced:boolean)=>{
    if(root.userData.sampleStage==='driving'||root.userData.sampleStage==='sampling')return;
    cancelAnimationFrame(frame);
    if(reduced){pose(3.85);root.userData.sampleStage='done';return;}
    pose(0);root.userData.sampleStage='driving';const start=performance.now();
    const tick=(now:number)=>{
     if(!root.parent)return;const t=(now-start)/1000;
     pose(Math.min(t,3.85));root.userData.sampleStage=t<2.45?'driving':t<3.85?'sampling':'done';
     if(t<3.85)frame=requestAnimationFrame(tick);
    };frame=requestAnimationFrame(tick);
   };

  }else{
   for(let j=0;j<3;j++){const block=box(.43,.64+j*.11,.27,[skin,hi,rose][j],(j-1)*.55,.44,.10,p);block.rotation.z=(j-1)*-.15;for(let k=0;k<3;k++)box(.27,.038,.03,j===1?white:hi,(j-1)*.55,.29+k*.16,.253,p);}
   box(1.76,.14,.64,brass,0,.12,.06,p);
  }
  const pick=orb(.77,new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}),0,.53,.32,p);pick.userData={noMerge:true,experience:`profession:${spec.id}`};world.hit.push(pick);
 }
 // Guide cat beside the hall, not a desk or a form.
 const cat=new T.Group();cat.position.set(4.0,.85,3.40);cat.scale.setScalar(.76);root.add(cat);
 orb(.65,white,0,.65,0,cat).scale.set(1,1.16,.83);orb(.65,white,0,1.55,.10,cat).scale.set(1,.87,.86);
 for(const x of [-1,1]){const ear=mesh(new T.ConeGeometry(.30,.72,3),white,x*.45,2.05,.12,cat);ear.rotation.z=-x*.22;const inner=mesh(new T.ConeGeometry(.16,.44,3),rose,x*.45,2.04,.27,cat);inner.rotation.z=-x*.22;orb(.14,ink,x*.27,1.62,.63,cat);orb(.048,ice,x*.27+.03,1.65,.75,cat);}
 orb(.10,rose,0,1.44,.69,cat);const scarf=ring(.39,.09,teal,0,1.14,.10,cat);scarf.rotation.x=Math.PI/2;
 const tail=new T.CatmullRomCurve3([V(.4,.43,-.21),V(.92,.58,-.37),V(1.2,1.0,-.26),V(1.18,1.35,-.14)]);mesh(new T.TubeGeometry(tail,15,.14,7,false),white,0,0,0,cat);
 const marker=ring(.23,.046,ice,0,0,0);marker.userData.noMerge=true;marker.visible=false;
 const select=(id:string)=>{const i=PROFESSIONS.findIndex(s=>s.id===id);root.userData.professionSelected=i<0?'':id;marker.visible=i>=0;if(i>=0){marker.position.copy(anchors[i].position);marker.position.x+=.84;marker.position.y+=.42;marker.position.z+=.82;}};
 root.userData.selectProfession=select;select('');
}
