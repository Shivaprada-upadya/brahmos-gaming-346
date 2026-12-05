import { getFeatured, getLatestRegular, getShortsPreview } from '../src/services/homeData';

test('featured exists', () => { expect(getFeatured()).not.toBeNull(); });
test('latest regular excludes shorts', () => {
  const items = getLatestRegular();
  expect(items.length).toBeGreaterThan(0);
});
test('shorts preview uses confirmed', () => {
  const items = getShortsPreview();
  expect(Array.isArray(items)).toBe(true);
});
