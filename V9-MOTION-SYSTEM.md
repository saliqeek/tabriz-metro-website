# V9 — Motion System

No new motion library was installed. V9 uses CSS animations/transitions, SVG motion, small vanilla scripts and the existing Three.js scene. GSAP, ScrollTrigger, Motion and Theatre.js were evaluated in principle but not added because the required choreography is achieved without another dependency.

## Motion language

| Moment | Technique | File |
|---|---|---|
| Hero vault reveal | `v9-arch-in`, `v9-stars-in` on SVG groups | `src/styles/v9.css` |
| Hero typography | Staggered `v9-rise` with 0.1–0.78s delays | `v9.css` |
| Hero phone entrance | `v9-phone-in`; 3D tilt reacts to pointer via `hero.ts` | `v9.css`, `scripts/hero.ts` |
| Route draw | `pathLength="1"` + `stroke-dashoffset` animation (`v9-draw`) | `v9.css`, `V9Hero.astro` |
| Station illumination | 18 nodes fade in with `calc(0.8s + var(--i) * 0.1s)` | `v9.css` |
| Train travel | SVG `animateMotion` along the real route path, 24s loop | `V9Hero.astro` |
| Background depth | Pointer `--v9-px` and scroll `--v9-scroll` move vault/glow | `scripts/v9-hero.ts` |
| Floating chips | `v9-chip-float` 6–8s loops, offset phases | `v9.css` |
| Header state | Existing scroll attribute; V9 pill darkens at `data-scrolled` | `ui.ts`, `v9.css` |
| Active nav | 42% viewport reading line sets active anchor | `scripts/ui.ts` |
| Product tour | `v9-tour.ts` picks the step nearest the reading line; image cross-fade 360ms and slight rise | `scripts/v9-tour.ts`, `v9.css` |
| Showcase | Phone hover lift; 360ms image/controls state transition; lightbox | `V9Showcase.astro`, `v9-showcase.ts` |
| Showcase/lightbox | CSS theme-change transitions | `global.css` |
| 3D scene | Existing V7/V8 Three.js loop, off-screen pause, still frame on reduced motion | `scripts/network3d.ts` |
| Counters/clock | Existing V8 station dial and reveal behaviour | `scripts/ui.ts`, `station-dial.ts` |

## Quality rules followed

- No scroll hijacking, no scroll lock, no custom scrollbar replacement.
- Text stays visible throughout; entrance animations only transform/opacity.
- Sticky tour stage only changes the real screenshot; it never covers the active step on mobile — the reading line is computed below the compact sticky stage.
- Pointer parallax only runs on fine-pointer devices and never on coarse touch pointers.
- `prefers-reduced-motion: reduce`:
  - global rule sets animation/transition durations to `0.001ms`;
  - hero JS skips pointer/scroll depth;
  - hero SVG calls `pauseAnimations()`, leaving a still frame with train at path start;
  - route, reveal content and slideshow states remain readable.

## Not done

- No frame-rate profiling or GPU timeline capture.
- No real-device scroll performance test.
- No scroll-driven animation timeline for the city chapter; city geometry and photos are static under reveals.
