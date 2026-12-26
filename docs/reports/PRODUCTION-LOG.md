# Production Log — V4 and V5 (26 December 2026)

Working folder: local project copy of the Tabriz Metro website (Astro static site). Branch: default local branch, V3 at `be31dad`. No push, no deploy.

## V4 — "The Line, in Its Own Pictures"

### Done
- **Research**: viewed four reference sites as rendered screenshots (Godly, Awwwards editorial-font collection, SFMOMA, NZZ; notes in `docs/research/REFERENCE-RESEARCH.md`); considered and rejected a cinematic 3D/route-film direction.
- **Photos**: searched Wikimedia Commons (en + fa station names); downloaded and checked by eye 9 CC BY-SA 4.0 photographs (6 entrances by Ziraksima, 1 Oct 2015; Khayyam platform, Khayyam underpass, Sahand platform by AmirAK, 31 Oct 2015). Originals kept in git-ignored `media-src/`; real SHA-256 hashes stored in `src/data/media-assets.json` (16 assets total).
- **Derivatives**: `node scripts/optimize-media.mjs --src media-src` produced 640/960/1440/1920 px AVIF/WebP/JPG sets (portrait underpass up to 1440).
- **Home archive**: new `src/components/home/LineArchive.astro` — numbered rail of the six entrances in line order, a second rail "under the station roof", plate captions with station name (fa + en), date, photographer and licence; each card links to its station page; foot note on archival status and `/credits/` link. Buttons added by `src/scripts/archive-rail.ts` (native scroll, RTL-aware, reduced-motion aware, hidden when JS is off or nothing overflows).
- **Station pages**: `src/utils/pagePhotos.ts` gained `stationPhoto(lang, id)`; `StationPage.astro` opens six stations (Eyl Goli, Sahand, Emam Reza, Khayyam, 29 Bahman, Ostad Shahriar) with their archive photo, a dark scrim, light text and an on-page credit line. The other 12 keep the plain header.
- **Home cut**: removed the values card grid, the scenarios card grid, the extra `moreFeatures` card grid inside the features block, and the old chapter 01 label; chapter threads renumbered to 01 (capabilities) and 02 (inside the app).
- **Copy and credits**: `archive` copy in `fa/en media.ts`; credits `use` and `subject` maps extended for all 9 new asset ids; alt text aligned with what the photographs actually show.
- **Styles**: archive and station-header styles appended to `src/styles/media.css`.

### Verified in V4
- Build: 60 pages. Check: 0 errors, 0 warnings, 19 hints. Unit: 23/23. E2E: 42/42 (before V5 changes).
- Screenshots viewed: archive at 1440 and 390; Khayyam station header at 1440 and 390; Eyl Goli header (en) at 1440; home sections at several scroll depths (stats, dial/features, footer). No console errors, no horizontal overflow.

## V5 — Content, SEO and quality pass

### Research (parallel web research, recorded in `docs/research/REFERENCE-RESEARCH.md` and `docs/research/CONTENT-SOURCE.md`)
- Operator facts: identity, Line 1 (18 stations, terminals, length, opening phases), hours (latest official notices), headway (IRNA), 1404 fare notice, reported 1405 fare (ILNA, unconfirmed), free-travel groups, status of Lines 2–4, new entrances (Nov 2026), accessibility caveat.
- Qualitative Persian keyword and competitor review of search results for «مترو تبریز» and «نقشه مترو تبریز». No search volumes or rankings were available and none are claimed.

