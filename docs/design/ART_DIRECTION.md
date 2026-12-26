# ART DIRECTION — Tabriz Metro Website V2

**Concept:** «شهر در حرکت، یک مسیر پیوسته» — *A city in motion, one continuous route.*

The website is an editorial, cinematic product site for the independent Tabriz Metro Android app. It is not a tourism brochure and not the operator's website: Tabriz architecture is the visual signature, the app is the subject.

## 1. Creative concept

One line runs through every chapter. The route appears as:

1. **Hero** — a dimensional route sweeping across a deep petrol architectural night scene, with a brand-drawn train, Saat Tower silhouette, Blue Mosque–inspired tile geometry and a real app screenshot on a framed phone.
2. **Chapter markers** — a thin route thread with station nodes between sections, so the eye is carried from chapter to chapter.
3. **Line 1 explorer** — the route resolves into the accurate 18-station schematic.
4. **Timestamps and numbers** — the timetable and dial become instruments on the same line.
5. **Closing** — the thread resolves into the download CTA and brand signature.

## 2. Visual references and extracted principles

- Bevel Health / YumLog on Awwwards — compositional confidence, product as hero, generous chapter rhythm, few overlays with real meaning. We take rhythm and restraint, not their layouts.
- Saat Tower (برج ساعت) — clock face, arched openings, square massing with stepped top. Abstracted as vector silhouette and clock rings.
- Blue Mosque (مسجد کبود) — eight-pointed star / octagon tile geometry, turquoise glaze. Abstracted as a geometric lattice pattern (never a carpet cliché).
- Rail wayfinding — precise line weight, round caps, clear node hierarchy, warm accent for the active state.

## 3. Palette and materials

Tokens stay those of the Android app (`src/styles/tokens.css`): light `#F1F6F7 / #FFFFFF / #0E8F8C`, dark `#07131F / #0D1D2B / #36D6D0`, hero `#0B5F66 → #0D3540`, metro line `#0B7F86` (light) and amber `#FFB648` (dark).

New V2 surface language (hero and dark bands only):

- Deep petrol enamel background `#06202A → #07131F` with a controlled turquoise light source (`#36D6D0`) and restrained warm amber route accent (`#FFB648`).
- No blurred blobs. Depth comes from vector architecture, a perspective floor grid, a light beam and a shadowed phone.
- Material trio: satin dark glass (phone frame), porcelain/ivory (H1 and UI), matte turquoise linework.

## 4. Tabriz-specific motifs (custom SVG)

- **Route ribbon:** cubic Bézier across the hero, drawn with a two-layer stroke (wide turquoise glow + thin ivory core), stations as nodes; amber pulse for the hub.
- **Brand train:** compact rounded metro car (ivory body, teal windows, amber headlight) that follows the route path via CSS offset-path (with graceful fallback) — a brand illustration, not a claim about the real rolling stock.
- **Saat Tower:** simplified silhouette (base + shaft + clock drum + cap) drawn in 1.5 px light strokes with an illuminated clock face.
- **Blue Mosque lattice:** repeating eight-point star/octagon line pattern rendered as an SVG `<pattern>` at low opacity behind the hero and inside dark bands.
- **Chapter thread:** a vertical/horizontal line with numbered station nodes used to separate major sections (`metro-chapter` component), hidden on very small screens where it adds noise.

## 5. Typography and Persian/RTL

- Vazirmatn (existing TTFs) for Persian; Manrope for Latin. No new fonts.
- Persian H1: 800 weight, line-height 1.4, no negative tracking, accent words set in **solid** light tone (not gradient-clipped) to keep contrast provable. English H1 keeps tight tracking.
- Numerals: Persian digits for Persian UI, tabular Latin for English; times use `font-variant-numeric: tabular-nums`.
- Eyebrow uses small route node dot instead of the universal line; alignment follows `dir` natively (logical properties only).

## 6. Imagery and assets

- Product UI: only the 32 real app screenshots (`lang-theme-screen.webp`). No fabricated UI.
- Architecture/scene: original inline SVG + CSS gradients in this repo. Clearly labelled decorative (`aria-hidden`), never presented as documentary photos.
- No external hot-linked images, no stock city photos, no generated banner.

## 7. 3D / depth direction

- No Three.js dependency is added. Depth is produced by: CSS 3D perspective on the phone frame and floor, layered SVG scene planes (far architecture / mid lattice / near phone), parallax on the phone via existing `hero.ts` pointer logic, and scroll reveal.
- The hero scene degrades cleanly: static composition without JS, no motion under `prefers-reduced-motion`.

