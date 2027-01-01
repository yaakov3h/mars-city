import {expect,it} from 'vitest';
import {state,events,validateState,validateEvent,districtPlots,snapshot} from '../src/model';
import {buildable,EDGES} from '../scripts/layout.mjs';
import {LOST_FOUND_ID,LOST_FOUND_ENTRY,LOST_FOUND_PLOT,nextLostFoundState} from '../src/lost-found';
import world from '../src/world.ts?raw';
it('adds one buildable kiosk next to the clinic and connects to its route without counting a question',()=>{
 const {q,r}=LOST_FOUND_PLOT,b=state.buildings.at(-10)!,e=events.at(-10)!;
 const all=state.districts.flatMap(d=>districtPlots(d));
 expect(b.id).toBe(LOST_FOUND_ID);expect(b.plot).toEqual(LOST_FOUND_PLOT);expect(b.complexity).toBe(1);
 expect(state.revision).toBe(92);expect(state.totalQuestions).toBe(40);expect(validateState(state)).toEqual([]);expect(validateEvent(e)).toEqual([]);
 expect(buildable(q,r)).toBe(true);expect(all.filter(p=>p.q===q&&p.r===r)).toHaveLength(1);
 const clinic=state.buildings.find(x=>x.id==='b-model-clinic-20261215')!.plot!;
 expect(EDGES.some(([x,z])=>clinic.q===q+x&&clinic.r===r+z)).toBe(true);
 expect(Math.hypot(LOST_FOUND_ENTRY.x,LOST_FOUND_ENTRY.z)).toBeLessThan(5.1);
 expect(world).toContain('paving.userData.lostFoundRoute=true');
 expect(snapshot(state,events.at(-11)!.occurredAt).buildings.some(b=>b.id===LOST_FOUND_ID)).toBe(false);
});
it('opens and closes on consecutive bells',()=>{
 expect(nextLostFoundState(false)).toBe(true);expect(nextLostFoundState(nextLostFoundState(false))).toBe(false);
});