### Done
- **New guide page** `/guide/` and `/en/guide/` (`GuidePage.astro`, `src/i18n/fa/guide.ts`, `src/i18n/en/guide.ts`, `src/styles/guide.css`): Line 1 facts, hours table with sources, fares with the 1404 official value and the reported 1405 value, lines under construction, airport/railway answer, entrances and access, accessibility caveat, "what this website does", five visible FAQs, source list with check date, archived Khayyam platform photo as banner with credit, `FAQPage` + `BreadcrumbList` JSON-LD.
- **Home**: sourced guide teaser band before the FAQ preview (links to three guide anchors and the full guide); `SoftwareApplication` + `WebSite` combined in one JSON-LD `@graph`.
- **Technical SEO**: removed a duplicated hreflang link in `BaseLayout.astro`; added `og:locale:alternate` and `og:image:alt`; `Breadcrumbs.astro` now emits a matching `BreadcrumbList`; sitemap includes the guide (60 URLs) and `x-default` for every entry, including the 36 station URLs; `BaseLayout` accepts an array of JSON-LD objects and merges them into one `@graph`.
- **Linking**: footer "Explore" column and home teaser link to the guide; guide links to stations, timetable, download, FAQ and the operator site.
- **Docs**: new `docs/design/CREATIVE-DIRECTION.md`, `docs/research/REFERENCE-RESEARCH.md`, `docs/research/SEO-CONTENT-STRATEGY.md`, `docs/reports/PRODUCTION-LOG.md`; updated `docs/research/CONTENT-SOURCE.md` (V5 guide sources table, adjusted "not published" rule), `docs/assets/ASSET-CREDITS.md`, `docs/media/PHOTO-CREDITS.md`, `README.md`.

### Checks run (final state)

| Check | Result |
|---|---|
| `npm run build` | 62 pages built |
| `npm run check` | 0 errors, 0 warnings, 20 hints (hint text not triaged individually) |
| `npm run test` | 23/23 passed |
| `npx playwright test` (Chrome desktop + Pixel 7 mobile) | 42/42 passed after the V5 build |
| Built-HTML audit (custom script, 62 pages) | 0 issues: one H1 per page, unique titles ≤ 75 chars, descriptions 70–170 chars, canonical = own URL, hreflang `fa-IR,en,x-default`, JSON-LD parses, every `<img>` has `alt`, no empty `href`, 404 pages `noindex` |
| Sitemap / robots | `sitemap.xml`: 60 URLs, guide included, `x-default` on all; `robots.txt` allows all and points to the sitemap |
| Overflow (custom script, 360/390/768/1024/1440) | none on `/`, `/en/`, `/guide/`, `/en/guide/`, `/stations/khayyam/`, `/faq/` |
| Guide anchors, duplicate ids, unnamed buttons/links | none |
| Lab performance, local preview, 1440×900, cold context | `/`: FCP 336 ms, LCP 336 ms, CLS 0, ~729 KB transferred (images ~256 KB, fonts ~384 KB, 24 requests). `/guide/`: FCP 176 ms, LCP 176 ms, CLS 0, ~468 KB transferred. Lab only — not field data |

### Not verified
- **Guide screenshots were captured but not viewed**: the image viewer became unavailable during this session. The page passed the HTML audit, anchor/id checks and overflow checks, but its visual composition on desktop and mobile has not been reviewed by eye. Review `/guide/` and `/en/guide/` next.
- 20 Astro hints were not read; the V3 baseline had 16.
- No automated accessibility scan (axe/Lighthouse) was run; only structural checks (alt text, names, ids, focusable skip link via e2e) were done.
- No field Core Web Vitals, no Search Console or ranking data.

## Remaining gaps and owner items
1. Visual review of `/guide/` and `/en/guide/` (desktop + mobile) and a final look at the home teaser band.
2. Fonts: Vazirmatn is served as TTF (123 KB per weight; home loads Regular, Bold, ExtraBold = ~384 KB). Converting to WOFF2 subsets is the largest remaining performance win and needs a conversion tool that was not available here.
3. 1405 fare: update the guide when the operator publishes an official notice. Hours: official notices conflict (daily 06:00–22:00 vs Thursday/Friday 07:30–21:00); the guide states both and the check date.
4. Astro hints: 20 suggestions pending triage.
5. Owner items carried from `docs/research/CONTENT-SOURCE.md`: production `SITE_URL` and `robots.txt` host, support inbox confirmation, Cafe Bazaar listing URL (still hidden), newer timetable poster if service changed, release constants.
6. Search Console verification, indexing submission and deployment remain owner actions.

