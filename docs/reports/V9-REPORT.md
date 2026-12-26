# V9 — Release Candidate Report

**Mission:** redesign the Tabriz Metro website as a product-launch site for the real Android app, with an original Tabriz identity.
**Branch:** `v9-creative-redesign`, based on V8 `2954531`; V7 `8711483` untouched.
**Status:** local release candidate. **Nothing was pushed or deployed.**

## What was built

- New home narrative: cinematic `V9Hero` → `V9Proof` → sticky `V9Tour` → real 2D/3D Line 1 → `TripDemo` → sourced `V9City` → screen-switching `V9Showcase` → live timetable/search/theme demos → `V9Steps` → `V9Trust` → FAQ → `V9Final` → `V9Credits`.
- New Tabriz design system in `src/styles/v9.css`: warm stone/porcelain ground, midnight ink cinematic stages, Blue Mosque turquoise, brick copper, antique gold CTA, Vazirmatn + Manrope hierarchy, RTL/LTR logical layout, dark tokens.
- Floating glass navigation with Product, Features, Metro Line, Stations, App Preview, About & Credits, planner shortcut, language selector, theme toggle and download CTA; active-section indication on the home page.
- Real logo and real app screenshots throughout. Hero route is generated from the 18 real stations, with sequential node lighting, SVG train and a live next-departure chip from the published timetable.
- Seven-step product tour with a sticky phone showing the real screen for Next Train, Line Map, Trip Planner, Timetable, Local Reminders, Offline and Persian Search. Only the active screenshot loads on demand.
- City chapter with real archival Blue Mosque and Saat Tower photos, original arch/girih geometry, and four facts with links to UNESCO and Encyclopaedia Iranica; Saat Tower source is marked for field check.
- Showcase with real light/dark, Persian/English and 8-screen switching plus accessible lightbox.
- Creator credits for **IRAN DEVELOPER** and **Salar Havizari** as a dedicated section and a footer block on every page.
- Bilingual copy in `src/i18n/{fa,en}/v9.ts`; no fabricated stats, reviews, features, store links or live-tracking claims.
- Documentation set `V9-*.md` and `docs/reports/PRODUCTION-LOG.md` entry.

## Completed and verified

- `npm run check`: 0 errors, 0 warnings, 18 hints.
- `npm run build`: 62 HTML pages + 27 `/api/v1/` JSON files.
- `npm run test`: 28/28 unit tests.
- `npx playwright test`: **78/78 passed** (Chrome desktop + Pixel 7 emulation), including 5 new V9 tests × 2 projects and all previous site/V7/V8 tests. Two headline assertions were updated to the new V9 campaign headline, not weakened.
- Horizontal overflow test at 320–1920px on `/` and `/en/`: passed.
- 3D scene and planner regression tests pass (WebGL load, route planning, station selection, fallback, reduced-motion still).
- Screenshots reviewed: 1440 FA/EN, dark sections, 1280, 768, 390, 360, `/stations/`, `/download/`, and section-by-section home captures.
- Lab transfer, 1440×900 cache disabled: **494,208 B initial / 682,688 B after 3D ready**; lazy Three.js chunk 188,480 B; FCP 696 ms. See `docs/reports/V9-PERFORMANCE-REPORT.md`.

## Implemented, not fully verified

- Full visual review of every secondary page in the new tokens (only key pages were viewed; inner pages inherit global header/footer/tokens).
- Accessibility: semantic/keyboard/reduced-motion work is implemented and partly covered by tests; no axe/Lighthouse scan, screen-reader session or 200% zoom check.
- Dark mode was visually checked on proof/showcase/trust; not every section was re-viewed dark.
- Mobile tour reading-line fix was checked by test and screenshot; long-scroll feel on a real phone was not.
- City history is limited to four facts; Saat Tower has a tertiary source.
- Initial/after-3D lab measurement is one local run, not field data; whole-page full-scroll transfer was not measured.

## Not implemented or blocked

- **Push/deploy and live verification:** require owner approval. Commit is local only.
- **Android integration/deep links/app code changes:** no Android source or manifest in this workspace.
- **Admin panel, accounts, write API, live operational feed, Service Worker:** static hosting has no runtime/auth/feed; not fabricated.
- **Full WebGPU production renderer:** prototype evaluated in V8, not shipped; WebGL 2 + fallback remain.
- **Cafe Bazaar CTA/QR:** listing URL is still unverified (`bazaarListingUrl: null`), so no store link or QR is shown.
- **Firefox, Safari/WebKit, real Android device, GPU memory, Lighthouse, axe, field Core Web Vitals:** not run.

## Internal self-assessment

Design review only, not an external award or audit; no critical blocker was observed in the tested Chrome path.

| Area | Self-score |
|---|---|
| Brand identity and Tabriz specificity | 90 |
| Product clarity and hero | 92 |
| Motion and product storytelling | 90 |
| 3D and interactivity | 88 |
| City chapter and sourcing | 87 |
| Showcase and conversion | 90 |
| Responsive and mobile | 88 |
| Accessibility | 82 (no formal audit) |
| Measured performance | 86 (lab only) |

## Files

- Added components: `src/components/v9/{V9Hero,V9Proof,V9Tour,V9City,V9Showcase,V9Trust,V9Steps,V9Final,V9Credits}.astro`.
- Added scripts: `src/scripts/{v9-hero,v9-tour,v9-showcase}.ts`.
- Added styles: `src/styles/v9.css`.
- Added copy: `src/i18n/{fa,en}/v9.ts`; wired in `src/i18n/index.ts`.
- Changed: `src/components/pages/Home.astro`, `src/components/layout/Header.astro`, `src/components/layout/Footer.astro`, `src/layouts/BaseLayout.astro`, `src/scripts/ui.ts`, `tests/e2e/site.spec.ts`, `tests/e2e/v8.spec.ts`, `docs/reports/PRODUCTION-LOG.md`.
- Added test: `tests/e2e/v9.spec.ts`.
- Added docs: `V9-*.md` (12 files including this report).

## Run locally

```bash
npm run build
npm run preview -- --host 127.0.0.1 --port 4321
npm run check
npm run test
npx playwright test
```

Before any deploy: review `docs/reports/V9-RELEASE-CHECKLIST.md`, rotate earlier GitHub/Cloudflare tokens, and confirm owner approval. After deploy, re-check the home hero, 3D section, mobile menu, language switch, lightbox and download destinations on the live domain.
