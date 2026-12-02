# YouTube Integration — Brahmos Gaming

## Channel

- URL: https://www.youtube.com/@brahmosgaming346
- Handle: @brahmosgaming346
- Name: Brahmos Gaming

## Channel access status (Phase 2 finding)

Inspecting the public channel returned **HTTP 404** for:
- https://www.youtube.com/@brahmosgaming346
- https://www.youtube.com/c/brahmosgaming346
- https://www.youtube.com/user/brahmosgaming346

A web search for "brahmosgaming346 youtube channel" returned no matching channel.

**Consequence:** No public uploads playlist, video IDs, titles, dates, or statistics could be verified. Per the mandatory rule "Do not invent YouTube video IDs, titles, dates or statistics," the catalog remains intentionally empty. No video metadata is fabricated.

## Content source

YouTube is the original and only video hosting provider. Videos are played through official YouTube embeds. No videos are downloaded, rehosted, or transcoded.

## Initial integration: JSON catalog

A verified JSON catalog lists existing public channel videos and playlists. Metadata is obtained by inspecting the public channel. No video IDs, titles, dates, or statistics are invented.

File: `apps/web/src/data/catalog.json`

If channel access is restored or the correct handle is provided:
1. Retrieve the channel's uploads playlist ID
2. Use `playlistItems.list` with pagination to enumerate uploads
3. Retrieve video metadata via supported API methods
4. Do not use YouTube search repeatedly when the uploads playlist is available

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

## Validation

`scripts/validate-video-catalog.js` validates:
- Channel object has handle and youtubeUrl
- Videos array exists
- Each video has required fields: videoId, title, description, thumbnail, publishedAt, playlistIds, visibility
- videoId matches 11-character pattern `/^[a-zA-Z0-9_-]{11}$/`
- No duplicate video IDs
- publishedAt is valid ISO 8601
- visibility is one of: public, private, unlisted
- playlistIds is an array

The validation passes with an empty catalog (0 videos).