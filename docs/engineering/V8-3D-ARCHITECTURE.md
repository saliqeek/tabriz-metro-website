# V8 3D Architecture

Date: 26 December 2026. Branch: `v8-section-experience`. Production renderer: **Three.js 0.188 WebGL 2** (`WebGLRenderer`). No new 3D dependency was added.

## 1. Production scene: `#network-3d`

Files: `src/components/home/Network3D.astro`, `src/scripts/network3d.ts`, `src/styles/v7.css`, `src/styles/v8.css` (reset control only).

What is rendered:

- 18 real Line 1 stations in timetable order on a gentle S-curve (the shape is schematic, not a geographic map; the UI never calls it a geographic map).
- Tube rail, station rings/pillars/caps, warm point light on the hub (Salar Melli), a procedural train (ivory body, teal windows, amber headlight), and an original girih-star canvas texture as the ground.
- 18 DOM marker buttons projected over the canvas: real keyboard/screen-reader controls; clicking a marker selects the station and updates the link to its station page.
- Raycast click on the canvas selects a station (marker clicks are covered by e2e; canvas raycast code path is present but not covered by a dedicated test).
- Side panel: origin/destination selects, `planRoute()` (Dijkstra from `src/utils/network.ts`), highlighted route, station list, stops, transfers and timetable-derived ride minutes.

V8 additions (no data invention):

- **Camera focus**: selecting a station gently pans the camera towards it (`focusTargetX = station.x * 0.22`, lerped at 0.06 per frame); the whole line stays in view.
- **Reset view**: `[data-n3d-reset]` appears only when the scene is ready; it recentres the camera and restores the initial hub selection. Manual Playwright test: selected station 11 → click reset → selected station became «۹ · سالار ملی (قطب)»; the duplicated “قطب” label was also fixed.
- Mode: reduced motion snaps `focusX` immediately and draws one frame; no camera drift or train loop.

## 2. Guards and lifecycle (unchanged from V7, re-verified)

- Dynamic `import('three')` only after WebGL 2 detection and when the stage is within 320 px of the viewport.
- Off-screen pause via `IntersectionObserver`; hidden-tab pause via `visibilitychange`.
- DPR capped at 1.75 desktop / 1.25 on small or ≤4-core devices; antialias off on those devices.
- WebGL context released and geometries/materials/canvas texture disposed on `pagehide`.
- Failure paths: no WebGL 2, dynamic import failure or renderer construction failure → static ordered list of 18 station links and the planner panel remain usable.
- Reduced motion: one still frame, no idle camera drift, no train motion, no pointer parallax; selecting/planning redraws one frame.
- No JavaScript: server-rendered fallback list and planner HTML remain.

## 3. WebGPU evaluation — real prototype, not shipped

**Probe result (installed Chrome, headless, this machine):** `navigator.gpu` exists and `requestAdapter()` returns an adapter.

**Prototype:** a temporary, uncommitted browser harness imported `three/webgpu` (`node_modules/three/build/three.webgpu.js`) and created `new THREE.WebGPURenderer({ antialias: false })`, initialised it, rendered one `MeshStandardMaterial` cube on a dark scene at 300×200, then appended its canvas.

| Test | Result |
|---|---|
| Native WebGPU backend | `WebGPURenderer` initialised; backend class `WebGPUBackend`; cube rendered; canvas 300×200 |
| Forced WebGL 2 fallback (`forceWebGL: true`) | `WebGPURenderer` initialised; backend class `WebGLBackend`; rendered with no errors |
| Console note | `renderAsync()` is deprecated in favour of `render()` after `await renderer.init()` |

**Decision: keep `WebGLRenderer` in production for V8.**

Reasons:

- The shipped scene uses `ShaderMaterial`-free standard materials, but `WebGPURenderer` uses the node material system and TSL; moving the scene is a rewrite of material/shader setup, not a renderer flag.
- No measured frame-rate, memory or visual gain was recorded against the existing WebGL 2 scene; the prototype was a single cube, not the full 18-station scene.
- WebGPU availability is not universal across the tested browser matrix (Firefox/Safari/Android device testing was not available here); the existing WebGL 2 scene already has a proven static fallback.
- The current WebGL 2 scene passes all 3D e2e checks (scene ready, route planning, marker select, fallback, reduced motion, mobile overflow) and remains under the page budget.

**Upgrade path if WebGPU is revisited:** (1) build a second renderer adapter behind a flag; (2) port materials to TSL with the same palette; (3) run A/B on the full scene for FPS, memory and visual parity; (4) enable only when WebGPU is available, keep `WebGLRenderer` as automatic fallback; (5) add e2e for both backends. None of this is enabled in V8.

## 4. Measurements (26 Dec 2026, local preview, Chrome, 1440×900, cache disabled)

| State | Requests | Transfer | JS | Fonts | Three.js requests |
|---|---:|---:|---:|---:|---:|
| Home before 3D starts | 28 | 699,607 B | 16,329 B | 281,276 B | 0 |
| After `#network-3d` becomes ready | 29 | 888,087 B | 204,809 B | — | 1 |

Notes:

- V7 recorded 599 KB before 3D / 783 KB after (same machine, earlier build). The V8 initial size is ~+85 KB because **Vazirmatn now actually loads and applies** (five WOFF2 faces = 281 KB; previously the broken `lang='fa'` selector meant the fallback font was used). The 3D delta remains the lazily loaded Three.js chunk (~189 KB).
- These are single-run lab transfer numbers, not field Core Web Vitals.
- GPU memory, low-end Android frame rate and battery were not measured. Safari/Firefox were not tested.
