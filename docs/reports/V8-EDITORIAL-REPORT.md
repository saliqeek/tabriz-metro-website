# V8 Editorial Report

Date: 26 December 2026. Language pair: Persian (primary, RTL) and English (`/en/`, LTR).

## 1. What was reviewed

- Every existing Persian and English page was loaded in the browser during the V8 audit (home, features, stations, station detail, schedule, guide, how-it-works, download, FAQ, about, support, privacy, credits, 404).
- All new V8 copy blocks were written in both languages.
- Existing sourced service facts in `src/i18n/fa/guide.ts` / `en/guide.ts` were **not** rewritten or re-dated. Their check date remains 5 Dey 1405 / 26 December 2026, and the source list stays visible on `/guide/#sources`.

## 2. Changes made

| Area | Before | After | Reason |
|---|---|---|---|
| English hero title | “Move Through Tabriz, With Confidence.” | “The city is moving. Move with it.” | Matches the Persian V6/V7 title; removes promotional title-case tone |
| English hero subtitle / CTA | “A smarter companion… Discover…” / “Download App” | Practical companion wording; “Download the app”, “See features” | Same voice as Persian; shorter, concrete verbs |
| English offline title | “Your Metro Companion, Even Offline.” | “Your companion on the route, even offline.” | Same sentence-case human voice |
| English privacy title | “Your Journey Is Personal. Your Data Should Be Too.” | “Your route is personal. Your data should stay that way.” | Removes slogan rhythm; keeps the privacy meaning |
| Quick access (fa + en) | Did not exist | Eyebrow, heading, nav label, six labels + six short descriptions | New V8 navigation block; all names match real destinations |
| Service day (fa + en) | Did not exist | Title, intro, “Now, Tehran time”, axis note, weekday/holiday/direction labels | Explains that bars are timetable estimates and the marker is Tehran time |
| Service alerts (fa + en) | API only | Eyebrow, title, intro, live-feed disclaimer, upcoming/past badges, source label, archive labels, empty states | Makes closure scope and limits explicit; no fake alert language |
| Station atlas (fa + en) | Cards only | Atlas eyebrow/title/intro and rail label on directory and station pages | Explains the 18-stop order and hub |
| 3D section hint + reset | Hint mentioned pointer only | Hint mentions camera focus per station; new “Back to the first view” label | Reflects the V8 camera behaviour |
| 3D selected hub name | “۹ · سالار ملی (قطب) · قطب” | “۹ · سالار ملی (قطب)” | Removed duplicated hub word; fallback list and 2D explorer hub chip also de-duplicated |

No new marketing claims, statistics, reviews, awards or user stories were added.

## 3. Fact-check register

| Claim / data | Source in repo | V8 status |
|---|---|---|
| 18 Line 1 stations, order, names, hub | `src/data/tabriz-metro-line1-schedules.json` (copied from Android repo, commit in `source-manifest.json`) | Unchanged; verified by unit/e2e counts |
| Weekday/holiday first/last departures | same timetable (posters, Mehr 1404) | Used directly by the new service-day chart; marked as timetable estimate |
| Headway 15/16 minutes | same timetable | Unchanged |
| Full-line ride ~35 minutes | timetable `tripDurationMinutes` | Unchanged; existing “approximate” wording kept |
| Planned full-day closures (12 rows) | `src/data/metro-service-closures.json`; each row has a source string and Jalali/Gregorian date | Displayed with source; no live-feed claim added |
| No live disruption feed | `docs/engineering/DATA-ARCHITECTURE.md`; API `liveFeed: false` | Still explicit in the alerts UI |
| Official hours and fares, conflict note, unconfirmed 1405 fare | `src/i18n/fa/guide.ts`, `en/guide.ts`, check date 5 Dey 1405 | Not changed; ticket styling only |
| Archival photo dates/credits (Khayam 2018, Saat Tower 2014, Blue Mosque 2012, station photos 2015) | `media-assets.json`, page copy | Not changed |
| Tabriz history timeline expansion | — | **Not written**: no new sourced research in this pass; existing archival city band stays |

## 4. Editorial rules kept

- Persian: short sentences, natural verbs, no AI adjectives, no unsupported “first/only” claims.
- Keep qualifiers: timetable → «تخمینی / بر اساس جدول منتشرشده»; train marker → «نمایشی، موقعیت زنده نیست»; photos → «آرشیوی» with date; website → «مستقل».
- English: sentence case, plain verbs, same claims as Persian; no new content that is absent from Persian.
- RTL/Latin: source names, licence strings, dates and URLs remain isolated/LTR; Persian digits are used for UI numbers via `num()`.
- Empty/error states: direct, calm wording; no decorative animation on errors.

## 5. Remaining editorial gaps

- No full rewrite of older V2–V5 page copy beyond the specific items above.
- No sourced historical timeline/long-form Tabriz research in V8.
- No new fare or hours confirmation; owner should update the guide when official notices change.
- Station “facilities” and “nearby places” remain `null` in the API and are not described on station pages.
- English copy was read in code and checked in browser layout; a native-editor line edit is still recommended before a major launch.
