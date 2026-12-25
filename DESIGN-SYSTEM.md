# Design System

The visual system starts from the Android app's `lib/core/theme/tokens.dart` and extends it for web surfaces. All tokens live in `src/styles/tokens.css`; components use variables only.

## Colour

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#f1f6f7` | `#07131f` | Page background |
| `--surface` | `#ffffff` | `#0d1d2b` | Cards, header panels, footer |
| `--surface-2` | `#e3eff0` | `#14283a` | Soft tiles, inputs, secondary chips |
| `--fg` | `#07131f` | `#f4f7fa` | Primary text |
| `--fg-muted` | `#4f6270` | `#a8b5c2` | Secondary text, labels |
| `--border` | `#d1e1e3` | `#1f3548` | Hairlines, card borders |
| `--primary` | `#0e8f8c` | `#36d6d0` | CTA, active state, focus ring |
| `--primary-soft` | `#d4f2f0` | `#0f313a` | Active nav, icon tiles, highlight tiles |
| `--line` | `#0b7f86` | `#ffb648` | Metro line rail, station markers, line accents |
| `--success` / `--warning` / `--error` | `#0e8a63` / `#9a5b00` / `#c2323f` | `#49c99a` / `#ffb648` / `#ef6a73` | Status and notes |
| `--hero`, `--hero-b` | `#0b5f66`, `#0d3540` | `#0d3340`, `#07131f` | Hero, CTA band, dark cards |

Theme is selected by `data-theme="light|dark"` on `<html>`. A tiny external script (`public/scripts/theme-init.js`) sets the initial value before first paint from `localStorage` or `prefers-color-scheme`. The toggle persists the choice under `tm-theme`.

## Typography

- Persian: **Vazirmatn** (from the app repo, SIL OFL 1.1), weights 400–800, self-hosted TTF.
- English: **Manrope Variable** (SIL OFL 1.1), self-hosted WOFF2, fallback Vazirmatn.
- `html[lang='fa']` uses Vazirmatn; `html[lang='en']` uses Manrope. Persian headings get line-height 1.4 and no negative tracking; English headings use −0.02em tracking.
- Scale: `--fs-display`, `--fs-h1`, `--fs-h2`, `--fs-h3`, `--fs-lead`, `--fs-body`, `--fs-sm`, `--fs-xs`, all clamp-based.
- Numeric data uses `font-variant-numeric: tabular-nums`; clock values keep Latin 24-hour order inside `.ltr-num` / `direction: ltr` wrappers and are localised to Persian digits in Persian content.

## Spacing and layout

- 4px base scale: `--sp-1` … `--sp-9` (0.25rem to 6rem).
- Container: 1240px (`--container`), narrow 820px, gutter `clamp(1rem, 0.5rem + 2.2vw, 2.5rem)`.
- Section rhythm: `--section-y` clamp 3.5rem–7rem.
- Grid: CSS grid, one column on mobile; 3-column value/step grids from 860px; feature rows alternate media/text from 860px; route explorer becomes two columns at 1080px.
- Breakpoints: 560, 640, 860, 1080px.

## Radius, shadow, motion

- Radius from the app: cards 20px, small cards 18px, buttons 14px, chips 999px.
- Shadows: three soft levels (`--shadow-sm/md/lg`), darker in dark mode.
- Motion durations: 140ms hover, 240ms state, 520ms reveal; easing `cubic-bezier(0.22, 0.8, 0.24, 1)`.
- `prefers-reduced-motion: reduce` disables transitions/animations and shows all reveal content immediately. The route marker stops moving.

## Components

- **Buttons** `.btn` + `--primary`, `--secondary`, `--ghost`, `--on-hero`, `--outline-hero`, `--sm`, `--block`. Minimum height 48px (40px small).
- **Chips** `.chip`, `--primary`, `--line`.
- **Cards** `.card`, `.card--soft`, `.scenario`, `.value-card`, `.privacy-tile`, `.step-card`.
- **Header** sticky with blurred `--nav-bg`, border appears after 8px scroll. Mobile menu uses `aria-expanded`, closes on Escape and on link click, and returns focus to the toggle.
- **Route explorer** `.route-explorer`: SVG rail with 80px min station spacing, transparent hit rect per station, `role="button"` groups with keyboard Enter/Space, station panel `aria-live="polite"`. Station order is mirrored for Persian so reading starts from the right.
- **Demos** `.demo-shell`: segmented controls and native selects; no custom widgets. Error and result regions are live/alert.
- **Gallery** `.gallery` with native `<dialog>` lightbox; Escape closes, arrow keys move, focus returns to the trigger.
- **FAQ** native `<details>`/`<summary>` accordions with visible focus and a rotated chevron.
- **Form fields** `.field` with 46px controls, label above, hint text.

## Showcase layer (`src/styles/showcase.css`)

