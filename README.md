<p align="center">
<img src="profile/assets/brand/logo-app.png" alt="Tabriz Metro logo" width="160">
</p>
<p align="center">
<b>Tabriz Metro Line 1 — bilingual, static, 3D.</b><br>
A fully static Astro website with a Three.js scene, real timetable data, and a JSON API. 62 pages, zero JavaScript frameworks, zero tracking.
</p>
<p align="center">
<a href="https://github.com/saliqeek/tabriz-metro-website/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/saliqeek/tabriz-metro-website/actions/workflows/ci.yml/badge.svg"></a>
<a href="https://github.com/saliqeek/tabriz-metro-website/actions/workflows/deploy.yml"><img alt="Deploy" src="https://github.com/saliqeek/tabriz-metro-website/actions/workflows/deploy.yml/badge.svg"></a>
<img alt="Astro 7.5" src="https://img.shields.io/badge/Astro-7.5-BC52EE?logo=astro&logoColor=white">
<img alt="Three.js 0.188" src="https://img.shields.io/badge/Three.js-0.188-000000?logo=threedotjs&logoColor=white">
<img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white">
<img alt="Pages" src="https://img.shields.io/badge/Pages-62-4CAF50">
<img alt="Tests" src="https://img.shields.io/badge/Tests-28%20passing-4CAF50">
<img alt="RTL" src="https://img.shields.io/badge/RTL-Persian-F2B544">
</p>
<p align="center">
<a href="https://metrotabriz.loc.cc"><b>Open the website</b></a> · <a href="https://github.com/saliqeek/tabriz-metro">Android app</a> · <a href="https://ir-dev.ir/">Developer</a>
</p>
<p align="center">
<img src="profile/assets/graphics/banner.jpg" alt="Tabriz Metro Line 1 banner" width="100%">
</p>

---

## About

**Tabriz Metro Line 1** is an independent, open-source, bilingual website for Line 1 of the Tabriz urban railway. It gives passengers a real timetable engine, a route planner, a station guide and an interactive 3D view of the 18-station line — built as 62 static pages with no backend and no tracking.

