# MEDIA GUIDELINES — using real photos in this site

Rule sheet for anyone adding, replacing or editing imagery.

## 1. Only authentic subjects

- Use real photographs of Tabriz Metro (Line 1) and the city of Tabriz, or real captures of the Android app.
- Never use stock photos of other metros, trains or cities and caption them as Tabriz.
- Never use AI-generated or heavily composited imagery for stations, trains, streets or buildings.
- Original vector artwork (logo, route overlay, dial, lattice) is for identity and navigation only, `aria-hidden` when decorative, and is never described as a documentary depiction.

## 2. Verify before adding

1. Find the file on Wikimedia Commons (or an official release with a clear free licence).
2. Check on the file page: author, capture date, licence, description that confirms the place and the subject.
3. Record the author, date, source page, licence URL and original dimensions in `src/data/media-assets.json` and `docs/assets/RESOURCE-REGISTER.md`.
4. Download the original. Do not commit it. Keep it in a temp folder.

## 3. Process

1. Add the manifest entry (`id`, `group`, `sourceFile`, `creator`, `captured`, `sourcePage`, `originalSize`, `license`, `sha256` of the source working copy, `widths`, `intendedUse`, `changes`, `altFa`, `altEn`).
2. Run `node scripts/optimize-media.mjs --src "<temp folder>"`.
   - Outputs AVIF (q52), WebP (q74), JPEG (q78, mozjpeg) at 640/960/1440/1920 (skip widths wider than the source).
3. Render with `Photo.astro` (content) or the `photo` prop on `PageHead.astro`. Both produce `<picture>` with `width`/`height` and `sizes`.

## 4. Captions, alt text and credits

- Every on-page photo gets a visible caption with the date (or “archival”) and the credit: `Author · CC BY-SA 4.0 · Wikimedia Commons`.
- `alt` describes what is in the photo and starts with “Archival photo:” / “عکس آرشیوی:” when the image is dated.
- Never imply the photo shows the current state: copy says “archival”, captions carry the capture date.
- Credit is shown where the photo is shown, not only on `/credits/`.

## 5. Editing rules (CC BY-SA 4.0)

- Allowed: resize, format change, CSS crop, CSS grade, scrims, caption overlays outside the image.
- Each change must be stated: manifest `changes` field, `/credits/` intro, `docs/media/PHOTO-CREDITS.md`, `docs/assets/ASSET-LICENSES.md`.
- Derivatives stay CC BY-SA 4.0. Never relicense a photo as MIT or merge it into MIT-licensed artwork.
- Do not remove or obscure a caption/credit already present. Do not edit content to change what it shows (no removing objects or people, no colourisation, no synthetic fill).

## 6. Layout rules

- Keep the date and archive note close to every photo group.
- Photo frames reserve aspect ratio; below-fold photos are `loading="lazy"`; only the hero photo is eager and preloaded.
- Do not place text directly over a busier part of a photo without a scrim. Check both light and dark themes: documentary photos sit in their own frames/bands with fixed scrims so theme does not change their meaning.
- Motion: no Ken Burns, no auto-rotating carousels, no parallax; a 1.025 hover zoom is the maximum and is disabled under reduced motion.
- Do not crop so tightly that the subject is lost on 360 px; check the photo at 360 px, 390 px, 768 px, 1440 px.

## 7. Video (when available)

- Only free-licensed, verified Tabriz Metro footage; never another city's metro.
- No autoplay with sound. A silent loop with a play/pause control and poster is preferred; it needs `prefers-reduced-motion` handling.
- Record the same provenance fields and a capture date; label archival footage too.

## 8. Removal / takedown

- If a photographer requests removal, delete the manifest entry and derivatives, remove on-page `<Photo>` uses, regenerate the docs table (`docs/assets/RESOURCE-REGISTER.md`, `docs/assets/ASSET-CREDITS.md`, `docs/media/PHOTO-CREDITS.md`), the credits i18n `use`/`subject` maps, and re-check all pages.
