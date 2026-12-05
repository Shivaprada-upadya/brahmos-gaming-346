import { getAll, findById, searchVideos, sortVideos } from '../src/services/videoLibrary';

test('count 111', () => { expect(getAll().length).toBe(111); });
test('unique ids', () => { expect(new Set(getAll().map((v) => v.videoId)).size).toBe(111); });
test('find by id', () => { expect(findById(getAll()[0].videoId)).not.toBeNull(); });
test('search title', () => { expect(searchVideos(getAll()[0].title.slice(0, 5)).length).toBeGreaterThan(0); });
test('sort newest', () => {
  const s = sortVideos(getAll().slice(0, 5), 'newest');
  expect(s.length).toBe(5);
});
