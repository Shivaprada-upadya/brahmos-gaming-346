// Shared types — Brahmos Gaming 346
export interface Video {
  videoId: string;
  title: string;
  description: string;
  thumbnail: string;
  publishedAt: string;
  duration?: string;
  playlistIds: string[];
  visibility: 'public' | 'private' | 'unlisted';
  liveBroadcastContent?: 'live' | 'none' | 'upcoming' | 'completed';
  liveStreamingDetails?: {
    scheduledStartTime?: string;
    actualStartTime?: string;
    actualEndTime?: string;
    concurrentViewers?: string;
  };
}

export interface Playlist {
  playlistId: string;
  title: string;
  description: string;
  thumbnail: string;
  videoIds: string[];
}

export interface Channel {
  name: string;
  handle: string;
  youtubeUrl: string;
}

export interface Catalog {
  channel: Channel;
  videos: Video[];
  playlists: Playlist[];
}

export type SortBy = 'date-desc' | 'date-asc' | 'title-asc' | 'title-desc';

export type Visibility = 'public' | 'private' | 'unlisted';