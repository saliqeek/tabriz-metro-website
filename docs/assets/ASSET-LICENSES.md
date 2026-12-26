# ASSET LICENCES — V3

## Photographs (the only third-party imagery on the site)

All seven Tabriz photographs are published under **Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)**.
Licence text: <https://creativecommons.org/licenses/by-sa/4.0/>.

CC BY-SA 4.0 asks of every user: credit the author, link the licence, indicate changes, and share adaptations under the same licence. The site meets each point:

| Requirement | How the site meets it |
|---|---|
| Author credit | Photographer name in every on-page caption (`LineStory`, `CityBand`, hero credit line, `PageHead` credit, `/credits/` page, `docs/media/PHOTO-CREDITS.md`, `docs/assets/RESOURCE-REGISTER.md`) |
| Licence link | “CC BY-SA 4.0” written out and linked to the deed on `/credits/` and `/en/credits/` |
| Source link | Each photo links to its Wikimedia Commons file page on the credits page and in `docs/assets/ASSET-CREDITS.md` |
| Indicate changes | Captions say “archival photo”; the credits page states files were resized, re-encoded to AVIF/WebP/JPEG and cropped with CSS and colour-scrimmed in the layout; manifest `changes` field repeats it |
| Share-alike | The modified image files (in `public/media/photos/`) are derivatives and therefore stay under CC BY-SA 4.0. The credits page says so explicitly. The site's MIT code licence does not extend to the photos |

### Derivative files

| File pattern | Location | Change | Licence |
|---|---|---|---|
| `<id>-<w>.{avif,webp,jpg}` for widths 640, 960, 1440, 1920 (mosque: 640, 960) | `public/media/photos/tabriz-metro/`, `public/media/photos/tabriz-architecture/` | Downscaled, rotated to EXIF, re-encoded; CSS crops/grade on page | CC BY-SA 4.0, same authors |
| Source originals | **Not in Git** | — | CC BY-SA 4.0 |

Web display notes: the AVIF/WebP/JPEG files use CSS `object-fit: cover` and a light grade (`saturate(0.86–0.94)`, `brightness`, `contrast`); the hero adds dark petrol scrims behind the text.

### Attribution strings used

- “NicholasNCE, CC BY-SA 4.0, via Wikimedia Commons”
- “AmirAK, CC BY-SA 4.0, via Wikimedia Commons” (4 files)
- “Ehsanurmia, CC BY-SA 4.0, via Wikimedia Commons”
- “Neeku Shamekhi, CC BY-SA 4.0, via Wikimedia Commons”

### Share-alike boundary

- Photos are never `public/images/og-cover.png` content: the OG image stays the project's original artwork.
- No photo is combined into the logo or favicon mix.
- Any future reuse of these derivatives elsewhere must keep the CC BY-SA 4.0 licence and credit.

## Other assets

| Asset | Licence |
|---|---|
| App screenshots, logo | MIT (from `saliqeek/tabriz-metro`) |
| Vazirmatn, Manrope | SIL OFL 1.1 |
| Site code, tokens, SVG scene pieces still in `Hero.astro` route overlay, dial | MIT |
| OpenStreetMap station coordinates | ODbL 1.0 |
| Timetable data | as supplied in the app repo (see `docs/research/CONTENT-SOURCE.md`) |
