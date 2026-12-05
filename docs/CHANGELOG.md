# Changelog — Brahmos Gaming 346

## 0.0.17 — 2026-12-04 — Brand ownership clarification: remove fan-platform terminology

- Removed all "fan platform"/"fan page"/"fan-made"/"unofficial" terminology from user-facing content.
- `README.md` — "Fan platform" → "Official website".
- `components/layout/Footer.tsx` — "fan platform" → "gaming website"; copyright "Fan platform." → "Official website."
- `pages/About.tsx` — "fan platform" → "official gaming website"; SEO description updated.
- `src/constants.test.ts` — added 6 tests preventing fan/fan-platform/unofficial/community-platform terminology from returning in source code (14 tests total).
- Catalog (`catalog.json`) intentionally NOT modified — actual YouTube video metadata preserved (111 videos).
- Verification: lint 0 errors, typecheck 0 errors, tests 67/67 passing, validate catalog 111 videos, build success, `git diff --check` clean.
- Commit: `7599d10` ("brand: remove fan-platform terminology, clarify official ownership"), pushed to origin/master.

## 0.0.16 — 2026-12-04 — Phase 9: Complete brand name update to Brahmos Gaming 346

- Standardized all user-facing brand references to "Brahmos Gaming 346" (was: "Brahmos", "Brahmos Gaming", "Brahmos Gaming 346" mixed).
- `packages/shared/constants/index.ts` — `CHANNEL.name` → `'Brahmos Gaming 346'`; handle and channel-ID URLs unchanged.
- `components/layout/Header.tsx` — aria-label + logo text → "Brahmos Gaming 346".
- `components/layout/Footer.tsx` — logo text, description, copyright → "Brahmos Gaming 346".
- `components/home/Hero.tsx` — brand badge + description → "Brahmos Gaming 346".
- `components/home/BrandIntro.tsx` — heading → "About Brahmos Gaming 346".
- `components/home/FeaturedVideos.tsx`, `LatestVideos.tsx`, `LibraryPreview.tsx` — empty-state/descriptions → "Brahmos Gaming 346".
- `pages/About.tsx`, `Privacy.tsx`, `Playlists.tsx`, `NotFound.tsx`, `VideoDetail.tsx` — SEO descriptions, headings, body text, brand badge → "Brahmos Gaming 346".
- `components/common/SEO.tsx` — document.title suffix + og:site_name → "Brahmos Gaming 346".
- `apps/web/index.html` — title, og:site_name, og:title, description, og:description → "Brahmos Gaming 346".
- `package.json` — description → "Brahmos Gaming 346"; `.env.example` — comment → "Brahmos Gaming 346".
- `docs/` — title headers + brand references updated across ARCHITECTURE, DATABASE_DESIGN, DESIGN_AUDIT, DEPLOYMENT, TESTING, SECURITY, PLAY_STORE_PUBLISHING, PROJECT_OVERVIEW, REQUIREMENTS, YOUTUBE_INTEGRATION.
- Catalog (`catalog.json`) intentionally NOT modified — actual YouTube video metadata preserved (111 videos).
- Verification: lint 0 errors, typecheck 0 error, tests passing, validate catalog 111 videos, build success, `git diff --check` clean.

## 0.0.15 — 2026-12-04 — Phase 8: Production bug fixes, subscribe URL correction & responsive design polish

- Fixed incorrect YouTube Subscribe URL (`@brahmosgaming346` missing trailing `8`) — all Subscribe CTAs now point to the permanent channel-ID URL `https://www.youtube.com/channel/UCeFRX2ACldJRkNuqKImNbIw?sub_confirmation=1`.
- Centralized canonical channel-ID URLs in `packages/shared/constants/index.ts` (`CHANNEL.youtubeUrl`, `YOUTUBE.channelUrl`, `YOUTUBE.subscribeUrl`); `handle` → `@brahmosgaming3468`.
- All 8 Subscribe/CTA locations (Header ×2, Footer ×3, About ×2, FinalCTA ×1, Live ×1) use the centralized constants; external links open in new tab with `rel="noopener noreferrer"`.
- `pages/Live.tsx` — replaced client-side `Link` with `<a>` for external YouTube Subscribe URL; hero count label changed from "0 live" to "0 active" (represents active streams); Previous Streams still displays 36 recovered historical livestreams.
- `components/video/VideoCard.tsx` — increased metadata overlay gap for duration badge + date readability.
- `components/video/ShortsCard.tsx` — duration chip now uses `<Badge>` (Phase 7 consistency); improved metadata spacing.
- Added `apps/web/src/constants.test.ts` — 7 tests verifying canonical URL contains correct channel ID, `@handle` form not used, subscribeUrl contains `sub_confirmation=1`.
- Updated `README.md` channel URL to permanent channel-ID form.
- Verification: lint 0 errors, typecheck 0 errors, tests 60/60 passing, validate catalog 111 videos, build success (498.99 kB JS), `git diff --check` clean.
- Commit: `444091b` ("fix: correct YouTube subscription links and polish responsive UI"), pushed to origin/master.

