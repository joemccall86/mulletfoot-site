# Mullet Foot Site

## Commands
- `npm start` (or `npm run dev`) — Angular dev server with HMR at http://localhost:4200
- `npm run build` — Production build to `dist/mulletfoot-site/browser`
- `npm test` — Vitest unit tests (`npx ng test --watch=false` for a single run)
- `npm run watch` — Development build in watch mode

## Stack
- Angular 22 (standalone components, signals, zoneless) + TypeScript 6 + Tailwind CSS 3
- Routing: Angular Router with hash location (`/#/schedule`); legacy `/#schedule` links are rewritten at startup
- Icons: `@lucide/angular` (outline) + `simple-icons` (footer brand glyphs)
- Tests: Vitest via `@angular/build:unit-test`
- Analytics: `AnalyticsService` fires gtag page views on router navigation

## Structure
- `src/app/app.*` — shell: nav, footer, `<router-outlet>`, analytics wiring
- `src/app/app.routes.ts` — lazy routes: home, schedule, training, races, photos, flyer, hustle
- `src/app/app.config.ts` — router (hash location), HttpClient, legacy-hash initializer
- `src/app/core/` — theme colors and analytics service
- `src/app/data/` — typed schedule, races, C25K, and photo album manifest
- `src/app/features/` — one folder per view; `holiday-hustle/leaderboard/` holds the typed leaderboard logic, service, and UI pieces
- `src/app/shared/schedule-card/` — shared schedule card (web + flyer variants)
- `public/` — logos, `hustle_logo.jpg`, `qr.png`, `CNAME`, and `assets/photos/<album>/`
- `src/styles.css` — Tailwind layers and global print rules

## Conventions
- Run `npm test` and `npm run build` before shipping; there is no separate linter.
- Keep the `v-48` / `v-3` / `v-5` class names as-is until the parity follow-up.
- Photo albums are data: add filenames to `src/app/data/photos.ts` after dropping files in `public/assets/photos/<album>/`.
- No `.env` files needed.
- **Git workflow**: feature and code work goes on a branch and is merged into `main` locally; only `main` is pushed, so GitHub Actions picks it up. Small content-only updates may still be committed directly to `main`. Stage only the changed files and do not leave changes unstaged.

## Git Workflow
- Create a feature branch for feature or code work: `git switch -c feature/<short-name>`.
- Stage only the relevant files with `git add <files>` (not `git add -A` or `git commit -a`) to avoid accidentally staging unrelated working-tree changes, then commit on the branch.
- Merge the branch into `main` locally (`git switch main && git merge --no-ff feature/<short-name>`) and push `main` so the GitHub Actions deploy runs. No pull request is needed.
- Delete the feature branch after merging.
- Small content-only updates (schedule rows, photo filenames, copy) may still be committed directly to `main`.
