import {expect,it} from 'vitest';
import {state,events,validateState,validateEvent,districtPlots,snapshot} from '../src/model';
import {buildable,EDGES} from '../scripts/layout.mjs';
import {TIME_CAT_ID,TIME_CAT_PLOT,TIME_CAT_ENTRY,TIME_CAT_EDITIONS,nextTimeCat} from '../src/time-cat-station';
import world from '../src/world.ts?raw';
it('places only one connected Time Cat building without adding questions or moving older buildings',()=>{
 const b=state.buildings.at(-12)!,e=events.at(-12)!,{q,r}=TIME_CAT_PLOT,all=state.districts.flatMap(d=>districtPlots(d));expect(b.id).toBe(TIME_CAT_ID);expect(b.plot).toEqual(TIME_CAT_PLOT);expect(e.id).toBe('time-cat-station-20261214');
 expect(state.revision).toBe(92);expect(state.totalQuestions).toBe(40);expect(validateState(state)).toEqual([]);expect(validateEvent(e)).toEqual([]);
 expect(all.filter(p=>p.q===q&&p.r===r)).toHaveLength(1);expect(buildable(q,r)).toBe(true);expect(EDGES.some(([x,z])=>all.some(p=>p.q===q+x&&p.r===r+z))).toBe(true);expect(Math.hypot(TIME_CAT_ENTRY.x,TIME_CAT_ENTRY.z)).toBeLessThan(8.66);expect(world).toContain('paving.userData.timeCatRoute=true');
 expect(snapshot(state,events.at(-13)!.occurredAt).buildings.some(b=>b.id===TIME_CAT_ID)).toBe(false);
});
it('indexes the three distinct editions in both directions',()=>{expect(TIME_CAT_EDITIONS.map(e=>e.id)).toEqual(['classic','iaf','space']);expect([0,1,2].map(i=>nextTimeCat(i))).toEqual([1,2,0]);expect([0,1,2].map(i=>nextTimeCat(i,-1))).toEqual([2,0,1]);});
