# Android App Architecture — Brahmos Gaming 346

## Executive summary
Phase 0 audit only. No Android app implemented. Existing website untouched.

## Repository audit findings
- Root: npm workspaces `apps/web`. Shared package `packages/shared` (constants/types/utils). `apps/mobile` exists with `.gitkeep` only.
- Node 22.14, npm 10.9. Web: React 19, TS, Vite 5, Tailwind, Vitest.
- Root scripts delegate to web workspace. Quality gates (lint 4 warnings, typecheck 1 pre-existing failure in constants.test.ts due to missing `path` import, tests 1 pre-existing failure same cause, validate:catalog pass 111, build pass).

## Catalog schema
- 111 videos, 111 unique IDs. Source youtube-data-api-v3. Fields: videoId,title,description,thumbnail,publishedAt,duration,playlistIds,visibility,liveBroadcastContent,liveStreamingDetails. _meta present. channel.youtubeUrl uses @handle (differs from canonical channel URL in shared constants — note for mobile to use CHANNEL constants).

## Shorts findings
- `isConfirmedShort` uses #shorts marker in title/description. Never duration alone. Logic lives in apps/web/src/utils/youtube.ts (not shared). Reuse by moving to packages/shared in Phase 1.

## Livestream findings
- `classifyBroadcast` conservative classification. 36 recovered historical livestreams (historical-livestreams.json). Exact fields needed: videoId,title,thumbnail,publishedAt,duration,liveBroadcastContent,liveStreamingDetails.

## Shared-code reuse
- Move isConfirmedShort, getConfirmedShorts, classifyBroadcast, helpers to packages/shared/utils (platform-agnostic, no DOM). Keep browser-specific (SEO, cn) in web.

## Technology stack
- React Native + Expo (SDK 52 recommended), TS, Expo Router, StyleSheet, @expo/vector-icons, AsyncStorage, react-native-webview for YouTube embed (official embed URL), Jest + RNTL. Local Android build via Expo prebuild + Gradle on Windows; EAS free tier fallback.

## Folder structure (apps/mobile)
app/, src/{components,features,hooks,services,constants,types,theme,utils}, assets/, tests/.

## Data flow
YouTube sync -> catalog.json -> shared models -> mobile bundle -> UI + embedded player.

## YouTube playback
Use react-native-webview loading official embed URL https://www.youtube.com/embed/{id}. No downloads, no stream extraction, no background playback. External fallback via Linking to watch URL.

## APK build
Local: Android Studio SDK, JDK 17, Gradle, expo prebuild, assembleRelease. EAS free tier (30 builds/month) fallback. Recommend local for unlimited.

## Roadmap
Phase 0 (done) -> 1 foundation -> 2 theme -> 3 home -> 4 videos/detail -> 5 playback -> 6 shorts -> 7 live -> 8 about/settings -> 9 testing/a11y -> 10 APK -> 11 release.

## Security/privacy
No accounts, no secrets in source, no analytics SDK, minimal permissions (INTERNET only), safe URL handling, privacy disclosure for embedded YouTube.

## Risks
- channel.youtubeUrl mismatch (@handle vs canonical). Use shared CHANNEL constants.
- Pre-existing test/typecheck failures (path undefined) — pre-existing, not Phase 0.
- EAS free quota limits.