## Tools used
Node 26, npm, Astro 7.5.3 (static), TypeScript, `astro check`, Vitest 5, Playwright 1.66 with installed Chrome, sharp (image derivatives and screenshot resizing), Wikimedia Commons API (curl + Node), web research for operator facts and qualitative keyword review. No new runtime dependencies were added.

---

# V6 — Autonomous creative engineering pass (26 December 2026)

Trigger: V6 master prompt (creative technology director: discover, evaluate, design, implement, test, refine). Base commit: `7cdebe9`.

## What was done

1. **Runtime and skills audit.** Read the 4 project skills (art direction, motion, Persian/RTL, Three.js scene); `.agents/skills` already had 6 skills; `researcher-web` is the only spawnable subagent; no MCP registration path exists. Full detail in `docs/engineering/AGENT-ECOSYSTEM.md`.
2. **Ecosystem discovery.** Two parallel `researcher-web` subagents screened 33 repositories/collections (starting points + discovered candidates) and Tabriz architectural sources; evaluation matrix and decisions in `docs/research/REPOSITORY-DISCOVERY.md`. Result: **no new npm dependency**; every chosen technique rebuilt with native CSS/SVG/TS.
3. **Creative direction.** Three directions evaluated; "Archive as the hero, girih as the ink" selected (`docs/design/CREATIVE-DIRECTION.md` §9). WebGL (three.js/OGL) evaluated and rejected for V6 under the project's 3D rule; depth delivered with the CSS-3D phone tilt plus a new SVG rosette layer.
4. **Original graphics.**
   - `src/components/shared/Ornament.astro`: `kites` (8-blade two-level whirling-kite rosette, original geometry study of the documented Blue Mosque portal pattern) and `band` (eight-pointed star + cross frieze).
   - Hero: rosette depth layer inside the scene SVG, slow 160 s rotation, pointer shift ±9/7 px (fine pointer only).
   - `src/components/home/RouteSteps.astro`: "how it works" rebuilt from 5 step cards into a 5-node route line (RTL/LTR logical, vertical on small screens, amber interchange node on step 3).
   - Guide: frieze rule before the sources list. Footer: frieze above the wordmark. How-it-works: rosette watermark on the heading's empty side.
5. **Motion and micro-interactions** (all in `src/styles/v6.css`): desktop nav underline draw, button trailing-icon step (RTL-aware), archive rail edge mask, scroll-driven frieze drift behind `@supports (animation-timeline: view())` + no-preference, full reduced-motion guards. Spec appended to `docs/design/MOTION-SPEC.md`.
6. **Performance.** Converted 5 Vazirmatn faces TTF→WOFF2 with `fonttools` 4.69.1 (600 KB → 246 KB on disk); `@font-face` prefers WOFF2 with TTF fallback; preloads now WOFF2 (Regular, Bold). Home fonts 384 KB → 174 KB. `package.json` unchanged.
7. **Skills.** Added `.agents/skills/tabriz-ornament-system/` (`SKILL.md` + `references/geometry.md`); appended V6 pointer to `tabriz-metro-art-direction/SKILL.md`.
8. **QA.** 36 width/page overflow checks (0 issues), screenshots at 6 widths / 3 themes inspected, 1 defect (watermark under step text) found and fixed and re-verified. See `docs/media/VISUAL-QA-REPORT.md` V6 section.
9. **Automated checks.** `npm run build` 62 pages; `npm run check` 0 errors / 0 warnings / 20 hints; `npm run test` 23/23; `npx playwright test` 42/42.

## Files changed / added

