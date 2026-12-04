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