## 0.0.14 — 2026-12-04 — Phase 7: Website-wide premium design audit & redesign

- Added `docs/DESIGN_AUDIT.md` — website-wide design audit findings + prioritized P1–P4 improvement plan.
- Added `components/common/Badge.tsx` — `default`/`accent`/`ghost`/`outline` variants, `sm`/`md` sizes, used for LIVE NOW / UPCOMING / REPLAY / Shorts / duration labels.
- Added `components/common/Badge.test.tsx` — 8 tests covering variants, sizes, children, custom className.
- Updated `components/common/Card.tsx` — added `variant` prop (`default`/`accent`); accent variant = `bg-accent/10 border-accent/20`.
- Updated `components/common/index.ts` — export `Badge`.
- Updated `components/video/BroadcastCard.tsx` — replaced inline badge classes with `<Badge>`.
- Updated `components/video/ShortsCard.tsx` — replaced inline "Short" `<span>` with `<Badge variant="accent">`.
- Updated `components/video/VideoCard.tsx` — replaced inline duration `<span>` with `<Badge variant="default">`.
- Updated `pages/About.tsx` — h1→`SectionHeading`; CTA card→`Card variant="accent"`.
- Updated `pages/Privacy.tsx` — h1→`SectionHeading`.
- Updated `pages/Playlists.tsx` — h1/p→`SectionHeading`; empty state adds "Browse channel on YouTube" CTA.
- Updated `pages/NotFound.tsx` — added accessible search label (`htmlFor`/`id`) + inline search input; `min-h-[70vh]`.
- Verification: lint 0 errors, typecheck 0 errors, tests 53/53 passing, validate catalog 111 videos, build success (498.97 kB JS), `git diff --check` clean.
- Commit: `47a133f` ("design: polish Brahmos Gaming website experience"), pushed to origin/master.

## 0.0.13 — 2026-12-04 — Phase 6: Historical Livestream Recovery & Premium Live Page Improvement

- Root cause of missing previous streams: YouTube returns `liveBroadcastContent: "none"` (not `"completed"`) for archived livestream video resources. Archived livestreams are identified solely through `liveStreamingDetails.actualStartTime` + `liveStreamingDetails.actualEndTime` evidence. Phase 5 classification required `liveBroadcastContent === 'completed'`, which YouTube never returns, so no completed streams were classified.
- Ran metadata refresh via `scripts/sync-youtube-catalog.js` requesting `snippet,contentDetails,status,liveStreamingDetails`. All 111 catalog videos preserved (0 new, 0 updated).
- Recovered 36 completed livestreams (all with `liveBC="none"` but valid `actualStartTime` + `actualEndTime`). 0 active, 0 upcoming, 75 ordinary.
- Fixed `classifyBroadcast()`: completed streams take precedence over LIVE; contradictory timestamps (end before start, future end) rejected; end time must be >= start time.
- Added `getHistoricalLivestreams()` utility for manifest-based historical ID resolution.
- Created `apps/web/src/data/historical-livestreams.json` — documented fallback manifest for verified historical livestream IDs lacking metadata evidence (empty, all 36 recovered via metadata).
- Redesigned `pages/Live.tsx`: Live Now / Upcoming / Previous Live Streams sections with honest empty states, Channel CTA, manifest integration.
- Updated `components/home/LivePreview.tsx`: shows live stream when active; otherwise latest previous livestream with end time; honest empty state otherwise.
- Added 12 new classification tests (45 total): completed with `liveBC='none'`, contradictory timestamps, end-before-start, future end, missing start/end, title-based guesses, historical manifest dedup/missing/sorting.
- All 111 original catalog videos preserved; no duplicates; no secrets in diff.

## 0.0.1 — 2026-12-03 — Phase 0: Repository inspection and project planning

- Repository inspected: `D:\Projects\Bramos_Gaming346` is empty; not a git repository
- Monorepo folder structure created per specification
- Documentation created: PROJECT_OVERVIEW, REQUIREMENTS, ARCHITECTURE, DATABASE_DESIGN, YOUTUBE_INTEGRATION, SECURITY, TESTING, DEPLOYMENT, PLAY_STORE_PUBLISHING, CHANGELOG, PROGRESS
- Validation script created: scripts/validate-video-catalog.js
- CI workflow created: .github/workflows/ci.yml
- Shared packages scaffolding: packages/shared (types, constants, utils), packages/design-tokens

