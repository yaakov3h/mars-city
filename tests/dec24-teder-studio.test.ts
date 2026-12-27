import {it,expect} from 'vitest';
import {TEDER_HOST,TEDER_ON,TEDER_CHANNELS,tederVisible} from '../src/dec24-teder-studio';
import {state,snapshot} from '../src/model';
it('adds the studio to the original island only; leaves past and demo scenes intact',()=>{
 const host=state.buildings.filter(b=>b.id===TEDER_HOST);
 expect(host).toHaveLength(1);expect(host[0].plot).toEqual({q:1,r:-2});
 const old=snapshot(state,host[0].createdAt);
 expect(old.buildings.find(b=>b.id===TEDER_HOST)).toEqual(host[0]);
 expect(tederVisible(old.mode,old.asOf)).toBe(false);
 expect(tederVisible('demo')).toBe(false);
 expect(tederVisible('live')).toBe(true);
 expect(tederVisible('live',TEDER_ON)).toBe(true);
 expect(new Set(TEDER_CHANNELS.map(c=>c.symbol)).size).toBe(3);
 expect(TEDER_CHANNELS.every(c=>c.textEn.startsWith('Fictional'))).toBe(true);
});
