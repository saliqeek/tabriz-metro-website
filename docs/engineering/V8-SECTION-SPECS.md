# V8 Section Specifications

Date: 26 December 2026. Branch: `v8-section-experience` (base `5ae2099`, V7). V7 commit `8711483` is untouched. This file records the real state of every section after the V8 pass; it does not mark unbuilt work as done.

Status vocabulary: `NOT STARTED` · `AUDITED` · `DESIGN APPROVED` · `IMPLEMENTED` · `VISUALLY VERIFIED` · `FUNCTIONALLY VERIFIED` · `ACCESSIBILITY VERIFIED` · `PERFORMANCE VERIFIED` · `RELEASE READY` · `BLOCKED`.

## 1. Site inventory (real routes and sections)

| Route / section | Files | Real data | V8 status |
|---|---|---|---|
| Header & global nav (fa/en, mobile menu, language, theme, planner shortcut) | `Header.astro`, `BrandMark.astro`, `ui.ts`, `v8.css` | i18n, routes | IMPLEMENTED · VISUALLY VERIFIED · FUNCTIONALLY VERIFIED |
| Home hero (real Khayam 2018 photo, route overlay, live timetable chip, phone) | `Hero.astro`, `hero.ts`, `art.css`, `showcase.css` | licensed photo, timetable | AUDITED · VISUALLY VERIFIED (copy aligned; photo-first kept) |
| Home quick access (6 service shortcuts) | `QuickAccess.astro`, `v8.css` | i18n, routes | IMPLEMENTED · VISUALLY VERIFIED · FUNCTIONALLY VERIFIED · RELEASE READY |
| Photo essay + archive + stats | `LineStory.astro`, `LineArchive.astro`, `StatsBand.astro` | credited Wikimedia photos, timetable | AUDITED · preserved (V4/V6) |
| 2D Line 1 explorer | `LineExplorer.astro`, `line-explorer.ts` | 18 real stations | AUDITED · FUNCTIONALLY VERIFIED |
| Interactive 3D network + route planner (`#network-3d`) | `Network3D.astro`, `network3d.ts`, `v7.css` | 18 stations, Dijkstra, timetable | IMPLEMENTED · VISUALLY VERIFIED · FUNCTIONALLY VERIFIED (Chrome; reduced motion + fallback e2e) |
| Next train / timetable demo | `TimetableDemo.astro`, `timetable-demo.ts` | published posters (Mehr 1404) | AUDITED · FUNCTIONALLY VERIFIED |
| Service day timeline | `SchedulePage.astro`, `v8.css` | weekday/holiday first/last departures | IMPLEMENTED · VISUALLY VERIFIED · FUNCTIONALLY VERIFIED · RELEASE READY |
| Sourced service alerts (`/schedule/#alerts`) | `SchedulePage.astro`, `ServiceAlertRow.astro`, `v8.css` | `metro-service-closures.json` (12 rows) | IMPLEMENTED · VISUALLY VERIFIED · FUNCTIONALLY VERIFIED · RELEASE READY |
| Station directory + 18-station rail | `StationsPage.astro`, `StationRail.astro`, `stations-explorer.ts` | 18 real stations, OSM note | IMPLEMENTED · VISUALLY VERIFIED · FUNCTIONALLY VERIFIED · RELEASE READY |
| Individual station pages (`/stations/{id}/`, 18 × 2 languages) | `StationPage.astro`, `StationRail.astro`, `media.css` | timetable, local archive photos | IMPLEMENTED · VISUALLY VERIFIED · FUNCTIONALLY VERIFIED (light/dark contrast fix) |
| Trip planner demo | `TripDemo.astro`, `trip-demo.ts` | timetable | AUDITED · FUNCTIONALLY VERIFIED |
| Guide + fares ticket stubs | `GuidePage.astro`, `guide.css`, `v8.css` | sourced guide, check date 5 Dey 1405 | IMPLEMENTED · VISUALLY VERIFIED · FUNCTIONALLY VERIFIED |
| Features, how-it-works, download, FAQ, about, support, privacy, credits, 404 | existing pages | real app screenshots, i18n | AUDITED (routes load, links/images resolve; not redesigned in V8) |
| Footer (real logo, frieze, wordmark, legal links) | `Footer.astro`, `v8.css` | i18n, SITE config | IMPLEMENTED · VISUALLY VERIFIED · FUNCTIONALLY VERIFIED |
| City history band (Saat Tower, Blue Mosque archival photos) | `CityBand.astro` | licensed 2012/2014 photos | AUDITED · preserved; expanded sourced historical timeline NOT STARTED |
| City landmarks & metro access | — | no verified nearby-place dataset | NOT STARTED · BLOCKED |
| Mobile app experience (real screenshots, features, gallery) | `Phone.astro`, `Gallery.astro`, `FeaturesPage.astro` | 32 real app screenshots | AUDITED · preserved; deep links NOT VERIFIED |
| Admin / write API / live alerts | — | no server runtime, auth or live feed | NOT STARTED · BLOCKED |

