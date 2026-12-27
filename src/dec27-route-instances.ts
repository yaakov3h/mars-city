import * as T from 'three';
export type RoutePose=readonly [x:number,y:number,z:number,yaw:number];
export const routeInstanceLabels=['crossingHallRoute','chainCylinderRoute'] as const;
export type RouteInstanceLabel=(typeof routeInstanceLabels)[number];
export function routeInstances(size:readonly [number,number,number],material:T.Material,label:RouteInstanceLabel,poses:readonly RoutePose[]){
 const mesh=instances(new T.BoxGeometry(...size),material,poses);mesh.userData[label]=true;return mesh;
}
function instances(geometry:T.BufferGeometry,material:T.Material,poses:readonly RoutePose[]){
 const mesh=new T.InstancedMesh(geometry,material,poses.length);
 const frame=new T.Object3D();
 poses.forEach(([x,y,z,angle],i)=>{frame.position.set(x,y,z);frame.rotation.y=angle;frame.updateMatrix();mesh.setMatrixAt(i,frame.matrix);});
 mesh.instanceMatrix.needsUpdate=true;mesh.castShadow=material instanceof T.MeshStandardMaterial;mesh.receiveShadow=true;
 mesh.userData.localRouteBatch=true;
 mesh.computeBoundingBox();mesh.computeBoundingSphere();return mesh;
}

export const GROUND_CELL_SIZE=14;
export type GroundBatchKind='paving'|'lights';
export function groundRouteBatches(kind:GroundBatchKind,material:T.Material,poses:readonly RoutePose[]){
 const cells=new Map<string,RoutePose[]>();
 for(const pose of poses){const k=`${Math.floor(pose[0]/GROUND_CELL_SIZE)},${Math.floor(pose[2]/GROUND_CELL_SIZE)}`;const b=cells.get(k);if(b)b.push(pose);else cells.set(k,[pose]);}
 return Array.from(cells.values(),locations=>{
  const geo=kind==='paving'?new T.BoxGeometry(.7,.08,.6):new T.SphereGeometry(.065,5,4);
  const m=instances(geo,material,locations);m.userData.groundBatchKind=kind;return m;
 });
}
