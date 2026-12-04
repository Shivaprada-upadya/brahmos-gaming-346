// Shared utils — Brahmos Gaming 346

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

export function formatDate(isoString: string): string {
  return new Date(isoString).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}