## 2. Twenty-field specification matrix — V8 sections

| # | Field | Header & nav | Hero | Quick access | Network 3D | Service day | Service alerts |
|---|---|---|---|---|---|---|---|
| 1 | Section ID | `header-global`, `mobile-menu` | `hero-title` / `[data-hero]` | `[data-quick-access]` | `#network-3d` | `[data-service-day]` | `#alerts` |
| 2 | Purpose | Identity + reach any service | Explain product, next actions | Solve urgent “where do I go?” | Real 18-stop route + planner | See service span in one view | Show sourced closures clearly |
| 3 | Audience | All visitors | First-time visitors | Returning riders | Riders planning a route | Riders checking today | Riders checking disruption |
| 4 | Current issues found | Old navy tile logo; no planner shortcut; menu focus escaped | English copy out of step with Persian; 3D hero absent by design | No quick shortcut strip | No camera focus or reset; hub label repeated “قطب” | No visual day span | Alerts existed only in API |
| 5 | Creative concept | “One route, one active station” | Real photo stage; city already moving | Six stations on one route | Line 1 in space | A day drawn as four departure lanes | Transport-information board |
| 6 | Visual direction | Real app logo, active node dot, slim progress route | Photo-first petrol/turquoise/amber | Number-free rail nodes, no cards on desktop | Deep petrol, girih ground, amber hub | Teal→amber lane bars, amber “now” line | Neutral info board; amber only for upcoming |
| 7 | 3D design | None | Existing overlays/phone only; no new WebGL | None (2.5D line + nodes) | Three.js WebGL 2, 18 stations, train, girih ground, camera focus | None | None |
| 8 | Motion design | 140/240 ms hover/focus; progress bar; reduced-motion safe | Existing draw/train loops guarded by reduced motion | Node lift/colour 240 ms; none under reduced motion | Train loop, pointer shift, camera focus lerp; still frame under reduced motion | 240 ms marker fade; no loop | 240 ms row state; none under reduced motion |
| 9 | Interaction design | Planner icon ≥520 px; planner row in mobile menu; Escape + focus trap | Scroll/links only | 6 real links | Marker click, canvas raycast, selects, reset view, keyboard markers | Reads Tehran time every 60 s | Archive `<details>`, client re-checks dates |
| 10 | Functional requirements | All links/labels work; menu closes on link/Escape | Download, features, route chip | Map, planner, stations, timetable, alerts, guide | Plan route, stops, transfers, estimated minutes, station link, reset | 4 lanes: weekday/holiday × 2 directions | 12 sourced rows; upcoming vs past; no fabricated alerts |
| 11 | Data sources | i18n, routes | licensed photo; timetable via existing `hero.ts` | i18n + routes | shared timetable/network utility | `tabriz-metro-line1-schedules.json` | `metro-service-closures.json` |
| 12 | Content requirements | fa/en labels; `planner` added | Persian and English now same sentence-case voice | 6 label + 1 short meta each | Labels fa/en; “estimate, not live” kept | Clock note: Tehran time, estimates | No live feed statement visible; sources printed |
| 13 | SEO requirements | Links crawlable; no hidden content | H1 unchanged semantics | Real anchors; no new page | Existing H2 + content unchanged | H2 added on schedule page | H2 `#alerts` on schedule page |
| 14 | Responsive behaviour | Planner icon hidden <520 px; mobile row present | Existing breakpoints | 6 cols → 3 → 2; 320 px checked | Existing mobile stage + small markers | 4 lanes compress; axis hides alternate ticks | Rows stack; date gets own row |
| 15 | Accessibility | Real logo decorative inside labelled link; aria-expanded; focus trap; focus styles | Existing alt/credit rules preserved | `nav` label, visible focus, real links | Marker buttons labelled; reset labelled; canvas `aria-hidden` | Semantic headings, text labels on bars | Real list; source text; details summary keyboard |
| 16 | Performance budget | Logo derivatives 4–45 KB (not 1.7 MB PNG); no new dependency | Unchanged | CSS/SVG only (0 JS) | Three.js still lazy-loaded; camera state only, no new asset | CSS + small inline script | CSS + small inline script |
| 17 | Browser tests | `site.spec.ts` nav/menu; `v8.spec.ts` planner + focus trap | `site.spec.ts` hero chip + h1 | `v8.spec.ts` 6 links | `v7.spec.ts` scene/fallback/reduced-motion/overflow | `v8.spec.ts` lanes + marker | `v8.spec.ts` 12 rows + archive |
| 18 | Screenshots reviewed | Desktop home, dark home, mobile menu | Desktop/mobile home | Desktop/mobile quick access | Desktop 3D section, reset test | Desktop/mobile light | Desktop/mobile light |
| 19 | Acceptance criteria | All above pass on Chrome desktop + Pixel 7 emulation | Copy consistent; no layout overflow | 6 links resolve; no overflow | 3D test passes; fallback works; reset returns to hub | 4 bars reflect real times; marker present | All 12 rows, sources, archive works |
| 20 | Completion status | RELEASE READY (Chrome/Playwright) | AUDITED + VISUALLY VERIFIED; full 3D hero NOT STARTED | RELEASE READY | FUNCTIONALLY VERIFIED; Safari/Firefox/GPU memory not verified | RELEASE READY | RELEASE READY |

