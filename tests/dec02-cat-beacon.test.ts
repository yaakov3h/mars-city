import {it,expect} from 'vitest';
import world from '../src/world.ts?raw';
import tower from '../src/dec02-cat-beacon.ts?raw';
import state from '../data/city-state.json';
import events from '../data/events.json';
import {validateState,validateEvent,hex,random,districtPlots} from '../src/model';
import {buildable} from '../scripts/layout.mjs';
import {CAT_BEACON_ID,CAT_BEACON_PLOT,CAT_BEACON_NAME} from '../src/dec02-cat-beacon';
const here=(b:any)=>b.id===CAT_BEACON_ID;
const k=(p:any)=>p.q+','+p.r;
it('places the Cat Beacon on its own free plot in its own district, with a valid state',()=>{
 const b=state.buildings.find(here)!;expect(b.plot).toEqual({q:6,r:-1});expect(CAT_BEACON_PLOT).toEqual({q:6,r:-1});
 expect(b.districtId).toBe('district-cat-beacon-20261202');expect(b.name.he).toBe('משואת החתול והלוויין');
 expect(validateState(state as any)).toEqual([]);
 const mine=k(CAT_BEACON_PLOT);
 expect(state.buildings.filter(x=>x.plot&&k(x.plot)===mine)).toHaveLength(1);
 const others=new Map<string,string>();
 for(const d of state.districts)for(const p of districtPlots(d as any))if(!(d.id==='district-cat-beacon-20261202'&&k(p)===mine))others.set(k(p),'district');
 for(const l of state.landmarks)others.set(k(l),'landmark');
 for(const i of (state as any).installations??[])for(const p of i.plots)others.set(k(p),'installation');
 for(const p of (state as any).mosaic?.hexes??[])others.set(k(p),'mosaic');
 expect(others.has(mine)).toBe(false);
 for(const held of ['-3,6','0,2','0,-5','0,-4'])expect(mine).not.toBe(held);
 const sd=state.districts.find(d=>d.id==='district-cat-beacon-20261202')!;
 expect(sd.plots!.map(p=>k(p))).toEqual(['6,-1']);
 expect(state.districts.filter(d=>d.id.includes('cat-beacon'))).toHaveLength(1);
});
it('sits on buildable ground and clears the model-random rocks',()=>{
 expect(buildable(6,-1)).toBe(true);const [x,z]=hex(6,-1,10);
 for(let i=0;i<360;i++)expect(Math.hypot(x-(random('rx'+i)-.5)*230,z-(random('rz'+i)-.5)*230)).toBeGreaterThan(10+.16+random('rs'+i)*1.35);
});
it('is its own module, fully above ground, and world.ts only imports, dispatches and pads it',()=>{
 expect(tower).not.toMatch(/underground|lift|shaft|elevator|cutRoofWindows|מעלית/i);
 expect(world).toContain("catBeacon");
 expect(world).toContain('if(b.id===CAT_BEACON_ID){catBeacon(part,group,this);return group;}');
 expect(CAT_BEACON_NAME).toBe('משואת החתול והלוויין');
});
it('keeps the identity: preserved surfaces and animated pivots',()=>{
 for(const s of ['preserveRealismSurface','phase'])expect(tower.toLowerCase()).toContain(s.toLowerCase());
});
it('carries no private names, workplace words or insignia',()=>{
 expect(tower).not.toMatch(/יעקב|אלון|נועה|גפן|Noa|emblem|EMBLEM|להבים|כוכב כחול|logo/i);
 const ev=events.events.find(e=>e.id==='cat-beacon-20261202')!;
 expect(JSON.stringify(ev)).not.toMatch(/יעקב|אלון|נועה|גפן|להבים|כוכב כחול|emblem|logo|https?:\/\/|#\d/i);
});
it('ledger entry is one Cat Beacon building, above ground, abstract',()=>{
 const ev=events.events.find(e=>e.id==='cat-beacon-20261202')!;
 expect(validateEvent(ev as any)).toEqual([]);
 expect(ev.occurredAt).toBe(state.buildings.find(here)!.createdAt);
 expect(ev.summary.he).toContain('משואת החתול והלוויין');expect(ev.summary.he).toContain('מעל הקרקע');
 expect(ev.summary.en).toContain('above ground');expect(ev.summary.en).toContain('Cat and Satellite Beacon');
 expect(events.events.filter(e=>e.id==='cat-beacon-20261202')).toHaveLength(1);
 expect(state.revision).toBe(78);
 expect(state.buildings.at(-10)!.id).toBe(CAT_BEACON_ID);expect(events.events.at(-10)!.id).toBe('cat-beacon-20261202');
});
