# Design Audit — Brahmos Gaming 346 Website (Phase 7)

## Scope

Website-wide premium design audit and redesign across all routes:
`/`, `/videos`, `/videos/:videoId`, `/shorts`, `/live`, `/playlists`, `/about`, `/privacy`, `*`.

Catalog (`data/catalog.json`): 111 verified videos (36 recovered historical livestreams), **never modified** in Phase 7.

## Design system tokens (current — tailwind.config.ts)

| Token | Value | Use |
|---|---|---|
| primary | `#07080C` | page background |
| secondary | `#0E1016` | surfaces |
| card | `#151925` | cards, content panels |
| elevated | `#1C2230` | raised surfaces |
| accent | `#E63946` | primary CTA, active states |
| accent-hover | `#F04A56` | accent hover |
| accent-soft | `rgba(230,57,70,0.12)` | subtle accent fills |
| text-primary | `#FFFFFF` | headings, primary text |
| text-secondary | `#A7AEBB` | body, secondary text |
| text-tertiary | `#6B7280` | muted captions |
| line | `rgba(255,255,255,0.08)` | borders |
| line-strong | `rgba(255,255,255,0.14)` | strong borders |

Fonts: Inter (body), Outfit (display). Radius: sm 6px, md 10px, lg 14px, xl 20px, 2xl 28px.

Shadows: card (soft), card-hover (stronger on hover), accent (red glow).

Backgrounds: hero-glow (radial accent), grid-faint (subtle grid).

## Audit findings by page/component

### Header (`components/layout/Header.tsx`)
- Sticky, desktop nav (Home/Videos/Shorts/Live/About), search + subscribe, mobile drawer with scroll-lock.
- Good: active underline indicator, accessible drawer (Escape/route-close, aria-expanded).
- Improve: search lacks debounce; drawer backdrop blur missing; subscribe button styling inconsistent with page CTAs.

### Footer (`components/layout/Footer.tsx`)
- Brand, platform links (incl. Shorts/Live), channel links, copyright, safe `rel=noopener`.
- Improve: no social/contact links section; link hierarchy flat; no newsletter capture.

### Layout (`components/layout/Layout.tsx`)
- Header + main + Footer wrapper. Good.
- Improve: max-width container not enforced on all pages; some pages use `max-w-2xl`/`max-w-5xl` inconsistently.

### Home (`pages/Home.tsx`)
- Hero, FeaturedVideos, LatestVideos, ShortsPreview, LivePreview, BrandIntro, FinalCTA.
- Good: cinematic hero glow, real thumbnails, honest empty states, no fabricated stats.
- Improve: section vertical rhythm inconsistent (some `py-8`, some `py-12`); LivePreview ends abruptly when empty; no section divider/background alternation.

### Videos (`pages/Videos.tsx`)
- Search, filter (all/regular), sort, Load More (PAGE_SIZE=12), result count.
- Good: responsive grid 1/2/3/4 cols, real thumbnails, duration + date badge.
- Improve: filter pills lack active state styling; search input oversized on mobile; no "sort by" label/aria; Load More button blends with card grid.

### Shorts (`pages/Shorts.tsx`)
- Confirmed Shorts via `#shorts` marker, sort, Load More.
- Good: 9:16 vertical ShortsCard, honest empty states, no fake Shorts.
- Improve: mobile grid too wide (2 cols on small); no infinite-scroll feel; hero section tall on mobile.

### Live (`pages/Live.tsx`)
- Live Now / Upcoming / Previous Streams sections, historical manifest integration.
- Good: honest empty states, BroadcastCard badges (LIVE NOW / UPCOMING / REPLAY), Channel CTA.
- Improve: "Previous Streams" section header collapses with grid; no "View all history" link; empty state icons repetitive.

### VideoDetail (`pages/VideoDetail.tsx`)
- YouTubeEmbed + RelatedVideos, share via navigator.share/clipboard.
- Good: lazy embed, controls/ads preserved, back navigation.
- Improve: no "up next" autoplay cue; related videos lack "watch next" grouping; share fallback not visible on non-HTTPS.

### About (`pages/About.tsx`) / Privacy (`pages/Privacy.tsx`)
- Good: clean Card-based layout, SEO metadata.
- Improve: About second card uses inline `bg-accent/10` styles instead of Card variant; Privacy cards visually identical to About card (no section distinction).

### NotFound (`pages/NotFound.tsx`)
- Good: 404 illustration, Go home CTA.
- Improve: no search box on 404; min-h-[60vh] too short on tall screens.

