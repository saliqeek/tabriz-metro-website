# V9 — 3D Architecture

## What runs in production

The homepage keeps the real V7/V8 interactive Line 1 scene:

- **Renderer:** Three.js `0.188.0` on **WebGL 2** (`WebGLRenderer`), loaded lazily from a separate chunk only when the section nears the viewport and WebGL 2 exists.
- **Data:** all 18 real Line 1 stations from `src/data/line.ts`, in the real order from Eyl Goli to Noor, including the Salar Melli hub.
- **Scene:** procedural 3D route with station nodes, moving train, hub light, original girih ground texture, station markers and pointer shift.
- **Interaction:** station marker selection, raycast selection on the canvas, camera focus on the selected station, reset-view button when the scene is ready, route highlight for origin → destination.
- **Planner:** Dijkstra over the shared line graph (`src/utils/network.ts`); produces stations on route, stop count, transfers (“no line change”) and timetable-based ride minutes.
- **Fallback:** if WebGL 2 is missing or fails, the scene shows a static ordered list of 18 stations plus the working planner. No blank block.
- **Performance:** off-screen pause, hidden-tab pause, capped pixel ratio, geometry/material disposal, reduced-motion still frame, lazy Three.js chunk (~188 KB in the local build).

Files: `src/components/home/Network3D.astro`, `src/scripts/network3d.ts`, `src/styles/v7.css`.

## V8 improvements kept

- Camera moves toward a selected station; reset view appears only when ready.
- Hub label duplication fixed in the 3D labels, fallback list and 2D explorer.

## V9 changes

V9 wraps the existing 2D explorer and 3D scene in the `#line` chapter and gives them the new warm/teal visual system through tokens and surrounding typography. The scene renderer and data logic were not rewritten in V9.

## WebGPU decision

A real WebGPU prototype was built and run outside the repo during V8 (Three.js `WebGPURenderer` + `WebGPUBackend` rendered a test cube; `forceWebGL` selected `WebGLBackend`). It was **not shipped** because:

- the prototype did not show a measured visual or performance gain over WebGL 2;
- materials/shaders would need migration and dual-renderer testing;
- the current scene is light enough and already has a reliable fallback;
- Safari/Firefox/real-device WebGPU coverage was not verified.

V9 keeps progressive enhancement: WebGL 2 scene → static station list + planner fallback. No Web3, blockchain or wallet code exists; the graphics requirement is browser rendering only.

## Not verified

- GPU memory, draw-call counts and frame rate on real mobile GPUs.
- Safari/Firefox WebGL behaviour.
- A full WebGPU migration.
