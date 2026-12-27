import {it,expect} from 'vitest';
import world from '../src/world.ts?raw';
import tower from '../src/dec03-twin-castles.ts?raw';
import state from '../data/city-state.json';
import events from '../data/events.json';
import {validateState,validateEvent,hex,random,districtPlots} from '../src/model';
import {buildable} from '../scripts/layout.mjs';
import {TWIN_CASTLES_ID,TWIN_CASTLES_PLOT,TWIN_CASTLES_NAME} from '../src/dec03-twin-castles';
const here=(b:any)=>b.id===TWIN_CASTLES_ID;
const k=(p:any)=>p.q+','+p.r;
it('places the Twin Castles on their own free plot in their own district, with a valid state',()=>{
 const b=state.buildings.find(here)!;expect(b.plot).toEqual({q:6,r:2});expect(TWIN_CASTLES_PLOT).toEqual({q:6,r:2});
 expect(b.districtId).toBe('district-twin-castles-20261203');expect(b.name.he).toBe('הטירות התאומות');
 expect(validateState(state as any)).toEqual([]);
 const mine=k(TWIN_CASTLES_PLOT);
 expect(state.buildings.filter(x=>x.plot&&k(x.plot)===mine)).toHaveLength(1);
 const others=new Map<string,string>();
 for(const d of state.districts)for(const p of districtPlots(d as any))if(!(d.id==='district-twin-castles-20261203'&&k(p)===mine))others.set(k(p),'district');
 for(const l of state.landmarks)others.set(k(l),'landmark');
 for(const i of (state as any).installations??[])for(const p of i.plots)others.set(k(p),'installation');
 for(const p of (state as any).mosaic?.hexes??[])others.set(k(p),'mosaic');
 expect(others.has(mine)).toBe(false);
 for(const held of ['-3,6','0,2','0,-5','0,-4'])expect(mine).not.toBe(held);
 const sd=state.districts.find(d=>d.id==='district-twin-castles-20261203')!;
 expect(sd.plots!.map(p=>k(p))).toEqual(['6,2','4,3']);
 expect(state.districts.filter(d=>d.id.includes('twin-castles'))).toHaveLength(1);
});
it('sits on buildable ground and clears the model-random rocks',()=>{
 expect(buildable(6,2)).toBe(true);const [x,z]=hex(6,2,10);
 for(let i=0;i<360;i++)expect(Math.hypot(x-(random('rx'+i)-.5)*230,z-(random('rz'+i)-.5)*230)).toBeGreaterThan(10+.16+random('rs'+i)*1.35);
});
it('is its own module, fully above ground, and world.ts only imports, dispatches and pads it',()=>{
 expect(tower).not.toMatch(/underground|lift|shaft|elevator|cutRoofWindows|מעלית/i);
 expect(world).toContain("twinCastles");
 expect(world).toContain('if(b.id===TWIN_CASTLES_ID){twinCastles(part,group,this);return group;}');
 expect(TWIN_CASTLES_NAME).toBe('הטירות התאומות');
});
it('keeps the identity: preserved surfaces and animated pivots',()=>{
 for(const s of ['preserveRealismSurface','phase'])expect(tower.toLowerCase()).toContain(s.toLowerCase());
});
it('carries no private names, workplace words or insignia',()=>{
 expect(tower).not.toMatch(/יעקב|אלון|נועה|גפן|הילה|Noa|emblem|EMBLEM|להבים|כוכב כחול|logo/i);
 const ev=events.events.find(e=>e.id==='twin-castles-20261203')!;
 expect(JSON.stringify(ev)).not.toMatch(/יעקב|אלון|נועה|גפן|הילה|להבים|כוכב כחול|emblem|logo|https?:\/\/|#\d/i);
});
it('ledger entry is one Twin Castles building, above ground, abstract',()=>{
 const ev=events.events.find(e=>e.id==='twin-castles-20261203')!;
 expect(validateEvent(ev as any)).toEqual([]);
 expect(ev.occurredAt).toBe(state.buildings.find(here)!.createdAt);
 expect(ev.summary.he).toContain('הטירות התאומות');expect(ev.summary.he).toContain('מעל הקרקע');
 expect(ev.summary.en).toContain('above ground');expect(ev.summary.en).toContain('Twin Castles');
 expect(events.events.filter(e=>e.id==='twin-castles-20261203')).toHaveLength(1);
 expect(state.revision).toBe(89);
 expect(state.buildings.at(-17)!.id).toBe(TWIN_CASTLES_ID);expect(events.events.at(-17)!.id).toBe('twin-castles-20261203');
});
