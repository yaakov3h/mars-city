import {Vector3} from 'three';

export type RugAngles={yaw:number;pitch:number};
const limit=1.15;
export function rugAngles(direction:Vector3):RugAngles{
 return {yaw:Math.atan2(direction.x,direction.z),pitch:Math.atan2(direction.y,Math.hypot(direction.x,direction.z))};
}
export function turnRug({yaw,pitch}:RugAngles,dx:number,dy:number):RugAngles{
 return {yaw:Math.atan2(Math.sin(yaw+dx),Math.cos(yaw+dx)),pitch:Math.max(-limit,Math.min(limit,pitch+dy))};
}
export function aimRug(origin:Vector3,{yaw,pitch}:RugAngles,target:Vector3){
 const h=Math.cos(pitch);return target.set(Math.sin(yaw)*h,Math.sin(pitch),Math.cos(yaw)*h).multiplyScalar(6.6).add(origin);
}
