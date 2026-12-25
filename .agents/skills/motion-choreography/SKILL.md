---
name: motion-choreography
description: Motion hierarchy, timing and accessibility rules for the Tabriz Metro website (V3 real-media layer). Use when adding scroll effects, transitions or animations.
---

# Motion choreography

Three levels only:

1. **Signature** (rare): hero route overlay draw (`.scene__route-path`, 1.9 s), train marker run on the route (15 s loop), hub pulse, dial hand.
2. **Section**: `.reveal` IntersectionObserver fade-up (`ui.ts`), route explorer train transition, statement marquees (paused on hover), photo hover zoom (1.025).
3. **Micro**: button lift, focus ring, node/dot hover scale, dial tick selection.

Rules:

- Timings: 140 / 240 / 520 ms with `--ease` in tokens; scene loops 3–16 s; stagger via `--i`.
- Animate `transform`, `opacity`, `stroke-dashoffset`; never layout properties every frame.
- **Real photos are still.** No Ken Burns, no parallax on photos, no auto-rotating carousels, no scroll-linked photo motion. A hover zoom of 1.025 is the maximum.
- Never put `.reveal` on a photo element itself; content photos must be visible without observer/JS. Reveal text only.
- No scroll hijacking, no pinned sections, no overlapping animation engines. GSAP/Lenis are not dependencies; add only with a measured need.
- `prefers-reduced-motion: reduce` must stop every loop, keep content visible and leave the route fully drawn. Check `global.css`, `art.css` and `media.css` reduced-motion blocks.
- Never hide content behind animation; reveal fallback for no-JS (`ui.ts` adds `is-visible` if IO missing).

See `references/timing.md` for the current timings and the reduced-motion inventory.
