---
name: visual-qa
description: How to verify visual and functional quality of the Tabriz Metro website after changes (V3: photo matrix, broken images, credits).
---

# Visual QA (V3)

1. `npm run check` → 0 errors. `npm run test` → 23 vitest. `npm run build` → **60 pages** (58 before credits). Preview on `127.0.0.1:4321` (never 0.0.0.0), serving the built `dist/`.
2. Playwright scripts (Chrome channel; `playwright` + `sharp` are local via e2e deps): viewport widths **360, 390, 430, 768, 1024, 1280, 1440, 1920** on `/`, `/en/`, `/features/`, `/stations/`, `/schedule/`, `/about/`, `/credits/`, `/en/credits/`, `/download/`. Scroll the full page first (lazy photos and reveal).
   - assert `scrollWidth - clientWidth === 0`, 0 console/page errors, HTTP 200.
   - assert no image with `complete && naturalWidth === 0`, except the empty lightbox placeholder inside `.lightbox__stage`.
3. `npx playwright test` → 42 tests (desktop + mobile). Hooks that must keep passing: `data-hero*`, `data-hero-live/time/min/label`, `data-timetable-demo`, `data-trip-demo`, `data-station-dial`, `data-line-explorer`, `data-theme-compare`, `data-search-demo`, `data-gallery`, lightbox.
4. Look at the screenshots (downscale to ≤780 px JPEG before viewing): hero at 1440/1920/1024/430/390/360, the photo essay (`LineStory`) at 1440/390, the city band at 1440/768/390, a page head at 1440 and 390, `/credits/` and `/en/credits/`. Check: legible copy on scrims, dated captions visible, credit lines LTR-isolated and not clipped, subject still recognisable after crop, no `.reveal` dimming on photos.
5. Trim temp scripts/screenshots from the repo (screenshots go to the system temp dir). Commit only when requested.

See `references/qa-matrix.md` for the scripts' shape and the latest recorded results (`docs/media/VISUAL-QA-REPORT.md`).
