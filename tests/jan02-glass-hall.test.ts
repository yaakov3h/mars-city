import {it,expect} from 'vitest';
import world from '../src/world.ts?raw';
import src from '../src/jan02-glass-hall.ts?raw';
import state from '../data/city-state.json';
import events from '../data/events.json';
import {validateState,validateEvent,districtPlots} from '../src/model';
import {buildable} from '../scripts/layout.mjs';
import {GLASS_HALL_ID} from '../src/jan02-glass-hall';
import {MOTIF_QUARTER} from '../src/nov06-motif-quarter';
const here=(b:any)=>b.id===GLASS_HALL_ID;
it('stands alone on a free junction hex between districts and keeps the state valid',()=>{
 const b=state.buildings.find(here)!;
 expect(b.plot).toEqual({q:0,r:-5});
 expect(b.districtId).toBe('district-hall-junction-20270102');
 expect(b.name.he).toBe('היכל המוטיבים');
 expect(validateState(state as any)).toEqual([]);
 expect(buildable(0,-5)).toBe(true);
 const mine=state.districts.flatMap(d=>districtPlots(d as any)).filter(p=>p.q===0&&p.r===-5);
 expect(mine).toHaveLength(1);
 expect(state.buildings.filter(x=>x.plot&&x.plot.q===0&&x.plot.r===-5)).toHaveLength(1);
});
it('carries the whole motif quarter: nine houses and forty-five motifs, no houses left on the map',()=>{
 const ids=new Set(MOTIF_QUARTER.map(m=>m.id));
 expect(state.buildings.filter(b=>ids.has(b.id))).toHaveLength(0);
 expect(MOTIF_QUARTER.flatMap(m=>m.floors)).toHaveLength(45);
 expect(src).toContain('MOTIF_QUARTER');
 expect(src).toContain('world as any).building(');
 expect(src).toContain('realMini');
 expect(world).toContain('glassHall');
 expect(world).toContain('if(b.id===GLASS_HALL_ID){glassHall(part,group,this);return group;}');
 expect(src).toContain('preserveRealismSurface');
});
it('adds one abstract ledger entry and bumps the revision',()=>{
 const ev=events.events.find(e=>e.id==='glass-hall-20270102')!;
 expect(validateEvent(ev as any)).toEqual([]);
 expect(ev.occurredAt).toBe(state.buildings.find(here)!.createdAt);
 expect(ev.summary.he).toContain('היכל המוטיבים');
 expect(state.revision).toBe(92);
 expect(state.buildings.at(-1)!.id).toBe(GLASS_HALL_ID);
 expect(events.events.at(-1)!.id).toBe('glass-hall-20270102');
 expect(state.buildings).toHaveLength(79);
 expect(state.totalQuestions).toBe(40);
});
it('carries no private names, workplace words or links',()=>{
 expect(src).not.toMatch(/יעקב|אלון|נועה|גפן|Noa|emblem|להבים|כוכב כחול|logo|https?:\/\//i);
 const ev=events.events.find(e=>e.id==='glass-hall-20270102')!;
 expect(JSON.stringify(ev)).not.toMatch(/יעקב|אלון|נועה|גפן|להבים|כוכב כחול|emblem|logo|https?:\/\/|#\d/i);
});