Imported after `global.css` in `BaseLayout.astro`. It adds the "premium showcase" experience without changing tokens:

- **Showcase surface tokens** on `:root`: `--tile-pattern` (inline SVG eight-point tile, turquoise `#0b7f86`, used at low opacity behind hero, feature media, CTA band), `--ease-out-back` (for small pops).
- **Header reading progress** `.header-progress` — a 2px bar at the bottom of the sticky header; `ui.ts` sets `--progress` from `scrollY`. Decorative, hidden from AT.
- **Cinematic hero** `.hero--stage`: layered radial gradients (deep teal → navy), soft blurred mesh blobs, faint 72px gridlines, a perspective floor grid, three drifting rings, an animated SVG rail with a moving train silhouette, the station clock logo as a slow-rotating backdrop, a 3D-tilted real app screenshot (`rotateY ±13deg`, pointer parallax in `hero.ts`), three floating glass chips and a station marquee.
  - Word-rise title: each word is a `.hero-word` with `--i` delay; the last two words use a gradient accent (forced-colors fallback to CanvasText).
  - **Live next-train chip** `[data-hero-live]`: the only non-decorative chip. `hero.ts` fetches `/data/timetable.json`, picks the weekday/Friday schedule from the local date, and shows the next departure from station 0 towards Noor. Copy says "Next train today" — it is a timetable estimate, never live tracking. Falls back to `—` if the fetch fails.
  - Chips are hidden under 620px except the live chip.
- **Stats band** `.stats-band`: six tiles from `showcase.stats.items`, every number sourced from the timetable (18 stations, 35 min, 60/61 trips, 15/16 min headway, 0 accounts, 0 ads). `ui.ts` animates them with a count-up (Persian digits kept) when scrolled into view; without JS or with reduced motion the server-rendered value stays.
- **Statement band** `.statement`: full-bleed brand band with a large centred statement and two counter-scrolling marquee tracks (stations in both languages) used as editorial rhythm.
- **18-station clock** `.dial-section` + `StationDial.astro`: the logo dial enlarged into a working instrument. Native `<button>` ticks around the ring select a station, the hand rotates (`--hand`), the centre hub shows index, Persian/English names and "Station n of 18", and a link opens the station page. `station-dial.ts` auto-rotates every 2.6s (paused on hover/focus, stops on user selection, off under reduced motion; the pause/play toggle is hidden under reduced motion). The note under it says the auto-rotation exists. Tick/hand geometry uses container query units (`cqw`) with an `@supports` fallback.
- **Theme compare slider** `.compare` + `ThemeCompare.astro`: two real home screenshots (light and dark) inside a phone frame; a native `<input type=range>` covers the frame and drives `--pos`, which clips the dark image with `clip-path: inset(0 0 0 var(--pos))`. Keyboard arrows work natively; the caption says both are real screenshots.
- **Persian search demo** `.search-demo` + `SearchDemo.astro`: a labelled search field over the real 18-station list using the app's `searchMatches` normalisation (Arabic/Persian yeh and kaf, ZWNJ, whitespace). Example chips fill the field; results are real station links; empty state and a live count are shown. Server-rendered list is restored on clear.
- **Footer wordmark** `.footer-wordmark`: large gradient-faded brand name. English sizes from the viewport (`13vw`) so it never clips; Persian uses `letter-spacing: 0`.
- **Micro-interactions**: pointer spotlight on cards (`.value-card`, `.scenario`, `.privacy-tile`, `.step-card`, `.stat-tile`) drawn with `--mx/--my`; hover lift on feature phones; next-train card time enlarged in tabular numerals.
- **Reduced motion**: every looping animation (marquees, train, rings, blobs, chips, floor, word-rise, CTA ring, icon breath) is switched off; the dial hand loses its transition; all content stays visible.

## Accessibility conventions

- Skip link to `#main`; one `h1` per page; landmark elements (`header`, `nav`, `main`, `footer`).
- Focus ring: 2px `--primary` outline with 3px offset (`.focus-visible`).
- Icon-only buttons have `aria-label` and `title`; decorative icons are `aria-hidden`.
- Status is never colour-only: badges include text.
- Touch targets 40–48px minimum.
- No ARIA roles where native semantics exist; only `role="button"` on SVG station groups and ARIA on custom toggles.

## RTL / LTR rules

- `<html lang dir>` is set per page (`fa-IR`/`rtl`, `en`/`ltr`).
- Layout uses logical properties (`margin-inline`, `inset-inline`, `padding-inline`, `text-align: start`).
- The SVG route uses explicit coordinates (LTR canvas): station direction mirrors for Persian, text anchors are set explicitly.
- English names are wrapped in `direction: ltr` with `text-align: start` so they read correctly inside Persian paragraphs.
- The language switch links to the same page in the other language (same station for station pages).
