# V9 — Performance Report

## Measured: V9 home, production build

Method: `astro build` → `astro preview` on `127.0.0.1:4321` → installed Chrome via Playwright, viewport **1440×900**, CDP network cache **disabled**, resource `transferSize` + navigation `transferSize` summed. One run on 26 December 2026. This is a local lab sample, not field data.

| Metric | V9 measured |
|---|---|
| Initial page transfer before 3D | **494,208 B** |
| Resource requests before 3D | 24 |
| Image requests before 3D | 3 |
| Font bytes | 281,276 B (Vazirmatn weights + Manrope) |
| First contentful paint (local) | **696 ms** |
| DOMContentLoaded / load (local) | 407 ms / 409 ms |
| Transfer after 3D scene ready | **682,688 B** |
| Resource requests after 3D | 25 |
| Lazy Three.js chunk | 188,480 B |
| V8 baseline (same lab method, V8 pass) | 699,607 B before 3D / 888,087 B after |

The measurement stops when the 3D section has initialised. It does **not** represent the cost of scrolling the entire page and loading every showcase/tour/city image.

## What changed for performance in V9

- V9 hero uses a 59 KB WebP home screenshot as the main product image; the old archival photo preload was removed from the home page.
- Favicon switched from the 89 KB original `logo-196.png` to the optimized 25 KB `logo-192.png`.
- Product-tour screenshots 2–7 are not requested until their step is activated; the first screenshot carries the eager load.
- Lazy loading and the split Three.js chunk are retained; the 3D scene still loads only near its section.
- Vanilla scripts are small and event-driven (`v9-tour.ts`, `v9-showcase.ts`, `v9-hero.ts` use passive scroll/rAF throttling).
- No new runtime dependency was added (no GSAP/Motion/Theatre).

## Not measured

- Lighthouse / PageSpeed scores and Core Web Vitals field data (LCP, INP, CLS).
- Mobile CPU/GPU frame times, memory and battery.
- Whole-page transfer after scrolling all V9 sections (seven app screenshots, showcase thumbnails and photos add weight on demand).
- Compressed `brotli`/server CDN transfer on the deployed host; local numbers are from the preview server with cache disabled.
- Firefox/Safari loading behaviour.

## Interpretation

Initial transfer is lower than V8 in this lab run despite the new sections, mainly because two large assets are no longer preloaded and the tour screenshots load on demand. The full experience is still image-rich: users on slow connections will load screenshots progressively as they scroll. Further optimisation (AVIF for screenshots, responsive screenshot sizes) is possible but was not done in this pass.
