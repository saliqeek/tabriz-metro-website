---
name: asset-license-audit
description: Verify provenance, license and factual accuracy of any asset before adding it to the Tabriz Metro website (V3: CC BY-SA photos, manifest, credits page).
---

# Asset & license audit

Before adding any image, font, icon, model, video or data file:

1. **Origin** — from the Android repo `saliqeek/tabriz-metro` (screenshots/logo/Vazirmatn), authored in this repo, or a verified Wikimedia Commons file. Anything else needs a recorded source page URL and licence checked on the source itself, not a secondary site.
2. **License** — fonts must be OFL (Vazirmatn, Manrope). Photographs are CC BY-SA 4.0 (see below). Third-party code must be compatible with this MIT project. Record in `docs/assets/RESOURCE-REGISTER.md`, `docs/assets/ASSET-LICENSES.md`, `docs/media/PHOTO-CREDITS.md`, `docs/assets/ASSET-CREDITS.md`, `docs/assets/ASSET_SOURCES.md`, and `src/data/media-assets.json`.
3. **Factual accuracy** — no fabricated screenshots/UI, no edited app functionality, no stock/AI photo implied to be a real Tabriz station/train/city, no `docs/banner.webp` (inaccurate figures and “live position” wording). Date every archival photo; never imply it is current.
4. **Photos (CC BY-SA 4.0)** — author, source page, capture date, licence URL, original size, sha256 of the working copy, both alt texts, intended use and the change note must be in the manifest. The on-page caption carries `Author · CC BY-SA 4.0 · Wikimedia Commons`; `/credits/` and `/en/credits/` carry the full record; derivatives stay CC BY-SA 4.0. See `references/cc-by-sa.md`.
5. **Screenshots** — only `/images/screenshots/{fa,en}-{light,dark}-<screen>.webp` produced from the app; alt text must say it is a real app screenshot.
6. **Artwork** — decorative SVG gets `aria-hidden`; never describe original vector artwork as a documentary depiction of a building, station or train. AI-generated imagery is not used for real-world subjects.
7. **Performance & cleanup** — AVIF/WebP/JPEG via `Photo.astro` with real `width`/`height`, lazy below the fold, hero eager + preloaded, no hotlinks. Delete temporary audit scripts/screenshots before committing.

Data provenance: `docs/research/CONTENT-SOURCE.md`, `src/data/source-manifest.json` (`scripts/sync-data.mjs`). See `references/checklist.md`.
