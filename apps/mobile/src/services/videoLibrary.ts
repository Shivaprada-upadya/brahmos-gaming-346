import catalogJson from '../../../apps/web/src/data/catalog.json';
import { isConfirmedShort } from '../../../apps/web/src/utils/youtube';

export type Video = (typeof catalogJson.videos)[number];

export function getAll(): Video[] { return [...catalogJson.videos]; }
export function findById(id: string): Video | null { return catalogJson.videos.find((v) => v.videoId === id) ?? null; }
export function searchVideos(q: string): Video[] {
  const t = q.trim().toLowerCase();
  if (!t) return getAll();
  return catalogJson.videos.filter((v) => v.title.toLowerCase().includes(t) || v.description.toLowerCase().includes(t));
}
export function filterByType(list: Video[], type: 'all' | 'video' | 'short' | 'live'): Video[] {
  if (type === 'all') return list;
  if (type === 'short') return list.filter(isConfirmedShort);
  if (type === 'video') return list.filter((v) => !isConfirmedShort(v));
  return list.filter((v) => v.liveBroadcastContent === 'live' || v.liveBroadcastContent === 'upcoming' || (v.liveStreamingDetails?.actualStartTime && v.liveStreamingDetails?.actualEndTime));
}
export function sortVideos(list: Video[], sort: 'newest' | 'oldest' | 'az' | 'za'): Video[] {
  const copy = [...list];
  if (sort === 'newest') return copy.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  if (sort === 'oldest') return copy.sort((a, b) => new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime());
  if (sort === 'az') return copy.sort((a, b) => a.title.localeCompare(b.title));
  return copy.sort((a, b) => b.title.localeCompare(a.title));
}
