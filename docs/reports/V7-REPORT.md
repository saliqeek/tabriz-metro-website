# V7 Report — 3D experience, real route planner, versioned data API

Date: 26 December 2026. Base commit: `d764abd` (V6). Scope actually executed in this pass is listed below in three honest groups.

## 1. Discovery (what exists)

| Item | Finding |
|---|---|
| Git remote | `git remote -v` is empty. There is no remote to discover. |
| Android app source | Not present locally (`./.android-repo` missing, `ANDROID_REPO` unset). The site config points to `https://github.com/saliqeek/tabriz-metro`, and `scripts/sync-data.mjs` copies `data/*.json` and screenshots from a local checkout. No Android code was read or changed in V7. |
| Shared data today | One direction: Android repo → `src/data/*.json` → website build (`public/data/timetable.json`, `public/data/stations.json`) and now the `/api/v1/*` files. |
| Existing functions | Timetable engine, trip planner, line explorer, station search, 18-station dial, theme compare, gallery, guide with sources (V4–V6). |
| Missing before V7 | Any GPU/3D layer, any versioned API, any offline service worker, any admin surface, any app deep-link handling. |
| Deploy target | Cloudflare Pages static assets (`wrangler.jsonc`, `output: 'static'`). No server runtime in the repo. |

## 2. What changed in V7

### Visual / 3D
- **New dependency:** `three@0.188.0` (MIT) + `@types/three` (dev only). This is the first runtime dependency besides Astro.
- **`src/components/home/Network3D.astro`** — new home section «خط یک، در فضا / Line 1, in space» after the 2D line explorer.
  - Interactive WebGL 2 scene built with Three.js: all 18 real Line 1 stations placed in line order along a shallow S-curve, rail tube, station rings/pillars, warm light on the hub (Salar Melli), original procedural train (white body, teal windows, amber headlight) moving along the curve, and a ground girih-star pattern drawn on an in-memory canvas (original geometry, no external texture).
  - 18 DOM marker buttons projected over the scene (keyboard and screen-reader accessible). Clicking a marker or raycasting a station on the canvas selects it and updates the station card and link.
  - Side panel: origin/destination selects + «نمایش مسیر». Uses `planRoute()` (Dijkstra over the line graph) from `src/utils/network.ts`. Highlights the path on the 3D line, lists all stations with links, shows stops, transfers and an estimated ride time derived from timetable offsets.
  - **Fallback:** no WebGL 2 or Three.js load failure → static dark panel with all 18 station links and a clear note; the planner panel still works. No JavaScript → same static list.
  - **Reduced motion:** one still 3D frame, no idle camera drift, no train motion, no pointer parallax; selecting/planning redraws one frame.
  - **Performance guards:** dynamic `import('three')` only when the section is within 320 px of the viewport; loop pauses off-screen (`IntersectionObserver`) and in hidden tabs; DPR capped at 1.75 desktop / 1.25 for small or low-core devices; antialias off on those devices; WebGL context released on `pagehide`; geometries, materials and canvas texture disposed.
- **`src/styles/v7.css`** — section layout, stage, markers, fallback list, planner panel; dark stage in both themes; mobile marker dots.
- **Copy (fa + en)** for the section added to `src/i18n/{fa,en}/home.ts` (`network3d` block).
- **Not changed:** hero photo stage, existing 2D explorer, dial, timetable, gallery, and all e2e hooks from V4–V6.

### Backend / shared data (read-only, static)
- **`src/utils/api.ts`** — one builder for every endpoint, reading the same `src/data/*` files and guide facts the pages use.
- **`src/pages/api/v1/*.json.ts`** — generated at build time:
  - `/api/v1/index.json`, `/api/v1/network.json`, `/api/v1/lines.json`, `/api/v1/lines/line-1.json`
  - `/api/v1/stations.json`, `/api/v1/stations/{id}.json` (18 files)
  - `/api/v1/timetables.json`, `/api/v1/service-alerts.json`, `/api/v1/config.json`, `/api/v1/openapi.json`
- Each payload carries `meta.apiVersion = "v1"`, `meta.dataVersion` (source commit), `meta.lastUpdated`, `meta.generatedAt`, `meta.sources`.
- `public/_headers` adds `Cache-Control: public, max-age=3600` and `X-API-Version: v1` for `/api/v1/*` (applied by the host, e.g. Cloudflare Pages).
- Station payload fields: stable `id`, `index`, names, hub flag, lines, status, directions, neighbours, OSM geo with licence + `verified: false`, website links, sourced closures. `facilities` and `nearbyPlaces` are `null` with a note: no official per-station list was found, so nothing was invented.
- Service alerts contain only the sourced full-day closures from `metro-service-closures.json`; `liveFeed: false` is explicit.
- Full data model, cache policy, security notes and a proposed (not built) admin design are in `docs/engineering/DATA-ARCHITECTURE.md`.

### Motion / 3D skill
- New project skill `.agents/skills/metro-interactive-3d/SKILL.md`: when this 3D layer may change, what must stay true (lazy load, fallback, reduced motion, disposal, DPR cap, no invented data).

