# Creative Direction — Tabriz Metro Website (V4/V5)

## 1. Selected concept: "The Line, in Its Own Pictures"

The site is built around one idea: **the line shows itself**. Real, dated photographs of Tabriz Metro Line 1 are treated as an archive, not as decoration. Six station entrances, photographed in October 2015, are laid out as a numbered index in line order (01 Eyl Goli → 06 Ostad Shahriar), and the same photograph opens that station's own page when one exists. Every photo carries its date, photographer and licence next to it.

On top of that archive sits the product: an interactive line explorer, a next-train demo, a station clock and real app screenshots. The photographic layer gives the place; the product layer gives the tool. The visitor should feel: *this city is real, this line is real, and here is a calm, honest tool for it.*

**The emotional goal:** recognition and quiet confidence. A passenger should recognise the entrance of their station and trust the numbers because the site never pretends to know more than it does.

## 2. Directions explored and rejected

1. **Cinematic dark route-film (3D camera moving along the line).** Rejected. There is no free-licensed video of Tabriz Metro, and a WebGL/Three.js film would have added heavy JavaScript and a synthetic look to a subject whose whole value is authenticity. It would also have risked spectacle without truth.
2. **Bold typographic manifesto.** Considered and kept only as a supporting layer (station marquee, chapter thread). Pure typography would have hidden the strongest asset discovered in research: genuine archival photographs of the stations.

## 3. Reference research (what was learned, not copied)

Full notes and URLs: `docs/research/REFERENCE-RESEARCH.md`.

| Reference | Lesson taken | Deliberately not copied |
|---|---|---|
| Godly (curated grid) | Restraint; a small number of strong items with generous space | Its card layout, its hover effects, its brand |
| Awwwards editorial-font collection | One dominant motif per view; type-led hierarchy | Any specific layout or type pairing |
| SFMOMA | Image-led institutional calm; captions as part of the design | Cookie/promo walls, navigation structure |
| NZZ | Editorial hierarchy and quiet grey support text | The newsletter/cookie overlays seen while inspecting |

The Android app repository was inspected for product truth, and Wikimedia Commons was searched in English and Persian for Tabriz Metro photographs.

## 4. Audience and what each screen must answer

- **Daily Line 1 riders:** "When is my next train, and where is my station?" → hero next-train chip, station dial, station pages.
- **First-time visitors and tourists:** "What is this line, where does it go?" → line archive in station order, line explorer, and the V5 guide (hours, tickets, lines under construction, airport answer).
- **People evaluating the app:** "What does it actually do, and can I trust it?" → real screenshots, feature rows, downloadable APK with checksums, independent-product notice.

## 5. Art direction

- **Composition:** archival photo first, caption second, UI chrome last. The home opens with a real 2018 train photograph and a phone; the next two movements are photographic (essay, then archive rail). Product demos sit lower, alternating plain and tinted sections.
- **Archive visual grammar:** plates are numbered (`01`–`06`) in Latin digits for a museum-index feel beside Persian and English station names; photographs have a slightly reduced saturation (0.82–0.9) so they read as documents, not ads; the 20px corners of the plates are the only soft shapes in the archive.
- **Typography:** Vazirmatn (Persian) and Manrope (Latin). Persian headlines are bold display weights with room to breathe; body copy has 1.95–2.0 line height; English names sit beside Persian names in small Latin type, never replacing them.
- **Colour:** petrol/teal line colour, warm amber accent for secondary status, a paper-white light theme and a deep petrol dark theme. Photography carries the colour; the UI stays quiet.
- **Persian-first RTL:** the rail scrolls right-to-left in Persian, arrows flip, numbers use Persian digits in Persian content, and the photo credit lines use LTR isolation so names like `Ziraksima · CC BY-SA 4.0` stay readable.

## 6. Motion principles

- Motion explains position, it does not perform: horizontal photo rails, small image scale on hover (1.035), reveal-on-scroll for text blocks, and the route-line animations that already existed.
- Everything respects `prefers-reduced-motion`; rails use native scroll (keyboard and touch work without JavaScript), and the previous/next buttons are progressively enhanced.
- No autoplaying video, no sound, no scroll hijacking, no new animation library.