### Playlists (`pages/Playlists.tsx`)
- Empty state only (no playlist data source yet).
- Good: honest empty state, grid skeleton ready.
- Improve: heading uses inline `h1` instead of SectionHeading component; no "Coming soon" CTA.

### Common components
- `Card`: good padding variants, `border-white/10`.
- `Button`: primary/ghost/outline variants, good transitions.
- `EmptyState`: good icon + title + description + action.
- `SectionHeading`: good title/subtitle/link layout.
- `ErrorState`: good retry pattern.
- `Spinner`: good, but "Loading" text not i18n-ready (fine for MVP).
- Improve: no `Card` variant for accent-surface; no `Badge` component for LIVE/REPLAY/Shorts labels (BroadcastCard uses inline classes); no consistent `section` wrapper.

## Prioritized improvement plan

### P1 — Standardize & harden (do first)
1. **Add `Badge` component** (`components/common/Badge.tsx`): variant `default|accent|ghost|outline`, sizes sm/md, used for LIVE NOW / UPCOMING / REPLAY / Shorts labels. Replace inline badge classes in `BroadcastCard`, `VideoCard`, `ShortsCard`.
2. **Add `Card` accent variant** (`bg-accent/10 border-accent/20`) so About/Privacy use consistent component API instead of inline classes.
3. **Standardize section rhythm**: all page sections use consistent `py-12` (desktop) / `py-8` (mobile) with `grid-faint` alternation on content sections.
4. **Enforce Layout max-width container** (`max-w-7xl mx-auto`) on content pages; keep full-bleed hero sections.

### P2 — Page-by-page polish
5. **Home**: alternate section backgrounds (`bg-primary` / `bg-secondary`), add subtle dividers, LivePreview shows "View all streams → /live" CTA even when empty.
6. **Videos**: style filter pills with active state (accent ring), add `aria-label` to sort/select, Load More as full-width accent button when results exist.
7. **Shorts**: mobile-first grid (1 col → 2 → 3 → 4), hero height capped on mobile.
8. **Live**: "View all previous streams" link, distinct empty-state icons per section (AlertCircle/Clock/Play), Previous Streams header stays visible with empty grid.
9. **VideoDetail**: add "Watch next" grouping for related videos, share fallback copy.
10. **About/Privacy**: use SectionHeading for h1/h2, accent Card variant for CTA card.
11. **NotFound**: add search input, raise min-height to `min-h-[70vh]`.
12. **Playlists**: use SectionHeading, add "Coming soon — browse on YouTube" CTA button.

### P3 — Design system refinements
13. Add `focus-visible` ring polish on all interactive elements (globals.css already has base; verify components inherit).
14. Add `prefers-reduced-motion` overrides for card hover transforms (globals.css base exists; verify VideoCard/ShortsCard hover scales respect it).
15. Add subtle `hover:border-accent/50` on all cards (already on Playlists; extend to VideoCard/ShortsCard/BroadcastCard).
16. Ensure `transition-colors duration-200` consistency across buttons, links, badges.

### P4 — Accessibility & performance (verify, no new deps)
17. All buttons/links have visible focus (globals.css focus-visible ring).
18. Images lazy (`loading="lazy"`), alt text present, aspect-ratio preserved.
19. Skip-to-content link present (Phase 4; verify all routes).
20. No new dependencies; CSS-only animations.

## Constraints (carried over)

- Catalog (`data/catalog.json`, 111 entries) **never modified**; no invented metadata.
- `.env` YouTube API key **never staged/committed**; never `git add .`; never `npx wrangler deploy`.
- No fabrication of live status/viewers/schedules; empty states valid.
- Time comparisons use `Date.getTime()` (UTC), not formatted strings.
- All 45 existing tests must keep passing; add tests for new `Badge` component.
- Quality gates: `npm run lint`, `npm run typecheck`, `npm run test`, `npm run validate:catalog`, `npm run build`, `git diff --check` — all must pass.

## Definition of done (Phase 7)

- `docs/DESIGN_AUDIT.md` created (this file).
- `Badge` component added and wired into BroadcastCard/VideoCard/ShortsCard.
- `Card` accent variant used consistently.
- Section rhythm standardized; Layout container enforced.
- All 12 P2 page polish items addressed.
- P3 design system refinements applied.
- P4 accessibility/performance verified.
- Quality gates pass; commit `design: polish Brahmos Gaming website experience`; push to `origin master`; verify local/remote hashes match.
