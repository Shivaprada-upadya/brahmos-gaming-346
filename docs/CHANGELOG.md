# Changelog — Brahmos Gaming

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