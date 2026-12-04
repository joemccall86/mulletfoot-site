# Design

## Context

See `proposal.md` for motivation. Constraints that shape the approach:

- The site is deployed to GitHub Pages at `mulletfoot.com` with a hash-based tab URL (`/#schedule`), and those links are already in the wild. Any routing choice has to keep them working.
- The React app has no tests, so there is no suite to port. Parity has to be verified manually against the running site plus new unit tests for the one piece of real logic (leaderboard).
- 76 images (61 MB) live in `src/assets` and are imported one by one. That is the single largest source of mechanical churn in the port.
- `AGENTS.md` says changes go straight to `main` because that triggers the Pages deploy. A rewrite cannot do that without breaking production mid-port.
- The repo is colocated jj/git. Work happens on a git branch so the deploy workflow (which only runs on `main`) stays quiet until cutover.

## Goals / Non-Goals

**Goals:**

- One-to-one behavioral parity for all seven views, the nav, footer, analytics, and the leaderboard.
- A typed, idiomatic Angular codebase: standalone components, signals, `@if`/`@for`, strict TypeScript.
- Preserve existing URLs, including legacy `/#<tab>` links.
- Keep Tailwind 3 and the current visual design untouched.

**Non-Goals:**

- Fixing the `v-48` / `v-3` / `v-5` typos or any visual defect.
- Reorganizing content, changing copy, or adding features.
- Optimizing images or changing hosting.
- Adopting Angular SSR, hydration, or a component library.

## Decisions

### 1. Scaffold in a temp directory, then transplant config

`ng new` refuses to scaffold into a populated directory, and generating in place would fight the existing `src/`. Generate the Angular 22 app in `/tmp/opencode/angular-scaffold`, then copy `angular.json`, `tsconfig*.json`, `.editorconfig`, and the `src/main.ts` / `src/index.html` skeletons into the repo. Port source files by hand.

*Alternative:* hand-writing `angular.json` — fewer steps but easy to get subtly wrong (build target names, asset globs, budgets).

### 2. Routing: Angular Router with hash location, plus a legacy-hash shim

`provideRouter(routes, withHashLocation())` gives `/#/schedule`. That is a different URL shape from today's `/#schedule`. An app initializer rewrites legacy links before the router starts:

```ts
provideAppInitializer(() => {
  const legacy = /^#(home|schedule|training|races|photos|flyer|hustle)$/.exec(location.hash);
  if (legacy) {
    location.replace(`${location.pathname}${location.search}#/${legacy[1]}`);
  }
});
```

Routes: one lazy `loadComponent` per view, `''` → home, `'**'` → redirect to `''`. This preserves deep links and keeps GitHub Pages simple (no `404.html` fallback needed).

*Alternatives:* path-based routing (`/schedule`) needs a `404.html` copy step on Pages and breaks existing `#` links. A router-less signal switcher would be exact parity but wastes Angular's structure and lazy loading.

### 3. Directory layout

```
src/
  main.ts
  index.html
  styles.css                 Tailwind layers + global print rules
  app/
    app.ts|html|css          shell: nav, footer, <router-outlet>
    app.routes.ts
    app.config.ts
    core/
      analytics.ts           AnalyticsService (typed gtag)
      theme.ts               colors as const
    data/
      schedule.ts            ScheduleItem[]
      races.ts               Race[] (typed from races.json)
      c25k.ts                C25kWeek[]
      photos.ts              album manifest
    features/
      home/ schedule/ training/ races/ photos/ flyer/ holiday-hustle/
      holiday-hustle/leaderboard/
        leaderboard.ts       component + state
        stat.ts ranked-row.ts panel.ts week-card.ts skeleton.ts
    shared/
      schedule-card/
```

`App.jsx` splits into the shell plus `home`, `schedule`, `training`, and `races` components. `HolidayHustle.jsx` splits into the page plus the leaderboard sub-components, each with typed `input()` signals.

### 4. Icons: `@lucide/angular` components, `simple-icons` data

`@lucide/angular` v1 exports standalone signal-based components (`LucideCalendar`, `LucideMapPin`, …) that accept size/color inputs, which replaces both `lucide-react` and the `React.cloneElement` calls. Footer brand glyphs stay on `simple-icons` and render as `<path [attr.d]="icon.path">` because Lucide's brand icons are outline style and would change the look.

*Alternative:* Lucide for everything — drops one dependency but visibly changes the footer.

### 5. Photos: `public/assets/photos` + typed manifest, custom gallery

Move the four album folders under `public/assets/photos/`, plus logos, `hustle_logo.jpg`, `qr.png`, and `CNAME` under `public/`. The 50 imports in `Photos.jsx` collapse to:

```ts
export const ALBUMS = {
  Thursday: ['mullet-foot-0.jpg', '710827525_....jpg', /* ... */],
  Sunday: [/* ... */],
  "80's": [/* ... */],
  "Sunday Funday": [/* ... */],
} as const satisfies Record<string, readonly string[]>;
```

