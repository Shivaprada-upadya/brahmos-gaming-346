import catalogJson from './catalog.json';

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
  _meta?: {
    source: string;
    lastSynced: string | null;
    syncMethod: string;
    note: string;
  };
}

export const catalog: CatalogData = catalogJson;