## 0.0.2 — 2026-12-03 — Phase 1: Project foundation

- Initialized monorepo with npm workspaces (root package.json + apps/web)
- Configured React 19 + TypeScript + Vite + React Router
- Configured Tailwind CSS, PostCSS, ESLint (flat config), Prettier, Vitest
- Created shared packages: types, constants, utils, design-tokens
- Created design tokens (colors, typography, radius, spacing)
- Created responsive layout: Layout, Header (with mobile drawer), Footer
- Created common components: Button, Card, Spinner, EmptyState, ErrorState
- Created video components: VideoCard, YouTubeEmbed (lazy, official embed), RelatedVideos
- Created home components: Hero, FeaturedVideos, LatestVideos, LibraryPreview
- Created pages: Home, Videos (search + sort), VideoDetail, Playlists, About, Privacy, NotFound
- Created hooks: useCatalog, useSearch, useMediaQuery
- Created utils: cn, date, youtube (URL validation, embed/watch/thumbnail URLs)
- Created empty catalog data (to be populated in Phase 2)
- Created unit tests: youtube.test.ts, useCatalog.test.ts, setupTests.ts

## 0.0.3 — 2026-12-03 — Phase 2: YouTube content catalog

- Inspected public channel https://www.youtube.com/@brahmosgaming346 — HTTP 404 (WRONG URL — missing trailing "8")
- Inspected correct URL https://www.youtube.com/@brahmosgaming3468 — **ACCESSIBLE** (page title: "Brahmos Gaming346 - YouTube")
- Inspected /c/ and /user/ variants — both 404
- Web search found no indexed video data for the channel
- Created apps/web/src/data/catalog.json — empty verified catalog structure with _meta documentation (correct handle @brahmosgaming3468)
- Updated apps/web/src/data/catalog.ts to import from catalog.json
- Catalog intentionally empty: no video IDs, titles, dates, or statistics invented (per mandatory rule)
- Validation script (scripts/validate-video-catalog.js) passes with empty catalog
- Documented channel accessibility finding and YouTube Data API v3 sync procedure in YOUTUBE_INTEGRATION.md

## 0.0.4 — 2026-12-03 — Phase 3: Complete website implementation

- All Phase 3 website features scaffolded in Phase 1 and verified for consistency in Phase 3
- Homepage: hero, search, latest videos, YouTube subscribe CTA
- Videos page: responsive grid, search by title/description, sort by date/title, video count
- Video detail page: lazy official YouTube embed, title, description, publication date, share, open on YouTube, subscribe, related videos
- Playlists page: grid layout (empty state — populated when catalog has data)
- About page: brand introduction, channel link, subscribe action
- Privacy page: YouTube embed disclosure, external services, analytics, cookies/local storage, contact placeholder
- NotFound page: 404 with go-home action
- Responsive mobile navigation: drawer menu in Header
- Empty and error states: EmptyState, ErrorState components
- Fixed unused imports across pages and components for clean TypeScript strict compilation
- Content note: catalog is empty (no verified videos available without YouTube Data API); all content pages render empty states — no video metadata fabricated

## 0.0.5 — 2026-12-03 — Phase 4: Quality, SEO and website deployment

- Created public/robots.txt — allows all crawlers, references sitemap
- Created public/sitemap.xml — all 5 routes with priorities and change frequencies
- Created src/components/common/SEO.tsx — document-head-based SEO/Open Graph/Twitter meta tags per route (no extra dependency)
- Created src/components/common/ErrorBoundary.tsx — React 19 class component error boundary with fallback UI
- Updated src/App.tsx — wraps routes with ErrorBoundary
- Updated all pages — added SEO + accessibility (skip-to-content, sr-only, aria labels)
- Updated src/index.html — base meta tags, Open Graph, Twitter card
- Updated src/styles/globals.css — added .sr-only utility
- Fixed vite.config.ts (defineConfig import), eslint.config.js (CommonJS default imports), vite.config.ts (removed invalid vitest import)
- Installed @testing-library/react, @testing-library/dom, jsdom, typescript-eslint
- Fixed lucide-react icon imports (removed invalid Sort, AZ icons; replaced Sort with List)
- Fixed setupTests.ts (import beforeEach/afterEach from vitest)
- Fixed useCatalog.ts (searchVideos accepts optional videos parameter for testability)
- Fixed useCatalog.test.ts (pass local videos array to searchVideos)
- All 15 Phase 4 acceptance criteria addressed
- **VERIFICATION RESULTS (executed in Node.js v22.14.0):**
  - npm install: PASSED
  - npm run lint: PASSED (0 errors, 5 warnings)
  - npm run test: PASSED (10/10 tests)
  - npm run build: PASSED (production build succeeds, 311 kB JS)
  - git diff --check: PASSED
