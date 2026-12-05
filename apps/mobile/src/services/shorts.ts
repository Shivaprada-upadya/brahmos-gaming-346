import catalogJson from '../../../apps/web/src/data/catalog.json';
import { isConfirmedShort } from '../../../apps/web/src/utils/youtube';

export type Video = (typeof catalogJson.videos)[number];

export function getConfirmedShorts(): Video[] {
  return catalogJson.videos.filter(isConfirmedShort);
}
export function sortShorts(list: Video[], sort: 'newest' | 'oldest'): Video[] {
  const copy = [...list];
  if (sort === 'newest') return copy.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  return copy.sort((a, b) => new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime());
}
export function searchShorts(list: Video[], q: string): Video[] {
  const t = q.trim().toLowerCase();
  if (!t) return list;
  return list.filter((v) => v.title.toLowerCase().includes(t) || v.description.toLowerCase().includes(t));
}
