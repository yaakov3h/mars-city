import {describe,expect,it} from 'vitest';
import {Vector3} from 'three';
import {aimRug,rugAngles,turnRug} from '../src/rug-look';

describe('rug room fixed view',()=>{
 it('aims along the entry direction',()=>{const eye=new Vector3(-.85,2.45,-3.84),dir=new Vector3(.3,-.09,6.74);const view=aimRug(eye,rugAngles(dir),new Vector3());expect(view.sub(eye).normalize().distanceTo(dir.normalize())).toBeLessThan(1e-12);});
 it('turns a full circle without moving the eye or accumulating pitch',()=>{const eye=new Vector3(-.85,2.45,-3.84),target=new Vector3();let pose={yaw:0,pitch:0};const start=aimRug(eye,pose,target).clone();for(let i=0;i<8;i++)pose=turnRug(pose,Math.PI/4,0);expect(aimRug(eye,pose,target).distanceTo(start)).toBeLessThan(1e-12);expect(eye.toArray()).toEqual([-.85,2.45,-3.84]);expect(turnRug(pose,0,20).pitch).toBe(1.15);expect(turnRug(pose,0,-20).pitch).toBe(-1.15);});
});
