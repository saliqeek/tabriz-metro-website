# Content Source and Verification Matrix

Audited source: `https://github.com/saliqeek/tabriz-metro`, commit `853915338642df875191cad9f1da04a42ce74147` (cloned 2026-12-25). Snapshot recorded in `src/data/source-manifest.json`.

## Verified claims and sources

| Content | Source in app repo | Verified value | Public | Caveat |
|---|---|---|---|---|
| App name | `lib/l10n/app_fa.arb`, `README.md` | مترو تبریز / Tabriz Metro | Yes | — |
| Platform | `pubspec.yaml`, `android/app/build.gradle.kts` | Android; min SDK 24 (Android 7+) per store listing notes | Yes | Stated as Android 7+ |
| Technology | `pubspec.yaml`, `README.md` | Flutter/Dart, Material 3, Riverpod 3, go_router, flutter_map, geolocator, flutter_local_notifications | Yes | — |
| App version in repo | `pubspec.yaml` | `1.1.4+7` | Internal | Not shown on site as released |
| Latest public GitHub release | GitHub API `/releases/latest` | `v1.1.3`, published 2026-12-25, assets: 4 APKs, `.sha256` sidecars, `checksums.txt` | Yes | Site links to `releases/latest`; shows v1.1.3 as "latest public release (2026-12-25)" |
| Licence | `LICENSE` | MIT | Yes | Fonts and map data have separate licences |
| 18 stations, order, names | `data/tabriz-metro-line1-schedules.json` | Eyl Goli … Noor; Salar Melli (Qotb) marked `isHub` | Yes | Copied verbatim by `scripts/sync-data.mjs` |
| Directions | same file | `eyl-goli-to-noor`, `noor-to-eyl-goli` | Yes | — |
| Weekday timetable | same file | 60 trips Eyl Goli→Noor 05:55–20:40; 61 trips Noor→Eyl Goli 06:15–21:15; 15 min headway; source `زمانبندی مهر ماه1404 (1).pdf`, updated `1404/06/31` | Yes | Historical source data; real service may differ |
| Holiday timetable | same file | 49 trips 07:30–20:18; 50 trips 07:40–20:44; 16 min headway; source `جمعه و تعطیلی.pdf`, updated `1404/03/17` | Yes | Same |
| Full trip duration | `line.tripDurationMinutes` | 35 minutes | Yes | Timetable value |
| Station coordinates | `data/stations-geo.json` | 18 stations from OSM relation 6168103, all `verified: false`; `salar-melli` matched to OSM "Meydan-e Qotb" by order | Yes, with warning | Not field-verified; ODbL attribution |
| Web demos | `lib/domain/schedule/schedule_engine.dart`, `lib/domain/trip/trip_planner.dart` | Ported to `src/utils/timetable.ts` | Yes | Labelled as web demos |
| Search normalisation | `lib/core/utils/persian.dart` | Ported to `src/utils/persian.ts` | Yes | — |
| Features | `README.md`, `lib/features/*`, `lib/l10n/*.arb` | Next trains, smart schedule, schematic line map, city map, timetable, search, trip planner, automations, settings, updater | Yes | Described as timetable estimates |
| Reminders | `README.md`, `lib/features/automations/*` | Leave-now, destination alert one stop early, last-train reminder, commute shortcut, auto nearest station | Yes | Local notifications |
| GitHub updater | `lib/domain/update/releases.dart`, `lib/features/update/*` | Checks GitHub Releases stable/beta, SHA-256 verification before install | Yes | Not described as a security guarantee |
| Cafe Bazaar build | `CHANGELOG.md` 1.1.4, `docs/store-files/listing.md`, `lib/core/config/app_config.dart` | Separate build hides GitHub controls, uses Bazaar update/rating flow | Yes | Listing not public yet |
| Privacy | `PRIVACY.md` (updated 25 Dec 2026) | No account, no ads/tracking, local storage, on-device location, OSM/CARTO tiles, GitHub Releases, Bazaar | Yes | Reproduced in both languages |
| App icon/logo | `assets/logo/`, `docs/store-files/icon-512.png` | Original artwork | Yes | Used as-is |
| Screenshots | `docs/screenshots/{fa,en}-{light,dark}-*.webp` | 32 real screenshots, 780×1688 | Yes | Stored in app repo (last updated with app releases) |

## Discrepancies and owner-verification items

