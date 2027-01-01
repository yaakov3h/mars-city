import {expect,it} from 'vitest';
import {state,events,validateState,validateEvent,districtPlots,snapshot} from '../src/model';
import {buildable,EDGES} from '../scripts/layout.mjs';
import {RUG_PLOT,RUG_ID,RUG_FLOOR,RUG_DECK,RUG_ENTRY} from '../src/rug-pavilion';
import world from '../src/world.ts?raw';
it('adds one valid connected pavilion without changing the question count',()=>{
 const b=state.buildings.at(-13)!,e=events.at(-13)!,all=state.districts.flatMap(d=>districtPlots(d));
 const {q,r}=RUG_PLOT;expect(b.id).toBe(RUG_ID);expect(b.plot).toEqual(RUG_PLOT);expect(state.revision).toBe(90);expect(state.totalQuestions).toBe(40);
 expect(validateState(state)).toEqual([]);expect(validateEvent(e)).toEqual([]);expect(buildable(q,r)).toBe(true);
 expect(all.filter(p=>p.q===q&&p.r===r)).toHaveLength(1);expect(EDGES.some(([x,z])=>all.some(p=>p.q===q+x&&p.r===r+z))).toBe(true);
 expect(snapshot(state,events.at(-14)!.occurredAt).buildings.some(b=>b.id===RUG_ID)).toBe(false);
 expect(RUG_FLOOR).toBeGreaterThan(0);expect(RUG_DECK).toBeGreaterThan(RUG_FLOOR);expect(Math.hypot(RUG_ENTRY.x,RUG_ENTRY.z)).toBeLessThan(9);expect(world).toContain('paving.userData.rugRoute=true');
});
