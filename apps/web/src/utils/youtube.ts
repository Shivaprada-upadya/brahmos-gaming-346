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
}/**
 * Conservative livestream classification.
 *
 * YouTube `snippet.liveBroadcastContent` values are: 'live', 'upcoming', 'none'.
 * YouTube does NOT return 'completed' for archived video resources. Archived
 * livestreams are identified solely through `liveStreamingDetails.actualStartTime`
 * + `liveStreamingDetails.actualEndTime` evidence, even when
 * `liveBroadcastContent === 'none'`.
 *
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

  // COMPLETED: requires valid actual start AND actual end, end in the past,
  // and end not earlier than start. Sufficient evidence even when
  // liveBroadcastContent === 'none' (YouTube never returns 'completed' for
  // archived video resources).
  if (
    actualStartValid &&
    actualEndValid &&
    actualEnd.getTime() <= now &&
    actualEnd.getTime() >= actualStart.getTime()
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

  // LIVE: authoritative 'live' state, requires actual-start evidence.
  // Not shown if a past actualEndTime exists (stream has ended).
  if (
    liveBroadcastContent === 'live' &&
    actualStartValid &&
    !(actualEndValid && actualEnd.getTime() <= now)
  ) {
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

export interface HistoricalLivestreamResult {
  videos: Array<{
    videoId: string;
    title: string;
    thumbnail: string;
    publishedAt: string;
    duration?: string;
  }>;
  missingIds: string[];
}

/**
 * Resolves historical livestream IDs against the catalog.
 * Only returns videos that exist in the catalog (verified public uploads).
 * Sorts newest-first by publishedAt.
 * Reports IDs that are in the manifest but not found in the catalog.
 */
export function getHistoricalLivestreams(
  historicalIds: string[],
  catalogVideos: Array<{
    videoId: string;
    title: string;
    thumbnail: string;
    publishedAt: string;
    duration?: string;
  }>,
): HistoricalLivestreamResult {
  const catalogById = new Map(
    catalogVideos.map((v) => [v.videoId, v]),
  );
  const missingIds: string[] = [];
  const videos: HistoricalLivestreamResult['videos'] = [];
  const seenIds = new Set<string>();

  for (const id of historicalIds) {
    // Deduplicate: skip IDs already processed.
    if (seenIds.has(id)) continue;
    seenIds.add(id);

    const video = catalogById.get(id);
    if (video) {
      videos.push(video);
    } else {
      missingIds.push(id);
    }
  }

  videos.sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );

  return { videos, missingIds };
}