- Content note: catalog remains empty; all content pages render empty states — no video metadata fabricated
- Deployment NOT performed (requires GitHub remote + Cloudflare Pages connection)

## 0.0.6 — 2026-12-03 — Phase 5: Complete YouTube catalog retrieval (111 videos)

- Root cause of 15-video limit: catalog was built from the YouTube Atom/RSS feed,
  which YouTube caps at 15 entries. The UI had no 15-cap (rendered the full array).
- Added `scripts/sync-youtube-catalog.js`: build-time YouTube Data API v3 sync.
  - Resolves uploads playlist via `channels.list`, paginates `playlistItems.list`
    to completion, batches `videos.list` metadata (50/call).
  - Excludes private/unlisted/deleted/unavailable/invalid; dedupes by videoId;
    sorts newest-first; validates entries; prints sync summary.
  - Fails safe: missing key / network / quota errors preserve existing catalog
    and exit 0 so production builds never break. API key never written to catalog.
  - Dependency-free `.env` loader so local builds pick up `YOUTUBE_API_KEY`
    (Cloudflare/CI env vars still take precedence).
- **Retrieved 111/111 public videos** across 3 uploads-playlist pages
  (0 unavailable/invalid skipped). `catalog.json` `_meta.source = youtube-data-api-v3`.
- Added `.env.example` (documents `YOUTUBE_API_KEY`); `.gitignore` ignores
  `.env.*` but keeps `.env.example`. No real key is committed.
- Wired `prebuild` (sync) into `apps/web` build; added root `sync:youtube` and
  `validate:catalog` scripts.
- `Videos.tsx`: added Load More pagination (12/page), resets on search/sort,
  "Showing X of Y"; no 15 limit.
- Verification: catalog validation OK (111), lint 0 errors, tests 10/10, build OK
  (456.25 kB JS). `typecheck` has 24 pre-existing errors on clean HEAD.
- Deployment: Cloudflare Pages Git deployment (build command `npm run build`,
  publish directory `apps/web/dist`).

## 0.0.7 — 2026-12-03 — Phase 6: Premium design system & navigation foundation

- New design system in `tailwind.config.ts` (cinematic dark palette, electric-red
  accent, display type scale, radii, shadows, hero-glow/grid backgrounds) and
  `globals.css` (focus ring, reduced-motion, `.btn-*`, `.surface`, `.section-heading`).
- Rebuilt Header (desktop nav Home/Videos/Shorts/Live/About + active indicator,
  accessible mobile drawer) and Footer to match the premium identity.
- Layout now renders Header + main + Footer (nav previously not visible).
- Added `/shorts` and `/live` routes with honest EmptyState stubs (full build in
  Phase 5/6). No fake content.
- Foundation fixes: barrel default re-exports, `export type`, catalog typed from
  shared `Catalog`, `Spinner` cn import, test literal types, base URL corrected.
- Verification: typecheck 0 errors (fixed 24 pre-existing), lint 0 errors, tests
  10/10, build OK, dev server 200. 4 pre-existing hook-deps warnings remain.

## 0.0.8 — 2026-12-03 — Fix: Tailwind accent utility compilation

- Fixed dev-server CSS error `The hover:bg-accent-hover class does not exist`.
- Root cause: `@apply` with variant + custom hyphenated color/shadow keys inside
  `@layer components` is not resolved reliably by the PostCSS dev pipeline.
- Fix: moved hover/active styles to explicit CSS using `theme()` in
  `globals.css`; appearance unchanged. Verified dev CSS compiles (200) and build
  passes. `catalog.json` untouched.

## 0.0.9 — 2026-12-03 — Phase 7: Premium homepage redesign

- Rebuilt homepage into a cinematic gaming landing page using the Phase 1 design
  system and the real 111-video catalog (no catalog/sync changes).
- Sections: Hero (CSS-only cinematic bg, Watch Videos + Explore Shorts CTAs),
  Featured (newest 4), Latest uploads (newest 8), Shorts preview (9:16 cards,
  confirmed `#shorts` only, honest empty state), Live preview (honest empty state,
  no fake LIVE badge), Brand intro, Final CTA (YouTube subscribe).
