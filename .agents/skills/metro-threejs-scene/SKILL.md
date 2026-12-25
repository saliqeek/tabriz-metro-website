---
name: metro-threejs-scene
description: Rules for hero depth and any future 3D/WebGL layer on the Tabriz Metro site. Use when adding or changing the hero scene or proposing Three.js.
---

# Metro scene & 3D rules

- The shipped hero (`src/components/home/Hero.astro`, `src/styles/art.css`) is SVG + CSS 2.5D: far skyline, Saat Tower, floor grid, route ribbon, train via `offset-path`, CSS-3D tilted phone. No WebGL dependency — keep it that way unless a real need is proven.
- If a 3D layer is later justified: keep it isolated from copy/controls; dynamic `import()` it; provide a static poster fallback; mobile-optimised simplified scene; a no-WebGL fallback; reduced-motion version; dispose Three.js geometry/materials/renderers and listeners on unmount; lazy-init below the fold.
- Camera, lighting and materials must match the art direction: deep petrol, satin dark glass, porcelain ivory, turquoise key light, amber route accent. No bloom to hide poor modelling.
- The train is a brand illustration, never presented as a documentary image of real rolling stock.
- Before adding dependencies check `package.json` and justify bundle cost; do not add a framework for a tilt effect.