### Tests added
- `tests/unit/network.test.ts` (5 tests): edge build, forward/reverse plans, invalid inputs, Dijkstra picks a shorter weighted line.
- `tests/e2e/v7.spec.ts` (5 tests × 2 projects): API contract and 404 for unknown id; real WebGL scene ready, canvas size, default and changed plans, error on same station, marker selection + link; fallback with WebGL 2 blocked; reduced-motion still frame; 390 px overflow.

## 3. Checks run (final state)

| Check | Result |
|---|---|
| `npm run build` | 62 pages + 27 API files built |
| `npm run check` | 0 errors, 0 warnings, 21 hints (V6 had 20; new hint not triaged) |
| `npm run test` | 28/28 passed (was 23) |
| `npx playwright test` (Chrome desktop + Pixel 7) | 52/52 passed (was 42; +10 V7) |
| Screenshots viewed | `network3d` section at 1440 FA light, 1440 FA dark, 1440 EN, 390 FA, WebGL fallback, reduced motion. Console errors: none. Horizontal overflow at 390: 0. |
| Lab load measurement (headless Chrome, cache disabled, local preview, 1440×900) | Before scroll to the section: 25 requests, ~599 KB transferred, 0 Three.js requests. After the 3D scene starts: 26 requests, ~783 KB (+184 KB, the Three.js chunk). FCP 1328 ms in this cold-cache single run (not comparable to V6's 328 ms warm run). |
| Built 3D chunks | `three.module` 752,620 bytes raw / 188,180 bytes gzip; `Network3D` script 14,076 bytes raw / 6,029 bytes gzip |
| Visual defects found and fixed | End-station markers clipped/stacked at stage edges → camera now fits the line to the stage at every aspect; mobile marker labels overlapped → dots on small screens, names only on selected/hover/focus; label crowding → names shown for selected/hub/hover/focus only. Re-shot and confirmed. |

## 4. Status by category

### COMPLETED & VERIFIED
- Three.js WebGL 2 interactive 3D Line 1 scene with 18 real stations, procedural train, original girih ground, raycast + marker selection, pointer shift, off-screen pause.
- Graph-based route planner (Dijkstra) wired into the 3D section: origin/destination, path highlight, station list, stops, transfers, timetable-derived ride estimate.
- Static fallback without WebGL or JavaScript; reduced-motion still frame; mobile layout.
- Versioned read-only API v1 with 27 generated files, OpenAPI 3.1 document, `_headers` cache rules.
- Unit and e2e tests listed above; builds and checks pass; screenshots reviewed.

### IMPLEMENTED BUT NOT FULLY VERIFIED
- Pointer parallax on the 3D scene (code path present; checked only through screenshots, not measured frame by frame).
- Raycast click on the canvas itself (marker clicks are covered by e2e; canvas raycasting was not clicked in a test).
- Real-device performance (GPU memory, low-end Android, battery) — only headless Chrome with software WebGL on this computer.
- Firefox/Safari, Lighthouse, axe, field Core Web Vitals — not run.
- `/api/v1/*` cache headers: set in `public/_headers`, which `astro preview` does not apply. Only verified after host deployment (not done).
- English copy of the new section was screenshotted and checked for layout, not proofread line by line.

### NOT IMPLEMENTED / BLOCKED
- **Android app integration** — no Android repo in this workspace and no git remote; API contract and stable id scheme are documented, but nothing was connected, built or tested on Android. Deep links / App Links are a proposal only.
- **Admin panel, authentication, write operations, live alerts feed** — blocked by static hosting: there is no server runtime, database or auth in the repository. A design proposal is in `docs/engineering/DATA-ARCHITECTURE.md`, marked as not built. No credentials or secrets were added.
- **Offline Service Worker for the website** — not built. Decision: a cache-busting strategy must match the chosen host; static JSON already has cache headers. The Android app's own offline behaviour was not changed.
- **Full editorial rewrite of every page**, new long-form Tabriz history research, and a "city of firsts" claim register — not done in V7 beyond the new section copy. Existing V5 guide sources and check dates remain the reference.
- **"City of firsts" / historical claims expansion**, new stations/lines data, fare updates — not added; no unsourced claim was introduced.
- **GitHub push / deploy** — not done (owner action).

## 5. Files

- Added: `src/utils/network.ts`, `src/utils/api.ts`, `src/pages/api/v1/**` (10 route files), `src/components/home/Network3D.astro`, `src/scripts/network3d.ts`, `src/styles/v7.css`, `tests/unit/network.test.ts`, `tests/e2e/v7.spec.ts`, `.agents/skills/metro-interactive-3d/SKILL.md`, `docs/reports/V7-REPORT.md`, `docs/engineering/DATA-ARCHITECTURE.md`.
- Changed: `src/i18n/fa/home.ts`, `src/i18n/en/home.ts`, `src/components/pages/Home.astro`, `src/layouts/BaseLayout.astro`, `public/_headers`, `package.json`, `package-lock.json`, `docs/reports/PRODUCTION-LOG.md`.
- Removed after use: `scripts/_v7_shots.mjs`, `scripts/_v7_perf.mjs`, temp screenshots in the system temp folder.
