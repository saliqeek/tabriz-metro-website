# Reference — hero photo layer and overlay

## Layer order (z-index) in `.hero.hero--stage`

| Layer | z | Content |
|---|---|---|
| `.hero__bg` | 0 | `<picture class="hero__photo">` (AVIF/WebP/JPG srcset 640–1920, `sizes="100vw"`, eager, sync, fetchpriority high) + `::before` directional scrim + `::after` bottom petrol lift |
| `.hero-scene` (inside `.hero__visual`) | 0 (within z-2 inner) | `.scene` SVG `viewBox 0 0 760 720`, frosted veil, route curve, nodes, hub, `.scene__train` |
| `.hero-device` | 2 | tilted phone (`hero-tilt` → `Phone shot="home" theme="light" eager`) |
| `.hero-chip--live` | 4 | the only overlay chip; timetable-derived |
| `.hero__inner` | 2 | copy, CTAs, trust list |
| `.hero__photo-credit` | 3 | credit + archive note, after the inner |
| `.hero-marquee` | 3 | station names, flush at the bottom |

## Selectors that must keep working

- e2e hooks: `[data-hero]`, `[data-hero-visual]`, `[data-hero-tilt]`, `[data-hero-live]`, `[data-hero-time]`, `[data-hero-min]`, `[data-hero-label]`, `data-live-*` attributes on the section.
- `scripts/hero.ts` fetches `/data/timetable.json`, fills the chip from the published timetable, applies pointer tilt only on hover + fine pointer, never under reduced motion.
- `art.css` `.scene__route-path`, `.scene__route-soft`, `.scene__nodes`, `.scene__hub`, `.scene__train`, keyframes `route-draw`, `route-glow`, `nodes-in`, `hub-pulse`, `train-run`, `train-in`.

## Preload

`BaseLayout.astro` adds `<link rel="preload" as="image" type="image/avif" imagesrcset=... imagesizes="100vw" fetchpriority="high">` only when `page === 'home'`. Do not preload the JPEG as well.

## Viewports

- ≥1080 px: two columns (copy start, visual end). Photo `object-position: 38% 58%`.
- ≤1079 px: single column; scrim becomes vertical; `object-position: 44% 50%`.
- ≤620 px: phone `min(160px, 40%)`, chip padding reduced, tilt flat.

Check the hero at 360, 390, 430, 768, 1024, 1280, 1440, 1920 after any change.
