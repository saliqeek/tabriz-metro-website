# VISUAL QA REPORT — V3 (real media layer)

Date: 2026-12-25. Environment: Windows, Node 26, Astro 7 static build, Playwright Chrome channel 1440×900 default, local preview at `http://127.0.0.1:4321`.

This report lists only checks that were run. “Viewed” means a screenshot was opened and looked at; “measured” means a script read a value.

## Automated checks

| Check | Result |
|---|---|
| `npm run check` | 0 errors, 0 warnings, 16 hints (103 files) |
| `npm run build` | 60 pages built (was 58; +2 credits pages), Complete |
| `npm run test` (Vitest) | 23 / 23 passed |
| `npx playwright test` (Chrome, desktop + mobile projects) | 42 / 42 passed |
| Sitemap | `/credits/` and `/en/credits/` present with hreflang; 61 `<loc>` entries |
| Broken images (all pages, full scroll) | 0 real broken images; one `naturalWidth === 0` hit is the empty lightbox `<img>` placeholder, not a photo |
| Console errors / page errors | 0 on `/`, `/en/`, `/features/`, `/stations/`, `/schedule/`, `/about/`, `/credits/`, `/en/credits/`, `/download/` at all tested widths |

## Screenshot matrix (measured + sampled visually)

Widths tested: 360, 390, 430, 768, 1024, 1280, 1440, 1920.
Pages tested at every width: `/`, `/en/`, `/features/`, `/stations/`, `/schedule/`, `/about/`, `/credits/`, `/en/credits/`, `/download/`.

- 72 width × page combinations: **0 horizontal overflow**, 0 broken photos, 0 console errors.
- Visual samples viewed (screenshots at reduced JPEG):
  - Home 1440 (fa), 1920, 1440 (en): hero photo reads as a station; headline, sub and CTAs stay legible over the scrim; phone and live chip do not collide with the photo credit.
  - Home 1024 and 390, 430, 360: hero stacks — copy, then photo visual with chip and phone, then credit line; no overflow.
  - Home sections: “Line 1, up close” essay at 1440 and 390 (lead + two stacked, date pills, credits), “Tabriz, the city on this line” band at 1440, 768 and 390 (Saat 4:3 + arched mosque portrait + copy below on narrow widths).
  - `/features/` page head at 1440 and 390: station photo, scrim, title and credit readable, breadcrumb visible; `/credits/` at 1440 and 390 (fa) and `/en/credits/` at 1440 (en): cards and licence notes legible.
  - `/stations/`, `/schedule/`, `/about/` page heads at 1440: photo + title + credit present.

## Issues found and fixed during QA

1. Placeholder photo components used the original image dimensions for all photos, which would have produced wrong `sizes`/breakpoints for the portrait mosque and 1920-px-wide bridge photo → `Photo.astro` now takes real width/height and skips wider derivatives.
2. Photo essay and city band photos were initially wrapped in `.reveal`; if the observer had not fired, the photos could be hidden or dimmed → `reveal` removed from every photo in the city band and photo essay (content photos are always visible; no opacity animation on real media). `reveal` stays on the essay heading and footnote text only.
3. Credits intro needed a proper info box and the app repository link → `info-box` applied; explicit repository link added.
4. The repo link and licence link were missing from the credits text → added to `CreditsPage.astro`.
5. Page-head credits could be hidden by the photo layer → credit placed after the head in its own layer (`z-index: 2`).
6. `public/_headers` had no cache rule for `/media/*` → `Cache-Control: public, max-age=604800` added (matching `/images/*`).

## Observations (not defects, follow-ups noted in docs)

- The hero photo carries station signage and two passengers at a distance; no one is identifiable. It is fine for privacy but still labelled archival.
- Hero LCP candidate is the AVIF hero photo (58 KB at 1440) plus preload hint in `BaseLayout.astro` for the home page only.
- On `/en/` the gallery loads a larger screenshot set than the Persian home (pre-existing). Documented in `PERFORMANCE-BUDGET.md`.
- In the 390 full-page capture, the sticky mobile header appears mid-tile because the screenshot tool captures the fixed bar at its scroll position; the live page is unaffected.
- Reduced-motion: the e2e test “reduced motion keeps content visible” passed; CSS blocks in `art.css` and `media.css` stop route, train, hub and photo hover motion.

## Not done / limits of this QA

- No visual review on Safari, Firefox mobile, or real devices; only desktop Chrome via Playwright.
- No Lighthouse/WebPageTest run; performance numbers are local transfer sizes, not field data or a lab score.
- Dark theme was not screenshot-reviewed for the new photo sections (they use fixed petrol scrims independent of theme); the e2e theme-toggle test passed.
- Real network latency and Cloudflare caching behaviour were not measured.
