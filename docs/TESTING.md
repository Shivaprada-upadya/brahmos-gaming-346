# Testing — Brahmos Gaming 346

## Commands

After every phase:

- `npm run lint`
- `npm run test`
- `npm run build` (production build)
- `git diff --check`
- `git status`
- `git diff`

## Test areas

- Navigation between all routes
- Video catalog validation (required fields, unique video IDs)
- Video ID handling
- Search by title and description
- Sorting by publication date and title
- Video detail routing
- YouTube embed rendering
- Responsive layouts (mobile and desktop)
- Error states (missing video, empty results, load failure)
- Mobile navigation (drawer)
- Favourites (Android app, Phase 5)

## Validation script

`scripts/validate-video-catalog.js` validates the JSON catalog and must pass before Phase 2 is considered complete.

If a test script does not exist, it must be created before claiming test coverage. Warnings are not suppressed to make a build pass; errors are fixed before proceeding.