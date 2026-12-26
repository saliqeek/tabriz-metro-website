# Metro Interactive 3D (V7)

Rules for the Three.js layer added in V7 (`src/components/home/Network3D.astro`,
`src/scripts/network3d.ts`, `src/utils/network.ts`, `src/utils/api.ts`).

## When to use

- Use this skill before changing the 3D scene, the route planner, or the `/api/v1/*` data contract.
- Only one 3D scene exists on the site. Do not add a second canvas or a new 3D library without a measured need and a change to `docs/reports/V7-REPORT.md`.

## Non-negotiable rules

1. **Content first.** All station names, links, route results and records are real DOM (`Network3D.astro`). The canvas is decorative plus pointer/raycast input; it is `aria-hidden` and never the only way to get information.
2. **Lazy and optional.** Import `three` only by dynamic `import('three')` inside the section's lazy start. Never import Three.js in a shared layout or above-the-fold script.
3. **Fallback always.** No WebGL 2, failed import, or JavaScript off → the static ordered list of 18 stations and the route planner stay usable. Keep `[data-n3d-fallback]` and its `hidden` toggle.
4. **Reduced motion.** `prefers-reduced-motion: reduce` → no animation loop, no train motion, no idle camera drift; draw one still frame and redraw only on selection, route change or resize.
5. **Lifecycle.** Pause off-screen (`IntersectionObserver`) and when the tab is hidden. Dispose geometries, materials, canvas texture and renderer on `pagehide`. Cap DPR (1.75 desktop, 1.25 small/low-core) and turn antialiasing off there.
6. **Data is the source.** Stations come from `src/data/line.ts` via the page's JSON block; route planning uses `planRoute()` from `src/utils/network.ts` (Dijkstra). Do not hardcode coordinates, names or counts in the scene.
7. **Honest labels.** Ride time is an estimate from timetable offsets. It is not live tracking. The visual style stays within the existing palette (`#07131f`, `#0d3540`, `#7ff3ee`, `#ffb648`) and the girih/rosette geometry language.
8. **API contract.** `/api/v1/*` files are static build output from `src/utils/api.ts`. Changes must keep `meta.apiVersion` / `dataVersion`, the OpenAPI document, and the e2e contract test in `tests/e2e/v7.spec.ts` in sync. Never add personal data, secrets or write endpoints to the static API.
9. **Tests to run after changes:** `npm run build`, `npm run check`, `npm run test`, `npx playwright test tests/e2e/v7.spec.ts`. Look at a real screenshot of the section at 1440 and 390 before claiming it looks right.
