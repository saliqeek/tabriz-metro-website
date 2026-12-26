# MOTION SPEC — V3

All motion stays decorative. The documentary photos are still; only UI and the route overlay move. Everything under “Signature” stops under `prefers-reduced-motion: reduce`.

## Levels

### 1. Signature (rare)

| Element | Motion | Timing / easing | Reduced motion |
|---|---|---|---|
| Hero route overlay `.scene__route-path` | stroke draw along the photo | 1.9 s, delay 0.25 s, `--ease` | drawn instantly (`stroke-dashoffset: 0`) |
| `.scene__route-soft` | glow fade-in | 1.4 s ease, delay 1.6 s | visible |
| `.scene__nodes` | fade-in | 0.8 s ease, delay 1.5 s | visible |
| `.scene__train` | travels the route path (`offset-path`) | 15 s loop, cubic-bezier(0.45, 0.05, 0.55, 0.95), starts 2.1 s | parked at 46%, no animation |
| `.scene__hub` | pulse ring | 3.4 s ease-in-out infinite, starts 2.2 s | static |
| Station dial hand | rotates on selection | per script + CSS transition | transition removed in `global.css` |

The V2 hero animations for `.scene__far`, `.scene__tower` are retained in `art.css` reduced-motion block but those elements are no longer in the markup.

### 2. Section

| Element | Motion | Notes |
|---|---|---|
| `.reveal` | IntersectionObserver adds `.is-visible`; opacity/translate fade-up | `ui.ts`; items become visible immediately under reduced motion |
| Chapter thread | static line + nodes | no animation |
| Marquee (hero/statement) | CSS translateX loop | paused on hover; static under reduced motion |
| Route explorer train | CSS transition along SVG path | script-driven station changes only |
| Photo hover | `transform: scale(1.025)` on `img` | 0.9 s `--ease`; removed under reduced motion |
| Theme compare | overlay width follows range input | native input, no animation |

### 3. Micro

- Button lift/shine on primary CTA (existing).
- Node and dot hover scale (existing).
- Focus ring (global).
- Photo caption/credit: no animation.

## New in V3

- **Hero**: photo is `loading="eager"`, `decoding="sync"`, `fetchpriority="high"`; CSS background layer has no animation (no Ken Burns, no pan).
- **Parallax/tilt**: `hero.ts` still maps pointer position to `--tilt-x/--tilt-y` on the phone only, hover + fine pointer, never under reduced motion, never on touch.
- **Photo essay and city band**: reveal fade-up for the whole block, no staggered per-image choreography (deliberately calm).
- **Page-head photo**: static; no scroll-linked movement.
- **Lightbox**: unchanged (gallery screenshots only).

## Accessibility

- Reduced motion: `art.css` block (route/glow/nodes/train/hub, hero beams) + `media.css` block (photo hover zoom, transition) + global transitions off.
- No flashing above 3 Hz. No auto-playing video. No motion that carries meaning alone.
- No infinite photo carousel; the only loops are decorative (train dot, hub pulse, marquees).

## New in V6

All V6 motion is CSS/TS; no animation library was added. Timings keep the 140/240/520 ms scale and `--ease: cubic-bezier(0.22, 0.8, 0.24, 1)`.

| Element | Motion | Duration / easing | Reduced motion |
|---|---|---|---|
| Hero rosette | Slow rotation, 360° | 160 s linear, infinite | `animation: none`; static rosette |
| Hero rosette layer | Pointer shift ±9 px / ±7 px (desktop fine pointer only, in `hero.ts`) | 600 ms `--ease` | Transform disabled; no pointer listener |
| How-it-works steps | Staggered `.reveal` (existing fade-up) | 80 ms delay per step (`--i`) | Delay 0; visible at opacity 1 |
| Desktop nav links | 2 px rule draws from the centre on hover/focus | `scaleX` 0→1, 240 ms `--ease` | Transition off via global reduced-motion rule |
| Buttons with trailing icon | Icon steps 3 px in the reading direction (RTL: −3 px) | 240 ms `--ease` | No transition/transform |
| Girih frieze (`band`, `drift`) | ±2.2% horizontal drift tied to section view progress | Scroll-driven (`animation-timeline: view()`), only inside `@supports` + `prefers-reduced-motion: no-preference` | Animation none; static band is the default |
| Archive rails | Static mask fade at both edges (no animation) | — | Unchanged |
| Route-step nodes | No idle animation; step 3 node uses the amber accent | — | — |

Only `transform`, `opacity`, `stroke-dashoffset` and colours are animated. Photographs remain still; the rosette is the only new moving layer and it sits behind the hero frost veil. No scroll hijacking, no pinning, no new render loop.