1. **Support email.** `PRIVACY.md` (both languages), `README.md` and `AppConfig.developerEmail` use `dev.cfg.ir@gmail.com`. The Cafe Bazaar build About screen and `docs/store-files/listing.md` use `salitubex@gmail.com`. The website publishes a single address, `dev.cfg.ir@gmail.com`, from `src/config/site.ts`. **Owner action:** confirm the public support inbox (or change `supportEmail`).
2. **Cafe Bazaar listing URL.** `AppConfig.bazaarWebUrl` is `https://cafebazaar.ir/app/ir.irdev.tabriz_metro`, but the page returned HTTP 404 on 2026-12-25 and `listing.md` says the draft is waiting for publisher verification and review. No Bazaar CTA is shown. **Owner action:** after the listing is approved, set `bazaarListingUrl` in `src/config/site.ts`; the Download page will show it automatically.
3. **App version vs latest release.** The repository `pubspec.yaml` is `1.1.4+7`, but the newest public GitHub release is `v1.1.3`. The website never claims 1.1.4 is downloadable; it links to `releases/latest` and displays the observed latest public release (`v1.1.3`, 2026-12-25) in `src/config/site.ts`. **Owner action:** update those two constants (or automate from the GitHub API at build time) when a new release is published.
4. **Timetable freshness.** The source posters are Mehr 1404 (`1404/06/31` and `1404/03/17`). The site shows these dates and disclaimers everywhere timetable data appears. No newer verified poster exists in the repository. **Owner action:** supply a newer poster/timetable if service changed.
5. **Holiday calendar.** `data/iran-holidays.json` has `needsReview: true`; lunar dates are computed and may be off by one day. The website therefore does not auto-classify holidays in the schedule explorer; the user chooses the timetable type. The station panel's "next train today" uses Friday = holiday, others = weekday, labelled with the schedule type in the site copy (see `stations/panel next train`).
6. **Station coordinates.** All `verified: false`; Salar Melli matched to OSM "Meydan-e Qotb" by route order. Shown with the warning and OSM attribution.
7. **Site URL.** `astro.config.mjs` defaults to `https://tabriz-metro-website.pages.dev` and `public/robots.txt` uses the same host. **Owner action:** set the real production URL as `SITE_URL` and update `robots.txt`.
8. **Owner/author name.** `README.md` names Salar Havizari with `dev.cfg.ir@gmail.com`; used on the About page.

## Things deliberately not published

- No ratings, download counts, user counts, reviews, awards, press mentions or social links (none are verified).
- The app pages do not publish fares, opening hours, station facilities, parking or accessibility information (not in the app source). Since V5, the separate `/guide/` page publishes some of these **as public operator facts, each with a source and check date**, and never as app features (see the section at the end).
- No real-time train tracking, live service alerts or GPS claims.
- No claim of official affiliation with Tabriz Urban Railway Organization, Tabriz Municipality or the metro operator.
## V5 guide sources (public operator facts, not from the app repo)

Page: `/guide/` (fa) and `/en/guide/` (en). All links were checked on 2026-12-26 (= 5 Dey 1405). The guide is independent content and does not change what the app or its timetable claim. Full research notes and confidence levels: `docs/research/REFERENCE-RESEARCH.md`.

| Guide fact | Source | Source date | Caveat shown on the page |
|---|---|---|---|
| Operator: سازمان حمل‌ونقل ریلی شهرداری تبریز (قطارشهری تبریز و حومه), site tabrizmetro.ir | Official website http://tabrizmetro.ir/ | checked 2026-12-26 | Independence notice |
| Line 1 is the only operating line; 18 stations, El Goli ↔ Noor Laleh; phases in Shahrivar 1394, 1395, Bahman 1398 | Official station table and network pages | — | — |
| Length: 17.2 km official network page; ~18 km in 2026 report | http://tabrizmetro.ir/?PageID=69; http://tabrizmetro.ir/?MID=21&Type=News&id=1926 | report 2026-12-05 | Both official values are shown |
| Hours: every day 06:00–22:00 | Official report, id=1926 | 2026-12-05 | — |
| Thursday/Friday/holidays 07:30–21:00 | Official notice, id=1929 | 2026-12-08 | Notices are not fully consistent; check the day's official timetable |
| Headway about 15 minutes | IRNA https://www.irna.ir/news/86028360/ | 2025-12-17 | — |
| 1404 fare: 4,400 toman card / 5,000 toman paper single, from 1 Farvardin 1404 | Official fare notice http://tabrizmetro.ir/?ID=1567&MID=21&Type=News | 2025-03-17 | — |
| Reported 1405 fare: 6,000 / 7,000 toman from 6 Farvardin 1405 | ILNA report | Farvardin 1405 | Not confirmed on the official site |
| Free travel: Manzelat card and Behzisti card | 1404 fare notice | 2025-03-17 | Attributed to the 1404 notice |
| Lines 2, 3, 4 under construction; approximate lengths and station counts; no opening dates | Official report, id=1926 | 2026-12-05 | — |
| New entrances and 10 escalators at Salar-e Melli, Meydan Qonqa, Imam Hossein, Shahid Bakeri (Laleh) | Official release, id=1902 | 2026-11-03 | — |
| Escalators/lifts are station equipment; no per-station accessibility list found | Official equipment page | — | Stated as unknown per station |
| Line 1 does not serve the airport or railway station | Derived from the official 18-station list | — | — |

Open items for the owner: review the 1405 fare once the operator publishes it; re-check hours and line status before each release (the guide states its check date).
