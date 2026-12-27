import {expect,it} from 'vitest';
import {state,events} from '../src/model';
import {CHAIN_ID,CHAIN_SWING,swingAngle} from '../src/dec24-chain-cylinder';
it('adds one connected kinetic exhibit without any new question',()=>{const buildings=state.buildings.filter(b=>b.id===CHAIN_ID);expect(buildings).toHaveLength(1);expect(buildings[0].plot).toEqual({q:3,r:4});expect(buildings[0].questionCount).toBe(0);expect(events.filter(e=>e.id==='chain-cylinder-20261224')).toHaveLength(1);expect(state.totalQuestions).toBe(40);});
it('has deterministic swing with reduced motion and geometric clearance',()=>{const {period,amplitude,length}=CHAIN_SWING;expect(swingAngle(period/4)).toBeCloseTo(amplitude);expect(swingAngle(period*3/4)).toBeCloseTo(-amplitude);expect(swingAngle(period/4,false)).toBe(0);expect(length*Math.sin(amplitude)+1.43).toBeLessThan(4.44);expect(16.05-length-1.43).toBeGreaterThan(8.085);});
