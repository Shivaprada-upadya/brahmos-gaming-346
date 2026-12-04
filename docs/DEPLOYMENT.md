# Deployment — Brahmos Gaming 346 Website

## Provider

Cloudflare Pages (free tier). No custom domain is purchased.

## Configuration

- Build command: `npm run build` (run inside `apps/web`)
- Publish directory: `apps/web/dist` (or Vite `outDir`)
- Framework preset: Vite
- HTTPS: automatic on Cloudflare Pages
- Environment variables: none required initially; any future YouTube API key must be set in Cloudflare Pages settings, never in source

## Steps

1. Push the repository to GitHub (`brahmos-gaming`)
2. Connect the repository to Cloudflare Pages
3. Set build command and publish directory as above
4. Deploy and verify the deployed URL (`.pages.dev`)
5. Verify all routes, video embeds, and responsive layouts on the live URL

## Rollback

Cloudflare Pages retains previous deployments; roll back via the Cloudflare dashboard if a deployment fails verification.