## 3. Twenty-field specification matrix — station, guide, footer and remaining areas

| # | Field | Station directory | Station page | Guide & fares | Footer | History & landmarks | App experience |
|---|---|---|---|---|---|---|---|
| 1 | Section ID | `[data-stations-explorer]`, `#station-atlas` | `.station-position`, `#planner` | `#fares`, `.guide-rows--compact` | `.site-footer` | `CityBand` | `#features`, gallery |
| 2 | Purpose | Find any of 18 stations | Understand one station + next steps | Sourced hours, fares, access | Close the narrative + legal/source links | City identity | Show the real Android app |
| 3 | Audience | Riders, newcomers | Riders at/near a station | Riders checking official facts | All visitors | Visitors interested in Tabriz | Android users |
| 4 | Current issues found | Plain card list; no sense of line order | No line position; non-photo pages reused white-on-white photo colours | Fares looked like plain rows | Old navy logo; Persian wordmark clipped (and wrong font selector) | Only two archival photos + copy; no sourced timeline | Only existing real screenshots; no store link |
| 5 | Creative concept | Station atlas on one rail | “Where this stop sits” rail | Two ticket stubs | Route ends at the real brand mark | Archival city band (kept) | Real app as the subject (kept) |
| 6 | Visual direction | Card + scrollable rail; active/hub nodes | Same rail, active centred, amber hub | Dashed perforation, large fare numerals | Real logo, star/cross frieze, fitted wordmark | Dark petrol photo band | Existing phone frames |
| 7 | 3D design | None | None (no invented station geometry) | None | None | None; real photos only | CSS-3D phone tilt (existing) |
| 8 | Motion design | Existing reveal; hover node scale 240 ms | Rail auto-centres instantly (no motion); hover 240 ms | None | Existing frieze drift only (CSS scroll timeline); reduced-motion guarded | Existing hover zoom 1.025 | Existing |
| 9 | Interaction design | Search, direction filter, rail links | Neighbour links, planner deep link, rail links | Anchor TOC, FAQ, source links | All links real | Links to guide/credits | Gallery lightbox, external releases |
| 10 | Functional requirements | 18 items; search normalises Persian; filters | First/last trains, neighbours, planner | Rows/source/notes remain exact | Nav, legal, credits, email | No new claims | No fake UI/link |
| 11 | Data sources | shared stations | timetable, geo, archive photos | `guide.ts` + sources | `SITE`, i18n | `media-assets.json` | real `fa/en-{light,dark}-*.webp` |
| 12 | Content requirements | fa/en labels; OSM not field-verified note | fa/en; “estimate” qualifiers kept | 1404 official fare + unconfirmed 1405 note kept | Independence notice, licences | Archival dates + credits | No invented features |
| 13 | SEO requirements | Existing meta/H1; rail links crawlable | Existing per-station title/description | Existing FAQPage + guide sources | Links crawlable | No change | No change |
| 14 | Responsive behaviour | Rail scrolls, active auto-centred; 320 px checked | Rail scrolls, active centred | 2 stubs → 1 column ≤480 px | 1 column mobile; logo 56 px | Existing | Existing |
| 15 | Accessibility | Region label, focus outline, decorative hub label | `aria-current="page"`, region label | Semantic `dl`, real text | Brand link label; logo `alt=""` | Existing alts/details | Existing |
| 16 | Performance budget | 0 JS dependency; tiny CSS; rail scroll uses existing DOM | same | CSS only | Logo WebP/AVIF ≤45 KB; no font change | Existing images | Existing |
| 17 | Browser tests | `site.spec.ts` search/filter; `v8.spec.ts` rail | `v8.spec.ts` active rail | `v8.spec.ts` ticket rows | `v8.spec.ts` logo; full-page overflow e2e | none added | Existing |
| 18 | Screenshots reviewed | Desktop/mobile light | Desktop light; mobile active rail | Desktop/mobile light | Desktop/mobile light | Previous V4/V6 review | Previous V4/V6 review |
| 19 | Acceptance criteria | 18 items, search/filter, no overflow | Active node visible, contrast fixed | Fares readable, sources intact | Logo/footers correct, no clipping | Archival labels intact | Real screenshots/links only |
| 20 | Completion status | RELEASE READY | RELEASE READY (Chrome/Playwright) | RELEASE READY | RELEASE READY | AUDITED; expanded timeline NOT STARTED | AUDITED; deep links BLOCKED |

## 4. Deliberately not built in V8 (honest gaps)

- **Cinematic full-3D hero / WebGPU production migration** — the shipped hero stays photo-first (art-direction rule: real photo first). A real WebGPU prototype ran (see `docs/engineering/V8-3D-ARCHITECTURE.md`) but was not shipped; WebGL 2 remains the production renderer.
- **City landmarks and nearby places** — no verified per-station nearby dataset was available; no distances or places were invented.
- **Expanded sourced Tabriz history timeline** — needs new research and citations; no unsourced historical claims were added. The existing real archival Saat Tower / Blue Mosque band is kept.
- **Android app deep links / App Links** — no Android source or manifest in this workspace; contract remains documentation only.
- **Admin panel, write API, live disruption feed** — static hosting has no runtime, database or auth; alerts remain sourced planned closures only.
- **Service Worker / offline website** — not added; the Android app's offline core is unchanged.
- **Safari, Firefox, real-device testing, Lighthouse, axe** — not run in this environment; only Chrome (installed) desktop + Pixel 7 emulation were tested.
- **Full editorial rewrite of every page** — only the home hero English copy, quick access, schedule timeline/alerts and new section labels were written/edited; existing sourced guide content is unchanged.

