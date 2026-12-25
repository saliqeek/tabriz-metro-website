# Tabriz Metro — Product Website

Static, bilingual (Persian default, RTL · English, LTR) product website for the independent **Tabriz Metro** Android app for Tabriz Metro Line 1.

- Persian: `/`
- English: `/en/`
- Stack: Astro (static output), strict TypeScript, plain CSS with tokens, small vanilla-TS islands. No UI framework, no backend, no database, no analytics, no paid service.
- Built from the app repository `saliqeek/tabriz-metro` at commit `853915338642df875191cad9f1da04a42ce74147` (app version `1.1.4+7`).

## Quick start

```bash
npm ci
npm run dev        # http://localhost:4321
npm run check      # type check
npm run test       # unit tests
npm run build      # static site in dist/
npm run preview    # serve dist/
npm run test:e2e   # browser tests (uses local Chrome)
```

Node 22+ is recommended (tested on Node 26).

## Pages

| Page | Persian | English |
|---|---|---|
| Home | `/` | `/en/` |
| Features | `/features/` | `/en/features/` |
| Stations | `/stations/` | `/en/stations/` |
| Station detail (18) | `/stations/<id>/` | `/en/stations/<id>/` |
| Schedule + timetable demo + trip planner | `/schedule/` | `/en/schedule/` |
| How to use | `/how-it-works/` | `/en/how-it-works/` |
| Privacy | `/privacy/` | `/en/privacy/` |
| FAQ | `/faq/` | `/en/faq/` |
| About | `/about/` | `/en/about/` |
| Support | `/support/` | `/en/support/` |
| Download | `/download/` | `/en/download/` |
| 404 | `/404.html` | `/en/404/` |

## Project structure

```text
src/
  components/   layout, shared, home (hero, stats, statement, station clock, theme compare, search demo), features, stations, timetable, gallery, faq, pages
  config/       site.ts — single source for links and owner-verification items
  data/         timetable, station geo JSON snapshot + source-manifest.json; line.ts loader
  i18n/         fa/ and en/ copy (central, typed against Persian shape; includes showcase copy)
  layouts/      BaseLayout.astro (head, SEO, header, footer, theme init)
  pages/        thin route files + sitemap.xml endpoint
  scripts/      client TypeScript islands (ui, hero, station-dial, theme-compare, search-demo, line explorer, demos, stations, gallery)
  styles/       tokens.css (from the app's design tokens), global.css, showcase.css (showcase layer)
  utils/        timetable.ts and persian.ts (ported from the app domain layer), routes.ts
public/
  data/         timetable.json, stations.json (fetched by browser demos)
  fonts/        Vazirmatn (from app repo) + Manrope (Latin)
  images/       screenshots, brand logo, og-cover.png
  scripts/      theme-init.js
  _headers      CSP and security headers
scripts/        sync-data.mjs, make-og.mjs
tests/unit/     Vitest
tests/e2e/      Playwright
```

## Updating data from the Android repo

The Android app is the source of truth. The website keeps a reviewed snapshot:

```bash
git clone https://github.com/saliqeek/tabriz-metro.git .android-repo
ANDROID_REPO=.android-repo npm run sync:data
```

This copies the timetable, station coordinates, holidays, closures, screenshots, logo and Vazirmatn files, and writes `src/data/source-manifest.json` with the source commit and app version. Review the diff before committing. Station names, order and timetable values are never rewritten by the site.

## Documentation

- [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) — tokens, type, components, motion, RTL/LTR rules
- [ART_DIRECTION.md](ART_DIRECTION.md) — V2 art direction: "one continuous route", Tabriz motifs, hero scene, imagery and motion rules
- [VISUAL_AUDIT.md](VISUAL_AUDIT.md) — findings from the V1 inspection that drove the redesign
- [ASSET_SOURCES.md](ASSET_SOURCES.md) — provenance and license of every screenshot, font and authored artwork
- `.agents/skills/*/SKILL.md` — six project-local agent skills: art direction, metro scene/3D rules, motion choreography, Persian/RTL, asset license audit, visual QA
- [RESEARCH-AND-ART-DIRECTION.md](RESEARCH-AND-ART-DIRECTION.md) — reference research and original direction
- [CONTENT-SOURCE.md](CONTENT-SOURCE.md) — every claim and its source; open owner items
- [ASSET-CREDITS.md](ASSET-CREDITS.md) — fonts, logo, screenshots, map attribution
- [TESTING.md](TESTING.md) — commands and coverage
- [DEPLOYMENT.md](DEPLOYMENT.md) — GitHub and free Cloudflare static hosting

## Home page showcase

The home page is built as a staged experience, all original CSS/SVG and real app screenshots:

- Cinematic hero with 3D-tilted phone, animated rail scene, floating chips and a next-train chip computed from the published timetable.
- Six data-backed statistics with count-up, a brand statement band with station marquees.
- The 18-station clock: an interactive dial where each tick is a real station and the hub links to its page.
- Light/dark comparison slider driven by a native range input.
- Persian-tolerant station search demo (same normalisation as the app).
- Existing route explorer, timetable demo, trip planner, gallery, FAQ and CTA bands sit between them.

All motion is decorative and disabled under `prefers-reduced-motion`; no live tracking or location data is shown.

## Accuracy rules used on the site

- Times are timetable estimates, not live tracking. The train marker on the route explorer is labelled as illustrative.
- Station coordinates are from OpenStreetMap and are not field-verified; this is stated in the UI.
- The app and website are independent of the Tabriz Urban Railway Organization and Tabriz Municipality; this is stated in the footer, About and Privacy pages.
- No ratings, user counts, reviews, awards, fares or station facilities are invented.
- The Cafe Bazaar link stays hidden until the owner provides a verified public listing URL (`src/config/site.ts`).

## Licence

Website code: MIT (see `LICENSE`). The app logo, screenshots and Vazirmatn font come from the app repository and keep their own licences (see `ASSET-CREDITS.md`).
