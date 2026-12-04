// Shared constants — Brahmos Gaming 346

export const CHANNEL = {
  name: 'Brahmos Gaming 346',
  handle: '@brahmosgaming3468',
  youtubeUrl: 'https://www.youtube.com/channel/UCeFRX2ACldJRkNuqKImNbIw',
} as const;

export const YOUTUBE = {
  embedOrigin: 'https://www.youtube.com',
  embedUrl: (videoId: string) => `https://www.youtube.com/embed/${videoId}`,
  watchUrl: (videoId: string) => `https://www.youtube.com/watch?v=${videoId}`,
  channelUrl: 'https://www.youtube.com/channel/UCeFRX2ACldJRkNuqKImNbIw',
  subscribeUrl:
    'https://www.youtube.com/channel/UCeFRX2ACldJRkNuqKImNbIw?sub_confirmation=1',
} as const;

export const ROUTES = {
  home: '/',
  videos: '/videos',
  video: '/videos/:videoId',
  shorts: '/shorts',
  live: '/live',
  playlists: '/playlists',
  about: '/about',
  privacy: '/privacy',
} as const;

export const BRAND = {
  primaryBackground: '#090B10',
  secondaryBackground: '#121722',
  cardBackground: '#171D28',
  primaryAccent: '#E63946',
  primaryText: '#FFFFFF',
  secondaryText: '#A1A8B3',
} as const;

export const VALID_VIDEO_ID = /^[a-zA-Z0-9_-]{11}$/;