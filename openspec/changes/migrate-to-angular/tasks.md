# Tasks

## 1. Toolchain scaffold

- [ ] 1.1 Create branch `angular-migration` and confirm the React app still builds there (`git branch --show-current` prints the branch; `npm run build` succeeds).
- [ ] 1.2 Scaffold an Angular 22 app in `/tmp/opencode/angular-scaffold` with the CLI defaults (standalone, signals, CSS, no SSR) and confirm it serves (`npm start` renders the default page).
- [ ] 1.3 Transplant `angular.json`, `tsconfig*.json`, `.editorconfig`, and the `main.ts` / `index.html` skeletons into the repo, renaming the project to `mulletfoot-site`; verify `npx ng version` and `npx ng build` run from the repo root.
- [ ] 1.4 Replace `package.json` scripts and dependencies (remove React/Vite/`react-image-gallery`/`lucide-react`, add Angular, `@lucide/angular`, `simple-icons`, TypeScript) and verify `npm install` and `npm run build` succeed with no peer warnings.
- [ ] 1.5 Configure Tailwind 3 with content globs `./src/**/*.{html,ts}`, move the layer directives into `src/styles.css`, and verify a Tailwind utility (e.g. `bg-zinc-900`) renders in the browser.
- [ ] 1.6 Configure `provideRouter` with `withHashLocation()` and `provideHttpClient()`, then verify a two-route stub app navigates between `/#/home` and `/#/races`.

## 2. Assets and typed data

