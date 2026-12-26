# DESIGN DECISIONS — V3 documentary layer

Date: 2026-12-25. Scope: the home page and inner-page heads gained real, licensed Tabriz photography; the V2 petrol/turquoise/amber identity stays.

## 1. Real media first

- The hero had an illustrated SVG night scene. V3 replaces it with a real photograph: the Line 1 train at Khayam station, 2018, full-bleed. A real train and a real platform say “this app is about a real metro line” better than any drawing.
- Decision: **photo-first hero**. The V2 scene SVG was reduced to a restrained route overlay (line, nodes, hub, moving train dot) that sits on the photo. It no longer tries to illustrate a city.
- No AI imagery, no stock, no generic metro photo captioned as Tabriz. Every photo was checked on Wikimedia Commons (author, capture date, licence) before download.

## 2. Honesty about time

- All seven photos are archival (2012–2018). The app shows a present-day service.
- Decision: every context states the date and calls the photo archival:
  - hero credit line: “Photo: Khayam station, 2018 · NicholasNCE · CC BY-SA 4.0” plus “The train in the photo is real; the photos are archival (2015–2018) and station conditions today may differ.”
  - each `LineStory` caption carries a dated badge (آبان ۱۳۹۴ / Oct 2015).
  - `CityBand` captions carry dates too, and `page-head__credit` names the place and year.
- No photo is used as a current-looking map or “live” imagery. The live chip stays timetable-derived, never GPS.

## 3. Page composition

| Section | Purpose | Visual treatment |
|---|---|---|
| Hero | Real Khayam photo, headline, two CTAs, phone on stand | Deep petrol scrims (start side + bottom); phone keeps its tilted frame; one live chip; route overlay on the visual side; marquee flush at the bottom |
| LineStory (“خط یک، از نزدیک”) | Photo essay: viaduct, station, carriage | 1 lead (16:10) + 2 stacked (4:3) grid; archival date pill on each caption; credit link to `/credits/` |
| StatsBand, values, LineExplorer, StatementBand, timetable, StationDial, editorial, ThemeCompare, SearchDemo, how, offline, privacy, gallery, TripDemo, scenarios, FAQ, CTA | unchanged V2 behaviour | — |
| CityBand (“تبریز، شهر همین خط”) | Saat Tower + Blue Mosque | Dark petrol band; large 4:3 Saat photo paired with the arched Blue Mosque portrait; copy block spans below |
| Inner page heads (Features, Stations, Schedule, About) | Documentary banner | `PageHead.astro` optional `photo` prop: full-bleed photo, dark directional scrim, title on top, credit line under the head |
| `/credits/`, `/en/credits/` | Public attribution record | Intro + info box, per-photo cards (subject, photographer, date, licence link, use, source link), ShareAlike and other-asset notes, back link; added to the footer and sitemap |

## 4. Imagery treatment (post-production)

The files are graded only in CSS, not baked in:
- hero photo: `saturate(0.86) contrast(1.06) brightness(0.74)` under a scrim; object-position 38% 58% (desktop) / 44% 50% (mobile) to keep the train and platform lights.
- content photos: `saturate(0.94) contrast(1.03)`; hover zoom 1.025 (off under reduced motion).
- city band: `saturate(0.9) contrast(1.05) brightness(0.92)` on a dark ground.
- page-head photos: `saturate(0.86) contrast(1.06) brightness(0.82)` under a directional scrim.
- No text overlays sit on busy photo areas without a scrim. Credit lines use small muted text on solid ground or over strong scrim.

## 5. Framing details

- Photo frames: 18–22 px radius, subtle inset highlight and deep soft shadow; Blue Mosque portrait is arched (`999px 999px 22px 22px`) as a nod to the iwan arch, not a claim of architecture.
- Date pills use the line colour at low mix; credit lines are always LTR-isolated so Latin names and licence strings read correctly inside RTL layout.
- No parallax on photos, no Ken Burns, no auto-playing carousel. Hover zoom is the only transform.

## 6. Type, tokens, RTL

- Tokens unchanged. `media.css` is loaded after `art.css` from `BaseLayout.astro`; `Photo.astro` reserves aspect-ratio so there is no layout shift.
- Persian headings keep Vazirmatn 800 and loose line-height; English keeps Manrope tight tracking.
- Footer gained one link: “اعتبار عکس‌ها و مجوزها / Photo credits”.

## 7. What was deliberately not built

- No video section: no verified, free Tabriz Metro video exists (see `docs/media/CONTENT-GAPS.md`).
- No interactive photo map / lightbox over the documentary photos, to avoid implying they are current or geo-precise.
- No new dependency: `scripts/optimize-media.mjs` uses the already-installed `sharp`; no UI framework, no GSAP/Lenis/Three.js.
- No image generation. No invented photographer names, scores, reviews or stats.

## 8. Known trade-offs

- The hero photo adds one ~58 KB (1440 AVIF) / ~16 KB (640 AVIF) request; see `docs/engineering/PERFORMANCE-BUDGET.md`.
- `object-fit: cover` crops the original photos; the full originals live on Commons and the credits page links there.
