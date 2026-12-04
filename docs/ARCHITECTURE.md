# Architecture — Brahmos Gaming 346

## Monorepo layout

```
brahmos-gaming/
  apps/web/            # React 19 + TypeScript + Vite + React Router website
  apps/mobile/         # Reserved: React Native + Expo (Phase 5)
  packages/shared/     # Shared types, constants, utils (consumed by web + mobile)
  packages/design-tokens/ # Design tokens: colors, typography
  docs/                # Project documentation
  scripts/             # Catalog validation and tooling
```

## Technology decisions

- React 19 + TypeScript + Vite: minimal frontend toolchain, free, OSS
- React Router: client-side routing for website pages
- Tailwind CSS: utility-first styling aligned to design tokens
- Lucide React: iconography
- YouTube iframe embed: official player, no custom playback SDK
- JSON content catalog: `apps/web/src/data/catalog.json` (verified videos only)
- No backend, no database, no authentication (MVP)
- Cloudflare Pages: static hosting, free tier, HTTPS

## Data flow

1. `catalog.json` is the single source of truth for channel videos and playlists.
2. `scripts/validate-video-catalog.js` validates the catalog (required fields, unique video IDs).
3. Website pages read the catalog at build/runtime; no network call to YouTube for metadata in MVP.
4. Video details render an official YouTube iframe (`https://www.youtube.com/embed/:videoId`) loaded lazily when the user opens a video — never all players on the homepage at once.

## Component layers

- `components/common/` — buttons, links, cards, spinners, empty/error states
- `components/layout/` — header, footer, navigation, mobile drawer
- `components/video/` — video card, lazy YouTube embed, related videos
- `components/home/` — hero, featured, latest, library preview
- `pages/` — route-level page components

## Security boundaries

- iframe `src` allowlist: youtube.com embed origins only
- No secrets in source code; environment variables only
- No user data collection in MVP
- External links open with `rel="noopener noreferrer"`

## Mobile (Phase 5, out of scope for now)

React Native + Expo; reuses `packages/shared` types and constants; official YouTube playback (web view or system browser per YouTube requirements); local storage for favourites; not a WebView wrapper of the website.