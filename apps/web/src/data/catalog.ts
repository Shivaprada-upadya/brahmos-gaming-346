import { CHANNEL } from '@/constants';

export interface CatalogData {
  channel: {
    name: string;
    handle: string;
    youtubeUrl: string;
  };
  videos: Array<{
    videoId: string;
    title: string;
    description: string;
    thumbnail: string;
    publishedAt: string;
    playlistIds: string[];
    visibility: string;
  }>;
  playlists: Array<{
    playlistId: string;
    title: string;
    description: string;
    thumbnail: string;
    videoIds: string[];
  }>;
}

export const catalog: CatalogData = {
  channel: {
    name: CHANNEL.name,
    handle: CHANNEL.handle,
    youtubeUrl: CHANNEL.youtubeUrl,
  },
  videos: [],
  playlists: [],
};