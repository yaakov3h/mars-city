import {it,expect} from 'vitest';
import {buildable,EDGES} from '../scripts/layout.mjs';
import {state,events,snapshot,districtPlots,hex,random,validateState,validateEvent} from '../src/model';
import {PROFESSIONS_ID,PROFESSIONS_PLOT} from '../src/professions-exhibit';
import {OPTICAT_ID,OPTICAT_PLOT,OPTICAT_COLORS} from '../src/dec24-opticat';

it('fits one free plot by Mars Labs and adds one event without creating another electrical building',()=>{
 const b=state.buildings.find(b=>b.id===OPTICAT_ID)!,lab=state.buildings.find(b=>b.id===PROFESSIONS_ID)!;
 expect(b.districtId).toBe(lab.districtId);expect(b.plot).toEqual(OPTICAT_PLOT);
 expect(EDGES.some(([q,r])=>q+PROFESSIONS_PLOT.q===OPTICAT_PLOT.q&&r+PROFESSIONS_PLOT.r===OPTICAT_PLOT.r)).toBe(true);
 expect(buildable(OPTICAT_PLOT.q,OPTICAT_PLOT.r)).toBe(true);
 const [x,z]=hex(OPTICAT_PLOT.q,OPTICAT_PLOT.r,10);expect(Math.max(Math.abs(x),Math.abs(z))+10).toBeLessThan(130);
 for(let i=0;i<360;i++)expect(Math.hypot(x-230*(random('rx'+i)-.5),z-230*(random('rz'+i)-.5))-.16-random('rs'+i)*1.35).toBeGreaterThan(7.2);
 const here=(p:{q:number;r:number})=>p.q===OPTICAT_PLOT.q&&p.r===OPTICAT_PLOT.r;
 expect(state.buildings.filter(b=>b.plot&&here(b.plot))).toHaveLength(1);
 expect(state.districts.flatMap(districtPlots).filter(here)).toHaveLength(1);
 expect([...state.landmarks,...(state.installations??[]).flatMap(i=>i.plots),...(state.mosaic?.hexes??[])].some(here)).toBe(false);
 expect(state.buildings.filter(b=>/voltcat/.test(b.id))).toHaveLength(0);
 const event=events.filter(e=>e.id==='opticat-20261224');expect(event).toHaveLength(1);expect(validateEvent(event[0])).toEqual([]);
 expect(validateState(state)).toEqual([]);expect(state.totalQuestions).toBe(40);
 expect(snapshot(state,lab.createdAt).buildings.some(b=>b.id===OPTICAT_ID)).toBe(false);
 expect(new Set(OPTICAT_COLORS).size).toBe(7);
});
