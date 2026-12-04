# Brahmos Gaming 346

Official website for the Brahmos Gaming 346 YouTube channel: https://www.youtube.com/channel/UCeFRX2ACldJRkNuqKImNbIw

A premium, responsive website where visitors can discover and watch existing videos from the channel. YouTube remains the original and only video hosting provider. No videos are downloaded, rehosted, or created.

## Mission

Revive the Brahmos Gaming 346 YouTube channel with a branded discovery platform:

1. Premium responsive gaming website (Phase 1-4)
2. Connected Android application (Phase 5, after the website is complete)
3. Organized navigation around the existing channel's video library

## Business constraints

- Initial investment target: ₹0
- Free and open-source technologies only
- No paid AI APIs, paid hosting, or paid database
- No video storage or streaming infrastructure
- YouTube is the only video content source; no new videos, articles, news, or tutorials

## Technology stack

- Website: React 19, TypeScript, Vite, React Router, Tailwind CSS, Lucide React, official YouTube embedded player
- Content: JSON-based video catalog (verified existing videos only)
- Deployment: Cloudflare Pages (free tier)
- Future mobile: React Native, Expo, TypeScript
- Monorepo: shared types, constants, and design tokens under `packages/`

## Repository structure

```
brahmos-gaming/
  apps/web/           # React website (Vite)
  apps/mobile/        # Reserved for Android phase (React Native + Expo)
  packages/shared/    # Shared types, constants, utils
  packages/design-tokens/  # Design tokens (colors, typography)
  docs/               # Project documentation
  scripts/            # Catalog validation and tooling
  .github/workflows/  # CI
```

## Development plan (phased)

- Phase 0: Repository inspection and project planning
- Phase 1: Project foundation — monorepo, Vite, routing, linting, design tokens, layout
- Phase 2: YouTube content catalog — verified JSON catalog, validation script
- Phase 3: Complete website — home, videos, video details, playlists, About, Privacy
- Phase 4: Quality, SEO, deployment — sitemap, Open Graph, accessibility, Cloudflare Pages
- Phase 5: Android application — Expo React Native (only after website completion)
- Phase 6: Play Store preparation

## Security

- No API keys, secrets, or credentials in source control
- No user accounts or personal data collection in the MVP
- YouTube embeds use official player origins only
- See docs/SECURITY.md

## License

MIT