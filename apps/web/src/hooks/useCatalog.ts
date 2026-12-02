import { catalog } from '@/data/catalog';

export function useCatalog() {
  return { catalog, loading: false, error: null as string | null };
}

export function getVideoById(videoId: string) {
  return catalog.videos.find((v) => v.videoId === videoId);
}

export function getRelatedVideos(videoId: string, limit = 6) {
  return catalog.videos.filter((v) => v.videoId !== videoId).slice(0, limit);
}

export function searchVideos(
  query: string,
  videos: typeof catalog.videos = catalog.videos,
) {
  const lower = query.toLowerCase();
  return videos.filter(
    (v) =>
      v.title.toLowerCase().includes(lower) ||
      v.description.toLowerCase().includes(lower),
  );
}

export function sortVideos(
  videos: typeof catalog.videos,
  sortBy: 'date' | 'title',
): typeof catalog.videos {
  const sorted = [...videos];
  if (sortBy === 'date') {
    sorted.sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    );
  } else {
    sorted.sort((a, b) => a.title.localeCompare(b.title));
  }
  return sorted;
}