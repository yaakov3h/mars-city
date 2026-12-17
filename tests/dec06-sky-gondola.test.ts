import {it,expect} from 'vitest';
import world from '../src/world.ts?raw';
import tower from '../src/dec06-sky-gondola.ts?raw';
import state from '../data/city-state.json';
import events from '../data/events.json';
import {validateState,validateEvent,hex,random,districtPlots} from '../src/model';
import {buildable} from '../scripts/layout.mjs';
import {SKY_GONDOLA_ID,SKY_GONDOLA_PLOT,SKY_GONDOLA_NAME} from '../src/dec06-sky-gondola';
const here=(b:any)=>b.id===SKY_GONDOLA_ID;
const k=(p:any)=>p.q+','+p.r;
it('places the Sky Gondola on their own free plot in their own district, with a valid state',()=>{
 const b=state.buildings.find(here)!;expect(b.plot).toEqual({q:3,r:5});expect(SKY_GONDOLA_PLOT).toEqual({q:3,r:5});
 expect(b.districtId).toBe('district-sky-gondola-20261206');expect(b.name.he).toBe('רכבל השמים');
 expect(validateState(state as any)).toEqual([]);
 const mine=k(SKY_GONDOLA_PLOT);
 expect(state.buildings.filter(x=>x.plot&&k(x.plot)===mine)).toHaveLength(1);
 const others=new Map<string,string>();
 for(const d of state.districts)for(const p of districtPlots(d as any))if(!(d.id==='district-sky-gondola-20261206'&&k(p)===mine))others.set(k(p),'district');
 for(const l of state.landmarks)others.set(k(l),'landmark');
 for(const i of (state as any).installations??[])for(const p of i.plots)others.set(k(p),'installation');
 for(const p of (state as any).mosaic?.hexes??[])others.set(k(p),'mosaic');
 expect(others.has(mine)).toBe(false);
 for(const held of ['-3,6','0,2','0,-5','0,-4'])expect(mine).not.toBe(held);
 const sd=state.districts.find(d=>d.id==='district-sky-gondola-20261206')!;
 expect(sd.plots!.map(p=>k(p))).toEqual(['3,5']);
 expect(state.districts.filter(d=>d.id.includes('sky-gondola'))).toHaveLength(1);
});
it('sits on buildable ground and clears the model-random rocks',()=>{
 expect(buildable(3,5)).toBe(true);const [x,z]=hex(3,5,10);
 for(let i=0;i<360;i++)expect(Math.hypot(x-(random('rx'+i)-.5)*230,z-(random('rz'+i)-.5)*230)).toBeGreaterThan(10+.16+random('rs'+i)*1.35);
});
it('is its own module, fully above ground, and world.ts only imports, dispatches and pads it',()=>{
 expect(tower).not.toMatch(/underground|lift|shaft|elevator|cutRoofWindows|מעלית/i);
 expect(world).toContain("skyGondola");
 expect(world).toContain('if(b.id===SKY_GONDOLA_ID){skyGondola(part,group,this);return group;}');
 expect(SKY_GONDOLA_NAME).toBe('רכבל השמים');
});
it('keeps the identity: preserved surfaces and animated pivots',()=>{
 for(const s of ['preserveRealismSurface','phase'])expect(tower.toLowerCase()).toContain(s.toLowerCase());
});
it('carries no private names, workplace words or insignia',()=>{
 expect(tower).not.toMatch(/יעקב|אלון|נועה|גפן|הילה|Noa|emblem|EMBLEM|להבים|כוכב כחול|logo/i);
 const ev=events.events.find(e=>e.id==='sky-gondola-20261206')!;
 expect(JSON.stringify(ev)).not.toMatch(/יעקב|אלון|נועה|גפן|הילה|להבים|כוכב כחול|emblem|logo|https?:\/\/|#\d/i);
});
it('ledger entry is one Sky Gondola building, above ground, abstract',()=>{
 const ev=events.events.find(e=>e.id==='sky-gondola-20261206')!;
 expect(validateEvent(ev as any)).toEqual([]);
 expect(ev.occurredAt).toBe(state.buildings.find(here)!.createdAt);
 expect(ev.summary.he).toContain('רכבל השמים');expect(ev.summary.he).toContain('מעל הקרקע');
 expect(ev.summary.en).toContain('above ground');expect(ev.summary.en).toContain('Sky Gondola');
 expect(events.events.filter(e=>e.id==='sky-gondola-20261206')).toHaveLength(1);
 expect(state.revision).toBe(83);
 expect(state.buildings.at(-11)!.id).toBe(SKY_GONDOLA_ID);expect(events.events.at(-11)!.id).toBe('sky-gondola-20261206');
});
