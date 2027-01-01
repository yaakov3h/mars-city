import {expect,it} from 'vitest';
import {state,events,validateState,validateEvent,districtPlots,snapshot} from '../src/model';
import {buildable,EDGES} from '../scripts/layout.mjs';
import {PROFESSIONS_ID,PROFESSIONS_PLOT,PROFESSIONS_WALK,PROFESSIONS_ENTRY,PROFESSIONS} from '../src/professions-exhibit';
import world from '../src/world.ts?raw';
it('adds one fictional surface exhibit next to the kiosk and keeps the older city intact',()=>{
 const {q,r}=PROFESSIONS_PLOT,b=state.buildings.at(-9)!,e=events.at(-9)!,all=state.districts.flatMap(d=>districtPlots(d));
 expect(b.id).toBe(PROFESSIONS_ID);expect(b.plot).toEqual(PROFESSIONS_PLOT);expect(state.revision).toBe(92);expect(state.totalQuestions).toBe(40);
 expect(validateState(state)).toEqual([]);expect(validateEvent(e)).toEqual([]);expect(buildable(q,r)).toBe(true);expect(all.filter(p=>p.q===q&&p.r===r)).toHaveLength(1);
 const kiosk=state.buildings.find(x=>x.id==='b-lost-found-20261216')!.plot!;expect(EDGES.some(([x,z])=>kiosk.q===q+x&&kiosk.r===r+z)).toBe(true);
 expect(PROFESSIONS_WALK.at(-1)).toBe(PROFESSIONS_ENTRY);expect(world).toContain('tile.userData.professionsRoute=true');
 expect(snapshot(state,events.at(-10)!.occurredAt).buildings.some(x=>x.id===PROFESSIONS_ID)).toBe(false);
});
it('provides the agreed six distinct and bilingual fictional exhibits',()=>{
 expect(PROFESSIONS.map(x=>x.id)).toEqual(['wing','bridge','pump','power','rover','tiles']);
 expect(new Set(PROFESSIONS.map(x=>x.he)).size).toBe(6);
 expect(PROFESSIONS.every(x=>x.enNote.length>20&&x.heNote.length>20&&!/https?:\/\//.test(x.heNote+x.enNote))).toBe(true);
});
