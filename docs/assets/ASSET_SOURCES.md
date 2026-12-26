# ASSET SOURCES — Tabriz Metro Website

This file records every visual asset used by the website and its origin / license status. It complements `docs/assets/ASSET-CREDITS.md`, `docs/assets/RESOURCE-REGISTER.md` and `docs/assets/ASSET-LICENSES.md`.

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

## 2b. Documentary photographs (V3, Wikimedia Commons, CC BY-SA 4.0)

Seven real photographs, verified on Commons on 2026-12-25. Derivatives only are stored in `public/media/photos/` (AVIF/WebP/JPEG, widths 640–1920; originals are not in Git). Full records: `docs/assets/RESOURCE-REGISTER.md`, `docs/assets/ASSET-LICENSES.md`, `docs/media/PHOTO-CREDITS.md`, `src/data/media-assets.json`, public `/credits/`.

| Id | Subject | Author | Captured | Source file | Used on |
| --- | --- | --- | --- | --- | --- |
| `tabriz-metro-khayam-2018` | Train leaving Khayam station | NicholasNCE | 2018-09-30 | `File:Tabriz_Metro_2018.jpg` | Home hero |
| `tabriz-metro-ostad-shahriar-bridge-2015` | Train on Line 1 viaduct | AmirAK | 2015-10-31 | `File:Tabriz_Metro_on_Bridge2.jpg` | Home photo essay |
| `tabriz-metro-ostad-shahriar-station-2015` | Ostad Shahriar platform | AmirAK | 2015-10-27 | `File:Shahriar_Metro_Station_of_Tabriz.jpg` | Home photo essay; Features/Stations heads |
| `tabriz-metro-interior-2015` | Carriage interior | AmirAK | 2015-10-25 | `File:Tabriz_Metro.jpg` | Home photo essay |
| `tabriz-metro-29-bahman-bridge-2015` | Viaduct toward 29 Bahman | AmirAK | 2015-10-25 | `File:Tabriz_Metro_2.jpg` | Schedule head |
| `tabriz-saat-tower-2014` | Saat Tower and square | Ehsanurmia | 2014-05-02 | `File:Sa'at_Tower.jpg` | Home city band; About head |
| `tabriz-blue-mosque-2012` | Blue Mosque portal | Neeku Shamekhi | 2012-03-23 | `File:TabrizBlueMosque.jpg` | Home city band |

Changes for all: resized, re-encoded, CSS crop/grade/scrim; derivatives stay CC BY-SA 4.0.

## 3. Original artwork authored in this repository

| Artwork | Where | Description | License |
| --- | --- | --- | --- |
| Hero route overlay: curving Line 1 route ribbon with station nodes, amber hub and small train marker over the real Khayam photograph | `src/components/home/Hero.astro` (inline SVG) + `src/styles/art.css`, `src/styles/media.css` | Authored vector overlay, `aria-hidden`. Decorative and schematic; not a documentary depiction of the real rolling stock. The V2 illustrated skyline/Saat Tower/lattice hero scene was removed in V3. | Project MIT |
| Photo essay and city band layout, photo frames, date pills, credits cards | `src/components/home/LineStory.astro`, `CityBand.astro`, `src/components/shared/Photo.astro`, `src/styles/media.css` | Layout and CSS only over the licensed photos. | Project MIT |
| Chapter thread motif | `src/components/shared/ChapterThread.astro` + `src/styles/art.css` | Route line with numbered station nodes separating major chapters. | Project MIT |
| Brand clock mark | `src/components/shared/Logo.astro` | Existing eight-pointed clock mark. | Project MIT |
| UI icons | `src/components/shared/Icon.astro` | Existing custom inline icon set. | Project MIT |
| Page-head route / architecture corner | `src/styles/art.css`, `PageHead` layout | CSS/SVG linework replacing generic ring decoration; inner pages may add a credited archival photo behind the head (V3). | Project MIT |
| Open Graph cover | `public/images/og-cover.png` | Existing generated cover. | Project MIT |

## 4. Explicitly NOT used

| Asset | Reason |
| --- | --- |
| `saliqeek/tabriz-metro` `docs/banner.webp` | Superseded store banner with inaccurate figures and "live position" wording. |
| Any stock photo of trains, stations or cities | Would imply authentic Tabriz Metro imagery that it is not. |
| Any AI-generated image of real stations/trains/screenshots | Not documentary, risk of malformed text/architecture. |
| External hot-linked images or fonts | Fragile and unclear licensing. |
| Any video of Tabriz Metro | None exists under a free licence on Wikimedia Commons (checked 2026-12-25); no stock or other-city footage substituted. |
| Source originals of the seven photos | Not committed; only web derivatives are stored. |

## 5. Data sources

- Line 1 station list, order and timetable data: synced from the Android app repository by `scripts/sync-data.mjs` (`src/data/line.ts`, `public/data/timetable.json`). See `docs/research/CONTENT-SOURCE.md` for provenance dates.
- Third-party data: OpenStreetMap copyright noted in footer (map tiles in app, not shipped on site).