## 8. Motion language

- **Level 1 — signature:** hero route draws in once (`stroke-dashoffset`), train slides along the route, subtle beam sweep; chapter thread draws downward.
- **Level 2 — section:** reveal on scroll (existing `.reveal`), dial hand, route explorer train, station marker pulse on active tab.
- **Level 3 — micro:** button lift, link underline, node hover scale, chip fade.
- Durations: 140/240/520 ms + 1.2–6 s loops for ambient scene; all loops pause under reduced motion; no scroll hijacking; no layout-affecting animation.

## 9. Composition rules

- Desktop ≥1080: hero is a 2-column editorial stage — copy start, scene end; scene bleeds to the section edges; max 1 floating UI card (live next-train) anchored to scene, not overlapping the phone's screen.
- Tablet 768–1079: scene scales down; route shortens, architecture remains.
- Mobile ≤620: hero becomes a single column with the scene as a band under the CTAs; phone sits centered with the route passing behind it; no floating chips except the compact live chip above the scene.
- Sections alternate: cinematic dark (hero, chapter break) → quiet editorial (values as asymmetric numbered rows) → instrument (explorer, dial) → editorial splits (features) → demo shells → closing CTA band on the dark scene.
- Inner pages share a PageHead with a route thread and architecture corner motif in place of the generic octagon rings.

## 10. Design system additions (in `showcase.css` / `art.css`)

CSS custom properties: `--hero-ink`, `--hero-line`, `--hero-amber`, `--hero-surface`; reusable classes `.metro-scene`, `.metro-route`, `.metro-train`, `.metro-thread`, `.chapter`, `.instrument`, `.panel-grid`.

## 11. QA plan

- `npm run check` (Astro type/diagnostics), `npm run test` (Vitest), `npm run build`, Playwright e2e suite.
- Screenshot checks at 1440/390 (and 360/1920 sanity) for `/`, `/en/`, `/features/`, `/stations/`, `/schedule/`, `/download/`; ensure overflow-x is 0, no console errors, and existing e2e hooks remain.
- Reduced-motion pass: disable scene animations; confirm no content depends on animation.
- Keyboard pass: skip link, header, explorer, dial, demos, gallery.

## 12. Known limits (V2 position)

- No real Tabriz photography is included; the scene is an authored vector interpretation.
- Lighthouse/axe scores were not measured in this environment; e2e and build checks are reported instead.

## 13. V3 update — real media replaces the illustrated hero

V3 (2026-12-25) keeps this section's palette, typography, route thread and section rhythm, and changes the imagery:

- **Hero:** the full-bleed stage is now a real, licensed photograph — a Line 1 train leaving Khayam station (2018, NicholasNCE, CC BY-SA 4.0). The V2 illustrated scene (skyline, floor grid, Saat Tower silhouette, lattice fill) is removed from the hero; only a restrained route overlay (curve, nodes, amber hub, small train marker) remains over the photo, `aria-hidden`, under CSS scrims. The phone, tilt, live chip and marquee are kept.
- **Home additions:** “خط یک، از نزدیک / Line 1, up close” — a dated photo essay (viaduct 2015 lead, station platform 2015, carriage interior 2015); and “تبریز، شهر همین خط / Tabriz, the city on this line” — a dark band with Saat Tower (2014) and the Blue Mosque (2012) photos.
- **Inner pages:** `PageHead` takes an optional archival photo banner with its credit line (Features, Stations, Schedule, About), replacing the plain line head on those routes only.
- **Credits:** `/credits/` and `/en/credits/` record every photo, author, capture date, licence, use and change; linked from the footer and every caption.
- **Rule set:** real media first (see `docs/media/VISUAL-CONTENT-STRATEGY.md`, `docs/media/MEDIA-GUIDELINES.md`); archival photos are dated and labelled; no AI/stock/generic imagery for real-world subjects; no video while no verified free Tabriz Metro video exists (`docs/media/CONTENT-GAPS.md`).
- Details and measurements: `docs/design/DESIGN-DECISIONS.md`, `docs/design/MOTION-SPEC.md`, `docs/assets/ASSET-LICENSES.md`, `docs/engineering/PERFORMANCE-BUDGET.md`, `docs/media/VISUAL-QA-REPORT.md`.
- Updated limits: photos are archival (2012–2018) and only cover part of the line; no video; no Lighthouse run.
