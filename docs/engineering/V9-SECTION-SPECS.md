# V9 — Section Specifications

Home entry: `src/components/pages/Home.astro` (`BaseLayout` with `v9` flag). Copy: `src/i18n/{fa,en}/v9.ts`.

## 01 — Navigation (`Header.astro`)
Floating glass pill. Links: Product (`/#product`), Features (`/#features`), Metro Line (`/#line`), Stations (`/stations/`), App Preview (`/#preview`), About & Credits (`/credits/`). Includes planner shortcut, language switch, theme toggle and download CTA. On the home page, a scroll listener marks the section crossing 42% of the viewport with `is-section-active` and `aria-current="location"`. Existing mobile focus trap is kept.

## 02 — Hero (`V9Hero.astro`)
- `h1`: «از شهرِ اولین‌ها،» + «تا مسیرهای فردا.» / “From the city of firsts,” + “to tomorrow’s routes.”
- Product statement, short description, primary CTA to `/download/`, secondary CTA to `#line`.
- Dark stage with original vault/girih SVG, Blue Mosque-inspired star grid, warm copper glow.
- Real 18-station Line 1 path built from `src/data/line.ts`; nodes illuminate in station order; hub node has a pulse ring; an SVG train travels the path.
- Real app home screenshot in a phone frame; live chip reads the next departure from `/data/timetable.json` with the same estimate labels as V8.
- Pointer and scroll depth move the vault/glow subtly (disabled for reduced motion).
- Full route is one `<svg role="img">` with a descriptive label; decorative geometry is `aria-hidden`.

## 03 — Proof (`V9Proof.astro`, `#product`)
Four verified facts as a `<dl>`: 18 stations, 1 supported line, 2 complete languages, 0 accounts required. Band: “Offline first · Privacy first · Built for Tabriz.” No invented statistics.

## 04 — Line 1 (`#line`)
`LineExplorer` (interactive 2D station explorer, direction toggle, station panel, next-train label) is followed by `Network3D` (real WebGL 2 18-station scene, route planning, marker selection, camera focus/reset, static fallback). Both reuse shared data and the existing working scripts.

## 05 — Trip planner (`#planner`, `V9Trip` via `TripDemo`)
Existing `TripDemo` web demo of the app planner: origin/destination, timetable type, walk minutes, validation, stop count, waiting/ride/arrival estimates. Copy labels all values as estimates.

## 06 — Product tour (`V9Tour.astro`, `#features`)
Sticky phone stage + seven scroll steps, each with its own real screenshot, benefit headline, body, chips and honesty note:
1. Next train (`fa-light-home`)
2. Line map (`fa-dark-map`)
3. Trip planner (`fa-light-trip`)
4. Smart timetable (`fa-light-timetable`)
5. Local reminders (`fa-dark-automations`)
6. Offline (`fa-dark-home`)
7. Persian search (`fa-light-stations`)

Language of screenshots follows the page language. Only the first screenshot loads initially; others are assigned when activated. On mobile the stage becomes a compact horizontal sticky strip (74px phone) above the scrolling steps. Dots are keyboard buttons with 24×24px targets and `aria-current="step"`.

## 07 — Tabriz chapter (`V9City.astro`, `#city`)
Dark brick/teal stage with real archival photos (`tabriz-blue-mosque-2012`, `tabriz-saat-tower-2014`) from the existing CC BY-SA 4.0 set, original arch line drawing, and four sourced facts: Historic Bazaar (UNESCO 2010), Blue Mosque (completed 1465), first Safavid capital (1501–1555), Saat Tower (completed 1934, source marked as needing field check). Each fact has an outbound source link. See `docs/research/V9-HISTORICAL-RESEARCH.md`.

## 08 — App showcase (`V9Showcase.astro`, `#preview`)
Real screenshots only. Controls: light/dark, Persian/English screenshot language, 8-screen rail (Home, Map, Timetable, Trip, Stations, Reminders, Settings, About). Active screen updates caption, counter, alt text and the accessible lightbox trigger. Lightbox is a native `<dialog>` with close, prev/next, arrow keys, Escape and focus return. This replaces the V8 gallery on the home page while keeping `[data-gallery]` and `[data-lightbox-open]` test hooks.

## 09 — Live product lab (`#live`)
`TimetableDemo` (compact) calculates the next train from the published timetable; `SearchDemo` runs the real Persian normalisation against all 18 stations; `ThemeCompare` keeps the light/dark slider with real screenshots. Each remains labelled as a web demo with timetable estimates.

## 10 — How to use (`V9Steps.astro`, `#how`)
Five steps on a single route line: choose station, pick direction/destination, check next train, plan trip, add a local reminder. Link to the full how-to page.

## 11 — Trust (`V9Trust.astro`, `#trust`)
Offline works/online needs, privacy items, links to GitHub repository, releases and privacy policy, MIT licence, and a dark callout that states times are estimates and not live GPS or an operational feed.

## 12 — FAQ (`#faq`)
Existing accessible `FaqList` accordion, first item open, link to all questions.

## 13 — Final download (`V9Final.astro`, `#download`)
Closing stage with real dark app screenshot, route motif, title «مسیر خود را بشناسید. هوشمندانه حرکت کنید.» / “Know your route. Move smart.” Primary CTA to `/download/` (verified details and GitHub release link), secondary CTA to the verified GitHub latest release, last observed version label, Bazaar availability note. No QR code is shown because no verified direct APK/store URL is published.

## 14 — Creator credits (`V9Credits.astro`, `#credits`)
Visible composition: “Design and development: شرکت ایران دولوپر (IRAN DEVELOPER)”, “Project lead: Salar Havizari”, company site link, credits/licences link, independent-product note. The footer repeats the credit block on every page.

## 15 — Footer
Keeps product/explore/support/legal navigation, real logo, language link, GitHub releases, source code, support email, privacy, disclaimer, OSM/font licences, copyright, plus the V9 credit block and wordmark.
