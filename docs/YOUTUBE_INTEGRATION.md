# YouTube Integration — Brahmos Gaming 346

## Channel

- URL: https://www.youtube.com/@brahmosgaming3468
- Handle: @brahmosgaming3468
- Channel ID: `UCeFRX2ACldJRkNuqKImNbIw`
- Name: Brahmos Gaming 346

## Content source

YouTube is the original and only video hosting provider. Videos play through
official YouTube embeds. No videos are downloaded, rehosted, or transcoded.

## Why only 15 videos appeared (original limitation)

The original `apps/web/src/data/catalog.json` was generated from the YouTube
**Atom/RSS feed** (`https://www.youtube.com/feeds/videos.xml?channel_id=...`).
YouTube caps that feed at **15 entries**, so only 15 videos could ever enter the
catalog (`_meta.source = "youtube-atom-feed"`). The frontend (`Videos.tsx`) did
**not** impose a 15-video limit — it rendered the full array. The bottleneck was
the data source, not the UI.

## Complete retrieval approach (current)

The complete public catalog is retrieved with the **YouTube Data API v3** by a
build-time Node script and written to `catalog.json` before the Vite build.

Script: `scripts/sync-youtube-catalog.js` (run automatically via `prebuild`).

Flow:
1. `channels.list` (part `contentDetails,snippet`, id = channel id) →
   resolve `contentDetails.relatedPlaylists.uploads`.
2. `playlistItems.list` (part `contentDetails`) → **paginate** with
   `nextPageToken` until every page is consumed. No hardcoded limit.
3. `videos.list` (parts `snippet,contentDetails,status,liveStreamingDetails`) → metadata fetched in
   **batches of 50 ids**.
4. Collect: videoId, title, description, thumbnail, publishedAt, duration (ISO
   8601), video URL (derived from id), visibility, `liveBroadcastContent`
   (`'live' | 'none' | 'upcoming' | 'completed'`), and `liveStreamingDetails`
   (`scheduledStartTime`, `actualStartTime`, `actualEndTime`, `concurrentViewers`).
5. Exclude private/unlisted/deleted/unavailable/invalid videos. Dedupe by
   videoId. Sort newest-first by publishedAt.
6. Validate every entry, then write `apps/web/src/data/catalog.json`.

The API key is read from the `YOUTUBE_API_KEY` environment variable only. It is
**never** written into the catalog or bundled into the frontend.

### Sync summary

The script prints: uploads pages fetched, total videos discovered, total valid
videos, new videos, updated videos, and unavailable/invalid skipped.

## API key setup (Google Cloud Console)

If `YOUTUBE_API_KEY` is not configured, synchronization is **skipped safely**
(the existing verified catalog is preserved and the build still succeeds).

To enable synchronization:

1. Go to https://console.cloud.google.com/projectcreate and create (or select) a project.
2. Enable the API: open https://console.cloud.google.com/apis/library/youtube.googleapis.com
   and click **Enable** ("YouTube Data API v3").
3. Create a key: open https://console.cloud.google.com/apis/credentials →
   **Create credentials → API key**. Copy the key.
4. (Recommended) Restrict the key to the YouTube Data API v3 and to your
   server/build usage. Never embed it in client code.
5. Provide the key via the `YOUTUBE_API_KEY` environment variable
   (see `.env.example`).

No credentials are invented or committed. `.env` is gitignored.

## Configuration

- `YOUTUBE_API_KEY` — required for synchronization (server/build-time only).
- `YOUTUBE_CHANNEL_ID` — optional; defaults to `UCeFRX2ACldJRkNuqKImNbIw`.

### Cloudflare Pages

Set `YOUTUBE_API_KEY` in the Cloudflare Pages project settings
(**Settings → Environment variables → Production & Preview**). The Pages build
command (`npm run build`) runs `prebuild` → sync → `vite build`, so each
production build regenerates the complete catalog automatically.

### Local

```bash
# copy the example and add your key
cp .env.example .env      # then edit .env and set YOUTUBE_API_KEY

# run sync manually
npm run sync:youtube

# or build (sync runs automatically via prebuild)
npm run build
```

### Build without synchronization (fallback)

If `YOUTUBE_API_KEY` is unset, the sync is skipped, the existing `catalog.json`
is preserved, and the build completes normally. This is the safe default.

## Catalog schema

Each video: `videoId`, `title`, `description`, `thumbnail`, `publishedAt`,
`playlistIds`, `visibility` (+ optional `duration` in the generated data), plus
optional live broadcast metadata:
- `liveBroadcastContent?`: `'live' | 'none' | 'upcoming' | 'completed'`
  - YouTube returns `'live'` for active streams, `'upcoming'` for scheduled
    streams, and `'none'` for everything else — including archived livestream
    recordings. YouTube does **not** return `'completed'` for video resources.
