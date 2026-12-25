# Reference — timings and reduced-motion inventory

## Hero overlay (CSS, `src/styles/art.css`)

| Element | Animation | Delay | Duration | Easing | Reduced motion |
|---|---|---|---|---|---|
| `.scene__route-path` | `route-draw` | 0.25 s | 1.9 s | `--ease` | `stroke-dashoffset: 0`, none |
| `.scene__route-soft` | `route-glow` | 1.6 s | 1.4 s | ease | opacity 1, none |
| `.scene__nodes` | `nodes-in` | 1.5 s | 0.8 s | ease | opacity 1, none |
| `.scene__hub` | `hub-pulse` | 2.2 s | 3.4 s infinite | ease-in-out | none |
| `.scene__train` | `train-run` + `train-in` | 2.1 s | 15 s infinite / 0.5 s | cubic-bezier(0.45, 0.05, 0.55, 0.95) | `offset-distance: 46%`, opacity 1, none |

## Photo layer (`src/styles/media.css`)

| Element | Motion | Reduced motion |
|---|---|---|
| `.photo img` hover | `scale(1.025)`, 0.9 s `--ease` | `transition: none`, no transform |
| Hero photo | none (static, eager, preloaded) | — |
| City band photos | none | — |
| Page-head photo | none | — |

## Section / micro

- `.reveal`: 0.6–0.7 s fade-up via `ui.ts`; under reduced motion items get `is-visible` immediately.
- Marquee loops: CSS; `animation: none` + scrollable/static under reduced motion (`showcase.css` ~line 1819).
- Dial hand: CSS transition removed under reduced motion.
- Global: transitions/animations clamped in `global.css` reduced-motion block.

## Adding new motion

1. Put it in the lowest level that works.
2. Add the reduced-motion counterpart in the same file.
3. If it touches real photos, stop and ask whether a still is better. It usually is.
