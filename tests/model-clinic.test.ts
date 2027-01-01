import {expect,it} from 'vitest';
import {state,events,validateState,validateEvent,districtPlots,snapshot} from '../src/model';
import {buildable,EDGES} from '../scripts/layout.mjs';
import {MODEL_CLINIC_ID,MODEL_CLINIC_PLOT,MODEL_CLINIC_ENTRY,MODEL_CLINIC_SIDES,nextClinicSide} from '../src/model-clinic';
import world from '../src/world.ts?raw';
it('adds one connected clinic and no questions or retroactive buildings',()=>{
 const b=state.buildings.at(-10)!,e=events.at(-10)!,{q,r}=MODEL_CLINIC_PLOT,plots=state.districts.flatMap(d=>districtPlots(d));
 expect(b.id).toBe(MODEL_CLINIC_ID);expect(b.plot).toEqual(MODEL_CLINIC_PLOT);expect(e.id).toBe('model-clinic-20261215');
 expect(state.revision).toBe(91);expect(state.totalQuestions).toBe(40);expect(validateState(state)).toEqual([]);expect(validateEvent(e)).toEqual([]);
 expect(buildable(q,r)).toBe(true);expect(plots.filter(p=>p.q===q&&p.r===r)).toHaveLength(1);
 expect(EDGES.some(([x,z])=>plots.some(p=>p.q===q+x&&p.r===r+z))).toBe(true);
 expect(snapshot(state,events.at(-11)!.occurredAt).buildings.some(b=>b.id===MODEL_CLINIC_ID)).toBe(false);
 expect(Math.hypot(MODEL_CLINIC_ENTRY.x,MODEL_CLINIC_ENTRY.z)).toBeLessThan(8.66);expect(world).toContain('paving.userData.modelClinicRoute=true');
});
it('cycles four sides in either direction',()=>{
 expect(MODEL_CLINIC_SIDES.map(s=>s.id)).toEqual(['front','right','back','left']);
 expect([0,1,2,3].map(i=>nextClinicSide(i))).toEqual([1,2,3,0]);
 expect([0,1,2,3].map(i=>nextClinicSide(i,-1))).toEqual([3,0,1,2]);
});