- `liveStreamingDetails?`: `{ scheduledStartTime?, actualStartTime?, actualEndTime?, concurrentViewers? }`
  - Archived livestreams are identified by valid `actualStartTime` +
    `actualEndTime` (end in the past, end >= start), even when
    `liveBroadcastContent === 'none'`.

Unavailable, deleted, or private videos are excluded.

## Validation

`scripts/validate-video-catalog.js` validates:
- Channel object has handle and youtubeUrl
- Videos array exists
- Each video has required fields: videoId, title, description, thumbnail,
  publishedAt, playlistIds, visibility
- videoId matches `/^[a-zA-Z0-9_-]{11}$/`
- No duplicate video IDs
- publishedAt is valid ISO 8601
- visibility is one of: public, private, unlisted
- `liveBroadcastContent` is one of: live, none, upcoming, completed (when present)
- `liveStreamingDetails.scheduledStartTime/actualStartTime/actualEndTime` are valid ISO 8601 (when present)
- playlistIds is an array

## Playback rules

- Official YouTube embedded player only
- Original player controls preserved; advertisements untouched
- No video download, no background playback, no attribution removal
- No charge for embedded playback
- Thumbnails and metadata are not altered
- YouTube is clearly identified as the content source

## Completed livestream identification

Archived livestream recordings are identified through `liveStreamingDetails`
evidence, not `liveBroadcastContent`:

1. A video is a **completed livestream** when `liveStreamingDetails.actualStartTime`
   and `liveStreamingDetails.actualEndTime` are both valid ISO 8601 timestamps,
   `actualEndTime` is in the past, and `actualEndTime >= actualStartTime`.
2. This is sufficient evidence even when `liveBroadcastContent === 'none'`
   (YouTube never returns `'completed'` for video resources).
3. Videos without both actual start and actual end evidence are NOT classified
   as livestreams, regardless of title keywords ("live", "stream") or duration.
4. `liveBroadcastContent === 'live'` requires valid `actualStartTime` and no
   past `actualEndTime` to be classified as active.

## Historical livestream manifest

`apps/web/src/data/historical-livestreams.json` contains a `videoIds` array of
verified YouTube video IDs for past livestream recordings that lack
`liveStreamingDetails` metadata evidence.

- The Live page first classifies catalog videos using `classifyBroadcast()`.
- IDs from the manifest that exist in the catalog but were not already
  classified are added to the "Previous Live Streams" section.
- IDs not found in the catalog are reported separately and not displayed.
- To add a verified ID: confirm it is a past livestream recording on YouTube,
  add it to `videoIds`, run `npm run validate:catalog` to confirm it exists in
  `catalog.json`, then commit and push.
- Do not invent IDs or add ordinary gaming videos.

## Troubleshooting

- **"Synchronization SKIPPED: YOUTUBE_API_KEY is not set"** — set the env var
  (see above). The build still succeeds on the fallback catalog.
- **HTTP 403 / quotaExceeded** — the API key's daily quota (10,000 units) is
  exhausted or the key is restricted. Wait for reset or raise quota in Google
  Cloud Console. The existing catalog is preserved.
- **HTTP 400 / keyInvalid** — the key is malformed or the YouTube Data API v3 is
  not enabled for the project. Re-check steps 2–3 above.
- **HTTP 404 channel not found** — verify `YOUTUBE_CHANNEL_ID`.
- **Fewer videos than expected** — only *public* uploads are returned; private,
  unlisted, deleted, and unavailable videos are intentionally excluded.

## Current status

**Complete.** All **111 public videos** have been retrieved via YouTube Data API v3
(3 uploads-playlist pages, 111 discovered = 111 valid, 0 skipped) and written to
`apps/web/src/data/catalog.json` (`_meta.source = "youtube-data-api-v3"`).

- All 111 videos now have `liveBroadcastContent` populated (all `"none"`).
- 36 videos have `liveStreamingDetails` with valid `actualStartTime` +
  `actualEndTime` — these are identified as completed livestream recordings.
- 0 videos have `liveBroadcastContent === 'live'` or `'upcoming'`.
- Local builds load `YOUTUBE_API_KEY` from the gitignored `.env` (dependency-free
  loader in the sync script).
- Cloudflare Pages uses its own `YOUTUBE_API_KEY` environment variable; each
  production build regenerates the full catalog via `prebuild`.
- If the key is unavailable, the sync preserves the existing catalog and the build
  still succeeds (it never downgrades to the old 15-video fallback).

### Production deployment (Cloudflare Pages, Git)

1. Push to `master` (Cloudflare Pages is connected to the GitHub repo).
2. Cloudflare runs the build command `npm run build` → `prebuild` sync →
   `vite build`, publish directory `apps/web/dist`.
3. Build logs show the sync summary (expect 111 valid videos).
4. Verify at https://brahmos-gaming-346.pages.dev/videos (Load More reveals older
   videos; newest first; search and filters preserved).