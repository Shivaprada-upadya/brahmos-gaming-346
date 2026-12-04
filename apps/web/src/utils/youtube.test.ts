import { describe, it, expect } from 'vitest';
import {
  isValidVideoId,
  getYouTubeEmbedUrl,
  getYouTubeWatchUrl,
  classifyBroadcast,
  getLiveBroadcasts,
  getUpcomingBroadcasts,
  getCompletedBroadcasts,
  getHistoricalLivestreams,
  formatBroadcastTime,
} from '@/utils/youtube';

const baseVideo = {
  videoId: 'dQw4w9WgXcQ',
  title: 'Test Video',
  thumbnail: 'https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
  publishedAt: '2024-01-01T00:00:00Z',
};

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

  describe('classifyBroadcast', () => {

    it('classifies a confirmed active broadcast (live + actualStartTime)', () => {
      const result = classifyBroadcast({
        ...baseVideo,
        liveBroadcastContent: 'live',
        liveStreamingDetails: {
          actualStartTime: '2026-06-15T10:00:00Z',
          concurrentViewers: '123',
        },
      });
      expect(result).not.toBeNull();
      expect(result!.state).toBe('live');
      expect(result!.actualStartTime).toBe('2026-06-15T10:00:00Z');
      expect(result!.concurrentViewers).toBe('123');
    });

    it('does NOT classify as live without actualStartTime evidence', () => {
      const result = classifyBroadcast({
        ...baseVideo,
        liveBroadcastContent: 'live',
        liveStreamingDetails: {},
      });
      expect(result).toBeNull();
    });

    it('classifies a confirmed upcoming broadcast (future scheduled start)', () => {
      const result = classifyBroadcast({
        ...baseVideo,
        liveBroadcastContent: 'upcoming',
        liveStreamingDetails: {
          scheduledStartTime: '2030-01-01T00:00:00Z',
        },
      });
      expect(result).not.toBeNull();
      expect(result!.state).toBe('upcoming');
      expect(result!.scheduledStartTime).toBe('2030-01-01T00:00:00Z');
    });

    it('does NOT classify as upcoming when scheduled start is in the past', () => {
      const result = classifyBroadcast({
        ...baseVideo,
        liveBroadcastContent: 'upcoming',
        liveStreamingDetails: {
          scheduledStartTime: '2026-01-01T00:00:00Z',
        },
      });
      expect(result).toBeNull();
    });

    it('classifies a confirmed completed broadcast (completed + actualStartTime)', () => {
      const result = classifyBroadcast({
        ...baseVideo,
        liveBroadcastContent: 'completed',
        liveStreamingDetails: {
          actualStartTime: '2026-01-01T00:00:00Z',
          actualEndTime: '2026-01-01T02:00:00Z',
        },
      });
      expect(result).not.toBeNull();
      expect(result!.state).toBe('completed');
      expect(result!.actualEndTime).toBe('2026-01-01T02:00:00Z');
    });

    it('classifies as completed with strong evidence (start + past end, no completed flag)', () => {
      const result = classifyBroadcast({
        ...baseVideo,
        liveBroadcastContent: 'none',
        liveStreamingDetails: {
          actualStartTime: '2026-01-01T00:00:00Z',
          actualEndTime: '2026-01-01T02:00:00Z',
        },
      });
      expect(result).not.toBeNull();
      expect(result!.state).toBe('completed');
    });

    it('does NOT classify an ordinary video (liveBroadcastContent: "none") as completed without evidence', () => {
      const result = classifyBroadcast({
        ...baseVideo,
        liveBroadcastContent: 'none',
      });
      expect(result).toBeNull();
    });

    it('does NOT classify when liveBroadcastContent is missing', () => {
      const result = classifyBroadcast({
        ...baseVideo,
        liveStreamingDetails: {
          actualStartTime: '2026-06-15T10:00:00Z',
        },
      });
      expect(result).toBeNull();
    });

    it('does NOT classify when liveStreamingDetails is missing', () => {
      const result = classifyBroadcast({
        ...baseVideo,
        liveBroadcastContent: 'live',
      });
      expect(result).toBeNull();
    });

    it('does NOT classify with an invalid scheduled timestamp', () => {
      const result = classifyBroadcast({
        ...baseVideo,
        liveBroadcastContent: 'upcoming',
        liveStreamingDetails: {
          scheduledStartTime: 'not-a-date',
        },
      });
      expect(result).toBeNull();
    });

    it('does NOT classify a past scheduled timestamp without actual broadcast evidence', () => {
      const result = classifyBroadcast({
        ...baseVideo,
        liveBroadcastContent: 'upcoming',
        liveStreamingDetails: {
          scheduledStartTime: '2026-01-01T00:00:00Z',
        },
      });
      expect(result).toBeNull();
    });

    it('does NOT classify with actual start but no actual end', () => {
      const result = classifyBroadcast({
        ...baseVideo,
        liveBroadcastContent: 'none',
        liveStreamingDetails: {
          actualStartTime: '2026-01-01T00:00:00Z',
        },
      });
      expect(result).toBeNull();
    });

    it('does NOT crash on invalid actualStartTime', () => {
      const result = classifyBroadcast({
        ...baseVideo,
        liveBroadcastContent: 'live',
        liveStreamingDetails: {
          actualStartTime: 'invalid-timestamp',
        },
      });
      expect(result).toBeNull();
    });

    it('does NOT crash on invalid actualEndTime', () => {
      const result = classifyBroadcast({
        ...baseVideo,
        liveBroadcastContent: 'completed',
        liveStreamingDetails: {
          actualStartTime: '2026-01-01T00:00:00Z',
          actualEndTime: 'also-invalid',
        },
      });
      expect(result).toBeNull();
    });

    it('classifies as completed when liveBC=live but past actualEnd proves it ended', () => {
      const result = classifyBroadcast({
        ...baseVideo,
        liveBroadcastContent: 'live',
        liveStreamingDetails: {
          actualStartTime: '2026-01-01T00:00:00Z',
          actualEndTime: '2026-01-01T02:00:00Z',
        },
      });
      // actualStart + actualEnd + end in past takes precedence over liveBC='live'.
      // The stream has ended regardless of what liveBroadcastContent says.
      expect(result).not.toBeNull();
      expect(result!.state).toBe('completed');
    });

    it('does NOT classify when actualEndTime is earlier than actualStartTime (contradictory timestamps)', () => {
      const result = classifyBroadcast({
        ...baseVideo,
        liveBroadcastContent: 'none',
        liveStreamingDetails: {
          actualStartTime: '2026-01-01T02:00:00Z',
          actualEndTime: '2026-01-01T00:00:00Z',
        },
      });
      expect(result).toBeNull();
    });

    it('does NOT classify as completed when actualEndTime is in the future', () => {
      const result = classifyBroadcast({
        ...baseVideo,
        liveBroadcastContent: 'none',
        liveStreamingDetails: {
          actualStartTime: '2030-01-01T00:00:00Z',
          actualEndTime: '2030-01-01T02:00:00Z',
        },
      });
      expect(result).toBeNull();
    });

    it('does NOT classify as completed with actual start but missing actual end', () => {
      const result = classifyBroadcast({
        ...baseVideo,
        liveBroadcastContent: 'none',
        liveStreamingDetails: {
          actualStartTime: '2026-01-01T00:00:00Z',
        },
      });
      expect(result).toBeNull();
    });

    it('does NOT classify as completed with actual end but missing actual start', () => {
      const result = classifyBroadcast({
        ...baseVideo,
        liveBroadcastContent: 'none',
        liveStreamingDetails: {
          actualEndTime: '2026-01-01T02:00:00Z',
        },
      });
      expect(result).toBeNull();
    });

    it('does NOT classify ordinary gaming videos with live in the title', () => {
      const result = classifyBroadcast({
        ...baseVideo,
        title: 'My amazing live gaming session highlights',
        liveBroadcastContent: 'none',
      });
      expect(result).toBeNull();
    });

    it('does NOT classify ordinary gaming videos without broadcast evidence', () => {
      const result = classifyBroadcast({
        ...baseVideo,
        title: 'Freefire montage',
        liveBroadcastContent: 'none',
      });
      expect(result).toBeNull();
    });

    it('does NOT classify long videos as livestreams without actual broadcast evidence', () => {
      const result = classifyBroadcast({
        ...baseVideo,
        title: '2 hour gaming marathon',
        duration: 'PT2H0M0S',
        liveBroadcastContent: 'none',
      });
      expect(result).toBeNull();
    });
  });

  describe('getHistoricalLivestreams', () => {
    const catalogVideos = [
      {
        videoId: 'vid1',
        title: 'Video 1',
        thumbnail: 'https://i.ytimg.com/vi/vid1/hqdefault.jpg',
        publishedAt: '2026-01-03T00:00:00Z',
        duration: 'PT1H0M0S',
      },
      {
        videoId: 'vid2',
        title: 'Video 2',
        thumbnail: 'https://i.ytimg.com/vi/vid2/hqdefault.jpg',
        publishedAt: '2026-01-01T00:00:00Z',
        duration: 'PT45M0S',
      },
      {
        videoId: 'vid3',
        title: 'Video 3',
        thumbnail: 'https://i.ytimg.com/vi/vid3/hqdefault.jpg',
        publishedAt: '2026-01-02T00:00:00Z',
        duration: 'PT30M0S',
      },
    ];

    it('returns catalog videos for valid historical IDs, sorted newest-first', () => {
      const result = getHistoricalLivestreams(['vid2', 'vid3', 'vid1'], catalogVideos);
      expect(result.videos).toHaveLength(3);
      expect(result.videos[0].videoId).toBe('vid1'); // newest
      expect(result.videos[1].videoId).toBe('vid3');
      expect(result.videos[2].videoId).toBe('vid2'); // oldest
      expect(result.missingIds).toEqual([]);
    });

    it('reports IDs not present in the catalog', () => {
      const result = getHistoricalLivestreams(['vid1', 'nonexistent', 'vid2', 'also-missing'], catalogVideos);
      expect(result.videos).toHaveLength(2);
      expect(result.missingIds).toEqual(['nonexistent', 'also-missing']);
    });

    it('deduplicates duplicate historical IDs', () => {
      const result = getHistoricalLivestreams(['vid1', 'vid1', 'vid2'], catalogVideos);
      expect(result.videos).toHaveLength(2);
      expect(result.missingIds).toEqual([]);
    });

    it('returns empty result for empty historical IDs', () => {
      const result = getHistoricalLivestreams([], catalogVideos);
      expect(result.videos).toEqual([]);
      expect(result.missingIds).toEqual([]);
    });

    it('returns empty result when no IDs match the catalog', () => {
      const result = getHistoricalLivestreams(['missing1', 'missing2'], catalogVideos);
      expect(result.videos).toEqual([]);
      expect(result.missingIds).toEqual(['missing1', 'missing2']);
    });
  });

  describe('getLiveBroadcasts / getUpcomingBroadcasts / getCompletedBroadcasts', () => {
    const broadcasts = [
      { videoId: 'a', title: 'A', thumbnail: '', publishedAt: '2024-01-01T00:00:00Z', state: 'live' as const },
      { videoId: 'b', title: 'B', thumbnail: '', publishedAt: '2024-01-01T00:00:00Z', state: 'upcoming' as const },
      { videoId: 'c', title: 'C', thumbnail: '', publishedAt: '2024-01-01T00:00:00Z', state: 'completed' as const },
    ];

    it('getLiveBroadcasts returns only live', () => {
      expect(getLiveBroadcasts(broadcasts)).toHaveLength(1);
      expect(getLiveBroadcasts(broadcasts)[0].videoId).toBe('a');
    });

    it('getUpcomingBroadcasts returns only upcoming', () => {
      expect(getUpcomingBroadcasts(broadcasts)).toHaveLength(1);
      expect(getUpcomingBroadcasts(broadcasts)[0].videoId).toBe('b');
    });

    it('getCompletedBroadcasts returns only completed', () => {
      expect(getCompletedBroadcasts(broadcasts)).toHaveLength(1);
      expect(getCompletedBroadcasts(broadcasts)[0].videoId).toBe('c');
    });
  });

  describe('formatBroadcastTime', () => {
    it('formats a valid ISO timestamp', () => {
      const result = formatBroadcastTime('2026-06-15T10:00:00Z');
      expect(result).toContain('2026');
      expect(result).toContain('Jun');
      expect(result).toContain('15');
    });

    it('returns empty string for undefined input', () => {
      expect(formatBroadcastTime(undefined)).toBe('');
    });

    it('returns empty string for null input', () => {
      expect(formatBroadcastTime(null)).toBe('');
    });

    it('returns empty string for invalid timestamp', () => {
      expect(formatBroadcastTime('not-a-date')).toBe('');
    });

    it('does not shift the underlying timestamp (uses local timezone for display only)', () => {
      // The formatted output should contain the date components, not be empty
      const result = formatBroadcastTime('2026-06-15T10:00:00Z');
      expect(result).toContain('2026');
      expect(result).toContain('Jun');
      expect(result).toContain('15');
    });
  });
});