- Changed: `src/components/home/Hero.astro`, `src/components/layout/Footer.astro`, `src/components/pages/GuidePage.astro`, `src/components/pages/Home.astro`, `src/layouts/BaseLayout.astro`, `src/scripts/hero.ts`, `src/styles/global.css`, `.agents/skills/tabriz-metro-art-direction/SKILL.md`.
- Added: `src/components/home/RouteSteps.astro`, `src/components/shared/Ornament.astro`, `src/styles/v6.css`, `public/fonts/vazirmatn/Vazirmatn-{Regular,Medium,SemiBold,Bold,ExtraBold}.woff2`, `.agents/skills/tabriz-ornament-system/{SKILL.md,references/geometry.md}`, `docs/research/REPOSITORY-DISCOVERY.md`, `docs/engineering/AGENT-ECOSYSTEM.md`, V6 sections in `docs/design/CREATIVE-DIRECTION.md`, `docs/design/MOTION-SPEC.md`, `docs/engineering/PERFORMANCE-BUDGET.md`, `docs/media/VISUAL-QA-REPORT.md`, this log.
- Removed: temp scripts `scripts/_fonts_woff2.py`, `scripts/_v6_qa.mjs`, `scripts/_v6_shots2.mjs`; temp screenshots in the system temp folder.

## Not done / limits

- No deploy, no push (owner action).
- No real-device / Safari / Firefox run; pointer parallax and scroll-driven drift not frame-sampled.
- three.js / OGL / Motion not installed; kept as evaluated options if a measured need appears.
- Owner items from V5 remain: production `SITE_URL`, 1405 fare confirmation, official hours conflict, Astro hints, Search Console.

---

# V7 — Interactive 3D scene, route planner and versioned data API (26 December 2026)

Base commit `d764abd`. Full report: `docs/reports/V7-REPORT.md`; data contract: `docs/engineering/DATA-ARCHITECTURE.md`.

- **Added dependency:** `three@0.188.0` (MIT) and `@types/three` (dev). First runtime dependency besides Astro.
- **3D:** `Network3D.astro` + `scripts/network3d.ts` + `styles/v7.css` — WebGL 2 scene of all 18 Line 1 stations, procedural train, original girih ground texture, hub light, marker buttons, raycast selection, pointer shift, off-screen pause, reduced-motion still frame, disposal, DPR cap, lazy Three.js chunk, static fallback list.
- **Route planner:** `utils/network.ts` Dijkstra over the line graph, wired to the 3D section (path highlight + station list + stops/transfers/estimated ride minutes).
- **API v1:** `utils/api.ts` + `src/pages/api/v1/*.json.ts` (27 static JSON files incl. OpenAPI 3.1); `_headers` cache rule.
- **Copy:** new section text in `i18n/fa/home.ts` and `i18n/en/home.ts`.
- **Skill:** `.agents/skills/metro-interactive-3d/SKILL.md`.
- **Tests:** `tests/unit/network.test.ts` (5), `tests/e2e/v7.spec.ts` (5 × 2 projects).
- **Checks:** build 62 pages + 27 API files; check 0 errors / 0 warnings / 21 hints; unit 28/28; e2e 52/52; screenshots reviewed (1440 FA light/dark, EN, 390, fallback, reduced motion); lab load: 599 KB before scroll → 783 KB after 3D starts (+184 KB Three.js chunk).
- **Not done:** Android integration (no repo/remote), admin/auth, Service Worker, full site editorial rewrite, Firefox/Safari, Lighthouse/axe, push/deploy.

---

# V8 — Brand, service sections and release-candidate pass (26 December 2026)

Base commit `5ae2099`; branch `v8-section-experience`. V7 `8711483` untouched. Full report: `docs/reports/V8-REPORT.md`; specs: `docs/engineering/V8-SECTION-SPECS.md`.

