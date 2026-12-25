---
name: persian-rtl-design
description: Persian typography and RTL composition rules for the Tabriz Metro website. Use when editing Persian copy, headings, numerals or layouts.
---

# Persian & RTL design

- Persian is the default (`/`, `html lang="fa" dir="rtl"`); English is `/en/` (`ltr`). Arabic script: Vazirmatn (`public/fonts/vazirmatn`); Latin: Manrope.
- Persian headings: weight 800, line-height ~1.38–1.42 (not 1.06), no negative letter-spacing; English keeps tight tracking.
- Persistent H1 accent words use solid light/amber tones (`#FFD38F` on hero) — never low-contrast gradient-clipped text or `-webkit-text-fill-color` fades.
- Use logical properties throughout (`inset-inline-start`, `margin-inline`, `border-inline`). Do not flip a LTR layout; recompose where RTL needs it. Remember `html[dir='ltr']` revisits exist in `showcase.css`/`art.css` for mirror-able gradients/beams.
- Numerals: Persian digits in Persian UI (`num()` from `@/i18n`, `art.css`/`showcase.css` display fonts); Latin tabular numerals with `font-variant-numeric: tabular-nums` and `direction: ltr` where a time/phone value must read LTR (`ltr-num`).
- Keep station names in the order/source form (Persian + English) from `src/data/line.ts`; do not translate or reorder.
- Copy: short, human Persian; no AI adjectives; keep all factual qualifiers (timetable-derived estimates, no live GPS, no official endorsement, no account, no ads).
- Verify both languages at 360/390/768/1440 widths for overflow and line breaks.
