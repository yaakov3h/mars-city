import {it,expect} from 'vitest';
import world from '../src/world.ts?raw';
import src from '../src/jan01-visitors-lighthouse.ts?raw';
import state from '../data/city-state.json';
import events from '../data/events.json';
import {validateState,validateEvent,districtPlots} from '../src/model';
import {buildable} from '../scripts/layout.mjs';
import {VISITORS_LIGHTHOUSE_ID} from '../src/jan01-visitors-lighthouse';
const here=(b:any)=>b.id===VISITORS_LIGHTHOUSE_ID;
const k=(p:any)=>p.q+','+p.r;
it('stands on one free plot in the tools-blog district and keeps the state valid',()=>{
 const b=state.buildings.find(here)!;
 expect(b.plot).toEqual({q:-3,r:-2});expect(b.districtId).toBe('district-tools-blog-20261004');
 expect(b.name.he).toBe('מגדלור המבקרים');expect(b.name.en).toBe("The Visitors' Lighthouse");
 expect(b.complexity).toBe(3);expect(b.questionCount).toBe(0);
 expect(validateState(state as any)).toEqual([]);
 const mine=k(b.plot!);
 expect(state.buildings.filter(x=>x.plot&&k(x.plot)===mine)).toHaveLength(1);
 const others=new Map<string,string>();
 for(const d of state.districts)for(const p of districtPlots(d as any))if(!(d.id==='district-tools-blog-20261004'&&k(p)===mine))others.set(k(p),'district');
 for(const l of state.landmarks)others.set(k(l),'landmark');
 for(const i of (state as any).installations??[])for(const p of i.plots)others.set(k(p),'installation');
 expect(others.has(mine)).toBe(false);
 expect(buildable(-3,-2)).toBe(true);
 expect(state.districts.find(d=>d.id==='district-tools-blog-20261004')!.plots!.map(p=>k(p))).toContain(mine);
});
it('is its own module that world.ts imports, pads and dispatches',()=>{
 expect(world).toContain("visitorsLighthouse");
 expect(world).toContain('if(b.id===VISITORS_LIGHTHOUSE_ID){visitorsLighthouse(part,group,this);return group;}');
 expect(src).toContain('preserveRealismSurface');
 expect(src).toContain('phase');
 expect(src).toContain('world.animated');
});
it('adds one abstract ledger entry and bumps the revision',()=>{
 const ev=events.events.find(e=>e.id==='visitors-lighthouse-20270101')!;
 expect(validateEvent(ev as any)).toEqual([]);
 expect(ev.occurredAt).toBe(state.buildings.find(here)!.createdAt);
 expect(ev.summary.he).toContain('מגדלור');
 expect(events.events.filter(e=>e.id==='visitors-lighthouse-20270101')).toHaveLength(1);
 expect(state.revision).toBe(90);
 expect(state.buildings.at(-1)!.id).toBe(VISITORS_LIGHTHOUSE_ID);
 expect(events.events.at(-1)!.id).toBe('visitors-lighthouse-20270101');
 expect(state.totalQuestions).toBe(40);
});
it('carries no private names, workplace words or links',()=>{
 expect(src).not.toMatch(/יעקב|אלון|נועה|גפן|Noa|emblem|להבים|כוכב כחול|logo|https?:\/\//i);
 const ev=events.events.find(e=>e.id==='visitors-lighthouse-20270101')!;
 expect(JSON.stringify(ev)).not.toMatch(/יעקב|אלון|נועה|גפן|להבים|כוכב כחול|emblem|logo|https?:\/\/|#\d/i);
});
