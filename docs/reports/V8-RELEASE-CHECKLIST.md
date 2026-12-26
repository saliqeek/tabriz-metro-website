# V8 Release Checklist

Date: 26 December 2026. Branch: `v8-section-experience`. No commit, push or deploy was performed by the V8 pass unless the owner asks.

## Automated checks run

- [x] `npm run check` — 0 errors, 0 warnings, 21 hints (same pre-existing hint class; no new errors).
- [x] `npm run build` — 62 HTML pages built; 27 `/api/v1/` JSON files still generated.
- [x] `npm run test` — 28/28 unit tests passed (network 5, Persian normalisation 4, timetable 19).
- [x] `npx playwright test` (full suite, installed Chrome desktop + Pixel 7 emulation) — **68/68 passed** (was 52/52 in V7; +16 V8 tests).
- [x] `npx playwright test tests/e2e/v8.spec.ts tests/e2e/v7.spec.ts` — 26/26 passed after the final small fixes.
- [x] Width audit (custom Playwright): 19 routes × 11 widths (320, 360, 390, 430, 768, 820, 1024, 1080, 1280, 1440, 1920) — no page-level horizontal overflow; one 320 px privacy button was fixed to wrap.
- [x] Browser screenshots reviewed: desktop/mobile home, quick access, dark home, station directory, station page (light, plus active rail fixed), schedule service day (desktop + mobile), alerts (desktop + mobile), guide/fares, footer, mobile menu.
- [x] 3D manual check: scene ready, marker selection, reset view returns to hub; reduced-motion, WebGL fallback, and mobile overflow covered by e2e.
- [x] WebGPU prototype (outside the shipped build): `WebGPURenderer`/`WebGPUBackend` rendered a test cube; forced WebGL fallback used `WebGLBackend`. Production remains WebGL 2 by decision.
- [x] Font check: `document.fonts.check('16px Vazirmatn')` true; computed body font is `Vazirmatn, Tahoma, "Segoe UI", sans-serif` after the `lang='fa-IR'` selector fix.
- [x] Logo check: header/footer use `/images/brand/logo-192.png` (+ AVIF/WebP srcset); no `logo-navy` in site UI; OG cover regenerated from the real logo.
- [x] Console errors on audited routes: none except the intentional 404 network response on `/no-such-page/`.

## V8 acceptance content

- [x] Real app logo used in header, footer, favicon, apple-touch icon and OG cover.
- [x] Persian font actually applies site-wide; no layout overflow after the change.
- [x] English hero/offline/privacy copy aligned with the Persian editorial voice.
- [x] Quick access: six real links; desktop 6-column route, tablet 3-column, mobile 2-column.
- [x] Station rail: all 18 real stations; active station auto-centred on station pages.
- [x] Service day chart: four lanes, real first/last times, Tehran-time marker, note that times are estimates.
- [x] Sourced alerts: all 12 closure rows, upcoming/archive split updates from browser date, source printed, no live feed.
- [x] Fares ticket stubs: sourced fares unchanged; responsive stacking.
- [x] Station non-photo header contrast bug fixed (photo overlay styles scoped to `.page-head--photo`).
- [x] Footer wordmark no longer clipped; fits container in both languages.
- [x] Mobile menu traps focus and closes with Escape; planner shortcut available in header/menu.
- [x] 3D camera focus + reset; no duplicate hub word in selected name, fallback list or 2D explorer chip.
- [x] No new runtime dependency; no fabricated data; V7 API tests unchanged.

## Not run / not verified (must not be reported as passed)

- [ ] Safari and Firefox testing.
- [ ] Real Android device / low-end GPU memory / battery / frame-rate measurement.
- [ ] Lighthouse run and field Core Web Vitals.
- [ ] axe automated accessibility scan (manual checks only: labels, focus, reduced motion, landmarks).
- [ ] Android app API integration and deep links (no Android source/manifest in workspace).
- [ ] Service Worker / offline website.
- [ ] Admin panel / write API / live alerts feed.
- [ ] Full visual review of every inner page after the font fix (key pages were reviewed; other pages passed route/overflow/e2e checks).
- [ ] Push to GitHub and Cloudflare deploy for this V8 branch (owner action; previous V7 deploy remains live).

## Owner actions before release

1. Review `git diff` on `v8-section-experience`; merge or ask for adjustments.
2. Run the preview: `npm run build && npm run preview -- --host 127.0.0.1 --port 4321`.
3. Approve commit/push/deploy. No secrets are in the repo; keep using per-command tokens and rotate any token shared earlier.
4. After deploy, re-check `https://metrotabriz.loc.cc/` and `/en/` because the new Persian font and V8 CSS change the rendered layout.
5. Optional next pass: Safari/Firefox, axe/Lighthouse, real-device check, sourced historical timeline, landmarks dataset.
