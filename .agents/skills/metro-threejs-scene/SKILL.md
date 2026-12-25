---
name: metro-threejs-scene
description: Rules for hero depth and any future 3D/WebGL layer on the Tabriz Metro site. Use when changing the hero scene or proposing Three.js.
---

# Metro scene & 3D rules (V3)

- The shipped hero (`src/components/home/Hero.astro`, `src/styles/art.css`) is **photo-first**: a real, licensed full-bleed photograph (Khayam 2018) under CSS petrol scrims, with a light SVG route overlay (curve, nodes, amber hub, small train marker via `offset-path`), one timetable-derived live chip, and the real app screenshot on a CSS-3D tilted phone. No WebGL dependency — keep it that way unless a real need is proven. See `references/hero-photo-layer.md`.
- The route overlay and train marker are **schematic and decorative** (`aria-hidden`), never presented as the real train or a map.
- If a 3D layer is later justified: keep it isolated from copy/controls; dynamic `import()` it; provide a static poster fallback; mobile-optimised simplified scene; a no-WebGL fallback; reduced-motion version; lazy-init below the fold; dispose Three.js geometry/materials/renderers and listeners.
- A 3D reconstruction of a real station/street is allowed only with a real-data basis, clear “reconstruction” labelling, and never as a substitute for an authentic photo when one exists.
- Camera, lighting and materials must match the art direction: deep petrol, satin dark glass, porcelain ivory, turquoise key light, amber route accent. No bloom to hide poor modelling.
- Before adding dependencies check `package.json` and justify bundle cost; do not add a framework for a tilt effect.
