---
name: visual-qa
description: How to verify visual and functional quality of the Tabriz Metro website after changes.
---

# Visual QA

1. `npm run check` → 0 errors. `npm run test` → vitest. `npm run build` → 58 pages. Start preview on `127.0.0.1:4321` (never 0.0.0.0).
2. Playwright scripts (Chrome channel; `playwright` + `sharp` are local via e2e deps) at 1440×900, 390×844, plus 768/1920 sanity: load `/`, `/en/`, `/features/`, `/stations/`, `/schedule/`, `/download/`; assert `scrollWidth - clientWidth === 0`, 0 console/page err
