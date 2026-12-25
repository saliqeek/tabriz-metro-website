# ASSET SOURCES — Tabriz Metro Website

This file records every visual asset used by the website and its origin / license status. It complements `ASSET-CREDITS.md`.

## 1. Application screenshots (authentic)

| Asset | Location | Origin | Notes |
| --- | --- | --- | --- |
| Real app screens, light/dark | `public/images/screenshots/{fa,en}-{light,dark}-{home,next-train,timetable,line-map,trip-planner,reminders,search,settings,...}.webp` (32 files) | Generated from the Android app repository `saliqeek/tabriz-metro` (`docs/screenshots`, `docs/store-files`); synced by `scripts/sync-data.mjs` | Real product UI, used without altering functionality. Not AI-generated. |
| App logo variants | `public/images/brand/logo-navy-1024.png`, `logo-196.png`, etc. | Android app brand assets | App icon / wordmark source. |

## 2. Fonts

| Font | Location | License |
| --- | --- | --- |
| Vazirmatn (Regular, Medium, SemiBold, Bold, ExtraBold TTF) | `public/fonts/vazirmatn/` | SIL Open Font License 1.1 (`public/fonts/vazirmatn/OFL.txt`) |
| Manrope Variable (WOFF2) | `public/fonts/manrope/` | SIL Open Font License 1.1 (via `@fontsource-variable/manrope`) |

## 3. Original artwork authored in this repository

| Artwork | Where | Description | License |
| --- | --- | --- | --- |
| Hero cinematic scene: Saat Tower silhouette, Blue Mosque–inspired eight-point star lattice, perspective floor, curving Line 1 route ribbon, brand-drawn train car | `src/components/home/Hero.astro` (inline SVG) + `src/styles/art.css` | Authored vector interpretation. Decorative and stylised; not a documentary depiction of any building, station or rolling stock. | Project MIT |
| Chapter thread motif | `src/components/shared/ChapterThread.astro` + `src/styles/art.css` | Route line with numbered station nodes separating major chapters. | Project MIT |
| Brand clock mark | `src/components/shared/Logo.astro` | Existing eight-pointed clock mark. | Project MIT |
| UI icons | `src/components/shared/Icon.astro` | Existing custom inline icon set. | Project MIT |
| Page-head route / architecture corner | `src/styles/art.css`, `PageHead` layout | CSS/SVG linework replacing generic ring decoration. | Project MIT |
| Open Graph cover | `public/images/og-cover.png` | Existing generated cover. | Project MIT |

## 4. Explicitly NOT used

| Asset | Reason |
| --- | --- |
| `saliqeek/tabriz-metro` `docs/banner.webp` | Superseded store banner with inaccurate figures and "live position" wording. |
| Any stock photo of trains, stations or cities | Would imply authentic Tabriz Metro imagery that it is not. |
| Any AI-generated image of real stations/trains/screenshots | Not documentary, risk of malformed text/architecture. |
| External hot-linked images or fonts | Fragile and unclear licensing. |

## 5. Data sources

- Line 1 station list, order and timetable data: synced from the Android app repository by `scripts/sync-data.mjs` (`src/data/line.ts`, `public/data/timetable.json`). See `CONTENT-SOURCE.md` for provenance dates.
- Third-party data: OpenStreetMap copyright noted in footer (map tiles in app, not shipped on site).
