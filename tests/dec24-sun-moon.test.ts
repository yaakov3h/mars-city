import {expect,it} from 'vitest';
import {moonLocal,nextNewMoon} from '../src/dec24-sun-moon';
it('reports the USNO instant in Jerusalem and rolls to the next known event',()=>{const now=Date.parse('2026-12-24T18:00:00Z');const n=nextNewMoon(now)!;expect(n).toBe('2027-01-07T20:24:00Z');expect(moonLocal(n,'en')).toContain('22:24');expect(nextNewMoon(Date.parse(n))).toBe('2027-02-06T15:56:00Z');});
it('cannot misrepresent an old or uncovered USNO list as current',()=>{expect(nextNewMoon(Date.parse('2027-05-06T10:59:00Z'))).toBeUndefined();expect(nextNewMoon(Date.parse('2026-11-20T12:00:00Z'))).toBeUndefined();});
