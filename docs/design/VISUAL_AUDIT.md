# VISUAL AUDIT — Tabriz Metro Website (baseline, before V2 redesign)

Date: 2026-12-25 · Baseline commit inspected: `a2e61d2` (main) · Stack: Astro 7 + TypeScript, static output, CSS tokens derived from the Android app (`lib/core/theme/tokens.dart`).

## How this was inspected

- `npm run build` produced 58 pages; `dist/` served at `http://127.0.0.1:4321/`.
- Playwright (Chrome channel) captured full-page and per-section screenshots at 1440 px and 390 px for `/`, `/en/`, `/features/`, `/stations/`, `/schedule/`, `/download/`.
- Result: 0 horizontal overflow and 0 console errors at all captured pages.
- Persian and English home folds, home section slices and a contact sheet were viewed directly; the remaining pages were inspected through their components and CSS plus the captured slices.
- Content was read from `src/i18n/*`, `src/data/*`, `CSS` files and components. Android repo `docs/` was inspected for real assets (banner.webp, store-files/*.png, screenshots).

## What is already right (keep it)

- Bilingual route structure (`/` fa RTL, `/en/` LTR), correct `dir`, Vazirmatn/Manrope fonts, SEO metadata, JSON-LD and static deployment stay intact.
- Real product facts and honest disclaimers (timetable-derived estimates, no live GPS, no fake reviews).
- Real app screenshots are used for every product view (hero phone, feature phones, gallery, theme compare).
- Interactive demos work: 18-station explorer, next-train timetable, 18-tick station dial, trip planner, station search, theme compare, gallery lightbox.
- 18-station clock dial and the dark statement band are genuinely distinctive and read well.

## Ten most important visual weaknesses

1. **Hero is a generic AI-landing-pattern, not a Tabriz scene.** Blurred teal/amber/blue blobs, a concentric ring, a flat grid floor and a tiny line train sit behind the phone. The art direction describes Saat Tower, Blue Mosque tile geometry and a dimensional route; the baseline hero has none of these. The phone overlaps decorative circles and the floating chips cluster at its corners.
2. **Persian headline hierarchy is weak.** Two-line Persian headline uses the same weight for both lines, an English-style gradient on the accent words, and the accent clip fades the last words to a low-contrast warm tint against the dark teal background (contrast of gradient-clipped text fails to be verifiable). Hero eyebrow, trust pills and chips compete with the H1.
3. **Too many floating pills around the hero phone.** Three white chips (next train, route, offline) plus a badge and scene note clutter the composition; on 390 px the mobile phone starts below the fold and the live chip covers the phone's top edge.
4. **Repeated card grids on every scroll.** Values (3 cards), feature extras (4 cards in 3-col grid — the fourth wraps awkwardly), "how it works" (5 cards in 3-col), scenarios (3 cards), privacy (4 cards), contrast cards, search/planner shells: nearly every section is a rounded white rectangle with icon + heading + paragraph. The page reads as a component factory rather than an edited sequence.
5. **No continuous visual thread.** The route motif exists only in the hero-track line (mostly hidden), the LineExplorer and the dial. Between sections there is no linking geometry; white and alt-surface sections alternate without transition or compositional rhythm.
6. **Timetable / planner demo panels look like admin forms.** `.demo-shell` is a generic card with a header strip, two select boxes and a card of tiles. On Fridays/holidays-after-hours the next-train card collapses to empty-state text and the demo looks broken or blank instead of explaining the next service day.
7. **Page heads share one template.** Every inner page begins with the same gradient band + faint octagon pattern + oversized circle outline; pages feel like the same template with a new title.
8. **Station explorer and feature rows are structurally sound but visually generic.** Feature rows alternate light/dark phones on soft gradients, while the 18-station explorer is boxed in a rounded stage with default-styled segmented buttons and a stock-looking panel.
9. **Footer ends weakly.** Giant faded wordmark with no route/architectural motif; the brand signature is disconnected from the page's dark cinematic opening.
10. **Mobile hero composition is desktop stacked.** The phone is pushed below both CTAs and trust pills; the scene's best features (route, train, architecture) are hidden or cropped. The screen at 390 px shows copy only, above a phone the user must scroll to reach, with no mobile-specific route/timetable visual anchor.

## Asset findings

- Real app screenshots exist for both languages and light/dark themes under `public/images/screenshots/` (32 WebP files), plus `public/images/brand/*` logo variants and Vazirmatn/Manrope fonts. These are sufficient and authentic.
- The Android repo's `docs/banner.webp` is a superseded English store banner with inaccurate figures (15-min weekday headway, 12:00 next train, "28% of the way", "live position"); it must not be reused.
- No authentic, licensed Tabriz photography or real metro station photography is present in the repo. The honest fallback is a designed architectural/route interpretation in SVG/CSS/Canvas, clearly marked as an artistic visual, not documentary photography.
- No Three.js/WebGL asset or model exists; adding WebGL would need a downloaded model or hand-built scene without a verified license audit. A hand-built SVG + CSS 2.5D scene and subtle canvas/route motion gives the required depth without a heavy dependency.

## Decisions carried into the redesign

- Build the Tabriz architectural identity from **custom SVG motifs**: Saat Tower silhouette and clock face, Blue Mosque–inspired eight-point star / octagon tile lattice, and a curving route with station nodes and a brand-drawn train.
- Keep the mobile hero composition self-contained above the fold: compact scene, readable H1, both CTAs, and the phone framed lower in the scene.
- Replace repeated card grids with editorial chapter styling: route line markers between sections, asymmetric grids, numbered chapters and a shared "line" motif.
- Rework demos visually (instrument-panel headers, route-style result panels, explicit next-service-day empty states) without changing their logic or hooks.

## V3 follow-up (2026-12-25)

V2 shipped the SVG architectural scene. V3 replaced the imagined scene with verified, freely licensed documentary photographs (7 from Wikimedia Commons, CC BY-SA 4.0): a photo-first hero (Khayam 2018), a dated photo essay and city band on the home page, credited photo banners on inner pages, and a public credits page. No video was used because no free-licensed Tabriz Metro video exists. See `docs/design/DESIGN-DECISIONS.md`, `docs/assets/RESOURCE-REGISTER.md`, `docs/media/VISUAL-CONTENT-STRATEGY.md`, `docs/media/CONTENT-GAPS.md` and `docs/media/VISUAL-QA-REPORT.md` (measured matrix: 72 width × page combos, 0 overflow/errors/broken photos).
