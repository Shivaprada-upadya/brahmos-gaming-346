import catalogJson from '../../../apps/web/src/data/catalog.json';
import { isConfirmedShort } from '../../../apps/web/src/utils/youtube';

export type Video = (typeof catalogJson.videos)[number];

export function getLatestRegular(limit = 6): Video[] {
  return [...catalogJson.videos]
    .filter((v) => !isConfirmedShort(v))
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, limit);
}

export function getFeatured(): Video | null {
  const sorted = [...catalogJson.videos].sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  return sorted[0] ?? null;
}

export function getShortsPreview(limit = 6): Video[] {
  return catalogJson.videos.filter(isConfirmedShort).slice(0, limit);
}
