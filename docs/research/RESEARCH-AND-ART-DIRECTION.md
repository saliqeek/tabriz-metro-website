# Research and Art Direction

Research date: 25 December 2026.

## References

- Bevel Health — https://www.bevel.health/ · Awwwards page: https://www.awwwards.com/sites/bevel-health
- YumLog — https://yumlog.dev/ · Awwwards page: https://www.awwwards.com/sites/yumlog-al-calorie-tracker

## What was directly observed

The reference sites and Awwwards pages were inspected through web search result excerpts and design-capture descriptions, not through a browser session from this environment. No source code, images, logos or assets from either reference were downloaded or used.

Observed traits (from the excerpts):

**Bevel Health**

- Near-white porcelain canvas (`#f3f6f7` family) with white raised cards, soft bento tiles, very large display headings and calm body copy.
- Hero pairs one clear headline and a single primary download action with realistic device mockups (phone + watch) and small floating metric chips.
- Rounded geometry (24–36px cards, pill buttons, floating pill navbar), whisper-soft shadows, one dark chapter mid-page for contrast.
- Feature sections present real product screens as the hero of each block; a privacy band and repeated CTA close the page.
- Awwwards page (search result): Honorable Mention, 11 May 2026, credited to NOOON and collaborators.

**YumLog**

- Opens on the brand colour (coral/orange) with a large cream headline, a dark store button and three example phrases placed right beside the product mockups.
- Each feature section starts from a real usage phrase or scenario and then shows what happens in the app, instead of naming a feature.
- Strong section colour changes mark chapter breaks; product demo imagery sits next to the copy that explains it.
- FAQ, structured section flow and restrained motion.
- Awwwards page listed as "YumLog: AI Calorie Tracker" (Anil "Al" Calorie Tracker spelling varies in URL). A separate CSS Design Awards "Special Kudos" (28 Oct 2026) was observed in search results; it is a different platform and is not an Awwwards award.

## What could not be inspected

- Direct live rendering of bevel.health, yumlog.dev and both Awwwards project pages (no interactive browsing was available; page content came from search excerpts and third-party captures).
- Exact motion timings and responsive behaviour of the references.
- No scores, traffic numbers, testimonials or award claims from either site are reused on the Tabriz Metro site.

## Extracted principles and how they are applied

| Principle | Source | Application on Tabriz Metro |
|---|---|---|
| One clear promise above the fold, product UI as hero visual | Bevel | Hero headline + two CTAs, real app home screenshot in a phone frame, one floating "next train" chip drawn from real timetable data |
| Calm light canvas, soft layered surfaces, restrained accent | Bevel | Porcelain `#f1f6f7` ground, white cards, turquoise accent from the app tokens, one dark cinematic chapter (offline / CTA) |
| Show real screens, not illustrations of screens | Bevel | Every feature and how-to step uses an authentic `docs/screenshots` WebP; no fabricated UI is presented as a screenshot |
| Start from a real scenario | YumLog | Home sections answer "what does the rider do?" — check next train, switch direction, try a journey, set a reminder |
| Interactive demonstrations beside the explanation | YumLog | Live browser demos (next train, trip planner, route explorer) labelled as web demos, calculated from the same timetable JSON as the app |
| Colour changes mark chapters | YumLog | Light default chapters alternate with dark hero, dark value card, dark offline card and dark CTA band |
| Privacy stated plainly, not buried | Bevel | Dedicated highlight with honest network notes and a separate website privacy section |
| Motion that supports comprehension | Both | Route rail reveal, station selection, marker glide, hover lifts, word-rise hero title, reading progress, count-up statistics; all disabled under reduced motion |
| One dark cinematic hero chapter, then calm light chapters | Bevel | Deep teal-to-navy hero with mesh light, gridlines, perspective floor and an animated rail; the rest of the page returns to the porcelain canvas with one dark statement band |
| The brand mark as a working motif | YumLog (brand-colour opening) + original | The 18-station clock dial is not only the logo: it becomes an interactive station clock on the home page |
| Bento-style numeric proof | Bevel | Six-tile statistics band, every figure computed from the timetable |
| Small interactive proof points next to copy | Both | Light/dark compare slider and Persian search demo sit beside the text that explains the app behaviour they mirror |

## Original Tabriz Metro direction

**Contemporary urban mobility + Tabriz architectural geometry + premium digital product.**

- The colour system is taken directly from the app's Flutter tokens (`lib/core/theme/tokens.dart`), not from the references: turquoise `#0e8f8c` / `#36d6d0`, porcelain and deep navy surfaces, amber line accent `#ffb648` in dark mode.
- The signature graphic is the **18-station clock dial** (`src/components/shared/Logo.astro`): an eight-pointed star built from two rotated squares (a traditional Tabriz tile motif) crossed by a straight rail, with 18 tick marks for the 18 stations — a restrained echo of the Saat Tower clock. It is drawn from scratch as vector geometry.
- The route explorer mirrors the line's reading direction in Persian so the journey reads from the right.
- Persian typography uses the app's Vazirmatn with RTL-specific line heights; English uses Manrope for a geometric, technical contrast.
- Layout uses asymmetric editorial feature rows (media alternating with long-form copy and evidence notes) instead of repeated identical cards.
- No cartoon trains, no stock transport photography, no fake dashboards, no neon, no glossy 3D.
- **Showcase layer (v2 of the art direction)**: the hero is a small stage — layered light, a perspective floor grid, a thin vector rail with a stylised train silhouette and the tick-mark dial as a slowly turning backdrop. The phone remains a real screenshot, tilted in 3D, never a redrawn UI. Floating chips carry real facts only (line length, offline, next scheduled train). The light is turquoise with an amber accent, matching the app tokens. Everything is drawn with CSS gradients, SVG and container-query geometry; no raster illustration was generated.
- **Deliberately not done**: no stock photography, no AI-generated cityscape (image generation was unavailable), no third-party animation library, no WebGL. The "cinematic" effect comes from composition, depth layers, type and restrained motion, not from heavy assets.

## Non-copying statement

No visual asset, code, layout template, illustration, logo or image from Bevel Health, YumLog, Awwwards, CSS Design Awards or any other site is included or reproduced. Only the abstract principles listed above were transferred to an original system built for Tabriz Metro.
