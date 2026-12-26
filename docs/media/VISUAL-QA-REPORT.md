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
- On `/en/` the gallery loads a larger screenshot set than the Persian home (pre-existing). Documented in `docs/engineering/PERFORMANCE-BUDGET.md`.
- In the 390 full-page capture, the sticky mobile header appears mid-tile because the screenshot tool captures the fixed bar at its scroll position; the live page is unaffected.
- Reduced-motion: the e2e test “reduced motion keeps content visible” passed; CSS blocks in `art.css` and `media.css` stop route, train, hub and photo hover motion.

## Not done / limits of this QA

- No visual review on Safari, Firefox mobile, or real devices; only desktop Chrome via Playwright.
- No Lighthouse/WebPageTest run; performance numbers are local transfer sizes, not field data or a lab score.
- Dark theme was not screenshot-reviewed for the new photo sections (they use fixed petrol scrims independent of theme); the e2e theme-toggle test passed.
- Real network latency and Cloudflare caching behaviour were not measured.

---

# V6 Visual QA — ornament system, route steps, WOFF2 (26 December 2026)

Method: production build served by `astro preview` on `127.0.0.1:4321`; Playwright 1.66 with installed Chrome; screenshots captured as JPEG and inspected by eye (up to four per batch). The temporary script and the screenshots were kept in the system temp folder and deleted after the review. `prefers-reduced-motion: reduce` was checked with a dedicated context.

## Viewports checked

360×800, 390×844, 768×1024, 1024×768, 1440×900, 1920×1080 on `/`, `/en/`, `/guide/`, `/en/guide/`, `/stations/khayyam/`, `/faq/`: **36 page/width combinations, 0 horizontal overflow** (`scrollWidth <= clientWidth`).

## Screens inspected

| Screen (temp files, removed) | Viewport / theme | Result |
|---|---|---|
| `fa-home-hero-1440`, `fa-home-hero-1920-v2` | 1440 / 1920, light | Photo-first hero unchanged; rosette depth layer visible behind the frost veil, top-left of the visual; route, train, live chip and phone intact |
| `fa-home-how-1440-v2`, `en-home-how-1440-v2`, `fa-home-how-1920-v2` | 1440 / 1920, light | 5 steps read right-to-left in Persian, left-to-right in English; rail continuous; step 3 node amber; rosette watermark sits in the empty side of the heading, clear of all text |
| `fa-home-how-dark-1440-v2` | 1440, dark | Nodes, rail, numerals and amber hub legible; watermark clear of text |
| `fa-home-how-768-v2`, `fa-home-how-390b` | 768 / 390 | Vertical route with nodes on the reading-start side; numerals ۰۱–۰۴ visible; no clipping |
| `fa-home-archive-1440-v2` | 1440, light | Archive rail edge mask fades the leading plate softly; credits and nav buttons unchanged |
| `fa-footer-1440-v2`, `fa-footer-dark-1440-v2` | 1440, light + dark | Star-and-cross frieze reads clearly above the wordmark in both themes; amber on petrol in dark |
| `fa-guide-top-1440`, `fa-guide-sources-1440` | 1440, light | Guide header unchanged; frieze rule separates FAQ from sources with even margins |
| `fa-station-khayyam-1440` | 1440, light | Station photo header and existing layout unchanged |
| `fa-footer-390`, `fa-home-archive-1440`, `fa-home-hero-390` | 390 / 1440 | Mobile footer and hero fine; no overlap |

## Defects found and fixed

1. **Watermark behind step text (first pass).** The rosette watermark was placed at the bottom inline-end of the how-it-works section and sat under step 05 copy in both languages (more visible in dark theme). **Fix:** moved it to the empty side of the section heading (`inset-block-start: -1.5rem`, `inset-inline-end: -0.5rem`, 170–240 px, opacity 0.16). Re-shot Persian, English and dark at 1440 px: no text overlap. Verified.
2. **Reveal timing in first screenshot.** The first 1440 capture showed step text mid-fade because the shot was taken during the 80 ms-per-step reveal; not a defect. Re-shot after 1.1 s with all steps at opacity 1.

## Behaviour checks

- Reduced motion (Playwright `reducedMotion: 'reduce'`): 5 route steps all at computed opacity 1; hero train opacity 1; rosette `animation-name: none`. Existing e2e test "reduced motion keeps content visible" passes.
- Ornament SVGs are `aria-hidden="true"` and `focusable="false"`; decorative step numerals are `aria-hidden` (ordered list semantics remain).
- `npm run check`: 0 errors, 0 warnings, 20 hints. `npm run build`: 62 pages. Vitest: 23/23. Playwright: 42/42 (desktop Chrome + Pixel 7 emulation).
- Page JS transfer: 10 KB; no new dependencies in `package.json`.

## Not verified / limits

- Pointer parallax of the rosette layer and the pointer tilt of the phone were checked in code and by reduced-motion state, not by an automated pointer-motion recording; static screenshots cannot show them.
- Scroll-driven frieze drift (`animation-timeline: view()`) was not visually frame-sampled; its fallback (static band) is what the screenshots show. Browser support varies (Baseline Oct 2026 per research).
- Tests ran on Chrome only, including Pixel 7 emulation; no Firefox, Safari or real mobile GPU run.
- No axe/Lighthouse audit was run; no field CWV.
