import { describe, it, expect } from 'vitest';
import { sortVideos, searchVideos } from '@/hooks/useCatalog';

describe('Catalog utilities', () => {
  const videos = [
    { videoId: 'a', title: 'Zebra', description: 'desc a', publishedAt: '2026-01-01T00:00:00Z', thumbnail: '', playlistIds: [], visibility: 'public' as const },
    { videoId: 'b', title: 'Alpha', description: 'desc b', publishedAt: '2026-06-01T00:00:00Z', thumbnail: '', playlistIds: [], visibility: 'public' as const },
  ];

  describe('sortVideos', () => {
    it('sorts by date descending', () => {
      const sorted = sortVideos(videos, 'date');
      expect(sorted[0].videoId).toBe('b');
    });

    it('sorts by title ascending', () => {
      const sorted = sortVideos(videos, 'title');
      expect(sorted[0].title).toBe('Alpha');
    });
  });

  describe('searchVideos', () => {
    it('searches by title', () => {
      const results = searchVideos('zebra', videos);
      expect(results).toHaveLength(1);
      expect(results[0].videoId).toBe('a');
    });

    it('searches by description', () => {
      const results = searchVideos('desc b', videos);
      expect(results).toHaveLength(1);
      expect(results[0].videoId).toBe('b');
    });

    it('returns empty for no match', () => {
      const results = searchVideos('nonexistent', videos);
      expect(results).toHaveLength(0);
    });
  });
});