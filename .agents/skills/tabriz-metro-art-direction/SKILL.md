---
name: tabriz-metro-art-direction
description: Art direction and visual identity rules for the Tabriz Metro website. Use before changing hero, color, layout, imagery or adding any new visual section.
---

# Tabriz Metro — art direction

Concept: «شهر در حرکت، یک مسیر پیوسته» — a city in motion, one continuous route. Tabriz architecture is the signature; the independent Android app is the subject.

## Do

- Use tokens from `src/styles/tokens.css` (app `lib/core/theme/tokens.dart`). Hero/dark bands may layer petrol `#06202A→#07131F`, turquoise light `#7FF3EE`, amber `#FFB648` route accent (`src/styles/art.css`).
- Build Tabriz identity from original SVG linework: Saat Tower silhouette + clock face, Blue Mosque–inspired eight-point star/octagon lattice, rail route with nodes and a brand-drawn train. Label decorative scenes `aria-hidden`.
- Reuse the 32 real app screenshots (`lang-theme-shot.webp`) for every product view.
- Keep the route thread recurring: hero ribbon → `.chapter` (ChapterThread) → LineExplorer → timetable/dial → CTA/footer.
- Vary section composition: flat numbered editorial rows, instrument panels, editorial splits. Not every block is a card.

## Don't

- No blurred gradient blobs, glowing orbs, random waves/particles, glassmorphism everywhere, emoji icons, stacked pills, fake reviews/awards/stats, fake app UI, or stock/AI photos of Tabriz, stations or trains.
- Do not reuse the Android repo `docs/banner.webp` (inaccurate figures). Do not describe timetable estimates as live tracking.
- Do not replace the token palette with purple/magenta gradients.

Read `ART_DIRECTION.md`, `VISUAL_AUDIT.md`, `ASSET_SOURCES.md` before a redesign pass.
