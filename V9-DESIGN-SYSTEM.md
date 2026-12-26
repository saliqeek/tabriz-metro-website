# V9 — Design System

Implemented in `src/styles/v9.css`, loaded last in `BaseLayout.astro`. Existing component CSS remains for secondary pages and reusable demos.

## 1. Colour tokens

| Token | Light | Dark | Role |
|---|---|---|---|
| `--v9-ink` | `#07131c` | — | Hero and showcase ink |
| `--v9-stone` / `--bg` | `#f3eee4` | `#071018` | Page ground |
| `--v9-paper` / `--surface` | `#fbf8f2` | `#0c1b25` | Reading surfaces |
| `--surface-2` | `#e9e1d3` | `#122a37` | Nested panels and inputs |
| `--fg` | `#0d1a23` | `#f4efe5` | Main text |
| `--fg-muted` | `#5c676c` | `#a9b6b9` | Secondary text |
| `--primary` | `#086b70` | `#62dcd4` | Links, focus, interaction |
| `--v9-turquoise-deep` | `#086b70` | — | Kickers on light ground |
| `--v9-copper` | `#9a512c` | — | Editorial numbers and accents |
| `--line` | `#a65a33` | `#e6a64f` | Warm route accent |
| Gold CTA | `#f0b55f → #d98d3b` | same | Primary download actions |
| Hero text | `#f4efe5` / `#b9c9ca` | — | On cinematic stages |

Light-theme text pairs were checked for contrast after the first pass: copper was darkened from `#b9683d` to `#9a512c` (5.7:1 on stone), interaction teal from `#0b777c` to `#086b70` (5.4:1 on stone, 4.8:1 on `--surface-2`), and muted text is 5.0:1 on stone. This is a calculated check, not a full automated audit.

## 2. Typography

- Persian display/body: **Vazirmatn** (already self-hosted, SIL OFL 1.1).
- English display/body: **Manrope Variable** with Vazirmatn fallback.
- `--font-display` switches by `html[lang='en']`.
- Hero: weight 900, `clamp(2.55rem, 1.55rem + 4.4vw, 5.35rem)`, line-height 1.14 (1.06 English).
- Section headings: weight 800, `clamp(1.9rem, 1.3rem + 2.4vw, 3.4rem)`.
- Body copy line-height 1.75–1.95; numbers use tabular figures in timers/counters.
- Persian copy uses ZWNJ, Persian digits and RTL logical properties; English uses sentence case.

## 3. Layout and spacing

- Container: existing `--container: 1240px`, narrow 820px.
- V9 section rhythm: `--v9-section-y: clamp(4.5rem, 3rem + 5vw, 8.5rem)`.
- Hero uses a 1.08fr / 0.92fr split at ≥960px.
- Product tour uses a sticky stage at ≥900px; compact horizontal sticky stage below 900px.
- Showcase uses a phone stage + 8-thumbnail rail (2 columns mobile, 4 columns ≥640px).
- Anchor target offset: `scroll-margin-top: 96px`.

## 4. Components

| Component | File | Notes |
|---|---|---|
| Hero | `src/components/v9/V9Hero.astro` | Vault/girih SVG, real 18-stop route, phone, live chip |
| Proof | `V9Proof.astro` | `<dl>` editorial numbers |
| Tour | `V9Tour.astro` + `scripts/v9-tour.ts` | Real screenshots loaded on demand |
| City | `V9City.astro` | Real photos + 4 sourced facts |
| Showcase | `V9Showcase.astro` + `scripts/v9-showcase.ts` | Theme/language/screen switches, `<dialog>` lightbox |
| Trust | `V9Trust.astro` | Offline, privacy, open source, estimate honesty |
| Steps | `V9Steps.astro` | Five-step route line |
| Final | `V9Final.astro` | Closing download stage |
| Credits | `V9Credits.astro` | IRAN DEVELOPER and Salar Havizari composition |
| Footer credit | `src/components/layout/Footer.astro` | Credit block on every page + language link |

Buttons: `.v9-btn--gold` (primary download), `.v9-btn--ghost` (secondary on dark), `.v9-btn--sm`. Header CTA uses a compact version of the gold gradient.

## 5. Header and footer

- `.v9-header` is a floating glass pill on all pages; fixed over the hero on the home page and sticky elsewhere.
- Desktop navigation appears at ≥1220px; below that, the existing focus-trapped mobile menu is used. The planner shortcut remains `/schedule/#planner`.
- The old header progress bar is hidden on the V9 header to avoid a stray full-width line outside the pill; active page and active section states remain.
- Navigation: Product, Features, Metro Line, Stations, App Preview, About & Credits, plus planner, language, theme and download.
- Footer adds a visible credit block (Iran Developer, project lead), a language link, and keeps the independent-product disclaimer and licence links.

## 6. Standards

- Logical properties (`inset-inline`, `margin-inline`) keep RTL and LTR symmetric.
- Focus-visible outlines use the primary token.
- Motion duration tokens stay `140/240/520ms`; V9 adds `v9-rise`, `v9-arch-in`, `v9-draw`, `v9-chip-float` and reduced-motion guards.
