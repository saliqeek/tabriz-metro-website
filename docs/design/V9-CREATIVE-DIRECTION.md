# V9 — Creative Direction

**Campaign line:** «از شهرِ اولین‌ها، تا مسیرهای فردا.» / “From the city of firsts, to tomorrow’s routes.”
**Product line:** «همراه هوشمند شما در مسیرهای متروی تبریز.» / “Your smart companion on Tabriz Metro Line 1.”

## 1. Brief and audit

The V9 brief asked for a product-launch website for the real Tabriz Metro Android app, not a generic city or transport portal. The V8 site was accurate and accessible, but the home page still read as a sequence of information sections: a photo-first hero that did not put the app at the centre, static capability rows, an archival photo archive, and the city material spread over several bands. The creator credit lived only in the footer.

V9 changes the home narrative to one continuous story:

1. A cinematic Tabriz stage that introduces the app immediately.
2. Four verified product facts.
3. A sticky seven-step product tour using real app screens.
4. The real Line 1 explorer and 3D scene.
5. The working trip planner.
6. A sourced Tabriz chapter with real archival photographs.
7. A real-screenshot app showcase with language and light/dark switches.
8. Live next-train, Persian search and theme comparison.
9. How to use, offline/privacy/open-source trust, FAQ, final download and visible creator credits.

Useful V7/V8 functionality was kept: 18 real stations, the shared timetable, the route graph, `/api/v1/` data, the WebGL 2 scene, live demos and all secondary pages.

## 2. Creative references — principles only

Bevel and YumLog were studied as references for product-launch craft (from public pages and award listings on 26 December 2026):

- Put the product interface in the centre of the story; explain it before listing details.
- Give each capability its own visual moment rather than six identical cards.
- Use device presentation, depth and soft atmosphere to create a premium feel.
- Keep one recognisable identity through a long page.

No layout, asset, illustration, animation or copy from those sites was copied or downloaded. The Tabriz identity below is original.

## 3. Tabriz visual language

The design draws on four real references:

- **Blue Mosque tilework:** turquoise and cobalt accents, girih grids and star rosettes, used in the hero vault, city pattern and small markers.
- **Historic Bazaar brick vaults:** warm dark brick and stone backgrounds, arch geometry in the hero, city and final chapters.
- **Saat Tower:** the idea of a city mark of time; used through the 18-station clock (kept from V8) and the time-led product story.
- **The metro route:** a real 18-stop line, drawn from shared station order and reused as the connective motif.

Palette roles: midnight ink for cinematic stages, warm stone/porcelain for reading surfaces, turquoise for interaction and route, brick copper for editorial accents, antique gold for the primary download action and route endpoints.

## 4. Product truth rules

- The app is an independent product; the disclaimer stays in the footer, credits and trust section.
- Times are timetable estimates from the published Line 1 data, not live GPS or operational status.
- No invented users, ratings, download counts, awards, partners or endorsements.
- No store link is shown until a verified listing exists (`bazaarListingUrl` stays `null`).
- Screenshots are the real app captures in `public/images/screenshots/`.
- City photographs are the existing licensed archival photos; the sources and dates are printed on the page.

## 5. What V9 is not

- Not a full WebGPU rewrite. The production 3D scene remains Three.js WebGL 2; see `docs/engineering/V9-3D-ARCHITECTURE.md`.
- Not an Android app change. No Android source exists in this workspace.
- Not a backend, admin panel, account system or live-feed product.
- Not deployed or pushed. Those need owner approval.