## 7. V5 content layer (same direction, deeper)

The V4 archive gave the site a visual point of view. V5 gives it a **documentary text layer** that follows the same rule: every claim has a date and a source.

- New bilingual page `/guide/` (`/en/guide/`): Line 1 at a glance, officially announced hours, fares, the status of Lines 2–4, new entrances, accessibility caveat, and the list of sources with a check date.
- The guide uses the same archival photo grammar (a credited Khayyam platform photo as banner) and the same calm tables/hairline cards rather than marketing boxes.
- Where official statements conflict (for example daily hours vs. Thursday/Friday hours, or the 1404 vs. reported 1405 fare), the conflict is stated in the open instead of being smoothed over.

## 8. What makes it distinctive

- A metro website that **indexes its own line photographically**, station by station, with dates and authors.
- A site that says "we do not know" where it does not know: estimates are labelled, coordinates are marked unverified, the guide notes which official notices disagree.
- A bilingual, RTL-native, static site with no trackers, no cookie banner, no external hotlinks and no AI-generated imagery.

## 9. V6 — three directions, one selected

The V6 brief asked for a more distinctive, interactive and three-dimensional experience. The art direction was re-opened, three directions were compared against the same criteria, and the existing documentary identity was kept as the base.

| Criterion | A. "Archive as the hero, girih as the ink" (selected) | B. "Saat dial instrument" | C. "Dark cinematic 3D route film" |
|---|---|---|---|
| Originality | High: real archive + authored Tabriz geometry | Medium-high | Medium: a WebGL metro hero is common |
| Clarity | High: photo and facts stay first | Low-medium: dials compete with content | Low: spectacle delays the message |
| Relevance to Tabriz | High: line photos, Blue Mosque kite geometry, star-and-cross tile module | High on the clock tower only | Low: a generic tunnel scene claims Tabriz |
| Visual sophistication | High, restrained | Medium: decorative overload | Medium-high but heavy |
| Mobile usability | High: no WebGL, small CSS | Medium: many moving dials | Low: GPU/battery cost on low-end phones |
| Animation potential | Medium: route, rosette, frieze, route steps | High | Very high |
| Technical feasibility | High: native CSS/SVG, no dependency | Medium | Medium: three.js/OGL + fallbacks |
| Long-term consistency | High: extends V4/V5 | Low: fights the archive | Low: synthetic imagery breaks the evidence stance |

**Selected: A.** "The line in its own pictures" stays the spine; original Tabriz geometry becomes the ink around it.

- **Hero:** unchanged photo-first stage, route-thread, live chip and tilted phone. Added a depth layer: a slowly turning whirling-kite rosette (derived from the documented Blue Mosque portal geometry) behind the frost veil; it shifts 9/7 px with the pointer on fine-pointer devices, giving depth without touching the photograph.
- **How it works:** the five step cards are now **stations on one route line** (`RouteSteps.astro`) with a warm interchange node on step 3.
- **Ornament frieze:** an eight-pointed star and cross band (the classic Tabriz tile module) closes the footer and divides the guide before the sources. Decorative only, `currentColor`.
- **Motion and depth, not WebGL:** three.js (MIT, ≈125 KB gz), OGL (Unlicense, ≈29 KB gz) and CSS/SVG depth were evaluated. The project rule — no WebGL unless a real need is proven — stands: the page ships 10 KB of JS. A WebGL island becomes justifiable only when a scene adds information the photos cannot show, is loaded with `import()` on interaction, has a static poster, and fits a revised budget.
- **Unchanged:** the token palette, Vazirmatn/Manrope families, photo credits, content and routes. Font files are now served as WOFF2 first.
- **Honesty:** the rosette and frieze are original geometry studies; they are not replicas of a specific tile panel, not official Tabriz Metro artwork, and no station is claimed to contain them.
