# Reference Research — Tabriz Metro Website (V4/V5)

All references below were opened in the working session and viewed as rendered screenshots (desktop, 1280–1440 px) unless stated otherwise. Nothing here is copied: each entry records the principle extracted and what was deliberately left out.

## 1. Visual and editorial references

| Reference | URL | What was studied | Lesson applied | Not copied |
|---|---|---|---|---|
| Godly | https://godly.website/ | Curated gallery of contemporary sites | Restraint: a few strong items with space beat many equal cards. Drove the removal of three generic card grids from the home page and the archive rail's single row per group. | Card grid layout, featured-site styling, type choices |
| Awwwards — editorial font collection | https://www.awwwards.com/websites/fonts/ | Typographic, editorial-led sites | One dominant motif per viewport; headlines carry the section | Any layout, font pairing or interaction |
| SFMOMA | https://www.sfmoma.org/ | Image-led institutional site | Large images with caption-as-design; quiet chrome around art | Cookie wall and promotional strips seen during the visit |
| NZZ (Neue Zürcher Zeitung) | https://www.nzz.ch/ | Editorial hierarchy in a daily publication | Clear H2 hierarchy, muted support text, hairlines instead of boxed cards (used in the guide tables) | Newsletter and consent overlays; its column system |

Limitations: these pages were reviewed as static renders; timed motion and logged-in states were not evaluated. Bevel Health and YumLog were named in an earlier brief but no public pages for them were inspected for V4, so no lessons are claimed from them.

## 2. Imagery sources

- **Wikimedia Commons** — searched by station names in English and Persian via the MediaWiki API (`action=query&prop=imageinfo&iiprop=url|size|sha1|extmetadata`).
  - Found the October 2015 series by **Ziraksima** (six station entrances, own work, CC BY-SA 4.0) and platform/underpass photographs by **AmirAK** (CC BY-SA 4.0).
  - Chosen: `ElgoliStation.jpg`, `SahandStation.jpg`, `EmamRezaStation.jpg`, `KhayyamStation.jpg`, `29BahmanStation.jpg`, `OstadShahryarStation.jpg`, `Khayyam Metro Station2.jpg`, `Khayyam Metro Station.jpg`, `Sahand Station2.jpg`.
  - Rejected: an authority-building photo (`TURO Building.jpg`, not about stations) and any image whose licence or author could not be read from `extmetadata`.
  - Each candidate was viewed by eye (contact sheets) before use. `Khayyam Station2` and `Sahand Station2` were noted as near-identical compositions; they appear together only in the secondary rail and are never presented as different subjects.
  - Full metadata: `src/data/media-assets.json`, attribution: `docs/assets/ASSET-CREDITS.md`, `docs/media/PHOTO-CREDITS.md`, public page `/credits/`.
- **No free-licensed video** of Tabriz Metro was found, so the site has no video and no fake motion substitute.

## 3. Product and data sources

- **Android app repository** `https://github.com/saliqeek/tabriz-metro` — inspected 2026-12-25/26: default branch `main`, commit `853915338642df875191cad9f1da04a42ce74147`, latest public release `v1.1.3` (2026-12-25), licence MIT. Used for features, screenshots, privacy wording, timetable logic and the source manifest. Recorded in `docs/research/CONTENT-SOURCE.md`.

## 4. Passenger facts research (V5 guide)

Research method: operator website and notices, then news agencies quoting the operator. Every fact below is published on `/guide/` with its source and the check date (26 December 2026 = 5 Dey 1405). Facts that could not be confirmed were either published with an explicit caveat or omitted.

| Fact | Source | Date of source | Confidence |
|---|---|---|---|
| Operator identity: سازمان حمل‌ونقل ریلی شهرداری تبریز (also سازمان قطارشهری تبریز و حومه) | http://tabrizmetro.ir/ | checked 2026-12-26 | High |
| Line 1 is the only operating line; 18 stations, El Goli ↔ Noor Laleh | http://tabrizmetro.ir/?PageID=17 and official report | 2026-12-05 | High |
| Line length 17.2 km (network page) vs ~18 km (2026 report) | http://tabrizmetro.ir/?PageID=69 and http://tabrizmetro.ir/?MID=21&Type=News&id=1926 | 2026-12-05 | Both official; the site shows both |
| Opening phases: Shahrivar 1394, 1395, Bahman 1398 | http://tabrizmetro.ir/?PageID=69 | — | High (phases as stated by operator) |
| Daily hours 06:00–22:00 | Official report http://tabrizmetro.ir/?MID=21&Type=News&id=1926 | 2026-12-05 | High for that date |
| Thursday/Friday/holiday hours 07:30–21:00 | Official notice http://tabrizmetro.ir/?MID=21&Type=News&id=1929 | 2026-12-08 | Medium-high; notices are not fully consistent, stated on the page |
| Headway about 15 minutes | IRNA https://www.irna.ir/news/86028360/ quoting the operator | 2025-12-17 | Medium-high |
| Fare 1404: 44,000 rials (card) / 50,000 rials (paper single) from 1 Farvardin 1404 | http://tabrizmetro.ir/?ID=1567&MID=21&Type=News | 2025-03-17 | High for 1404 |
| Fare 1405: 6,000 / 7,000 toman | ILNA https://www.ilna.ir/ (report, see page source list) | Farvardin 1405 | Low-medium; not confirmed on the operator site, page says so |
| Free travel: Manzelat card (veterans, war-disabled, martyrs' families); Behzisti card (disability) | 1404 fare notice | 2025-03-17 | High for 1404 |
| Line 2 (~23 km, 20 stations), Line 3 (~10 km, 10 stations), Line 4 (tram, ~19 km, 24 stations): under construction, no opening dates | Official report http://tabrizmetro.ir/?MID=21&Type=News&id=1926 | 2026-12-05 | High |
| New entrances and 10 escalators at Salar-e Melli, Meydan Qonqa, Imam Hossein, Shahid Bakeri (Laleh) | http://tabrizmetro.ir/?MID=21&Type=News&id=1902 | 2026-11-03 | High |
| Escalators/lifts are station equipment; no per-station accessibility list found | http://tabrizmetro.ir/?PageID=22 | — | High for existence, unknown per station |
| Line 1 does not serve the airport or railway station | Derived from the official 18-station list | — | High |

**Not published:** any per-station wheelchair accessibility, tactile paving, parking or staff assistance claims; walking distances to landmarks (sources disagree, e.g. Blue Mosque nearest station); a definitive current fare as fact; any opening date for Lines 2–4; any search volume, ranking or traffic figure.

### Competitor observations (qualitative, from search results for «مترو تبریز» and «نقشه مترو تبریز»)

- Travel-blog guides (respina24, flightio, seeiran, alibaba, wikiparvaz) and Wikipedia dominate the head term. Several carry stale hours (06:30–20:00, 13-minute headway) or mix planned stations with active ones.
- The operator site answers timetables as downloadable PDFs and hours changes as news posts, not as a dated page.
- Mapping apps (Balad, Neshan) own "where is station X" lookups but show no timetable.
- **Gap chosen:** sourced, dated Persian HTML answers about hours, fares, lines under construction and airport access, linked to the app's per-station timetables.

### Limitations

- No keyword-tool data was available; no search volumes, difficulty scores or positions are claimed anywhere.
- Ranking order could not be measured; observations are about which pages exist and what they contain.
- Several operator notices could not be re-fetched directly during the session; they are cited as reported by the researcher with their publication dates.
