# Production Log — V4 and V5 (26 December 2026)

Working folder: local project copy of the Tabriz Metro website (Astro static site). Branch: default local branch, V3 at `be31dad`. No push, no deploy.

## V4 — "The Line, in Its Own Pictures"

### Done
- **Research**: viewed four reference sites as rendered screenshots (Godly, Awwwards editorial-font collection, SFMOMA, NZZ; notes in `REFERENCE-RESEARCH.md`); considered and rejected a cinematic 3D/route-film direction.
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

### Research (parallel web research, recorded in `REFERENCE-RESEARCH.md` and `CONTENT-SOURCE.md`)
- Operator facts: identity, Line 1 (18 stations, terminals, length, opening phases), hours (latest official notices), headway (IRNA), 1404 fare notice, reported 1405 fare (ILNA, unconfirmed), free-travel groups, status of Lines 2–4, new entrances (Nov 2026), accessibility caveat.
- Qualitative Persian keyword and competitor review of search results for «مترو تبریز» and «نقشه مترو تبریز». No search volumes or rankings were available and none are claimed.

### Done
- **New guide page** `/guide/` and `/en/guide/` (`GuidePage.astro`, `src/i18n/fa/guide.ts`, `src/i18n/en/guide.ts`, `src/styles/guide.css`): Line 1 facts, hours table with sources, fares with the 1404 official value and the reported 1405 value, lines under construction, airport/railway answer, entrances and access, accessibility caveat, "what this website does", five visible FAQs, source list with check date, archived Khayyam platform photo as banner with credit, `FAQPage` + `BreadcrumbList` JSON-LD.
- **Home**: sourced guide teaser band before the FAQ preview (links to three guide anchors and the full guide); `SoftwareApplication` + `WebSite` combined in one JSON-LD `@graph`.
- **Technical SEO**: removed a duplicated hreflang link in `BaseLayout.astro`; added `og:locale:alternate` and `og:image:alt`; `Breadcrumbs.astro` now emits a matching `BreadcrumbList`; sitemap includes the guide (60 URLs) and `x-default` for every entry, including the 36 station URLs; `BaseLayout` accepts an array of JSON-LD objects and merges them into one `@graph`.
- **Linking**: footer "Explore" column and home teaser link to the guide; guide links to stations, timetable, download, FAQ and the operator site.
- **Docs**: new `CREATIVE-DIRECTION.md`, `REFERENCE-RESEARCH.md`, `SEO-CONTENT-STRATEGY.md`, `PRODUCTION-LOG.md`; updated `CONTENT-SOURCE.md` (V5 guide sources table, adjusted "not published" rule), `ASSET-CREDITS.md`, `docs/ASSET-CREDITS.md`, `README.md`.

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
5. Owner items carried from `CONTENT-SOURCE.md`: production `SITE_URL` and `robots.txt` host, support inbox confirmation, Cafe Bazaar listing URL (still hidden), newer timetable poster if service changed, release constants.
6. Search Console verification, indexing submission and deployment remain owner actions.

## Tools used
Node 26, npm, Astro 7.5.3 (static), TypeScript, `astro check`, Vitest 5, Playwright 1.66 with installed Chrome, sharp (image derivatives and screenshot resizing), Wikimedia Commons API (curl + Node), web research for operator facts and qualitative keyword review. No new runtime dependencies were added.