- New components: `common/SectionHeading`, `video/ShortsCard`, `home/ShortsPreview`,
  `home/LivePreview`, `home/BrandIntro`, `home/FinalCTA`. Reused VideoCard,
  EmptyState, Spinner, SEO, useCatalog. Rewrote Hero/FeaturedVideos/LatestVideos/Home.
- A11y/perf: single h1, section h2s, alt text, lazy thumbnails, skip link,
  reduced-motion, CSS backgrounds, no new deps.
- Verification: typecheck 0, lint 0 errors, tests 10/10, validate 111, build OK,
  dev home/CSS 200. 4 pre-existing hook-deps warnings remain.

## 0.0.10 — 2026-12-04 — Phase 8: Premium Videos page redesign

- Redesigned `/videos` into a premium gaming-video library using the Phase 1
  design system and the real 111-video catalog (no catalog/sync changes).
- Page hero with total video count badge; search (titles + descriptions,
  case-insensitive); filters (All / Regular videos); expanded sorting (newest,
  oldest, title A–Z, title Z–A).
- Responsive video grid (1/2/3/4 columns), real thumbnails, duration + date
  badge on `VideoCard`, lazy thumbnails.
- Load More pagination (12/page), resets on search/filter/sort change, hides
  when exhausted, result count.
- Empty/error states: loading, no videos, no search results, catalog error.
- Types: `Video.duration?`, expanded `SortBy` union; `formatDuration` util.
- Verification: typecheck 0, lint 0 errors, tests 10/10, validate 111, build OK,
  dev /videos/CSS 200. 4 pre-existing hook-deps warnings remain.

## 0.0.11 — 2026-12-04 — Premium Shorts page redesign

- Rebuilt `/shorts` into a premium, mobile-first Shorts discovery experience
  using the Phase 1 design system and the real 111-video catalog (no catalog/
  sync changes).
- Conservative classification: shared `isConfirmedShort` / `getConfirmedShorts`
  in `utils/youtube.ts`; a video is a Short only if title or description
  explicitly contains `#shorts` (never duration alone). 62 of 111 entries are
  confirmed Shorts; ambiguous videos are not classified. Limitation documented.
- Shorts hero with confirmed Shorts count badge; responsive 2/3/4/6 column
  vertical 9:16 grid; Shorts-only search (case-insensitive, clear-on-Escape);
  sorting (newest, oldest, title A–Z, Z–A); Load More pagination (12/page);
  honest empty/error states; no fake Shorts.
- `ShortsCard` gained duration chip + publication date. Video detail route,
  playback, share, related videos, and back navigation preserved.
- Verification: typecheck 0, lint 0 errors, tests 10/10, validate 111, build OK,
  dev /shorts + all routes 200. 4 pre-existing hook-deps warnings remain.

## 0.0.12 — 2026-12-04 — Premium Live Page redesign

- Redesigned `/live` into a premium streaming page with live/upcoming/past stream classification (no catalog/sync changes).
- Added shared `classifyBroadcast()` / `getLiveBroadcasts()` / `getUpcomingBroadcasts()` / `getCompletedBroadcasts()` in `utils/youtube.ts`.
- Conservative classification: `liveBroadcastContent` is authoritative but requires supporting metadata evidence (actual start time for LIVE, future scheduled start for UPCOMING, actual start+end for COMPLETED). Ordinary videos (`none`) are never classified as livestreams. Missing/invalid/contradictory metadata → unknown.
- Added `formatBroadcastTime()` for local-timezone display formatting only.
- New `components/video/BroadcastCard.tsx` with LIVE NOW / UPCOMING / REPLAY badges and time labels.
- Redesigned `pages/Live.tsx`: hero with live count, three sections (Live Now / Upcoming / Past Streams), Channel CTA to YouTube. Empty states render when no classified broadcasts exist.
- Updated `components/home/LivePreview.tsx` to use the same shared classification utilities; agrees with the Live page.
- Added `liveBroadcastContent` and `liveStreamingDetails` to the shared `Video` type.
- Updated `scripts/sync-youtube-catalog.js` to request `liveStreamingDetails` and extract live broadcast metadata fields.
- Updated `scripts/validate-video-catalog.js` to validate optional live fields.
- Added 22 classification tests in `utils/youtube.test.ts` (33 total tests).
- All 111 catalog entries preserved; none currently have live metadata (all sections render honest empty states).
- Verification: typecheck 0 errors, lint 0 errors, tests 33/33, validate 111 videos, build success.
## [Unreleased]

### Docs
- Establish Brahmos Gaming 346 Android app architecture (Phase 0).

