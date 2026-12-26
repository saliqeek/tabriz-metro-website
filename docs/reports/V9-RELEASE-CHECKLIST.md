# V9 — Release Checklist

Branch: `v9-creative-redesign` (from V8 commit `2954531`, which is on top of V7 work). V7/V8 commits are untouched. **No push and no deploy were performed.**

## Code and content

- [x] Real app logo kept in header, footer, credits and favicon; no `logo-navy` in UI.
- [x] Home narrative rebuilt around the Android app (hero → proof → tour → line/3D → planner → city → showcase → live demos → steps → trust → FAQ → download → credits).
- [x] All 18 stations and timetables read from shared `src/data/line.ts`; no second dataset.
- [x] Route planner and 3D scene reuse the existing shared graph and scripts.
- [x] Real app screenshots only; real archival city photos with credits; no fake UI or AI imagery.
- [x] Estimate wording and independent-project disclaimer preserved.
- [x] Bazaar link remains hidden; only verified GitHub release destinations are linked.
- [x] Iran Developer and Salar Havizari credited on the page and in the footer.
- [x] Persian and English V9 copy added (`src/i18n/fa/v9.ts`, `src/i18n/en/v9.ts`) with RTL/LTR layouts.
- [x] Historical facts checked against UNESCO, Encyclopaedia Iranica and (marked lower-confidence) Wikipedia; see `docs/research/V9-HISTORICAL-RESEARCH.md`.
- [x] Dark and light tokens; reduced-motion path.
- [x] No new dependencies or paid services.

## Verification run

- [x] `npm run check` — 0 errors, 0 warnings, 18 hints.
- [x] `npm run build` — 62 HTML pages + 27 `/api/v1/` JSON files.
- [x] `npm run test` — 28/28 unit tests.
- [x] `npx playwright test` — **78/78 passed** (Chrome desktop + Pixel 7 emulation; site, v7, v8 and new v9 specs).
- [x] Width test `/` and `/en/` at 320, 360, 390, 430, 768, 1024, 1280, 1440, 1920 — no horizontal overflow.
- [x] Lab load measurement — 494,208 B before 3D / 682,688 B after ready; see `docs/reports/V9-PERFORMANCE-REPORT.md`.
- [x] Visual screenshots reviewed: 1440 FA/EN, 1440 dark sections, 1280, 768, 390, 360, station directory and download page, plus section-by-section review.
- [x] Console errors checked by the Playwright site suite.
- [x] Temporary scripts/screenshots kept outside the repo.

## Owner approval required before release

- [ ] Review this release candidate and approve push/commit publishing (commit is local only).
- [ ] Push branch and merge/deploy via the existing Cloudflare flow.
- [ ] Verify `https://metrotabriz.loc.cc/` and `/en/` after deploy (home, 3D, download link, mobile menu).
- [ ] Rotate/revoke any GitHub/Cloudflare tokens used in earlier sessions; no tokens are stored in repo files.
- [ ] Confirm Cafe Bazaar listing URL when published, then set `SITE.bazaarListingUrl` and add the store CTA/QR.
- [ ] Confirm `SITE.supportEmail` (two addresses exist in app sources) and production `SITE_URL` if needed.
- [ ] Field-check Saat Tower fact/source and the archival city photos if a current view is needed.

## Not in this release (blocked or not implemented)

- Native Android source changes/deep links — no Android repo or manifest in workspace.
- Admin panel, write API, live alerts/live feed, user accounts, Service Worker — static site has no runtime/auth/data feed and these were not requested as fabricated features.
- Full WebGPU production renderer — prototype only; see `docs/engineering/V9-3D-ARCHITECTURE.md`.
- Sourced full historical timeline and landmark/nearby-places dataset beyond the four documented city facts.
- Firefox/Safari/WebKit, real devices, GPU memory, Lighthouse, axe, field Core Web Vitals.
