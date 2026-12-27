import {it,expect} from 'vitest';
import {CROSSING_BANNERS,CROSSING_HALL_ID,CROSSING_HALL_PLOT} from '../src/dec24-crossing-hall';
import {TWIN_CASTLES_ID} from '../src/dec03-twin-castles';
import {districtPlots,hex,random,snapshot,validateState,validateEvent} from '../src/model';
import {buildable} from '../scripts/layout.mjs';
import city from '../data/city-state.json';
import ledger from '../data/events.json';

it('adds one new hall, sharing the Twin Castles district but not the monument plot',()=>{
 const state=city as Parameters<typeof validateState>[0];
 const [hall]=state.buildings.filter(b=>b.id===CROSSING_HALL_ID),twins=state.buildings.find(b=>b.id===TWIN_CASTLES_ID)!;
 expect(hall.plot).toEqual(CROSSING_HALL_PLOT);expect(hall.plot).not.toEqual(twins.plot);expect(hall.districtId).toBe(twins.districtId);
 const samePlot=(p:{q:number,r:number})=>p.q===CROSSING_HALL_PLOT.q&&p.r===CROSSING_HALL_PLOT.r;
 expect(state.buildings.filter(b=>b.plot&&samePlot(b.plot))).toHaveLength(1);
 expect(state.districts.flatMap(districtPlots).filter(samePlot)).toHaveLength(1);
 expect(state.buildings.filter(b=>b.id===TWIN_CASTLES_ID)).toHaveLength(1);
 expect(buildable(CROSSING_HALL_PLOT.q,CROSSING_HALL_PLOT.r)).toBe(true);
 const [x,z]=hex(CROSSING_HALL_PLOT.q,CROSSING_HALL_PLOT.r,10);
 for(let i=0;i<360;i++)expect(Math.hypot(x-(random('rx'+i)-.5)*230,z-(random('rz'+i)-.5)*230)).toBeGreaterThan(6.5+.16+random('rs'+i)*1.35);
 expect(validateState(state)).toEqual([]);expect(state.totalQuestions).toBe(40);
 expect(snapshot(state,'2026-12-24T19:30:00+02:00').buildings.some(b=>b.id===CROSSING_HALL_ID)).toBe(false);
 const events=ledger.events.filter(e=>e.id==='crossing-hall-20261224');expect(events).toHaveLength(1);expect(validateEvent(events[0])).toEqual([]);
 expect(new Set(CROSSING_BANNERS).size).toBe(4);
});
