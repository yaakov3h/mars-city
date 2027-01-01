import {expect,it} from 'vitest';import {Object3D,Vector3} from 'three';
import {state,events,validateState,validateEvent} from '../src/model';import {buildable} from '../scripts/layout.mjs';
import {SPOTS,SIGNAL_ID,SIGNAL_PLOT,aimSignal} from '../src/signal-station';
it('adds only a valid station on a free plot and preserves the question count',()=>{const b=state.buildings.at(-12)!;expect(b.id).toBe(SIGNAL_ID);expect(b.plot).toEqual(SIGNAL_PLOT);expect(buildable(SIGNAL_PLOT.q,SIGNAL_PLOT.r)).toBe(true);expect(state.totalQuestions).toBe(40);expect(validateState(state)).toEqual([]);expect(validateEvent(events.at(-12)!)).toEqual([]);});
it('aims the dish toward each distinct simulated point',()=>{const d=new Object3D(),seen=new Set();for(const s of SPOTS){aimSignal(d,s.aim);expect(new Vector3(0,1,0).applyQuaternion(d.quaternion).distanceTo(new Vector3(...s.aim).normalize())).toBeLessThan(1e-9);seen.add(d.quaternion.toArray().join());}expect(seen.size).toBe(SPOTS.length);});
