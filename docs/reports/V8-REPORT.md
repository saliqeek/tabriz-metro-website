# V8 Report — Brand, service sections and release-candidate pass

Date: 26 December 2026. Branch: `v8-section-experience` (base `5ae2099`; V7 commit `8711483` untouched). No remote push or Cloudflare deploy was done in this pass.

## 1. Starting audit

V7 baseline was intact and green. Loading all real pages in Chrome at 1440 and 390 px showed no page-level overflow and no console errors (except the intentional 404). The audit found real defects and gaps:

1. **Persian font never applied.** Every Persian CSS rule used `html[lang='fa']`, but the document is `<html lang="fa-IR">`. Vazirmatn was downloaded/preloaded but unused; Persian text fell back to the browser serif, and all Persian-specific type rules were dead. This also made the footer wordmark clip.
2. **Wrong logo in UI.** Header/footer used `logo-navy-1024.png` (old navy tile) instead of the real app logo `public/images/brand/logo.png`; OG cover also used the old tile.
3. **Station non-photo headers used white-photo colours** on a light page: the English station name was nearly invisible and neighbour cards looked like dark overlays.
4. **Missing V8 service blocks:** no quick access, no station line overview, no service-day visual, no alerts UI, no reset-view in 3D; hub label repeated «قطب» in 3D/explorer output.
5. **Mobile menu** had no focus trap; **English hero/offline/privacy** copy was out of step with Persian.

## 2. What changed

### Brand and typography
- Added `BrandMark.astro` using derivatives of the real logo (AVIF/WebP/PNG 96/192/384, 4–45 KB) in header/footer; favicon/touch icon and `scripts/make-og.mjs` now use the real logo; `og-cover.png` regenerated.
- Fixed 22 Persian selectors to `html[lang='fa-IR']` across `global.css`, `art.css`, `showcase.css`; footer wordmark now uses direction-based sizing and fits both languages.
- Fixed station header overlay scope to `.station-head.page-head--photo`; non-photo stations use normal tokens.

### New / upgraded sections
- **Header:** planner shortcut (desktop icon ≥520 px, mobile-menu row), active nav route node, mobile focus trap (Tab stays inside, Escape returns focus).
- **Home:** new `QuickAccess` section with six real shortcuts (map, planner, stations, timetable, alerts, guide) drawn as stations on one route; responsive 6→3→2 columns.
- **Stations:** new `StationRail` atlas of all 18 stops on `/stations/` and a "This station on Line 1" section on every station page; active stop is centred automatically on mobile scroll.
- **Schedule:** new service-day timeline (four real first/last departure lanes; Tehran-time "now" marker; ticks 06–21) and new sourced alerts section (`#alerts`) rendering all 12 closure rows with Jalali/Gregorian date, source, upcoming/past state and archive `<details>`; client re-checks dates so the split does not go stale.
- **Guide/fares:** fare rows restyled as two ticket stubs with dashed perforation; content unchanged.
- **3D network:** camera gently focuses the selected station; new reset-view button restores the first view and hub selection; duplicated hub word removed; hint copy updated.
- **Footer:** real logo, fitted wordmark, unchanged links/legal text.
- **English copy:** hero, offline and privacy titles/subtitles aligned to the Persian voice; new section labels in both languages. The English homepage H1 test was updated accordingly.

No new runtime dependency, no new fabricated data, no new 3D/WebGPU production code, no admin or backend.

## 3. Verification

| Check | Result |
|---|---|
| `npm run check` | 0 errors, 0 warnings, 21 hints |
| `npm run build` | 62 pages + 27 API JSON files (V7 count preserved) |
| `npm run test` | 28/28 passed |
| Full Playwright suite (Chrome desktop + Pixel 7 emulation) | **68/68 passed** (V7: 52/52; +16 V8 tests) |
| `v8.spec.ts` + `v7.spec.ts` after final fixes | 26/26 passed |
| Width audit (19 routes × 11 widths, 320–1920) | 0 page-level horizontal overflow |
| Console errors | none on audited routes (intentional 404 excluded) |
| 3D manual reset check | station 11 → reset → hub station 9; reset visible only in ready scene |
| WebGPU prototype | `WebGPURenderer` + `WebGPUBackend` rendered test cube; `forceWebGL` fell back to `WebGLBackend`; not shipped |
| Font/logo browser checks | Vazirmatn applies; header/footer use real logo; no `logo-navy` in UI |
| Screenshots reviewed | desktop/mobile home, quick access, dark home, stations, station page, service day, alerts, fares, footer, mobile menu |

Lab transfer (1440×900, local preview, cache disabled): 699,607 B before 3D / 888,087 B after 3D ready. V7 baseline was 599 KB / 783 KB. The +~85 KB initial increase is explained by Vazirmatn now actually loading (281 KB of WOFF2) after the font-selector fix; the lazy Three.js chunk is unchanged in role and takes total to ~888 KB. These are single-run lab numbers, not field data.

## 4. Status

**Release candidate on the tested environment (Chrome desktop + Pixel 7 emulation):** all V8 sections above are implemented, visually reviewed and functionally tested; access/overflow/reduced-motion checks pass where covered.

**Not verified / not done (honest limits):**
- Safari/Firefox, real Android device, GPU memory, Lighthouse, axe automated scan, field Core Web Vitals.
- Full cinematic 3D hero and WebGPU production migration (deliberately not shipped; WebGL 2 remains).
- Sourced historical timeline, city landmarks/nearby-places data, Android deep links, website Service Worker, admin panel/write API/live alerts feed (all blocked or not started; see `docs/engineering/V8-SECTION-SPECS.md` §4).
- Inner pages other than key reviewed pages were checked by route/overflow/e2e but not re-screenshotted one by one after the font fix.

**Branch state:** changes are committed locally on `v8-section-experience`; push and deploy await owner approval. The live domain remains the V7 deployment until then.

## 5. Files

- Added: `src/components/shared/BrandMark.astro`, `src/components/home/QuickAccess.astro`, `src/components/stations/StationRail.astro`, `src/components/timetable/ServiceAlertRow.astro`, `src/styles/v8.css`, `public/images/brand/logo-{96,192,384}.{avif,webp}`, `public/images/brand/logo-192.png`, `public/images/brand/apple-touch-icon.png`, `tests/e2e/v8.spec.ts`, `V8-*.md`.
- Changed: `Header.astro`, `Footer.astro`, `BaseLayout.astro`, `Home.astro`, `StationsPage.astro`, `StationPage.astro`, `SchedulePage.astro`, `Network3D.astro`, `LineExplorer.astro`, `network3d.ts`, `ui.ts`, i18n `fa/en` common/home/pages + `types.ts`, `media.css`, `global.css`, `art.css`, `showcase.css`, `scripts/make-og.mjs`, `public/images/og-cover.png`, `tests/e2e/site.spec.ts`, `docs/reports/PRODUCTION-LOG.md`.
- Temp scripts/screenshots were kept outside the repo in the system temp folder and are not committed.
