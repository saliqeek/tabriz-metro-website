# PERFORMANCE BUDGET — V3

Measured locally against the built `dist/` served on `http://127.0.0.1:4321` with Playwright (Chrome, DPR 1, network idle, full scroll so lazy images load, size from response bodies). These are observations of this build, not synthetic lab scores.

## Media payload on disk

`public/media/photos/` holds 81 files, **9.42 MB** total (reported as 9.7 MB by `du`).

| Asset | Widths | 640 | 960 | 1440 | 1920 | Total |
|---|---|---|---|---|---|---|
| khayam-2018 (hero) | 4 | 72 KB | 135 KB | 266 KB | 497 KB | 970 KB |
| ostad-shahriar-bridge-2015 | 4 | 86 KB | 193 KB | 425 KB | 705 KB | 1409 KB |
| ostad-shahriar-station-2015 | 4 | 111 KB | 241 KB | 576 KB | 1095 KB | 2024 KB |
| interior-2015 | 4 | 80 KB | 161 KB | 330 KB | 556 KB | 1128 KB |
| 29-bahman-bridge-2015 | 4 | 155 KB | 331 KB | 633 KB | 1024 KB | 2143 KB |
| saat-tower-2014 | 4 | 96 KB | 191 KB | 382 KB | 629 KB | 1297 KB |
| blue-mosque-2012 | 2 | 222 KB | 457 KB | — | — | 679 KB |

Per-file totals include AVIF + WebP + JPEG. AVIF single files are small: hero 1440 = 58 KB, 1920 = 106 KB, 640 = 16 KB.

## Measured page transfer (full scroll, one language home)

| Page | Total | HTML | CSS | JS | Fonts | Images | Other (data, scripts) | Requests |
|---|---|---|---|---|---|---|---|---|
| `/` 1440×900 | 1560 KB | 143 KB | 96 KB | 15 KB | 384 KB | 818 KB | 104 KB | 32 |
| `/en/` 1440×900 | 1892 KB | 130 KB | 96 KB | 15 KB | 624 KB | 923 KB | 104 KB | 36 |
| `/` 390×844 | 1574 KB | 143 KB | 96 KB | 15 KB | 384 KB | 832 KB | 104 KB | 34 |

Other pages carry only one page-head photo. Second-language screenshots (`en-*`) add weight on `/en/` because the gallery/showcase shows them; this predates V3. Build: `dist/` 17 MB, 60 HTML pages.

## Budgets and how the build meets them

| Budget | Target | Status |
|---|---|---|
| No new runtime dependency for media | 0 KB JS added | Met — photo `<picture>` is static HTML; `sharp` is build-time only |
| Hero LCP image, mobile | ≤ 60 KB suggestion | Met — 16 KB AVIF at 640, or 30 KB at 960 for DPR 2 |
| Hero LCP image, desktop | ≤ 150 KB | Met — 58 KB AVIF at 1440; 106 KB at 1920 |
| Every photo in modern format with fallback | `<picture>` AVIF → WebP → JPEG | Met — `Photo.astro`, `PageHead`, hero |
| Below-fold photos lazy | `loading="lazy"` | Met — only hero photo and page-head banners are eager |
| Layout stability | width/height set, aspect-ratio reserved | Met — no CLS from images expected; verify manually if changed |
| Long-lived caching | fingerprinted/hashed assets immutable | Partial — `/_astro/*` and `/fonts/*` are immutable; `/media/*` uses `max-age=604800` like `/images/*`, because file names are not content-hashed |
| No image hotlinks | self-hosted only | Met |
| Total media directory | keep under ~12 MB | Met currently at 9.42 MB |

## Opportunities if the budget tightens

1. Re-encode `*-1920.jpg` harder or drop 1920 JPEG (keep 1440 JPEG fallback).
2. Content-hash `/media` paths or rely on Cloudflare cache rules for `immutable`.
3. Convert the Blue Mosque portrait from 640/960 only to 480/800 if the mobile band grows.
4. Preload only the hero image (already done, AVIF srcset, `imagesizes="100vw"` in `BaseLayout.astro` for `page === 'home'`).