- [ ] 2.1 Move the four photo albums to `public/assets/photos/` and the logos, `hustle_logo.jpg`, `qr.png`, and `CNAME` to `public/`; verify every URL loads under `ng serve` (no 404s in the network tab).
- [ ] 2.2 Add `src/app/core/theme.ts` (colors `as const`) and `src/app/data/schedule.ts` with a `ScheduleItem` interface; verify the build passes and the file exports exactly the two existing meetups.
- [ ] 2.3 Add `src/app/data/races.ts` typed from `races.json` with a `Race` interface; verify the build passes and all 7 races (including the Mount Dora code/discount) are present.
- [ ] 2.4 Move the Couch-to-5K program into `src/app/data/c25k.ts` with a `C25kWeek` interface; verify 10 weeks are exported and the build passes.
- [ ] 2.5 Add `src/app/data/photos.ts` with the album manifest; verify counts match the React imports (Thursday 24, Sunday 39, 80's 3, Sunday Funday 7) and that every filename exists on disk.

## 3. App shell, routing, analytics

- [ ] 3.1 Build the shell (`app.ts` / `app.html` / `app.css`) with the existing nav, footer, socials, and `<router-outlet>`; verify it matches the current site at desktop and mobile widths.
- [ ] 3.2 Add the seven lazy routes plus `''` and `'**'` redirects; verify each path renders its own stub and an unknown hash lands on home.
- [ ] 3.3 Add the legacy-hash app initializer that rewrites `/#schedule` to `/#/schedule`; verify all seven legacy URLs (`home`, `schedule`, `training`, `races`, `photos`, `flyer`, `hustle`) open the right view.
- [ ] 3.4 Port `trackPageView` into `AnalyticsService` and fire it on `NavigationEnd`; verify devtools shows exactly one `page_view` per tab switch with the existing `page_path` payload (`/` for home, `/#<tab>` otherwise).
- [ ] 3.5 Add a shell test asserting the nav renders six links and that navigating to each route mounts the expected component; verify the test suite passes.

## 4. Home, schedule, training, races

- [ ] 4.1 Port the home view (hero, glow blobs, three CTAs, four-card vibe grid) and verify it visually matches the current home page, including the unmodified `v-48` logo class.
- [ ] 4.2 Build the shared `ScheduleCard` component with `input()` for item and variant, then port the schedule view; verify both cards render icons, addresses, rewards, and open the correct Google Maps directions URL.
- [ ] 4.3 Port the training view and the 10-week table with week-based accent colors and race-week row highlighting; verify the table matches the current page row for row.
- [ ] 4.4 Port the races view with typed rows, optional code/discount badge, and external links; verify all 7 races render and each link opens the correct URL.
- [ ] 4.5 Add a `ScheduleCard` test covering the `web` and `flyer` variants and the directions handler; verify it passes.

## 5. Flyer

- [ ] 5.1 Port the flyer component and move its styles into `flyer.css`; verify the flyer renders at 4.25in × 5.5in with the logo, schedule cards, QR code, and neon accents.
- [ ] 5.2 Add the global `@media print` rules that hide nav/footer and reset the body, then print `/#/flyer` to PDF and compare against the current output.

## 6. Photos

- [ ] 6.1 Build the standalone gallery component (signal index, wrap-around prev/next, bullets, keyboard arrows, fullscreen overlay with scroll lock); verify every control works on the 39-image Sunday album.
- [ ] 6.2 Build the photos view with album tabs driven by the manifest; verify all four albums load, switching resets to the first image, and the neon gallery theme is applied.
- [ ] 6.3 Add gallery tests for next/prev wrapping, keyboard navigation, and album reset; verify they pass.

## 7. Holiday Hustle and leaderboard

- [ ] 7.1 Port the Holiday Hustle page (hero, two steps, three "things to know" cards, CTA to the Google Form); verify content and icons match the current page.
- [ ] 7.2 Rewrite `leaderboard.ts` as typed pure functions (`parseCsv`, `buildLeaderboard`, `getWeekStatus`, `WEEKLY_PERIODS`, 3-point cap) with `Individual`, `Team`, `Week`, and `Totals` interfaces; verify unit tests cover quoted fields, escaped quotes, CRLF, the daily cap, team membership, weekly winners, and the three week statuses.
- [ ] 7.3 Add `LeaderboardService` using `HttpClient` with a cache-busting parameter, `switchMap` refresh, and `data`/`status`/`updatedAt` signals; verify it loads the live sheet in dev and aborts cleanly when the component is destroyed.
- [ ] 7.4 Build the leaderboard UI components (stats, ranked rows, panels, week cards, skeleton) and wire the loading, hard-error, stale-refresh, retry, and show-all states; verify each state against the live sheet, including the "no workouts logged" case.
- [ ] 7.5 Add leaderboard component tests for loading → ready, refresh failure with stale data, and the show-all toggle; verify they pass.

## 8. Deploy, docs, cleanup

- [ ] 8.1 Update `.github/workflows/deploy.yml` (Node 22, `npm ci`, `npm run build`, upload `./dist/mulletfoot-site/browser`) and verify the path matches a local production build.
- [ ] 8.2 Serve the production output locally and verify `CNAME` is present in the artifact, the QR image resolves, and no React/Vite references remain in the bundle.
- [ ] 8.3 Update `AGENTS.md` (commands, stack, structure, git workflow) and `mise.toml` if needed; verify every documented command runs as written.
- [ ] 8.4 Delete the React-era files (`vite.config.js`, `src/*.jsx`, `src/components`, `src/lib`, `src/constants`, `src/data`, old `src/assets`, `src/index.css`, Vite PostCSS config) and verify `grep -r "react\\|vite" src package.json` is clean and the build still passes.

## 9. Integration parity pass

- [ ] 9.1 Run a production build, serve it, and click through all seven views at mobile and desktop widths; verify no console errors and no layout regressions against production.
- [ ] 9.2 Cross-check content counts against the live site: 2 meetups, 7 races, 10 C25K weeks, 4 albums (24/39/3/7), 5 weekly leaderboard cards.
- [ ] 9.3 Verify analytics fires once per navigation, every external link (Runner's World, races, Google Form, socials, QR) resolves, and the directions buttons open Google Maps.
- [ ] 9.4 Run the full test suite and a production build with budgets; verify both pass with no TypeScript errors.

## 10. Cutover

- [ ] 10.1 Commit the port on `angular-migration`, merge to `main`, and verify the Pages workflow succeeds and `mulletfoot.com` serves the Angular build.
- [ ] 10.2 Confirm rollback is possible by reverting the merge commit on a scratch branch; verify the React build is restored without touching the deployed site.

## Workflow follow-up

- Archive the change after the live site has been verified for a full deploy cycle.
