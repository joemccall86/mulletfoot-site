# Proposal

## Why

The site is a single 542-line React component plus four smaller ones, written in plain JavaScript with no type checking, no tests, and a React-only image gallery dependency. The owner wants the codebase on Angular and TypeScript so the site follows one framework and one typed structure going forward. The site is small enough (about 1,900 lines, 7 views) that a full port is cheaper now than incrementally retrofitting types around React.

## What Changes

- Replace the Vite + React toolchain with an Angular CLI (v22) application built by the Angular application builder, with TypeScript in strict mode.
- Replace the hand-rolled hash tab state with Angular Router routes for the seven existing views: `home`, `schedule`, `training`, `races`, `photos`, `flyer`, `hustle`.
- Port every component one-to-one: app shell (nav, footer), home, schedule, training, races, photos, flyer, and holiday hustle.
- Split `HolidayHustle.jsx` into separate leaderboard components (stats, ranked rows, panels, week cards, skeleton) with typed inputs.
- Replace `react-image-gallery` with a small custom Angular gallery that keeps the current controls: prev/next, bullets, fullscreen, infinite wrap, and the neon theme variables.
- Replace `lucide-react` with `@lucide/angular`; keep `simple-icons` for the filled brand glyphs in the footer.
- Convert untyped data modules to typed TypeScript: `ScheduleItem`, `Race`, `C25kWeek`, leaderboard `Individual`, `Team`, `Week`, and `Totals`. Move the inline Couch-to-5K program out of the app component into its own data module.
- Move the photo and logo assets from `src/assets` (50+ individual imports) to `public/assets` with a typed album manifest, so adding photos is a data change, not an import change.
- Move the two inline `<style>` blocks (flyer print rules, gallery overrides) into component styles and global print styles.
- Rewrite `leaderboard.js` as typed `leaderboard.ts`, preserving CSV parsing, the 3-point daily cap, weekly winner calculation, and totals.
- Update the GitHub Actions deploy workflow for the Angular output directory and keep the custom domain (`public/CNAME`).
- Update `AGENTS.md` for the new commands, structure, and conventions.
- **BREAKING** (developer-facing only): npm scripts change, the build output moves from `dist/` to `dist/mulletfoot-site/browser`, and source files move from `.jsx` to Angular's `.ts`/`.html`/`.css` layout. No user-facing content, URL, or feature changes.

### Explicitly out of scope

- Visual redesign, copy changes, or new features.
- Fixing the existing `v-48` / `v-3` / `v-5` class typos (preserved for parity, fixed in a follow-up).
- Image compression or the 61 MB asset payload.
- Tailwind major-version upgrade (stays on 3.x).
- Migrating Google Analytics to a different provider.

## Capabilities

### New Capabilities

None. This is a framework migration with behavior parity: every view, URL, and interaction must behave as it does today, so no requirement changes. The change opts out of specs with `skip_specs: true` in `.openspec.yaml`.

### Modified Capabilities

None. The project has no existing specs.

## Impact

- **Toolchain**: `package.json`, `vite.config.js`, `postcss.config.js`, `tailwind.config.js`, `index.html`, `mise.toml` (if the Node version needs to move), new `angular.json` and `tsconfig*.json`.
- **Source**: all of `src/` is replaced by `src/app/`; `src/assets` moves under `public/assets`; `src/index.css` becomes `src/styles.css`.
- **Build/deploy**: `.github/workflows/deploy.yml` upload path changes; `public/CNAME` and `public/qr.png` must survive the move.
- **Dependencies**: remove `react`, `react-dom`, `react-image-gallery`, `lucide-react`, `@vitejs/plugin-react`, `vite`; add `@angular/*`, `rxjs`, `zone.js` (or zoneless), `@lucide/angular`, `typescript`.
- **Documentation**: `AGENTS.md` commands and structure sections.
- **Runtime**: no change to GitHub Pages hosting, the custom domain, analytics, or the Google Sheet leaderboard source.