The gallery is a standalone component with `signal<number>` for the index, computed current image, prev/next with wrap, bullets, keyboard arrows, and a CSS fixed-position fullscreen overlay with body scroll lock. Only the current image is rendered (plus a preload of the next), which keeps a 45-image album cheap. Album switching resets the index, matching today's `key={album}` remount.

*Alternatives:* Swiper (heavier, different DOM/CSS), `ngx-gallery` (stale, extra theme work). Trade-off of public assets: filenames are no longer content-hashed, so image cache busting is lost. Acceptable for static photos; can be added later with a build-time manifest.

### 6. Leaderboard: typed pure functions + a small state service

`leaderboard.ts` keeps `parseCsv`, `buildLeaderboard`, `getWeekStatus`, `WEEKLY_PERIODS`, and `MAX_POINTS_PER_DAY` as exported pure functions with interfaces:

```ts
export interface Individual { name: string; points: number; activeDays: number }
export interface Team { name: string; points: number; memberCount: number }
export interface Week extends WeeklyPeriod { topPoints: number; winners: Winner[] }
export interface LeaderboardData { individuals: Individual[]; teams: Team[]; weeks: Week[]; totals: Totals }
```

The fetch moves into a `LeaderboardService` using `HttpClient` (`responseType: 'text'`, cache-busting query param) with a `refresh` subject, `switchMap`, and `takeUntilDestroyed`; it exposes `data`, `status`, and `updatedAt` signals. The component keeps the existing states: initial skeleton, hard error, soft refresh error with stale data, show-all toggles.

*Alternative:* keep `fetch` + `AbortController` — closest to today's code, but leaves Angular's HTTP testing/interceptor story unused for no gain.

### 7. Styling: Tailwind 3, component-scoped flyer CSS, global print rules

Keep `tailwind.config.js` with content globs updated to `./src/**/*.{html,ts}`. Angular detects Tailwind natively; drop the Vite-era `postcss.config.js` unless the build needs it. The flyer's print rules split:

- `.flyer`, `.header`, `.run-card`, etc. move into `flyer.css` (component-scoped).
- `@media print { nav, footer { display: none } body { margin: 0 } }` stays in `styles.css` because it targets elements outside the component.

The gallery's CSS variables become `photos.css` on the gallery host.

### 8. Analytics: one service, router-driven page views

`AnalyticsService.trackPageView(tab)` keeps the exact gtag payload (`page_path` `'/'` for home, `'/#<tab>'` otherwise). The shell subscribes to `NavigationEnd`, maps the URL to the tab name, and calls it. `send_page_view: false` stays in `index.html`, so exactly one page view fires per navigation, same as today.

### 9. Tests: unit-test the logic, smoke-test the shell

Angular 22 scaffolds Vitest as the default runner. Add unit tests for `parseCsv` (quotes, escaped quotes, CRLF), `buildLeaderboard` (daily cap, team membership, weekly winners, totals), and `getWeekStatus` (upcoming / in-progress / final). Add one shallow test that the shell renders the nav and routes to each view.

### 10. Cutover: branch, verify, merge

Work on `angular-migration`. The deploy workflow only triggers on `main`, so the branch is inert. Verify with `ng build` and `ng serve`, compare each view side by side against the current production site, then merge. Rollback is reverting the merge commit.

## Risks / Trade-offs

- **Gallery parity** (the only piece with no mechanical translation) → Build it first, keep the old site open, compare arrows, bullets, fullscreen, and wrapping on a 45-image album.
- **Legacy hash links** (`/#schedule` vs `/#/schedule`) → Shim above; add a task to test each of the seven legacy URLs.
- **Print flyer** → Component-scoped styles can silently lose specificity; print to PDF from `/#/flyer` and compare against the current output.
- **Asset paths** → Everything under `public/` is served from `/`; a wrong `/assets/...` prefix breaks only at runtime. Verify each album and the QR code after build.
- **Analytics double counting** → Keep `send_page_view: false` and assert one `page_view` per tab switch in devtools.
- **Deploy path** → Angular emits `dist/mulletfoot-site/browser`; the workflow must upload that path or Pages serves a 404.
- **61 MB of images** → unchanged, but the port is the cheapest moment to optimize later; deliberately deferred.
- **Typo classes preserved** (`v-48`, `v-3`, `v-5`) → intentional parity; fixing them is a separate one-line change.

## Migration Plan

1. Create branch `angular-migration`.
2. Scaffold Angular 22 in `/tmp/opencode/angular-scaffold`; transplant config into the repo.
3. Add Tailwind, lucide, simple-icons; get an empty shell building.
4. Move assets to `public/`; port data modules and types.
5. Port views in order: shell → home → schedule → training → races → flyer → photos → holiday hustle → leaderboard.
6. Port analytics, routing, legacy hash shim.
7. Add unit tests; verify build output and print flyer.
8. Update `.github/workflows/deploy.yml` and `AGENTS.md`.
9. Merge to `main` (cutover). Revert the merge if parity fails.

## Open Questions

None blocking. Image optimization and the `v-*` typo fixes are deferred follow-ups, not decisions this change depends on.
