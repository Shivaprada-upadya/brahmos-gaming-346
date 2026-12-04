export function isValidVideoId(videoId: string): boolean {
  return /^[a-zA-Z0-9_-]{11}$/.test(videoId);
}

export function getYouTubeEmbedUrl(videoId: string): string {
  if (!isValidVideoId(videoId)) {
    throw new Error(`Invalid YouTube video ID: ${videoId}`);
  }
  return `https://www.youtube.com/embed/${videoId}`;
}

export function getYouTubeWatchUrl(videoId: string): string {
  if (!isValidVideoId(videoId)) {
    throw new Error(`Invalid YouTube video ID: ${videoId}`);
  }
  return `https://www.youtube.com/watch?v=${videoId}`;
}

export function getYouTubeThumbnailUrl(videoId: string, quality: 'maxres' | 'hq' | 'mq' | 'sd' | 'default' = 'hq'): string {
  const map: Record<string, string> = {
    maxres: 'maxresdefault',
    hq: 'hqdefault',
    mq: 'mqdefault',
    sd: 'sddefault',
    default: 'default',
  };
  return `https://i.ytimg.com/vi/${videoId}/${map[quality]}.jpg`;
}

export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * Conservative Shorts classification.
 * YouTube does not expose a universal `isShort` field, so we rely on the
 * explicit `#shorts` marker in title or description. Duration alone is never
 * sufficient to classify a video as a Short — this avoids misclassifying
 * regular short-form uploads as Shorts.
 */
export function isConfirmedShort(video: { title: string; description: string }): boolean {
  return /#shorts/i.test(video.title) || /#shorts/i.test(video.description);
}

export function getConfirmedShorts(videos: Array<{ title: string; description: string }>): Array<{ title: string; description: string }> {
  return videos.filter(isConfirmedShort);
}

export type LiveState = 'live' | 'upcoming' | 'completed';

export interface ClassifiedBroadcast {
  videoId: string;
  title: string;
  thumbnail: string;
  publishedAt: string;
  duration?: string;
  state: LiveState;
  scheduledStartTime?: string;
  actualStartTime?: string;
  actualEndTime?: string;
  concurrentViewers?: string;
}

/**
 * Conservative livestream classification.
 * YouTube `liveBroadcastContent` is authoritative but requires supporting
 * metadata evidence before a video is displayed as LIVE, UPCOMING, or REPLAY.
 * We never infer live status from publication date, duration, title, or
 * thumbnail. Missing, invalid, or contradictory metadata → null (unknown).
 */
export function classifyBroadcast(video: {
  videoId: string;
  title: string;
  thumbnail: string;
  publishedAt: string;
  duration?: string;
  liveBroadcastContent?: 'live' | 'none' | 'upcoming' | 'completed';
  liveStreamingDetails?: {
    scheduledStartTime?: string;
    actualStartTime?: string;
    actualEndTime?: string;
    concurrentViewers?: string;
  };
}): ClassifiedBroadcast | null {
  const { liveBroadcastContent, liveStreamingDetails } = video;
  const now = new Date().getTime();

  const scheduledRaw = liveStreamingDetails?.scheduledStartTime;
  const actualStartRaw = liveStreamingDetails?.actualStartTime;
  const actualEndRaw = liveStreamingDetails?.actualEndTime;

  const scheduled = scheduledRaw ? new Date(scheduledRaw) : null;
  const actualStart = actualStartRaw ? new Date(actualStartRaw) : null;
  const actualEnd = actualEndRaw ? new Date(actualEndRaw) : null;

  const scheduledValid =
    scheduled !== null && !Number.isNaN(scheduled.getTime());
  const actualStartValid =
    actualStart !== null && !Number.isNaN(actualStart.getTime());
  const actualEndValid =
    actualEnd !== null && !Number.isNaN(actualEnd.getTime());

  // LIVE: authoritative 'live' state supported by actual-start evidence.
  if (liveBroadcastContent === 'live' && actualStartValid) {
    return {
      videoId: video.videoId,
      title: video.title,
      thumbnail: video.thumbnail,
      publishedAt: video.publishedAt,
      duration: video.duration,
      state: 'live',
      actualStartTime: actualStartRaw,
      concurrentViewers: liveStreamingDetails?.concurrentViewers,
    };
  }

  // UPCOMING: authoritative 'upcoming' with a valid future scheduled start.
  if (
    liveBroadcastContent === 'upcoming' &&
    scheduledValid &&
    scheduled.getTime() > now
  ) {
    return {
      videoId: video.videoId,
      title: video.title,
      thumbnail: video.thumbnail,
      publishedAt: video.publishedAt,
      duration: video.duration,
      state: 'upcoming',
      scheduledStartTime: scheduledRaw,
    };
  }

  // COMPLETED: requires authoritative 'completed' with actual-start AND
  // actual-end evidence, or strong evidence (both actual start and actual end,
  // end in the past).
  if (
    (liveBroadcastContent === 'completed' && actualStartValid && actualEndValid) ||
    (actualStartValid && actualEndValid && actualEnd.getTime() <= now)
  ) {
    return {
      videoId: video.videoId,
      title: video.title,
      thumbnail: video.thumbnail,
      publishedAt: video.publishedAt,
      duration: video.duration,
      state: 'completed',
      actualStartTime: actualStartRaw,
      actualEndTime: actualEndRaw,
    };
  }

  // Ambiguous / unknown / ordinary video: do not classify.
  return null;
}

export function getLiveBroadcasts(videos: ClassifiedBroadcast[]): ClassifiedBroadcast[] {
  return videos.filter((b) => b.state === 'live');
}

export function getUpcomingBroadcasts(videos: ClassifiedBroadcast[]): ClassifiedBroadcast[] {
  return videos.filter((b) => b.state === 'upcoming');
}

export function getCompletedBroadcasts(videos: ClassifiedBroadcast[]): ClassifiedBroadcast[] {
  return videos.filter((b) => b.state === 'completed');
}

export function formatBroadcastTime(iso?: string | null): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short',
  });
}