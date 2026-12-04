# Database Design — Brahmos Gaming 346

## Decision: no database in MVP

No PostgreSQL or other database is introduced. The MVP has no backend and no user accounts.

## Content store: JSON catalog

File: `apps/web/src/data/catalog.json`

Structure:

```json
{
  "channel": {
    "name": "Brahmos Gaming 346",
    "handle": "@brahmosgaming3468",
    "youtubeUrl": "https://www.youtube.com/channel/UCeFRX2ACldJRkNuqKImNbIw"
  },
  "videos": [
    {
      "videoId": "string (11 chars, verified)",
      "title": "string",
      "description": "string",
      "thumbnail": "string (YouTube thumbnail URL)",
      "publishedAt": "string (ISO 8601)",
      "playlistIds": ["string"],
      "visibility": "public"
    }
  ],
  "playlists": []
}
```

- Only verified existing videos are included.
- No duplicate video IDs (validated by `scripts/validate-video-catalog.js`).
- No invented metadata.

## Future mobile local storage

The Android application (Phase 5) may use local storage (AsyncStorage) for favourites and recently watched video IDs. No server-side database is planned.

## API-based synchronization (documented, not implemented)

If YouTube Data API v3 access is obtained in the future:
- Credentials protected via environment variables; never committed
- Retrieve uploads playlist, then playlistItems.list with pagination
- Respect API quotas and data retention/refresh requirements
- See docs/YOUTUBE_INTEGRATION.md