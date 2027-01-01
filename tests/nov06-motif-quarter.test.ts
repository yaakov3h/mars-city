import {it,expect} from 'vitest';
import state from '../data/city-state.json';
import {validateState,hex,districtPlots,random} from '../src/model';
import {buildable} from '../scripts/layout.mjs';
import {MOTIF_QUARTER,PILOT_GALLERY} from '../src/nov06-motif-quarter';
import source from '../src/nov06-motif-quarter.ts?raw';
import world from '../src/world.ts?raw';
import main from '../src/main.ts?raw';
it('keeps the nine houses as data but consolidates them into the glass hall on the map',()=>{
 expect(MOTIF_QUARTER).toHaveLength(9);
 expect(MOTIF_QUARTER.flatMap(m=>m.floors)).toHaveLength(45);
 expect(validateState(state as any)).toEqual([]);
 const mine=new Set(MOTIF_QUARTER.map(m=>m.id));
 expect(state.buildings.filter(b=>mine.has(b.id))).toHaveLength(0);
 expect(state.districts.some(d=>d.id==='district-motif-quarter-20261106')).toBe(false);
 const hall=state.buildings.find(b=>b.id==='b-glass-hall-20270102')!;
 expect(hall.plot).toEqual({q:0,r:-5});
 expect(hall.districtId).toBe('district-hall-junction-20270102');
 expect(buildable(0,-5)).toBe(true);
 const here=state.districts.flatMap(d=>districtPlots(d as any)).filter(p=>p.q===0&&p.r===-5);
 expect(here).toHaveLength(1);
});
it('keeps every migrated motif name and house name on a floor sign',()=>{
 for(const m of MOTIF_QUARTER){expect(source).toContain(m.he);for(const f of m.floors)expect(source).toContain(f.he);}
});
it('preserves the pilot identities and the personal gallery contents above ground',()=>{
 for(const t of ['TRANSIT / ROAD RESERVE','CAFE / ATELIER','ATELIER 01','כיכר הכניסה'])expect(source).toContain(t);
 expect(PILOT_GALLERY.map(p=>p.file)).toEqual(['cat-suitcase.jpg','couple-palms.jpg','family-overhead.jpg','cat-window.jpg','cat-aircon.jpg']);
 for(const p of PILOT_GALLERY)expect(source).toContain(p.file);
 expect(source).toContain('personalGallery');
});
it('keeps the surface mosaic tiles and permanent daylight',()=>{
 expect(state.mosaic?.tiles).toBeGreaterThanOrEqual(4);
 expect(main).not.toContain('sol-slider');
 expect(world).not.toContain('ReviewUnderground');
 expect(world).not.toContain('MosaicChamber');
});
