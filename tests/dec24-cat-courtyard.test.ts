import {it,expect} from 'vitest';
import {CAT_COURTYARD_ID,CAT_COURTYARD_PLOT,CAT_HOMES} from '../src/dec24-cat-courtyard';
import {districtPlots,hex,random,validateState,snapshot,validateEvent} from '../src/model';
import {buildable} from '../scripts/layout.mjs';
import city from '../data/city-state.json';
import ledger from '../data/events.json';

it('adds one adjacent aggregate courtyard with three different homes and keeps the old cat tower',()=>{
 const state=city as Parameters<typeof validateState>[0];
 const courtyard=state.buildings.find(b=>b.id===CAT_COURTYARD_ID)!,tower=state.buildings.find(b=>b.id==='b-cat-house-20261026')!;
 expect(courtyard.plot).toEqual(CAT_COURTYARD_PLOT);expect(courtyard.districtId).toBe(tower.districtId);expect(tower.plot).toEqual({q:-5,r:-2});
 const same=(p:{q:number,r:number})=>p.q===CAT_COURTYARD_PLOT.q&&p.r===CAT_COURTYARD_PLOT.r;
 expect(state.buildings.filter(b=>b.plot&&same(b.plot))).toHaveLength(1);expect(state.districts.flatMap(districtPlots).filter(same)).toHaveLength(1);
 expect(buildable(CAT_COURTYARD_PLOT.q,CAT_COURTYARD_PLOT.r)).toBe(true);
 const [x,z]=hex(CAT_COURTYARD_PLOT.q,CAT_COURTYARD_PLOT.r,10);expect(Math.max(Math.abs(x),Math.abs(z))+10).toBeLessThan(130);
 const collisions=Array.from({length:360},(_,i)=>Math.hypot(x-(random('rx'+i)-.5)*230,z-(random('rz'+i)-.5)*230)-(.16+random('rs'+i)*1.35));expect(Math.min(...collisions)).toBeGreaterThan(7.2);
 expect(validateState(state)).toEqual([]);expect(state.totalQuestions).toBe(40);expect(snapshot(state,tower.createdAt).buildings.some(b=>b.id===CAT_COURTYARD_ID)).toBe(false);
 const events=ledger.events.filter(e=>e.id==='cat-courtyard-20261224');expect(events).toHaveLength(1);expect(validateEvent(events[0])).toEqual([]);
 expect(new Set(CAT_HOMES.map(h=>h.en)).size).toBe(3);expect(new Set(CAT_HOMES.map(h=>h.residentHe)).size).toBe(3);
});
