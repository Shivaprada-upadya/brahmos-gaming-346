import { getConfirmedShorts } from '../src/services/shorts';

test('confirmed shorts count', () => { expect(getConfirmedShorts().length).toBe(62); });
test('all confirmed', () => { expect(getConfirmedShorts().every((v) => /#shorts/i.test(v.title) || /#shorts/i.test(v.description))).toBe(true); });
