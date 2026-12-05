import catalogJson from '../../../apps/web/src/data/catalog.json';
import { classifyBroadcast, getHistoricalLivestreams } from '../../../apps/web/src/utils/youtube';

export type Broadcast = ReturnType<typeof classifyBroadcast>;

export function getLiveNow() {
  return catalogJson.videos.map(classifyBroadcast).filter((b) => b && b.state === 'live') as NonNullable<Broadcast>[];
}
export function getUpcoming() {
  return catalogJson.videos.map(classifyBroadcast).filter((b) => b && b.state === 'upcoming') as NonNullable<Broadcast>[];
}
export function getPrevious() {
  const result = getHistoricalLivestreams(
    // no manifest ids; derive from completed broadcasts
    catalogJson.videos
      .map(classifyBroadcast)
      .filter((b) => b && b.state === 'completed')
      .map((b) => b!.videoId),
    catalogJson.videos.map((v) => ({ videoId: v.videoId, title: v.title, thumbnail: v.thumbnail, publishedAt: v.publishedAt, duration: v.duration })),
  );
  return result.videos;
}
export function findById(id: string) {
  return catalogJson.videos.find((v) => v.videoId === id) ?? null;
}