- **Audit fixes:** Persian CSS matched `lang='fa'` while pages are `lang='fa-IR'`, so Vazirmatn never applied (22 selectors fixed); header/footer/OG used the old navy tile instead of the real app logo; non-photo station headers reused white-on-photo colours; footer wordmark clipped.
- **Brand:** `BrandMark.astro` + AVIF/WebP/PNG derivatives of `public/images/brand/logo.png`; real logo in header, footer, touch icon and regenerated OG cover.
- **New sections:** `QuickAccess.astro` (6 real shortcuts as route stops); `StationRail.astro` (18-stop atlas on directory and station pages, active stop centred); schedule service-day timeline (4 lanes, Tehran-time marker) and sourced closures (`#alerts`, 12 rows, archive); fare ticket stubs; 3D camera focus + reset view; English hero/offline/privacy copy aligned.
- **3D/WebGPU:** production stays Three.js WebGL 2. Real temp prototype: `WebGPURenderer` initialised with `WebGPUBackend` and rendered a cube; `forceWebGL` used `WebGLBackend`. Not shipped; reasons in `docs/engineering/V8-3D-ARCHITECTURE.md`.
- **Checks:** build 62 pages + 27 API JSON; check 0 errors/0 warnings/21 hints; unit 28/28; full e2e 68/68 (Chrome desktop + Pixel 7 emulation); width audit 19 routes × 11 widths (320–1920) no overflow; console clean except intentional 404; 3D reset manual check passed.
- **Lab load (1440×900, cache disabled):** 699,607 B before 3D / 888,087 B after ready; V7 was 599 KB / 783 KB. The increase is mostly Vazirmatn now actually loading (281 KB WOFF2) after the font fix.
- **Not done / not verified:** Safari/Firefox, real device, GPU memory, Lighthouse, axe, full sourced history timeline, landmarks/access dataset, Android deep links, website Service Worker, admin/write API/live feed, push/deploy (owner approval).

---

# V9 — Product-launch redesign and Tabriz visual system (26 December 2026)

Base commit `2954531`; branch `v9-creative-redesign`. V7/V8 history untouched. Full report: `docs/reports/V9-REPORT.md`; design: `docs/design/V9-CREATIVE-DIRECTION.md`, `docs/design/V9-DESIGN-SYSTEM.md`.

- **New home:** cinematic `V9Hero` with original vault/girih SVG, real 18-station route drawn from shared data, sequential nodes, SVG train, real phone screenshot and live timetable chip; `V9Proof`; sticky 7-step `V9Tour` with real app screens; sourced `V9City` with real archival Blue Mosque/Saat Tower photos; `V9Showcase` with light/dark, fa/en and 8-screen switching plus dialog lightbox; `V9Steps`, `V9Trust`, `V9Final`, `V9Credits`. Existing LineExplorer, Network3D, TripDemo, TimetableDemo, SearchDemo, ThemeCompare, StationDial, QuickAccess and FAQ kept.
- **Visual system:** `v9.css` warm stone/midnight/turquoise/copper/gold tokens; floating glass header with active-section state; visible IRAN DEVELOPER + Salar Havizari credits in page and footer; dark tokens; RTL/LTR logical layout.
- **Copy:** `i18n/{fa,en}/v9.ts`; campaign line «از شهرِ اولین‌ها، تا مسیرهای فردا.»; facts checked against UNESCO listing 1346 and Encyclopaedia Iranica Blue Mosque entry; Saat Tower source marked for field check (`docs/research/V9-HISTORICAL-RESEARCH.md`). No invented stats/store links/live claims.
- **Fixes during QA:** mobile tour stage compacted and reading line offset; 24px dot targets; 1280 nav breakpoint lowered to 1220; stray header progress line hidden; light-theme copper/teal darkened for contrast; hero route dimmed/masked; tour screenshots loaded on demand; old hero photo preload removed; favicon uses optimized 192 PNG.
- **Checks:** build 62 pages + 27 API JSON; check 0 errors/0 warnings/18 hints; unit 28/28; full e2e **78/78** (Chrome + Pixel 7 emulation), 5 new V9 tests × 2; width test 320–1920 passed; screenshots reviewed 1440 FA/EN/dark, 1280, 768, 390, 360, stations and download.
- **Lab load (1440×900, cache disabled, local preview):** **494,208 B before 3D / 682,688 B after ready**; Three.js lazy chunk 188,480 B; fonts 281,276 B; FCP 696 ms. V8 was 699,607 / 888,087 B.
- **Not done / not verified:** push/deploy (owner approval), Firefox/Safari/real device, Lighthouse/axe/field CWV, full WebGPU migration, Android source/deep links, admin/live feed/Service Worker, Bazaar URL/QR, full secondary-page visual review.
