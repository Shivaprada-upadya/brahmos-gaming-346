import { getLiveNow, getUpcoming, getPrevious } from '../src/services/live';

test('live now array', () => { expect(Array.isArray(getLiveNow())).toBe(true); });
test('upcoming array', () => { expect(Array.isArray(getUpcoming())).toBe(true); });
test('previous array', () => { expect(Array.isArray(getPrevious())).toBe(true); });
