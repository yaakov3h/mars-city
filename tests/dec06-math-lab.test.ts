import {it,expect} from 'vitest';
import world from '../src/world.ts?raw';
import tower from '../src/dec06-math-lab.ts?raw';
import state from '../data/city-state.json';
import events from '../data/events.json';
import {validateState,validateEvent,hex,random,districtPlots} from '../src/model';
import {buildable} from '../scripts/layout.mjs';
import {MATH_LAB_ID,MATH_LAB_PLOT,MATH_LAB_NAME,LEARNING_QUARTER_PLOTS} from '../src/dec06-math-lab';
const here=(b:any)=>b.id===MATH_LAB_ID;
const k=(p:any)=>p.q+','+p.r;
const DID='district-learning-quarter-20261206';
it('places the Math Lab in the learning quarter with a clear neighbouring plot kept free for the English lab',()=>{
 const b=state.buildings.find(here)!;expect(b.plot).toEqual({q:-3,r:0});expect(MATH_LAB_PLOT).toEqual({q:-3,r:0});
 expect(b.districtId).toBe(DID);expect(b.name.he).toBe('מעבדת המתמטיקה');
 expect(validateState(state as any)).toEqual([]);
 const d=state.districts.find(x=>x.id===DID)!;
 expect(d.plots!.map(p=>k(p))).toEqual(['-3,0','-3,-1']);
 expect(state.buildings.filter(x=>x.districtId===DID)).toHaveLength(1);
 expect(LEARNING_QUARTER_PLOTS.english).toEqual({q:-3,r:-1});
 const used=new Map<string,string>();
 for(const x of state.districts)if(x.id!==DID)for(const p of districtPlots(x as any))used.set(k(p),'district');
 for(const l of state.landmarks)used.set(k(l),'landmark');
 for(const i of (state as any).installations??[])for(const p of i.plots)used.set(k(p),'installation');
 for(const p of (state as any).mosaic?.hexes??[])used.set(k(p),'mosaic');
 for(const p of [MATH_LAB_PLOT,LEARNING_QUARTER_PLOTS.english,...LEARNING_QUARTER_PLOTS.later])expect(used.has(k(p))).toBe(false);
 for(const held of ['-3,6','0,2','0,-5','0,-4'])for(const p of [MATH_LAB_PLOT,LEARNING_QUARTER_PLOTS.english,...LEARNING_QUARTER_PLOTS.later])expect(k(p)).not.toBe(held);
});
it('sits on buildable ground and clears the model-random rocks',()=>{
 for(const p of [MATH_LAB_PLOT,LEARNING_QUARTER_PLOTS.english]){
  expect(buildable(p.q,p.r)).toBe(true);const [x,z]=hex(p.q,p.r,10);
  for(let i=0;i<360;i++)expect(Math.hypot(x-(random('rx'+i)-.5)*230,z-(random('rz'+i)-.5)*230)).toBeGreaterThan(10+.16+random('rs'+i)*1.35);
 }
});
it('is its own module, fully above ground, and world.ts only imports, dispatches and pads it',()=>{
 expect(tower).not.toMatch(/underground|lift|shaft|elevator|cutRoofWindows|מעלית/i);
 expect(world).toContain('mathLab');
 expect(world).toContain('if(b.id===MATH_LAB_ID){mathLab(part,group,this);return group;}');
 expect(MATH_LAB_NAME).toBe('מעבדת המתמטיקה');
});
it('keeps the identity: preserved surfaces and animated pivots',()=>{
 for(const s of ['preserveRealismSurface','phase'])expect(tower.toLowerCase()).toContain(s.toLowerCase());
});
it('carries no private names, links or insignia',()=>{
 expect(tower).not.toMatch(/יעקב|אלון|נועה|גפן|הילה|Noa|emblem|EMBLEM|להבים|כוכב כחול|logo|http/i);
 const ev=events.events.find(e=>e.id==='math-lab-20261206')!;
 expect(JSON.stringify(ev)).not.toMatch(/יעקב|אלון|נועה|גפן|הילה|להבים|כוכב כחול|emblem|logo|https?:\/\/|#\d|neocities|בגרות/i);
});
it('ledger entry is one Math Lab building, above ground, abstract',()=>{
 const ev=events.events.find(e=>e.id==='math-lab-20261206')!;
 expect(validateEvent(ev as any)).toEqual([]);
 expect(ev.occurredAt).toBe(state.buildings.find(here)!.createdAt);
 expect(ev.summary.he).toContain('מעבדת המתמטיקה');expect(ev.summary.he).toContain('מעל הקרקע');
 expect(ev.summary.en).toContain('above ground');expect(ev.summary.en).toContain('Math Lab');
 expect(events.events.filter(e=>e.id==='math-lab-20261206')).toHaveLength(1);
 expect(state.revision).toBe(83);
 expect(state.buildings.at(-10)!.id).toBe(MATH_LAB_ID);expect(events.events.at(-10)!.id).toBe('math-lab-20261206');
});
