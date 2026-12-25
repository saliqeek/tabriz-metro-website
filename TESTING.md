# Testing

## Commands

```bash
npm run check      # Astro + TypeScript strict check
npm run test       # Vitest unit tests (deterministic clock)
npm run build      # static production build (58 pages)
npm run test:e2e   # Playwright against the built site (astro preview)
```

Playwright uses the locally installed Chrome (`channel: 'chrome'`). Set `PW_CHANNEL=msedge` to use Edge. Playwright browser downloads were blocked in the build location, so the config intentionally uses the system browser.

## What is covered

Unit tests (`tests/unit/`):

- Station indexing, station order and canonical names; invalid ids.
- Weekday and Friday/holiday first and last departures, trip counts, ordering.
- End-of-line and out-of-range stations; empty data; malformed trip rows.
- Next departure at or after a fixed clock, exact-boundary arrival, midnight handling, after-last-train.
- Direction derivation, ride time, stops between stations.
- Trip planner: walking time, waiting, arrival; reverse direction; invalid origin/destination; no service after the last train.
- Persian/Arabic digit conversion and search normalization (ی/ي, ک/ك, ZWNJ, whitespace).

Browser tests (`tests/e2e/site.spec.ts`, desktop Chrome + Pixel 7 mobile profile):

- All 22 main routes load directly with HTTP 200, correct `lang`/`dir` and one `h1`.
- Persian default and English homepage, language switch keeps the page.
- Theme toggle and persistence, mobile menu with Escape.
- Route explorer selection, station panel and direction switch.
- Hero live chip: computes a real `HH:MM` next departure from the timetable with the browser clock fixed to a Wednesday morning, and shows the "Next train today · Towards Noor" label.
- Station clock: 18 tick buttons; selecting a tick stops auto-rotation, moves the hand (`--hand`), updates the hub (index, names, hub label for Salar Melli), sets the link to the station page, and the previous/next buttons wrap around.
- Theme compare slider: moving the range input updates `--pos` on the frame.
- Persian search demo: Arabic-yeh query finds Meydan-e Sa'at, unknown text shows the empty state, clear restores all 18 stations and the count.
- Station search (Arabic yeh query), empty state and direction filter.
- Schedule next-departure calculation, holiday switch, full list toggle, terminal station state.
- Trip planner validation and result (browser clock fixed to a weekday morning so trains are running).
- Gallery lightbox with keyboard; FAQ accordion; download links and absence of an unverified Bazaar link.
- 404 status and navigation; all images load; internal links resolve; no console errors.
- No horizontal overflow at 320, 360, 390, 430, 768, 1024, 1280, 1440, 1920 px in Persian and English.
- Reduced motion: no `.reveal` content stays hidden; looping showcase animations are off.
- Keyboard: skip link and first navigation stop.

## Manual checks not automated

- Screen-reader pass with NVDA/VoiceOver was not run.
- Lighthouse was not run (the Lighthouse package could not be installed in the build environment). No score is claimed.
- Real Android devices and Cafe Bazaar listing were not tested (store listing not public).
