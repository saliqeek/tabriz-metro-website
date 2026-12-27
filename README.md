# Tabriz Metro — Product Website

[![Deploy to Cloudflare](https://github.com/saliqeek/tabriz-metro-website/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/saliqeek/tabriz-metro-website/actions/workflows/deploy.yml)
[![CI](https://github.com/saliqeek/tabriz-metro-website/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/saliqeek/tabriz-metro-website/actions/workflows/ci.yml)

**Live site:** <https://metrotabriz.loc.cc>
**Source app:** <https://github.com/saliqeek/tabriz-metro> (commit `8539153`, version `1.1.4+7`)
**Developer:** [Iran Developer](https://ir-dev.ir/) — Salar Havizri

Static, bilingual product website for the independent **Tabriz Metro** Android app (Line 1). Persian is the default (RTL); English lives under `/en/` (LTR). No backend, no database, no user accounts, no ads, no behavioural tracking.

## Contents

- [Quick start](#quick-start)
- [Hosting and deploy](#hosting-and-deploy)
- [Pages](#pages-62-built)
- [Line 1 data](#line-1-data-from-the-published-timetable)
- [V9: the creative redesign](#v9-the-creative-redesign)
- [The 3D Line 1 scene](#the-3d-line-1-scene)
- [Train position engine](#train-position-engine-trainsts)
- [Architecture](#architecture)
- [Security headers](#security-headers)
- [Testing](#testing)
- [Project structure](#project-structure)
- [Documentation index](#documentation-index)
- [Agent skills](#agent-skills-8)
- [Accuracy rules](#accuracy-rules)
- [Licence and attribution](#licence-and-attribution)
- [Profile package (`profile/`)](#profile-package-profile)
- [GitHub profile 3D stats](#github-profile-3d-stats)
- [Repo settings to set manually](#repo-settings-to-set-manually-on-github)

## Quick start

```bash
npm ci
npm run dev        # http://127.0.0.1:4321
npm run check      # strict type check (astro check, 147 files)
npm run test       # unit tests (vitest, 28 tests)
npm run build      # static site -> dist/ (62 pages, 27 MB)
npm run preview    # serve dist/
npm run test:e2e   # browser tests (Playwright, local Chromium)
npm run sync:data  # re-copy data from the Android repo
```

Node 22+ is required. CI pins Node 22; local development tested on Node 26.

## Hosting and deploy

| Item | Value |
|---|---|
| Host | Cloudflare Workers static assets (free plan) |
| Custom domain | `metrotabriz.loc.cc` — `wrangler.jsonc` -> `routes` -> `custom_domain: true` |
| Build-time URL | `SITE_URL` env var, default `https://metrotabriz.loc.cc` in `astro.config.mjs` |
| Deploy trigger | push to `main` -> `deploy.yml` -> check + test + build -> `wrangler deploy` |
| CI | `ci.yml`: check + test + build + Playwright e2e on every push and PR |
| Concurrency | `deploy-production` group, `cancel-in-progress: true` |
| Cache | `/_astro/*` `/fonts/*`: `max-age=31536000, immutable`; `/images/*` `/media/*`: `max-age=604800`; `/data/*` `/api/v1/*`: `max-age=3600` |

Fully pre-rendered (`output: 'static'`). No Worker code runs; every request is served from `./dist`. The custom domain is attached by Wrangler; the zone `metrotabriz.loc.cc` is active in Cloudflare.

## Pages (62 built)

| Page | Persian | English | Notes |
|---|---|---|---|
| Home | `/` | `/en/` | V9 creative redesign |
| Features | `/features/` | `/en/features/` | |
| Stations (index) | `/stations/` | `/en/stations/` | Line explorer + station list |
| Station detail x18 | `/stations/<id>/` | `/en/stations/<id>/` | 18 real Line 1 stations |
| Schedule | `/schedule/` | `/en/schedule/` | Timetable demo + trip planner |
| How it works | `/how-it-works/` | `/en/how-it-works/` | |
| Guide | `/guide/` | `/en/guide/` | Passenger guide: hours, fares, lines, sources |
| Privacy | `/privacy/` | `/en/privacy/` | App + website privacy |
| FAQ | `/faq/` | `/en/faq/` | |
| About | `/about/` | `/en/about/` | |
| Support | `/support/` | `/en/support/` | |
| Download | `/download/` | `/en/download/` | GitHub releases; Bazaar CTA hidden until verified |
| Credits | `/credits/` | `/en/credits/` | Photo licences and attribution |
| 404 | `/404.html` | `/en/404/` | Persian 404 page |
| Sitemap | `/sitemap.xml` | | Generated at build time |
| Robots | `/robots.txt` | | Static file in `public/` |
| API index + 9 endpoints | `/api/v1/...` | | See [JSON API](#json-api-10-endpoints) |

## Line 1 data (from the published timetable)

18 stations, Eyl Goli <-> Noor, 35 minutes end-to-end. Operator: سازمان حمل و نقل ریلی شهرداری تبریز ([tabrizmetro.ir](https://www.tabrizmetro.ir)). This website and the app are independent and not endorsed by the operator or the municipality.

| # | ID | Persian | English | Hub |
|---|---|---|---|---|
| 1 | `eyl-goli` | ائل گؤلی | Eyl Goli | |
| 2 | `sahand` | سهند | Sahand | |
| 3 | `emam-reza` | امام رضا (ع) | Emam Reza | |
| 4 | `khayyam` | خیام | Khayyam | |
| 5 | `29-bahman` | ۲۹ بهمن | 29 Bahman | |
| 6 | `ostad-shahriar` | استاد شهریار | Ostad Shahriar | |
| 7 | `daneshgah` | دانشگاه | Daneshgah (University) | |
| 8 | `abrasan` | آبرسان | Abrasan | |
| 9 | `salar-melli` | سالار ملی (قطب) | Salar Melli (Qotb) | yes |
| 10 | `shahid-beheshti` | شهید بهشتی (ره) | Shahid Beheshti | |
| 11 | `meydan-saat` | میدان ساعت | Meydan-e Sa'at | |
| 12 | `meydan-kohan` | میدان کهن | Meydan-e Kohan | |
| 13 | `qonqa` | قونقا | Qonqa | |
| 14 | `gazran` | گازران | Gazran | |
| 15 | `laleh` | لاله | Laleh | |
| 16 | `emam-hossein` | امام حسین (ع) | Emam Hossein | |
| 17 | `shahid-bakri` | شهید باکری | Shahid Bakri | |
| 18 | `noor` | نور | Noor | |

**Weekday** (Sat-Thu): headway 15 min, 60 trips toward Noor (05:55-20:40), 61 toward Eyl Goli (06:15-21:15), updated 1404/06/31.

**Holiday** (Fri + public): headway 16 min, 49 trips toward Noor (07:30-20:18), 50 toward Eyl Goli (07:40-20:44), updated 1404/03/17.

## V9: the creative redesign

V9 rebuilt the home page as a staged product-launch experience with a Tabriz visual system: deep petrol, satin dark glass, porcelain ivory, turquoise key light, antique-gold route accent.

| Component | File | Role |
|---|---|---|
| V9 Hero | `src/components/v9/V9Hero.astro` | Full-bleed photo + route overlay + tilted phone + live next-train chip |
| V9 Tour | `src/components/v9/V9Tour.astro` | Phone screenshot carousel (scroll-driven) |
| V9 Showcase | `src/components/v9/V9Showcase.astro` | Feature cards with light/dark toggle |
| V9 Steps | `src/components/v9/V9Steps.astro` | How-to-use walkthrough |
| V9 City | `src/components/v9/V9City.astro` | Tabriz landmark band |
| V9 Proof | `src/components/v9/V9Proof.astro` | Stats and credibility |
| V9 Trust | `src/components/v9/V9Trust.astro` | Privacy and independence |
| V9 Credits | `src/components/v9/V9Credits.astro` | Rich credits: description, stack, licence, version, links |
| V9 Final | `src/components/v9/V9Final.astro` | Closing CTA |

Client scripts: `v9-hero.ts`, `v9-tour.ts`, `v9-showcase.ts`. Styles: `v9.css`, `v9-3d.css`, `v9-extra.css`.

## The 3D Line 1 scene

Interactive Three.js (WebGL 2) reconstruction of Line 1, loaded lazily when the section nears the viewport.

| File | Role |
|---|---|
| `src/components/home/Network3D.astro` | HTML shell: stage, landmark SVG bands, train card, facts bar, route planner form |
| `src/scripts/network3d.ts` | Controller: Dijkstra route planner, train readout panel, lazy WebGL boot, fallback |
| `src/scripts/network3d-scene.ts` | Three.js scene: geometry, materials, camera, lighting, train placement, interaction |
| `src/utils/trains.ts` | Pure train-position engine from the timetable |
| `src/styles/v9-3d.css` | CSS: stage, landmark layer, train card, facts bar, mobile breakpoints |

**What the scene models:**

- Two separate tracks (one per direction): steel rails, sleepers, ballast ribbon
- Side platforms: tactile yellow strip, canopy, columns
- Station name gantries (crossbeam + glowing panel) over both tracks
- Tunnel portals at both termini
- Brick-vault arcade behind the line (Tabriz bazaar / Blue Mosque motif)
- Girih ground pattern (eight-point star + cross, canvas texture)
- Detailed 3-car consists: rounded body (clearcoat physical material), glazed window band, sliding doors on both sides, bogies with turning wheels, roof AC units, sloped cab with headlights and destination board, red tail lamps, bellows and couplers between cars
- Decorative landmark silhouette layer (SVG, two parallax bands): Arg of Tabriz, Blue Mosque, Poets' Mausoleum, Historic Bazaar, Saat Tower, Eyl Goli pavilion, metro viaduct. Stylised, not a measured reconstruction.
- Floating dust particles (turquoise and gold motes)
- Route overlay: glowing gold tube along the selected path

**Camera and framing:**

- Desktop: diagonal azimuth (-0.5 rad), elevation 0.5. Distance derived by `fitRadius()` from the canvas aspect ratio, so the whole plinth + gantries + vaults fit the frame.
- Mobile (<=720 px): steeper diagonal (-0.62 rad), elevation 0.54, same `fitRadius()`.
- Stage: `aspect-ratio: 16/11` with `min-height` as a collapse guard only, so the canvas is always landscape and the line is not a thin strip.
- Drag to orbit (yaw +/-0.7, pitch -0.2..0.24), hover/click stations, camera focus on selection.
- Fog distances follow the framing distance.
- Idle sway: `sin(clock * 0.16) * 0.035` on the azimuth.
- Reduced motion (`prefers-reduced-motion: reduce`): one still frame, no RAF loop, no idle sway.
- No WebGL 2: static station list + route planner + train readout still work (fallback, `data-n3d-state='fallback'`).
- Off-screen or hidden tab: the RAF chain stays alive but skips the work; it restarts on intersection or visibility change.

**Interaction:**

- Raycaster picks station meshes (panel, ring, cap) on hover and click.
- Click selects a station: camera focuses, panel updates, train readout refreshes for that station.
- Marker buttons (DOM) are positioned by projecting 3D station positions to screen space. They are kept out of the pointer hit area.
- Route planner form: origin + destination selects -> Dijkstra -> gold route tube + station list.

## Train position engine (`trains.ts`)

Pure functions, no DOM, no network. The same maths runs in the browser and in unit tests.

| Function | Role |
|---|---|
| `buildLineModel(data, type)` | Per-direction trip tables for one schedule type |
| `runningTrains(model, direction, nowMinutes)` | Every train on the line at `nowMinutes` (fractional) |
| `nearestTrainTo(model, direction, nowMinutes, at)` | Train reaching station `at` soonest |
| `pathPercent(train)` | Whole percent of line covered |
| `preciseNowMinutes(d?)` | Local wall clock in fractional minutes past midnight |

**Position computation:**

1. A trip is on the line from `start - 0.6` to `end + 0.6` minutes (terminal hold, so the consist does not pop in/out at the exact second of departure or arrival).
2. Find segment `k`: the last `k` where `times[k] <= now`.
3. Segment = `times[k+1] - times[k]` (min 0.5).
4. Dwell at `k` (if `k > 0`) = `min(1, segment * 0.3)` minutes. At the origin (`k = 0`): 0.
5. If `elapsed < dwell`: standing (`atStation = true`, `t = 0`).
6. Otherwise: `t = (elapsed - dwell) / (segment - dwell)`, clamped 0..1.
7. `u = (fromIndex + t * (toIndex - fromIndex)) / (stationCount - 1)`.

**In the 3D scene:**

- Every frame, `syncTrains()` calls `options.trainAt(preciseNowMinutes())` and places each train directly at its `u`. No sampling, no interpolation, no held history.
- Each trip has a stable `id` (`direction:tripIndex`), so its cars, doors and wheel turns persist across frames.
- Doors slide open only while `atStation` is true. Wheels turn with the distance covered (wrapped mod 2*pi). Tail lamps burn brighter (red) while standing.
- Two headlights (one per direction) are parked on the foremost cab.
- Past the two ends of the line, `placeCars` steps cars along the tangent instead of clamping to the endpoint, so a train at a terminus keeps its car spacing with the rear cars in the tunnel mouth.

**Not a live GPS feed.** Simulated from the published schedule. Labelled as such in the UI.

## Architecture

### Data layer

| File | Source | Role |
|---|---|---|
| `src/data/tabriz-metro-line1-schedules.json` | Android repo | Timetable: 18 stations, 2 directions, 2 schedule types, per-trip clock times |
| `src/data/stations-geo.json` | Android repo | OSM coordinates for 18 stations + attribution |
| `src/data/iran-holidays.json` | Android repo | 6 Iranian public holidays |
| `src/data/metro-service-closures.json` | Android repo | Service closure notes |
| `src/data/media-assets.json` | Authored | Photo manifest (creator, date, licence, sha256, alt, use, changes) |
| `src/data/source-manifest.json` | `scripts/sync-data.mjs` | Source commit, app version, synced date, file mapping |
| `src/data/line.ts` | Loader | Exports `timetable`, `stations`, `geoStations`, `stationGeo`, `sourceManifest`, `rawSchedule` |
| `public/data/timetable.json` | Copy of the schedule JSON | Fetched by browser demos at runtime |
| `public/data/stations.json` | Derived | Fetched by browser demos |

Re-sync from the Android repo:

```bash
git clone https://github.com/saliqeek/tabriz-metro.git .android-repo
ANDROID_REPO=.android-repo npm run sync:data
```

Review the diff before committing. Station names, order and timetable values are never rewritten by the site.

### Client scripts (16 files)

| Script | Role |
|---|---|
| `ui.ts` | Header scroll, mobile nav, reveal-on-scroll, theme toggle |
| `hero.ts` | Hero parallax, next-train chip from timetable |
| `v9-hero.ts` | V9 hero phone tilt, route overlay animation |
| `v9-tour.ts` | Phone screenshot carousel |
| `v9-showcase.ts` | Feature card light/dark toggle |
| `network3d.ts` | 3D section controller: route planner, train readout, lazy WebGL boot |
| `network3d-scene.ts` | Three.js scene (dynamic import by `network3d.ts`, not a standalone island) |
| `station-dial.ts` | 18-station interactive dial |
| `theme-compare.ts` | Light/dark comparison slider |
| `search-demo.ts` | Persian-tolerant station search (same normalisation as the app) |
| `line-explorer.ts` | Route explorer with next-departure chips |
| `timetable-demo.ts` | Local timetable explorer (next departure from published schedule) |
| `trip-demo.ts` | Trip planner (origin -> destination, from timetable) |
| `stations-explorer.ts` | Station list filter |
| `gallery.ts` | Photo gallery |
| `archive-rail.ts` | Line archive photo rail |

### Utilities (7)

| File | Role |
|---|---|
| `src/utils/timetable.ts` | Timetable engine ported from the Android app domain layer: `toMinutes`, `minutesOfDay`, `departureMinutes`, `nextDepartureMinute`, `upcomingDepartures`, `serviceEnded`, `fromMinutes`, `validateTimetable`. Types: `DirectionId`, `ScheduleType`, `Timetable`, `Station`. |
| `src/utils/trains.ts` | Train-position engine (see above). |
| `src/utils/persian.ts` | Persian normalisation and digit conversion ported from the app: `normalizeForSearch`, `searchMatches`, `toPersianDigits`, `toLatinDigits`, `localizeDigits`. |
| `src/utils/network.ts` | Route planner: Dijkstra over the shared line graph. `line1Line`, `planRoute`, `buildEdges`. |
| `src/utils/routes.ts` | Path helpers: `stationPath`, `Lang` type. |
| `src/utils/pagePhotos.ts` | Inner-page photo banner selection. |
| `src/utils/api.ts` | JSON API endpoint helpers. |

### Styles (12)

| File | Role |
|---|---|
| `tokens.css` | Design tokens (from the app's tokens): colours, spacing, radii, shadows, type scale |
| `global.css` | Reset, base typography, layout primitives, utility classes |
| `showcase.css` | Feature showcase, light/dark compare, search demo |
| `art.css` | V2 art direction: hero scene, route overlay, station marquees |
| `media.css` | V3 photographs: photo bands, gallery, inner-page banners |
| `guide.css` | Passenger guide page |
| `v6.css` | V6 iteration styles |
| `v7.css` | V7: 3D network section base, markers, fallback |
| `v8.css` | V8 iteration styles |
| `v9.css` | V9: creative redesign, hero, tour, showcase, credits, trust |
| `v9-3d.css` | V9 3D: stage, landmark SVG bands, train card, facts bar, mobile breakpoints |
| `v9-extra.css` | V9: credits detail, additional component styles |

### Internationalisation

- `src/i18n/fa/` - 7 files: `common.ts`, `home.ts`, `pages.ts`, `showcase.ts`, `guide.ts`, `media.ts`, `v9.ts`
- `src/i18n/en/` - same 7 file names, typed against the Persian shape (compile error if a key is missing)
- `src/i18n/index.ts` - `getContent(lang)`, `num(value, lang)` (Persian or Latin digits)

All user-facing text is in the i18n layer. No hardcoded strings in components.

### JSON API (10 endpoints)

Pre-rendered at build time as static JSON files under `/api/v1/`. No server-side code runs.

| Endpoint | File | Content |
|---|---|---|
| `/api/v1/` | `index.json.ts` | API index: version, line count, station count, links |
| `/api/v1/lines` | `lines.json.ts` | Line list (currently Line 1 only) |
| `/api/v1/lines/1` | `lines/[id].json.ts` | Line 1 detail: stations, directions, schedule summary |
| `/api/v1/stations` | `stations.json.ts` | All 18 stations: id, index, names, geo, hub flag |
| `/api/v1/stations/<id>` | `stations/[id].json.ts` | One station: names, geo, next departures |
| `/api/v1/timetables` | `timetables.json.ts` | Both schedule types: headway, first/last, trip count, source file |
| `/api/v1/network` | `network.json.ts` | Full graph: nodes, edges, lines |
| `/api/v1/service-alerts` | `service-alerts.json.ts` | Current closures and notes |
| `/api/v1/config` | `config.json.ts` | Site config: name, repo, releases, support email, licence |
| `/api/v1/openapi` | `openapi.json.ts` | OpenAPI 3.1 spec for the above |

Cache: `public, max-age=3600` + `X-API-Version: v1` header (in `public/_headers`).

## Security headers

`public/_headers` (Cloudflare applies to every response):

```
Content-Security-Policy: default-src 'self'; script-src 'self' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), camera=(), microphone=()
X-Frame-Options: DENY
```

- `script-src 'self'` + `static.cloudflareinsights.com`: no `'unsafe-inline'` for scripts. Only the optional Cloudflare Web Analytics beacon (automatic injection) is allowed as an external script.
- `connect-src 'self'` only: under automatic injection the beacon reports to this site's own `/cdn-cgi/rum` path, not to an external server.
- `style-src 'unsafe-inline'`: kept because Astro inlines critical CSS.
- `assetsInlineLimit` in `astro.config.mjs`: a function returning `false` for `.js`/`.mjs`, so Astro never inlines script chunks into HTML (which the CSP would block). Images and other assets keep the default (< 4 KB) rule.
- Two former `onsubmit="return false"` inline handlers (SearchDemo, TimetableDemo) were replaced by `preventDefault` guards in their client scripts.

## Testing

| Layer | Tool | Count | Command |
|---|---|---|---|
| Unit | Vitest 5.1 | 28 tests, 3 files | `npm run test` |
| E2E | Playwright 1.66 | 4 specs, 640 lines | `npm run test:e2e` |
| Type | astro check (TS 5.9) | 147 files, 0 errors | `npm run check` |
| Build | astro build | 62 pages | `npm run build` |

Unit tests cover: Persian normalisation (4), route planner (5), timetable engine (19). E2E specs cover: site-wide (320 lines), V7 3D scene (154), V8 (101), V9 (65). CI runs all four on every push and PR. E2E uses software WebGL (`--use-gl=swiftshader`) and longer 3D timeouts for headless Chromium.

## Project structure

```text
src/
  components/
    faq/          FaqList.astro
    gallery/      Gallery.astro
    home/         Hero, Network3D, StationDial, ThemeCompare, SearchDemo,
                  LineArchive, LineStory, CityBand, QuickAccess, RouteSteps,
                  StatementBand, StatsBand  (12)
    layout/       Header, Footer  (2)
    pages/        AboutPage, CreditsPage, DownloadPage, FaqPage, FeaturesPage,
                  GuidePage, Home, HowItWorksPage, NotFoundPage, PrivacyPage,
                  SchedulePage, StationPage, StationsPage, SupportPage  (14)
    shared/       BrandMark, Breadcrumbs, ChapterThread, Icon, Logo, Ornament,
                  PageHead, Phone, Photo  (9)
    stations/     LineExplorer, StationRail  (2)
    timetable/    ServiceAlertRow, TimetableDemo, TripDemo  (3)
    v9/           V9Hero, V9Tour, V9Showcase, V9Steps, V9City, V9Proof,
                  V9Trust, V9Credits, V9Final  (9)
  config/         site.ts - single source for links and owner-verification items
  data/           7 files (see Data layer)
  i18n/
    fa/           common, home, pages, showcase, guide, media, v9  (7)
    en/           same 7 files, typed against Persian shape
    index.ts      getContent, num
  layouts/        BaseLayout.astro (head, SEO, header, footer, theme init)
  pages/
    *.astro       13 Persian route files + sitemap.xml.ts
    en/           12 English route files + stations/
    stations/     index.astro, [slug].astro
    api/v1/       10 JSON endpoint files
  scripts/        16 files (15 islands + network3d-scene.ts)
  styles/         12 CSS files
  utils/          7 TypeScript modules
public/
  data/           timetable.json, stations.json (fetched by browser demos)
  fonts/          Vazirmatn (from app repo, SIL OFL 1.1) + Manrope (@fontsource-variable)
  images/         brand logo (avif/webp/png), og-cover.png, 33 app screenshots (webp)
  media/photos/   183 AVIF/WebP/JPEG derivatives of 7 licensed Tabriz photographs
  scripts/        theme-init.js
  _headers        CSP and security headers
  robots.txt
scripts/
  sync-data.mjs   Copy data from the Android repo, write source-manifest.json
  make-og.mjs     Generate og-cover.png
  optimize-media.mjs  Produce AVIF/WebP/JPEG derivatives from originals
tests/
  unit/           3 Vitest files (28 tests)
  e2e/            4 Playwright specs (640 lines)
.agents/skills/   8 project-local agent skills (see below)
.github/workflows/
  ci.yml          check + test + build + Playwright e2e
  deploy.yml      check + test + build + wrangler deploy
docs/
  README.md       Folder index
  design/         10 docs: design system, art direction, creative direction, motion
  engineering/    10 docs: deploy, testing, data, performance, API, 3D, section specs
  research/       6 docs: references, content sources, SEO, historical research
  assets/         5 docs: licences, credits, provenance, resource register
  reports/        10 docs: build reports V7/V8/V9, a11y, performance, QA, checklists
  media/          6 docs: shot list, media guidelines, content gaps, per-photo credits
*.md              66 Markdown files: 1 at the repo root (README.md), 48 in docs/, 17 in .agents/skills/ (8 SKILL.md + 9 references)
wrangler.jsonc    Cloudflare Workers static-assets config + custom domain
astro.config.mjs  Astro config (site URL, static output, CSP-safe assetsInlineLimit)
tsconfig.json     Strict TypeScript
vitest.config.ts  Vitest config
playwright.config.ts  Playwright config (baseURL 127.0.0.1:4321, software WebGL)
package.json      Dependencies and scripts
LICENSE           MIT
.env.example      SITE_URL template (no secrets)
.gitignore
```

Totals: 490 tracked files, 30,285 lines in `src/`, 62 built HTML pages, 27 MB `dist/`.

## Documentation index

| File | Topic |
|---|---|
47 topic docs live under `docs/` in six groups (`design`, `engineering`, `research`, `assets`, `reports`, `media`); `docs/README.md` indexes them.

### docs/design/ — visual language (10)

| File | Topic |
|---|---|
| [DESIGN-SYSTEM.md](docs/design/DESIGN-SYSTEM.md) | Tokens, type, components, motion, RTL/LTR rules |
| [V8-DESIGN-SYSTEM.md](docs/design/V8-DESIGN-SYSTEM.md) | V8 design system additions |
| [V9-DESIGN-SYSTEM.md](docs/design/V9-DESIGN-SYSTEM.md) | V9 token additions |
| [ART_DIRECTION.md](docs/design/ART_DIRECTION.md) | V2 art direction: photo-first hero, motifs, motion |
| [CREATIVE-DIRECTION.md](docs/design/CREATIVE-DIRECTION.md) | V4/V5 concept: "The Line, in Its Own Pictures" |
| [V9-CREATIVE-DIRECTION.md](docs/design/V9-CREATIVE-DIRECTION.md) | V9 art direction and concept |
| [DESIGN-DECISIONS.md](docs/design/DESIGN-DECISIONS.md) | V3 decisions: hero, archival dating, CSS grading |
| [MOTION-SPEC.md](docs/design/MOTION-SPEC.md) | V3 motion levels, timings, reduced-motion |
| [V9-MOTION-SYSTEM.md](docs/design/V9-MOTION-SYSTEM.md) | V9 motion levels and reduced-motion |
| [VISUAL_AUDIT.md](docs/design/VISUAL_AUDIT.md) | V1 inspection findings that drove the redesign |

### docs/engineering/ — how it is built (10)

| File | Topic |
|---|---|
| [DEPLOYMENT.md](docs/engineering/DEPLOYMENT.md) | Hosting, Cloudflare, wrangler, custom domain |
| [TESTING.md](docs/engineering/TESTING.md) | Commands, coverage, CI |
| [DATA-ARCHITECTURE.md](docs/engineering/DATA-ARCHITECTURE.md) | Data pipeline and source-of-truth rules |
| [PERFORMANCE-BUDGET.md](docs/engineering/PERFORMANCE-BUDGET.md) | Measured media payload and budgets |
| [AGENT-ECOSYSTEM.md](docs/engineering/AGENT-ECOSYSTEM.md) | Agent skill ecosystem overview |
| [V8-API-INTEGRATION.md](docs/engineering/V8-API-INTEGRATION.md) | V8 JSON API integration |
| [V8-3D-ARCHITECTURE.md](docs/engineering/V8-3D-ARCHITECTURE.md) | V8 3D scene architecture |
| [V9-3D-ARCHITECTURE.md](docs/engineering/V9-3D-ARCHITECTURE.md) | 3D scene: geometry, camera, train engine, fallback |
| [V8-SECTION-SPECS.md](docs/engineering/V8-SECTION-SPECS.md) | V8 per-section specs |
| [V9-SECTION-SPECS.md](docs/engineering/V9-SECTION-SPECS.md) | V9 per-section specifications |

### docs/research/ — sources and claims (6)

| File | Topic |
|---|---|
| [REFERENCE-RESEARCH.md](docs/research/REFERENCE-RESEARCH.md) | V4/V5 references and imagery sources |
| [RESEARCH-AND-ART-DIRECTION.md](docs/research/RESEARCH-AND-ART-DIRECTION.md) | Reference research and original direction |
| [V9-HISTORICAL-RESEARCH.md](docs/research/V9-HISTORICAL-RESEARCH.md) | Tabriz landmark research for the silhouette layer |
| [CONTENT-SOURCE.md](docs/research/CONTENT-SOURCE.md) | Every claim and its source; open owner items |
| [SEO-CONTENT-STRATEGY.md](docs/research/SEO-CONTENT-STRATEGY.md) | Audience, keyword map, page architecture, structured data |
| [REPOSITORY-DISCOVERY.md](docs/research/REPOSITORY-DISCOVERY.md) | Repo discovery notes |

### docs/assets/ — licences and provenance (5)

| File | Topic |
|---|---|
| [ASSET-CREDITS.md](docs/assets/ASSET-CREDITS.md) | Fonts, logo, screenshots, map attribution |
| [ASSET-LICENSES.md](docs/assets/ASSET-LICENSES.md) | CC BY-SA 4.0 obligations |
| [V9-ASSET-LICENSES.md](docs/assets/V9-ASSET-LICENSES.md) | V9 asset licences |
| [ASSET_SOURCES.md](docs/assets/ASSET_SOURCES.md) | Provenance and licence of every asset |
| [RESOURCE-REGISTER.md](docs/assets/RESOURCE-REGISTER.md) | V3 register of every media asset checked |

### docs/reports/ — build reports and QA (10)

| File | Topic |
|---|---|
| [V7-REPORT.md](docs/reports/V7-REPORT.md) | V7 build report |
| [V8-REPORT.md](docs/reports/V8-REPORT.md) | V8 build report |
| [V9-REPORT.md](docs/reports/V9-REPORT.md) | V9 build report |
| [V8-EDITORIAL-REPORT.md](docs/reports/V8-EDITORIAL-REPORT.md) | V8 editorial report |
| [V9-ACCESSIBILITY-REPORT.md](docs/reports/V9-ACCESSIBILITY-REPORT.md) | A11y audit |
| [V9-PERFORMANCE-REPORT.md](docs/reports/V9-PERFORMANCE-REPORT.md) | Payload and budget |
| [V9-RESPONSIVE-QA.md](docs/reports/V9-RESPONSIVE-QA.md) | Responsive QA notes |
| [V8-RELEASE-CHECKLIST.md](docs/reports/V8-RELEASE-CHECKLIST.md) | V8 pre-release checks |
| [V9-RELEASE-CHECKLIST.md](docs/reports/V9-RELEASE-CHECKLIST.md) | Pre-release checks |
| [PRODUCTION-LOG.md](docs/reports/PRODUCTION-LOG.md) | What was done in V4/V5, tools, checks |

### docs/media/ — photographs and media handling (6)

| File | Topic |
|---|---|
| [VISUAL-CONTENT-STRATEGY.md](docs/media/VISUAL-CONTENT-STRATEGY.md) | V3 visual content strategy |
| [SHOT-LIST.md](docs/media/SHOT-LIST.md) | V3 shot list |
| [PHOTO-CREDITS.md](docs/media/PHOTO-CREDITS.md) | Per-photo attribution record |
| [MEDIA-GUIDELINES.md](docs/media/MEDIA-GUIDELINES.md) | Media handling rules |
| [CONTENT-GAPS.md](docs/media/CONTENT-GAPS.md) | Known content gaps |
| [VISUAL-QA-REPORT.md](docs/media/VISUAL-QA-REPORT.md) | V3 visual QA |

## Agent skills (8)

Project-local skills in `.agents/skills/`, each with a `SKILL.md`:

| Skill | Purpose |
|---|---|
| `tabriz-metro-art-direction` | Art direction rules: photo-first, Tabriz motifs, colour, composition |
| `metro-threejs-scene` | 3D/WebGL rules: hero stays photo-first; 3D only when justified; isolation, fallback, dispose, labelling |
| `metro-interactive-3d` | Interactive 3D section rules: camera, lighting, materials, interaction |
| `motion-choreography` | Motion levels, timings, reduced-motion behaviour |
| `persian-rtl-design` | Persian typography, RTL layout, digit handling, bidirectional text |
| `tabriz-ornament-system` | Girih, brick-vault, and ornamental SVG patterns for the Tabriz visual language |
| `asset-license-audit` | Check every media asset's licence, attribution, and compliance |
| `visual-qa` | Visual QA procedure: screenshot, compare, report |

## Accuracy rules

- Times are timetable estimates, not live tracking. Train positions in the 3D scene are simulated from the published schedule and labelled as such in the UI.
- Station coordinates are from OpenStreetMap and are not field-verified; this is stated in the UI.
- The app and website are independent of the Tabriz Urban Railway Organization and Tabriz Municipality; this is stated in the footer, About and Privacy pages.
- No ratings, user counts, reviews, awards, fares or station facilities are invented.
- Photographs are archival (2012-2018), dated where shown and credited on the page.
- The Cafe Bazaar link stays hidden until the owner provides a verified public listing URL (`src/config/site.ts` -> `bazaarListingUrl: null`).
- The Cloudflare Web Analytics beacon is optional (automatic injection). The CSP allows only the script load; `connect-src 'self'` permits the report to this site's own `/cdn-cgi/rum` path. No cookie, no device id, no behavioural tracking.

## Licence and attribution

| Item | Licence |
|---|---|
| Website code and original artwork | MIT ([LICENSE](LICENSE)) |
| App logo, screenshots, Vazirmatn font | From the app repo; keep their own licences |
| Photographs in `public/media/photos/` | CC BY-SA 4.0 (see [docs/assets/ASSET-CREDITS.md](docs/assets/ASSET-CREDITS.md), [docs/assets/ASSET-LICENSES.md](docs/assets/ASSET-LICENSES.md)) |
| Manrope font | SIL OFL 1.1 (@fontsource-variable/manrope) |
| Station coordinates | (c) OpenStreetMap contributors, ODbL |
| Timetable data | From the published Line 1 poster; transcribed and validated |

## Profile package (`profile/`)

The `profile/` folder is a self-contained bilingual GitHub profile README package. It contains:

- `profile/README.md` — Persian/English profile page
- `profile/assets/` — generated graphics, real site screenshots, Android app screenshots, archival photos and brand logos
- `profile/ATTRIBUTION.md` — photo licence and provenance record
- `profile/src/` — SVG sources and `make-profile.mjs` generator

Copy the contents of `profile/` into the root of the `saliqeek/saliqeek` profile repository as its `README.md`. The image paths in `profile/README.md` are relative to that file, so keep `assets/` beside it.

## GitHub profile 3D stats

A 3D contribution globe on the GitHub profile page needs a separate repo: `saliqeek/saliqeek` (a profile README, same name as the username). The action is [`lowlighter/github-profile-3d-contributor`](https://github.com/lowlighter/github-profile-3d-contributor). It cannot be set up from this project repo.

Steps:

1. Create the repo `saliqeek/saliqeek` (empty, no README).
2. Add `.github/workflows/profile-3d.yml`:

```yaml
name: GitHub 3D Profile
on:
  schedule: [{ cron: "0 10 * * *" }]
  workflow_dispatch:
  push: { branches: ["main"] }
permissions: { contents: write }
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: lowlighter/github-profile-3d-contributor@v0.11.0
```

3. Push. The action runs daily at 10:00 UTC and renders a 3D globe of contributions by language into the profile README.

The default `secrets.GITHUB_TOKEN` with `contents: write` is enough. No extra token is needed.

## Repo settings to set manually on GitHub

These are GitHub UI settings (repo -> Settings -> General), not files in the repo:

| Field | Value |
|---|---|
| **About -> Website** | `https://metrotabriz.loc.cc` |
| **About -> Description** | `Static bilingual product website for the independent Tabriz Metro Android app (Line 1). Astro + Three.js, Cloudflare Workers, no backend.` |
| **Topics** | `tabriz` `metro` `iran` `astro` `threejs` `webgl` `persian` `rtl` `static-site` `cloudflare-workers` |
| **Default branch** | `main` |

The Website URL and Description cannot be set from the command line without a GitHub API token or the `gh` CLI. Set them in the repo's right sidebar -> About -> Edit.
