# Reference — CC BY-SA 4.0 photo workflow

## What CC BY-SA 4.0 requires

| Requirement | Where it is met on this site |
|---|---|
| Attribution to the author | On-page caption/credit line, `/credits/`, `docs/media/PHOTO-CREDITS.md`, `docs/assets/RESOURCE-REGISTER.md`, manifest `attribution` |
| Licence link | `/credits/` notes + card licence links to https://creativecommons.org/licenses/by-sa/4.0/ |
| Source link | Each credit card links the Commons file page; manifest `sourcePage` |
| Indicate changes | Manifest `changes`; `/credits/` intro says resized/re-encoded/CSS-cropped; `docs/assets/ASSET-LICENSES.md` |
| Share-alike | `public/media/photos/**` stays CC BY-SA 4.0; credits page + `docs/assets/ASSET-LICENSES.md` say so; MIT code licence excludes photos |

## Verified files (2026-12-25, Commons API)

| id | File | Author | Date | Original |
|---|---|---|---|---|
| `tabriz-metro-khayam-2018` | `Tabriz_Metro_2018.jpg` | NicholasNCE | 2018-09-30 | 5330×2998 |
| `tabriz-metro-ostad-shahriar-bridge-2015` | `Tabriz_Metro_on_Bridge2.jpg` | AmirAK | 2015-10-31 | 2374×1780 |
| `tabriz-metro-ostad-shahriar-station-2015` | `Shahriar_Metro_Station_of_Tabriz.jpg` | AmirAK | 2015-10-27 | 2560×1920 |
| `tabriz-metro-interior-2015` | `Tabriz_Metro.jpg` | AmirAK | 2015-10-25 | 2243×1682 |
| `tabriz-metro-29-bahman-bridge-2015` | `Tabriz_Metro_2.jpg` | AmirAK | 2015-10-25 | 1920×1440 |
| `tabriz-saat-tower-2014` | `Sa'at_Tower.jpg` | Ehsanurmia | 2014-05-02 | 4608×3456 |
| `tabriz-blue-mosque-2012` | `TabrizBlueMosque.jpg` | Neeku Shamekhi | 2012-03-23 | 1063×1600 |

## Downloading from Commons

- Use the API (`action=query&prop=imageinfo&iiprop=url|size|extmetadata`) to read licence/author/date and get a thumb URL.
- `https://commons.wikimedia.org/wiki/Special:FilePath/<File>?width=2400` works but can return “Wikimedia Error” HTML when rate-limited. Check with `file` (must be JPEG/PNG), sleep ~3 s between requests, retry via the API `iiurlwidth` thumburl, and record the sha256 of the copy you actually processed.
- Source originals are never committed. Only derivatives in `public/media/photos/`.

## Processing

```bash
node scripts/optimize-media.mjs --src "C:/path/to/downloaded-originals"
```

- AVIF q52 / WebP q74 / JPEG q78 mozjpeg at widths 640, 960, 1440, 1920 (skips widths wider than the source).
- Add new ids to the credits i18n `use`/`subject` maps (`src/i18n/{fa,en}/media.ts`) and manifest `altFa`/`altEn`.
- `Photo.astro` needs true `width`/`height`; it skips derivatives wider than the source and sets `--photo-ratio`.

## Do not

- Do not relicense photos under MIT, combine them into the logo/favicon/OG cover, or put them in `public/images/`.
- Do not edit photo content (object removal, colourisation, AI fill). CSS crop/grade/scrim is the only post-production, and it must be declared.
- Do not publish a photo without a visible credit on the page where it appears.