| | |
| --- | --- |
| **Website** | [metrotabriz.loc.cc](https://metrotabriz.loc.cc) |
| **Android app** | [saliqeek/tabriz-metro](https://github.com/saliqeek/tabriz-metro) |
| **Source code** | [saliqeek/tabriz-metro-website](https://github.com/saliqeek/tabriz-metro-website) |
| **Developer** | [Salar Havizari — Iran Developer](https://ir-dev.ir/) |
| **Stack** | Astro 7.5, Three.js 0.188, TypeScript (strict), Cloudflare Workers |
| **Licence** | MIT for code, CC BY-SA 4.0 for archival photos |

Independent project. Not affiliated with, or endorsed by, the Tabriz Urban Railway Organization or Tabriz Municipality.

## Why Tabriz Metro

Tabriz Metro is a bilingual (Persian RTL / English LTR) static website for Line 1 of the Tabriz urban railway. It is built to be fast, accessible, and honest about what it shows — no live tracking, no invented data, no user accounts.

- **Fully static, zero backend.** Astro generates 62 pages at build time. No server code, no database, no user tracking.
- **Real data, clearly sourced.** Timetable, station names and service hours come from the published Line 1 schedule. Coordinates are from OpenStreetMap.
- **Interactive 3D without the weight.** A Three.js WebGL 2 scene shows the full line with animated trains, fallback to a station list when WebGL is unavailable.

## Highlights

| | |
| --- | --- |
| **3D Line 1 scene** | Two tracks, platforms, station gantries, tunnel portals, brick-vault backdrop and girih ground pattern. Trains move on a simulated schedule. Camera auto-fits the full line. |
| **Route planner** | Dijkstra shortest-path with a glowing gold tube on the 3D scene. Works in both the 3D view and a plain list fallback. |
| **Real timetable engine** | Weekday and holiday schedules, headway, first/last departure, trip counts. Next-departure calculation in pure TypeScript. |
| **Bilingual by design** | Persian RTL is the default. English under `/en/`. Full i18n layer with typed shared keys. |
| **Static JSON API** | 10 endpoints under `/api/v1/` with an OpenAPI 3.1 spec. Pre-rendered at build time. |
| **Security headers** | CSP, `nosniff`, `frame-ancestors: none`, restricted `Permissions-Policy`. |
| **Light and dark themes** | System-preference based, no tracking, no cookie. |
| **Accessibility** | `prefers-reduced-motion` support, semantic HTML, alt text on every image. |

## Screenshots

### Website

<p align="center">
<img src="profile/assets/site/site-hero.jpg" width="100%" alt="Tabriz Metro website home page">
</p>
<p align="center">
<img src="profile/assets/site/scene-3d.jpg" width="49%" alt="Three.js 3D scene of Line 1">
<img src="profile/assets/site/trains-card.jpg" width="49%" alt="3-car train card from the 3D scene">
</p>

### Android app

<p align="center">
<img src="profile/assets/screenshots/fa-light-home.jpg" width="19%" alt="Home, Persian light">
<img src="profile/assets/screenshots/fa-light-map.jpg" width="19%" alt="Line map, Persian light">
<img src="profile/assets/screenshots/fa-light-timetable.jpg" width="19%" alt="Timetable, Persian light">
<img src="profile/assets/screenshots/fa-light-trip.jpg" width="19%" alt="Trip planner, Persian light">
<img src="profile/assets/screenshots/fa-light-stations.jpg" width="19%" alt="Stations, Persian light">
</p>
<p align="center">
<img src="profile/assets/screenshots/fa-dark-home.jpg" width="19%" alt="Home, Persian dark">
<img src="profile/assets/screenshots/fa-dark-map.jpg" width="19%" alt="Line map, Persian dark">
<img src="profile/assets/screenshots/fa-dark-timetable.jpg" width="19%" alt="Timetable, Persian dark">
<img src="profile/assets/screenshots/fa-dark-trip.jpg" width="19%" alt="Trip planner, Persian dark">
<img src="profile/assets/screenshots/fa-dark-stations.jpg" width="19%" alt="Stations, Persian dark">
</p>

## Line 1

<p align="center">
<img src="profile/assets/graphics/line1.png" alt="Line 1 schematic with 18 bilingual station names" width="100%">
</p>

| # | Station | English | Hub |
|---:|---|---|---|
| 1 | ائل گؤلی | Eyl Goli | |
| 2 | سهند | Sahand | |
| 3 | امام رضا (ع) | Emam Reza | |
| 4 | خیام | Khayyam | |
| 5 | ۲۹ بهمن | 29 Bahman | |
| 6 | استاد شهریار | Ostad Shahriar | |
| 7 | دانشگاه | Daneshgah (University) | |
| 8 | آبرسان | Abrasan | |
| 9 | سالار ملی (قطب) | Salar Melli (Qotb) | ● |
| 10 | شهید بهشتی (ره) | Shahid Beheshti | |
| 11 | میدان ساعت | Meydan-e Sa'at | |
| 12 | میدان کهن | Meydan-e Kohan | |
| 13 | قونقا | Qonqa | |
| 14 | گازران | Gazran | |
| 15 | لاله | Laleh | |
| 16 | امام حسین (ع) | Emam Hossein | |
| 17 | شهید باکری | Shahid Bakri | |
| 18 | نور | Noor | |

| Service | Headway | Trips to Noor | Trips to Eyl Goli | Time span |
|---|---:|---:|---:|---|
| Weekdays (Sat–Thu) | 15 min | 60 | 61 | 05:55–21:15 |
| Friday & holidays | 16 min | 49 | 50 | 07:30–20:44 |

## Getting started

```bash
git clone https://github.com/saliqeek/tabriz-metro-website.git
cd tabriz-metro-website
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server (`http://127.0.0.1:4321`) |
| `npm run build` | Build all 62 static pages |
| `npm run test` | Unit tests (Vitest, 28 tests) |
| `npm run check` | TypeScript check (astro check, 147 files) |
| `npm run preview` | Preview the production build |
| `npm run test:e2e` | Browser tests (Playwright) |
| `npm run sync:data` | Re-copy data from the Android repo |

### Hosting

| Item | Value |
|---|---|
| Host | Cloudflare Workers static assets (free plan) |
| Domain | `metrotabriz.loc.cc` |
| Deploy | push to `main` → `deploy.yml` → check + test + build → `wrangler deploy` |
| CI | `ci.yml`: check + test + build + Playwright e2e on every push and PR |

## Project structure

```
src/components/     Astro components: V9, 3D network, stations, timetable
src/scripts/        16 client scripts: 3D controller, Three.js scene
src/utils/          7 pure modules: timetable, trains, routing, i18n
src/i18n/fa/        Persian content layer
src/i18n/en/        English content layer
src/data/           Timetable, station geo, holidays, media manifest
src/styles/         12 stylesheets
public/api/v1/      Static JSON endpoints + OpenAPI 3.1
docs/               Design, engineering, research, QA documentation
profile/            GitHub profile package
```

## JSON API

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
| `trip-demo.ts` | Trip planner (origin → destination, from timetable) |
| `stations-explorer.ts` | Station list filter |
| `gallery.ts` | Photo gallery |
| `archive-rail.ts` | Line archive photo rail |

### Utilities (7)

| File | Role |
|---|---|
| `src/utils/timetable.ts` | Timetable engine ported from the Android app domain layer: `toMinutes`, `minutesOfDay`, `departureMinutes`, `nextDepartureMinute`, `upcomingDepartures`, `serviceEnded`, `fromMinutes`, `validateTimetable`. Types: `DirectionId`, `ScheduleType`, `Timetable`, `Station`. |
| `src/utils/trains.ts` | Train-position engine. |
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

- `src/i18n/fa/` — 7 files: `common.ts`, `home.ts`, `pages.ts`, `showcase.ts`, `guide.ts`, `media.ts`, `v9.ts`
- `src/i18n/en/` — same 7 file names, typed against the Persian shape (compile error if a key is missing)
- `src/i18n/index.ts` — `getContent(lang)`, `num(value, lang)` (Persian or Latin digits)

All user-facing text is in the i18n layer. No hardcoded strings in components.

## Security headers

`public/_headers` (Cloudflare applies to every response):

```
Content-Security-Policy: default-src 'self'; script-src 'self' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), camera=(), microphone=()
X-Frame-Options: DENY
```

- `script-src 'self'` + `static.cloudflareinsights.com`: no `'unsafe-inline'` for scripts. Only the optional Cloudflare Web Analytics beacon is allowed as an external script.
- `connect-src 'self'` only: under automatic injection the beacon reports to this site's own `/cdn-cgi/rum` path.
- `style-src 'unsafe-inline'`: kept because Astro inlines critical CSS.
- `assetsInlineLimit` in `astro.config.mjs` returns `false` for `.js`/`.mjs`, so Astro never inlines script chunks into HTML.
- Two former `onsubmit="return false"` inline handlers were replaced by `preventDefault` guards in their client scripts.

## Testing

| Layer | Tool | Count | Command |
|---|---|---|---|
| Unit | Vitest 5.1 | 28 tests, 3 files | `npm run test` |
| E2E | Playwright 1.66 | 4 specs, 640 lines | `npm run test:e2e` |
| Type | astro check (TS 5.9) | 147 files, 0 errors | `npm run check` |
| Build | astro build | 62 pages | `npm run build` |

Unit tests cover: Persian normalisation (4), route planner (5), timetable engine (19). E2E specs cover: site-wide (320 lines), V7 3D scene (154), V8 (101), V9 (65). CI runs all four on every push and PR.

## Documentation

47 topic docs live under `docs/` in six groups; [`docs/README.md`](docs/README.md) indexes them.

| Group | Docs | Content |
|---|---:|---|
| [`docs/design/`](docs/design/) | 10 | Design system, art direction, creative direction, motion, visual audit |
| [`docs/engineering/`](docs/engineering/) | 10 | Deployment, testing, data architecture, performance, API, 3D, section specs |
| [`docs/research/`](docs/research/) | 6 | References, content sources, SEO, historical research, repo discovery |
| [`docs/assets/`](docs/assets/) | 5 | Licences, credits, provenance, asset sources, resource register |
| [`docs/reports/`](docs/reports/) | 10 | V7/V8/V9 build reports, accessibility, performance, QA, release checklists |
| [`docs/media/`](docs/media/) | 6 | Shot list, media guidelines, content gaps, per-photo credits, visual QA |

## Agent skills (8)

Project-local skills in `.agents/skills/`, each with a `SKILL.md`:

| Skill | Purpose |
|---|---|
| `tabriz-metro-art-direction` | Art direction rules: photo-first, Tabriz motifs, colour, composition |
| `metro-threejs-scene` | 3D/WebGL rules: hero stays photo-first; isolation, fallback, dispose, labelling |
| `metro-interactive-3d` | Interactive 3D section rules: camera, lighting, materials, interaction |
| `motion-choreography` | Motion levels, timings, reduced-motion behaviour |
| `persian-rtl-design` | Persian typography, RTL layout, digit handling, bidirectional text |
| `tabriz-ornament-system` | Girih, brick-vault, and ornamental SVG patterns |
| `asset-license-audit` | Check every media asset's licence, attribution, and compliance |
| `visual-qa` | Visual QA procedure: screenshot, compare, report |

## Accuracy rules

- Times are timetable estimates, not live tracking. Train positions in the 3D scene are simulated from the published schedule and labelled as such in the UI.
- Station coordinates are from OpenStreetMap and are not field-verified; this is stated in the UI.
- The app and website are independent of the Tabriz Urban Railway Organization and Tabriz Municipality; this is stated in the footer, About and Privacy pages.
- No ratings, user counts, reviews, awards, fares or station facilities are invented.
- Photographs are archival (2012–2018), dated where shown and credited on the page.
- The Cafe Bazaar link stays hidden until the owner provides a verified public listing URL (`src/config/site.ts` → `bazaarListingUrl: null`).
- The Cloudflare Web Analytics beacon is optional. No cookie, no device id, no behavioural tracking.

## Profile package (`profile/`)

The `profile/` folder is a self-contained bilingual GitHub profile README package:

- `profile/README.md` — Persian/English profile page
- `profile/assets/` — generated graphics, real site screenshots, Android app screenshots, archival photos, brand logos
- `profile/ATTRIBUTION.md` — photo licence and provenance record
- `profile/src/` — SVG sources and `make-profile.mjs` generator

Copy the contents of `profile/` into the root of the `saliqeek/saliqeek` profile repository as its `README.md`. Image paths in `profile/README.md` are relative to that file, so keep `assets/` beside it.

## GitHub profile 3D stats

A 3D contribution globe on the GitHub profile page needs a separate repo: `saliqeek/saliqeek`. The action is [`lowlighter/github-profile-3d-contributor`](https://github.com/lowlighter/github-profile-3d-contributor). It cannot be set up from this project repo.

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

The default `secrets.GITHUB_TOKEN` with `contents: write` is enough.

## Tech

Astro 7.5 · Three.js 0.188 · TypeScript (strict) · Vitest · Playwright · Wrangler (Cloudflare Workers). Fonts: Vazirmatn and Manrope under SIL OFL 1.1.

## Licence and attribution

| Item | Licence |
|---|---|
| Website code and original artwork | MIT ([LICENSE](LICENSE)) |
| App logo, screenshots, Vazirmatn font | From the app repo; keep their own licences |
| Photographs in `public/media/photos/` | CC BY-SA 4.0 (see [docs/assets/ASSET-CREDITS.md](docs/assets/ASSET-CREDITS.md), [docs/assets/ASSET-LICENSES.md](docs/assets/ASSET-LICENSES.md)) |
| Manrope font | SIL OFL 1.1 (@fontsource-variable/manrope) |
| Station coordinates | © OpenStreetMap contributors, ODbL |
| Timetable data | From the published Line 1 poster; transcribed and validated |

## Credits

Designed and developed by **[Salar Havizari (Iran Developer)](https://ir-dev.ir/)**.

© 2026 Salar Havizari (Iran Developer). Website code and original artwork are MIT licensed. The app logo, screenshots and Vazirmatn font come from the [`tabriz-metro`](https://github.com/saliqeek/tabriz-metro) app repo and keep their own rights. Archival photographs are CC BY-SA 4.0 by their authors — NicholasNCE, AmirAK, Ehsanurmia and Neeku Shamekhi, via Wikimedia Commons (see [profile/ATTRIBUTION.md](profile/ATTRIBUTION.md)). Station coordinates © OpenStreetMap contributors, ODbL.

Independent project. Not affiliated with, or endorsed by, the Tabriz Urban Railway Organization or Tabriz Municipality.

---

## GitHub About settings

Paste these into the repo's right sidebar → **About** → **Edit**:

| Field | Value |
|---|---|
| **Description** | `Static bilingual website for the independent Tabriz Metro Android app (Line 1). Astro + Three.js, Cloudflare Workers, no backend.` |
| **Website** | `https://metrotabriz.loc.cc` |
| **Topics** | `tabriz` `metro` `iran` `astro` `threejs` `webgl` `persian` `rtl` `static-site` `cloudflare-workers` |
