# YouTube Integration — Brahmos Gaming

## Channel

- URL: https://www.youtube.com/@brahmosgaming346
- Handle: @brahmosgaming346
- Name: Brahmos Gaming

## Content source

YouTube is the original and only video hosting provider. Videos are played through official YouTube embeds. No videos are downloaded, rehosted, or transcoded.

## Initial integration: JSON catalog

A verified JSON catalog lists existing public channel videos and playlists. Metadata is obtained by inspecting the public channel. No video IDs, titles, dates, or statistics are invented.

If YouTube Data API v3 access is required:
1. Document API setup (Google Cloud project, YouTube Data API v3 enabled)
2. Retrieve the channel's uploads playlist ID
3. Use `playlistItems.list` with pagination to enumerate uploads
4. Retrieve video metadata via supported API methods
5. Do not use YouTube search repeatedly when the uploads playlist is available

API credentials must be protected via environment variables and never committed. API quotas and YouTube data retention/refresh requirements must be respected. No scraping of undocumented private endpoints.

If API credentials are unavailable, the catalog import structure is created and the required setup is documented. Synchronization is never claimed as working when it is not.

## Playback rules

- Official YouTube embedded player only
- Original player controls preserved; advertisements untouched
- No video download, no background playback, no attribution removal
- No charge for embedded playback
- Thumbnails and metadata are not altered
- YouTube is clearly identified as the content source

## Catalog schema

Each video: `videoId`, `title`, `description`, `thumbnail`, `publishedAt`, `playlistIds`, `visibility`.
Unavailable, deleted, or private videos must be handled gracefully (excluded or shown as unavailable).