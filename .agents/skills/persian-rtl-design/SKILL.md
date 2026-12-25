---
name: persian-rtl-design
description: Persian typography and RTL composition rules for the Tabriz Metro website. Use when editing Persian copy, headings, numerals, photo credits or layouts.
---

# Persian & RTL design

- Persian is the default (`/`, `html lang="fa" dir="rtl"`); English is `/en/` (`ltr`). Arabic script: Vazirmatn (`public/fonts/vazirmatn`); Latin: Manrope.
- Persian headings: weight 800, line-height ~1.38–1.42 (not 1.06), no negative letter-spacing; English keeps tight tracking.
- Persistent H1 accent words use solid light/amber tones (`#FFD38F` on hero) — never low-contrast gradient-clipped text or `-webkit-text-fill-color` fades.
- Use logical properties throughout (`inset-inline-start`, `margin-inline`, `border-inline`). Do not flip a LTR layout; recompose where RTL needs it. `html[dir='ltr']` revisits exist in `showcase.css`, `art.css`, `media.css` for mirror-able gradients/beams/scrims.
- Numerals: Persian digits in Persian UI (`num()` from `@/i18n`); Latin tabular numerals with `font-variant-numeric: tabular-nums` and `direction: ltr` where a time/phone value must read LTR (`ltr-num`).
- **Latin credit strings in RTL** (photographer, licence, archive date in Latin): isolate. Use `direction: ltr; unicode-bidi: isolate` on `.photo-essay__credit`, `.page-head__credit`, `.credit-card__meta dd`, hero `.hero__photo-credit span:first-child`, and `text-align` per side as done in `media.css`. Persian date pills (e.g. `آبان ۱۳۹۴`) stay in RTL flow. Never let `CC BY-SA 4.0` or a name break or reverse.
- Keep station names in the order/source form (Persian + English) from `src/data/line.ts`; do not translate or reorder.
- Copy: short, human Persian; proper spacing (no half-space mistakes — `بیش‌تر`, `عکس‌ها`); no AI adjectives. Keep all factual qualifiers: timetable-derived estimates, archival photo dates, no live GPS, no official endorsement, no account, no ads.
- Photo copy: see `references/credits-copy.md` for the approved archival wording. Do not call archival photos “today” or “current”.

Verify both languages at 360/390/768/1440 widths for overflow and line breaks.
