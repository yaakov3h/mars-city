import {it,expect} from 'vitest';
import {STORYBOARD,EXPLAINER_ID} from '../src/dec24-explainer-annex';
import {tederVisible} from '../src/dec24-teder-studio';
import city from '../data/city-state.json';

it('uses the existing explainer without adding a duplicate in the state',()=>{
 expect(city.buildings.filter(b=>b.id===EXPLAINER_ID)).toHaveLength(1);
 expect(tederVisible('live')).toBe(true);
 expect(tederVisible('demo')).toBe(false);
 expect(tederVisible('live','2026-12-24T19:30:00+02:00')).toBe(false);
});
it('offers three distinct bilingual stages for the example',()=>{
 expect(STORYBOARD.map(s=>s.en)).toEqual(['Idea','Sketch','Illustration']);
 expect(new Set(STORYBOARD.map(s=>s.noteHe)).size).toBe(3);
 expect(new Set(STORYBOARD.map(s=>s.noteEn)).size).toBe(3);
});
