# V8 Design System

Date: 26 December 2026. Branch: `v8-section-experience`. Extends the existing V3–V7 tokens and art direction; no new runtime dependency was added.

## 1. Core idea

«شهر در حرکت، یک مسیر پیوسته» — one continuous route. V8 keeps the real photographs, real app screenshots and original Tabriz geometry, and adds a new layer of **route-shaped service UI**:

- Header: active-route node under the current nav item, slim scroll progress line, planner shortcut.
- Home: six quick-access stops on one rail.
- Stations: 18-stop atlas rail, active stop centred on station pages.
- Schedule: one service day as four departure lanes.
- Alerts: transport-information board, only sourced full-day closures.
- Fares: two ticket stubs with a dashed perforation.
- Footer: route ends at the real app brand mark.

## 2. Brand mark (V8 fix)

- **The real app logo is `public/images/brand/logo.png`** (1024 px). It is now used in the header, footer, favicon and OG cover; `logo-navy-*` is no longer referenced by UI.
- New `src/components/shared/BrandMark.astro` serves derivatives generated from the real logo: AVIF/WebP/PNG at 96/192/384 px (4–45 KB each) with `sizes` and `alt=""` inside a labelled brand link. Header 44 px, footer 56 px, rounded 13/16 px, one subtle shadow.
- `apple-touch-icon.png` (180 px) comes from the real logo. `scripts/make-og.mjs` now composites the real logo; `public/images/og-cover.png` was regenerated.
- Small sizes: the inline wordmark text stays beside the mark so the brand name is readable even when the icon is 44 px.

## 3. Typography (important V8 fix)

**Defect found:** all Persian CSS rules used `html[lang='fa']`, while the document declares `<html lang="fa-IR">`. As a result Vazirmatn never applied on Persian pages; text fell back to the browser serif and all Persian-specific type rules (hero size, line height, label tracking) were dead.

**Fix:** all 22 selectors in `global.css`, `art.css`, `showcase.css` now use `html[lang='fa-IR']`. English remains `html[lang='en']`.

Rules:

- Persian: Vazirmatn, weight 800 headings, line-height ~1.35–1.5, no negative letter-spacing.
- Latin: Manrope; Latin strings in RTL keep `direction: ltr; unicode-bidi: isolate` / `.ltr-num`.
- Numerals: Persian digits in Persian UI through `num()`; tabular numerals for times.
- Footer wordmark: sized by viewport (`8.4vw` RTL, `8.2vw` LTR, capped) so “مترو تبریز” / “TABRIZ METRO” fits inside the container; the `dir` selector also fixes the old dead `lang='fa'` rule.

## 4. Colour and surface

Tokens unchanged (`src/styles/tokens.css`). New components only use tokens: `--surface`, `--surface-2`, `--border`, `--fg-muted`, `--primary`, `--line`, `--warning`, `--on-primary`, `--shadow-sm`.

- Quick access: section gradient `--surface → --bg`; rail line `--line` at 38% opacity; nodes are surface chips with `--line` border.
- Station rail: same route language; hub is `--warning`; active is filled `--line` with a soft ring.
- Service day bars: `--primary → --line` gradient with `--on-primary` text; “now” marker is `--warning` with `--warning-soft` halo.
- Alerts: neutral card; upcoming badge uses `--warning-soft` / `--warning`; archive rows fade to 0.72 opacity.
- Dark stage (`#network-3d`) keeps its own dark petrol palette from V7, unchanged.
- Ornaments stay quiet and follow `tabriz-ornament-system`: one rosette per view, friezes on footer/guide only.

## 5. Components added

| Component | Role | Notes |
|---|---|---|
| `BrandMark.astro` | real logo picture | decorative; no missing alt |
| `QuickAccess.astro` | 6 service shortcuts | 6→3→2 columns; route line hidden when grid becomes rows |
| `StationRail.astro` | 18-stop rail | links to real station pages; active station centred by a small script |
| `ServiceAlertRow.astro` | one closure row | Jalali + Gregorian date, source, state badge |

`src/styles/v8.css` is imported last in `BaseLayout.astro`; all new styles are namespaced (`.quick-*`, `.station-rail*`, `.service-day*`, `.service-alerts*`, `.alert-*`, `.n3d__reset`, `.guide-rows--compact`).

## 6. Motion and accessibility

- Timings stay 140/240/520 ms with `--ease`. New transitions only on transform, colour, opacity, box-shadow.
- No new loops. The service-day “now” marker and the rail auto-centre are state changes, not decoration.
- Every new hover effect has a `:focus-visible` equivalent or is not needed.
- `prefers-reduced-motion: reduce` disables the quick-access node lift, station-rail node scale, timeline marker transition, reset-button transition and all existing loops (V3–V7 guards remain).
- Mobile menu now traps Tab inside the open menu and returns focus to the toggle on Escape.
- New links have visible text or `aria-label`; active rail link uses `aria-current="page"`; decorative SVGs are `aria-hidden`.

## 7. Layout and RTL

- Logical properties throughout (`inset-inline`, `margin-inline`, `padding-inline`, `border-inline`).
- The service-day track and axis use `direction: ltr` so time always runs left→right, while the lane labels stay in the page language (right in Persian, left in English).
- Station rail order follows the document direction: Eyl Goli sits on the right in Persian, left in English.
- `overflow-x` audit across 19 routes × 11 widths (320–1920) found no page-level horizontal overflow after the font fix; a 320 px privacy button was allowed to wrap.

## 8. Do / don’t

- Do use real photos, real app screenshots, real station order and sourced facts.
- Do keep the real app logo; do not redraw it or replace it with the old navy tile.
- Do keep timetable estimates labelled as estimates; do not present simulated trains or the service-day marker as live tracking.
- Do not add 3D to sections that do not need it; no new library was added in V8.
- Do not use gradient-clipped text for headings; the footer wordmark remains the only decorative fade.
