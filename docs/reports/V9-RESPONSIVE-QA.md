# V9 — Responsive and Visual QA

Browser: installed **Google Chrome** via Playwright, desktop and Pixel 7 emulation. No Firefox, Safari/WebKit or real device was run.

## Visual review performed

| View | What was checked | Result |
|---|---|---|
| 1440×900 | FA and EN home: hero fold, proof, tour, planner, city, 3D, dial, showcase, theme compare, search, trust, final, credits | Reviewed screenshots; no blocking layout defect after fixes |
| 1440×900 dark | Proof, showcase, trust | Dark tokens render correctly; no unreadable panels |
| 1280×900 | Home fold and navigation | Navigation hidden at first (scrollbar reduced layout width below 1280 breakpoint); breakpoint lowered to 1220px and re-checked |
| 768×1024 | Home fold | Hero stacks properly; CTAs and phone remain usable |
| 390×844 | Home fold, tour, showcase, final | Compact sticky tour stage added after the first pass |
| 360×800 | Home fold | No clipping; CTAs stack full width |
| 1440×900 | `/stations/` and `/download/` | New warm header/footer tokens sit correctly; content remains readable |

## Automated responsive checks

- `tests/e2e/site.spec.ts` runs `/` and `/en/` at **320, 360, 390, 430, 768, 1024, 1280, 1440, 1920 px** and asserts document scroll width minus viewport ≤ 1px. **Passed (78/78 full suite).**
- Mobile project uses Pixel 7 emulation for all tests, including tour, showcase switches, search, planner, lightbox and mobile focus trap.
- V9 anchor test confirms `#features` lands below the fixed header (scroll margin 96px).
- Console errors are collected in `site.spec.ts` across the route tests; final suite showed none except the intentional 404 route excluded by design.

## Defects found in V9 and fixed

1. **Hero route labels collided with copy** — removed end labels from the SVG; route names remain in the count chip and accessible label.
2. **Route line reduced text contrast on desktop** — lowered route height/opacity and added a horizontal mask.
3. **Mobile product tour hid the active step behind the stage** — changed mobile stage to a compact horizontal strip (74px phone), moved the reading line below the sticky stage, and added step scroll margins.
4. **Tour dot targets were 6px tall** — replaced with 24×24px buttons with inner bars.
5. **At 1280px the full nav was hidden by scrollbar width** — lowered the desktop nav breakpoint to 1220px; 1280 screenshot re-checked.
6. **Stray full-width orange progress line outside the floating header pill** — hidden on V9 header; active-section indicator remains.
7. **Small light-theme labels below 4.5:1** — darkened copper and teal tokens (calculated check in `docs/design/V9-DESIGN-SYSTEM.md`).
8. **Initial load grew with seven tour screenshots** — only the first screenshot now loads initially; others load when their step activates.

## Not checked in this pass

- Visual review of every secondary page at every width (tokens changed globally, but only `/`, `/en/`, `/stations/` and `/download/` were visually viewed).
- 1024px, 430px and 1920px screenshots (covered by the automated width check only).
- Real iOS/Android browsers, Safari, Firefox, foldables, landscape phones, 200% browser zoom or Windows text scaling.
- Full-page pixel comparison or visual regression baseline.
- Temporary screenshot and script files were kept in the system temp folder and deleted after the report.
