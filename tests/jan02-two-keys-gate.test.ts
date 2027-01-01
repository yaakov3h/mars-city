import {it,expect} from 'vitest';
import world from '../src/world.ts?raw';
import src from '../src/jan02-two-keys-gate.ts?raw';
import state from '../data/city-state.json';
import events from '../data/events.json';
import {validateState,validateEvent,districtPlots} from '../src/model';
import {buildable} from '../scripts/layout.mjs';
import {TWO_KEYS_GATE_ID} from '../src/jan02-two-keys-gate';
const here=(b:any)=>b.id===TWO_KEYS_GATE_ID;
const k=(p:any)=>p.q+','+p.r;
it('stands on one free plot of its own new district on open ground and keeps the state valid',()=>{
 const b=state.buildings.find(here)!;
 expect(b.plot).toEqual({q:0,r:1});expect(b.districtId).toBe('district-gate-quarter-20270102');
 expect(b.name.he).toBe('שער שני המפתחות');expect(b.name.en).toBe('The Gate of the Two Keys');
 expect(b.complexity).toBe(2);expect(b.questionCount).toBe(0);
 expect(validateState(state as any)).toEqual([]);
 const mine=k(b.plot!);
 expect(state.buildings.filter(x=>x.plot&&k(x.plot)===mine)).toHaveLength(1);
 const others=new Map<string,string>();
 for(const d of state.districts)for(const p of districtPlots(d as any))if(!(d.id==='district-gate-quarter-20270102'&&k(p)===mine))others.set(k(p),'district');
 for(const l of state.landmarks)others.set(k(l),'landmark');
 for(const i of (state as any).installations??[])for(const p of i.plots)others.set(k(p),'installation');
 expect(others.has(mine)).toBe(false);
 expect(buildable(0,1)).toBe(true);
 expect(state.districts.find(d=>d.id==='district-gate-quarter-20270102')!.plots!.map(p=>k(p))).toContain(mine);
});
it('is its own module that world.ts imports, pads and dispatches',()=>{
 expect(world).toContain('twoKeysGate');
 expect(world).toContain('if(b.id===TWO_KEYS_GATE_ID){twoKeysGate(part,group,this);return group;}');
 expect(src).toContain('preserveRealismSurface');
 expect(src).not.toContain('world.animated');
});
it('opens only with two keys: one cat and one key on each pylon, one keyhole in the keystone',()=>{
 expect(src).toContain('TWO_KEYS_GATE_ID');
 expect(src).toContain('mergeGeometries');
 // two identical cats and two identical keys are built from one loop, so the pair can never drift apart
 expect(src).toMatch(/for\(const s of \[-1,1\]\)/);
 expect(src.toLowerCase()).toContain('keyhole');
 expect(src).toContain('שער שני המפתחות');
});
it('adds one abstract ledger entry and bumps the revision',()=>{
 const ev=events.events.find(e=>e.id==='two-keys-gate-20270102')!;
 expect(validateEvent(ev as any)).toEqual([]);
 expect(ev.occurredAt).toBe(state.buildings.find(here)!.createdAt);
 expect(ev.summary.he).toContain('מפתחות');
 expect(events.events.filter(e=>e.id==='two-keys-gate-20270102')).toHaveLength(1);
 expect(state.revision).toBe(92);
 expect(state.buildings.at(-2)!.id).toBe(TWO_KEYS_GATE_ID);
 expect(events.events.at(-2)!.id).toBe('two-keys-gate-20270102');
 expect(state.totalQuestions).toBe(40);
 expect(state.buildings).toHaveLength(79);
});
it('carries no private names, workplace words or links',()=>{
 expect(src).not.toMatch(/יעקב|אלון|נועה|גפן|Noa|emblem|להבים|כוכב כחול|logo|https?:\/\//i);
 const ev=events.events.find(e=>e.id==='two-keys-gate-20270102')!;
 expect(JSON.stringify(ev)).not.toMatch(/יעקב|אלון|נועה|גפן|להבים|כוכב כחול|emblem|logo|https?:\/\/|#\d/i);
});
