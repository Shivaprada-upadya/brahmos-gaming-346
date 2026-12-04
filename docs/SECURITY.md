# Security — Brahmos Gaming 346

## Secrets

- No API keys, passwords, tokens, or private credentials in source code or Git
- Secrets use environment variables only (`.env.local` is gitignored)
- `.env` files are never committed

## Embeds

- YouTube iframe `src` allowlist: official YouTube embed origins only
- No arbitrary iframe URLs
- YouTube player controls, ads, and attribution are preserved

## Data

- No user accounts or authentication in the MVP
- No personal information is collected by the platform
- YouTube may process data per its own terms when videos are played (embedded player)
- `rel="noopener noreferrer"` on all external navigation

## Communications

- HTTPS enforced by Cloudflare Pages deployment
- External URLs validated before navigation