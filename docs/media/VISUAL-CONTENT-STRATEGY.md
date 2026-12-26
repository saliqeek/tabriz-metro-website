# VISUAL CONTENT STRATEGY — Tabriz Metro website V3

Date: 2026-12-25.

## Goal

Prove with real, licensed media that the app is about a real metro line in a real city — while staying honest about what imagery can and cannot show.

## Principles

1. **Real media first.** Photographs of Tabriz Metro trains, stations and carriages, and of Tabriz architecture, are the primary imagery. Original vector work is kept for identity (logo, route overlay, dial) and never presented as a documentary depiction.
2. **Verified provenance.** Every photo was checked on Wikimedia Commons (file page, author, capture date, licence) on 2026-12-25. Licences are recorded before use. Files are downloaded and self-hosted; nothing is hotlinked.
3. **Honest time.** All available Tabriz Metro photos are archival (2012–2018). Each is dated where it appears and labelled archival. The copy never says or implies “this is how the station looks now”.
4. **Product stays real.** App views use only the real screenshots from the app repository. No invented UI, no edited app screens.
5. **No substitute imagery.** No generic stock metro/train/city photo captioned as Tabriz. No AI-generated Tabriz. If a subject has no authentic free asset, the site goes without it (see `docs/media/CONTENT-GAPS.md`).
6. **No video without footage.** No verified free video of Tabriz Metro exists; the site runs no video. Stock video from other cities was rejected.
7. **Calm presentation.** Photos are shown large with dated captions and credit. No carousel, no parallax, no Ken Burns; CSS-only grade and hover zoom.

## Where media appears

| Surface | Media | Why |
|---|---|---|
| Home hero | Khayam station 2018, full-bleed | The train and platform are the strongest proof; the headline and real app phone sit over it |
| Home “Line 1, up close” | Viaduct 2015 (lead), station platform 2015, carriage interior 2015 | Shows the line from outside and inside: infrastructure, station, car |
| Home “Tabriz, the city on this line” | Saat Tower/Square 2014, Blue Mosque 2012 | Ties the line to Tabriz identity and the brand palette; mentions Meydan-e Sa'at station |
| Features, Stations page heads | Ostad Shahriar station 2015 | Section setting |
| Schedule page head | Line 1 viaduct 2015 | Section setting |
| About page head | Saat Square 2014 | Section setting |
| `/credits/` | — (text only) | Public attribution record |
| Product sections, gallery | 32 real app screenshots | Unchanged; real product |

## Classification of assets

- **DOCUMENTARY** — all 7 photographs and the 32 app screenshots (real, unedited captures; photos archived and dated).
- **CONCEPTUAL** — logo, eight-point star lattice, route overlay, dial artwork (original).
- No 3D reconstruction is presented; the small vector train in the hero route overlay is a schematic marker, `aria-hidden`, not a depiction of rolling stock.

## What we would add with more authenticated material

- A short, freely licensed video of a Line 1 train and a station (none exists on Commons today).
- Recent photos of Khayam, Saat, and the newer stations, with dates.
- Photos of platform signage and ticket/timetable posters to pair with the schedule data.

These are listed in `docs/media/SHOT-LIST.md` for a future, authentic capture.
