import { describe, it, expect } from 'vitest';
import { isValidVideoId, getYouTubeEmbedUrl, getYouTubeWatchUrl } from '@/utils/youtube';

describe('YouTube utils', () => {
  describe('isValidVideoId', () => {
    it('returns true for valid 11-character video IDs', () => {
      expect(isValidVideoId('dQw4w9WgXcQ')).toBe(true);
      expect(isValidVideoId('abcdefghijk')).toBe(true);
      expect(isValidVideoId('ABCDEFGHIJK')).toBe(true);
      expect(isValidVideoId('0123456789_')).toBe(true);
      expect(isValidVideoId('0123456789-')).toBe(true);
    });

    it('returns false for invalid video IDs', () => {
      expect(isValidVideoId('')).toBe(false);
      expect(isValidVideoId('short')).toBe(false);
      expect(isValidVideoId('toolongvideoid')).toBe(false);
      expect(isValidVideoId('has spaces')).toBe(false);
      expect(isValidVideoId('has/slash')).toBe(false);
    });
  });

  describe('getYouTubeEmbedUrl', () => {
    it('returns a valid YouTube embed URL', () => {
      const url = getYouTubeEmbedUrl('dQw4w9WgXcQ');
      expect(url).toBe('https://www.youtube.com/embed/dQw4w9WgXcQ');
    });

    it('throws for invalid video IDs', () => {
      expect(() => getYouTubeEmbedUrl('invalid')).toThrow();
    });
  });

  describe('getYouTubeWatchUrl', () => {
    it('returns a valid YouTube watch URL', () => {
      const url = getYouTubeWatchUrl('dQw4w9WgXcQ');
      expect(url).toBe('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
    });
  });
});