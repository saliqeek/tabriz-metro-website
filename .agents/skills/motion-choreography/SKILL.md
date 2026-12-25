---
name: motion-choreography
description: Motion hierarchy, timing and accessibility rules for the Tabriz Metro website. Use when adding scroll effects, transitions or animations.
---

# Motion choreography

Three levels only:

1. **Signature** (rare): hero route draw (`.scene__route-path`, 1.9s), train run on the route (15s loop), hub pulse, dial hand.
2. **Section**: `.reveal` IntersectionObserver fade-up (`ui.ts`), route explorer train transition, statement marquees (paused on hover).
3. **Micro**: button lift, focus ring, node/dot hover scale, dial tick selection.

Rules:

- Timings: 140 / 240 / 520 ms with `--ease` in tokens; scene loops 3–16 s; stagger via `--i`.
- Animate `transform`, `opacity`, `stroke-dashoffset`; never layout properties every frame.
- No scroll hijacking, no pinned sections, no overlapping animation engines. GSAP/Lenis are not dependencies; add only with a measured need.
- `prefers-reduced-motion: reduce` must stop every loop, keep content visible and leave the route fully drawn. Check both `global.css` and `art.css` reduced-motion blocks.
- Never hide content behind animation; reveal fallback for no-JS (`ui.ts` adds `is-visible` if IO missing).
