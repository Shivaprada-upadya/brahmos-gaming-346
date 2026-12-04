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
  sortBy: 'date-desc' | 'date-asc' | 'title-asc' | 'title-desc' | 'date' | 'title',
): typeof catalog.videos {
  const sorted = [...videos];
  const mode =
    sortBy === 'date' ? 'date-desc' : sortBy === 'title' ? 'title-asc' : sortBy;
  if (mode === 'date-desc') {
    sorted.sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    );
  } else if (mode === 'date-asc') {
    sorted.sort(
      (a, b) => new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime(),
    );
  } else if (mode === 'title-desc') {
    sorted.sort((a, b) => b.title.localeCompare(a.title));
  } else {
    sorted.sort((a, b) => a.title.localeCompare(b.title));
  }
  return sorted;
}