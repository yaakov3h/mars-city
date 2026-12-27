import {expect,it} from 'vitest';
import {state,events,validateState,validateEvent,districtPlots,snapshot} from '../src/model';
import {HEARTH_ID,HEARTH_PLOT} from '../src/hearth/exterior.js';
import {buildable,EDGES} from '../scripts/layout.mjs';
import world from '../src/world.ts?raw';
import manifest from '../src/hearth/exterior.js?raw';
it('adds just one valid habitat on a free, connected, buildable plot, without leaking details into the city ledger',()=>{
 const b=state.buildings.at(-13)!,e=events.at(-13)!;expect(b.id).toBe(HEARTH_ID);expect(b.plot).toEqual(HEARTH_PLOT);expect(state.revision).toBe(89);expect(validateState(state)).toEqual([]);expect(validateEvent(e)).toEqual([]);expect(state.totalQuestions).toBe(40);expect(snapshot(state,events.at(-14)!.occurredAt).buildings.some(b=>b.id===HEARTH_ID)).toBe(false);
 const all=state.districts.flatMap(d=>districtPlots(d));const {q,r}=HEARTH_PLOT;expect(buildable(q,r)).toBe(true);expect(all.filter(p=>p.q===q&&p.r===r)).toHaveLength(1);expect(EDGES.some(([x,z])=>all.some(p=>p.q===q+x&&p.r===r+z))).toBe(true);
 expect(JSON.stringify([b,e])).not.toMatch(/https?:|roomLabels|walkables|address|דירה/);expect(manifest).toContain('experience:HEARTH_ID');expect(world).toContain('c.x-8.40');
});
