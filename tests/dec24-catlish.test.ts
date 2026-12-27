import {it,expect} from 'vitest';
import {buildable} from '../scripts/layout.mjs';
import {districtPlots,validateEvent,validateState, type State} from '../src/model';
import {CATLISH_ID,CATLISH_PLOT,CATLISH_LESSONS,catlishNear} from '../src/dec24-catlish';
import {LEARNING_QUARTER_PLOTS,MATH_LAB_ID} from '../src/dec06-math-lab';
import city from '../data/city-state.json';
import ledger from '../data/events.json';

it('uses the reserved plot exactly once, with no conflict and no new questions',()=>{
 const state=city as State, b=state.buildings.find(b=>b.id===CATLISH_ID)!;
 const district=state.districts.find(d=>d.id===b.districtId)!;
 expect(b.plot).toEqual(LEARNING_QUARTER_PLOTS.english);expect(b.plot).toEqual(CATLISH_PLOT);
 expect(districtPlots(district)).toContainEqual(expect.objectContaining(CATLISH_PLOT));
 expect(state.buildings.find(b=>b.id===MATH_LAB_ID)?.districtId).toBe(district.id);
 const isHere=(p:{q:number;r:number})=>p.q===CATLISH_PLOT.q&&p.r===CATLISH_PLOT.r;
 expect(state.buildings.filter(b=>b.plot&&isHere(b.plot))).toHaveLength(1);
 expect([...state.landmarks,...(state.installations??[]).flatMap(i=>i.plots),...(state.mosaic?.hexes??[]),...state.districts.filter(d=>d!==district).flatMap(districtPlots)].some(isHere)).toBe(false);
 expect(buildable(CATLISH_PLOT.q,CATLISH_PLOT.r)).toBe(true);
 expect(validateState(state)).toEqual([]);expect(b.questionCount).toBe(0);expect(state.totalQuestions).toBe(40);
 const events=ledger.events.filter(e=>e.id==='catlish-20261224');expect(events).toHaveLength(1);expect(validateEvent(events[0])).toEqual([]);expect(events[0].occurredAt).toBe(b.createdAt);
});
it('keeps coarse geometry stable and applies hysteresis only to nearby details',()=>{
 expect([catlishNear(45,false),catlishNear(66,true),catlishNear(66,false),catlishNear(76,true)]).toEqual([true,true,false,false]);
 expect(CATLISH_LESSONS.map(l=>l.id)).toEqual(['read','write','speak']);
});
