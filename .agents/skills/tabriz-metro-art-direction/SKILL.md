---
name: tabriz-metro-art-direction
description: Art direction and visual identity rules for the Tabriz Metro website V3. Use before changing hero, color, layout, imagery or adding any new visual section.
---

# Tabriz Metro — art direction (V3)

Concept: «شهر در حرکت، یک مسیر پیوسته» — a city in motion, one continuous route. Real Tabriz Metro photographs and real app screenshots carry the story; authored SVG linework carries identity.

## Do

- **Real media first.** Use real, freely licensed photographs of Tabriz Metro and Tabriz architecture (`public/media/photos/`, manifest `src/data/media-assets.json`) and the 32 real app screenshots. See `references/real-media.md`.
- **Photo-first hero.** The full-bleed Khayam 2018 photograph is the stage; a restrained route overlay, one live chip and the framed phone sit on top. Keep the photographic layer clean.
- **Date archival photos.** Every photo caption or credit states the capture date and that the photo is archival (2012–2018).
- **Credit where shown.** `Author · CC BY-SA 4.0 · Wikimedia Commons` on the section, and full record on `/credits/` + `/en/credits/` + `docs/media/PHOTO-CREDITS.md`.
- Use tokens from `src/styles/tokens.css` (app `lib/core/theme/tokens.dart`). Hero/dark bands layer petrol `#06202A→#07131F`, turquoise light `#7FF3EE`, amber `#FFB648` (`src/styles/art.css`, `src/styles/media.css`).
- Build identity from original SVG linework only: logo, route thread/nodes, dial, eight-point star lattice, `aria-hidden` when decorative.
- Keep the route thread recurring: hero route overlay → `ChapterThread` → LineExplorer → timetable/dial → CTA/footer.
- Vary section composition: numbered editorial rows, photo essay, cinematic city band, instrument panels. Not every block is a card.

## Don't

- No cartoon/CSS-drawn city as a substitute for real-world media; no AI-generated Tabriz; no stock/AI photo of another city captioned as Tabriz; no fake app UI; no fake reviews/awards/stats.
- No fabricated photographer names or locations. Never imply an archival photo is current or that an estimate is live tracking.
- Do not reuse the Android repo `docs/banner.webp` (inaccurate figures). No blurred gradient blobs, glowing orbs, random particles, glassmorphism everywhere, emoji icons, stacked pills.
- Do not replace the token palette with purple/magenta gradients.

Read `references/real-media.md`, `references/photo-presentation.md`, and the docs `docs/design/ART_DIRECTION.md`, `docs/design/DESIGN-DECISIONS.md`, `docs/assets/RESOURCE-REGISTER.md`, `docs/assets/ASSET-LICENSES.md`, `docs/media/MEDIA-GUIDELINES.md` before a redesign pass.

## V6 — ornament system (see `tabriz-ornament-system` skill)

- Original Tabriz geometry is now part of the visual identity: the whirling-kite rosette (hero depth layer, how-it-works watermark) and the eight-pointed star + cross frieze (footer, guide rule). Geometry and rules live in `.agents/skills/tabriz-ornament-system/`.
- "How it works" is a route of five station nodes, not a card grid. Keep it that way; do not add card backgrounds there.
- Depth stays CSS 3D + layered SVG (phone tilt, rosette shift). No WebGL layer was added in V6; the Three.js rule in `metro-threejs-scene` still applies.
- Vazirmatn is served as WOFF2 first (TTF fallback kept). Keep preloads to Regular + Bold.
