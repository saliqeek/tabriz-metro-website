---
name: asset-license-audit
description: Verify provenance, license and factual accuracy of any asset before adding it to the Tabriz Metro website.
---

# Asset & license audit

Before adding any image, font, icon, model or data file:

1. **Origin** — is it from the Android repo `saliqeek/tabriz-metro` (real screenshots/icons/logo, Vazirmatn) or authored in this repo? Anything else requires a recorded source URL and license.
2. **License** — fonts must be OFL (Vazirmatn, Manrope); third-party code/assets must be compatible with this MIT project. Record it in `ASSET_SOURCES.md` and `ASSET-CREDITS.md`.
3. **Factual accuracy** — no fabricated screenshots/UI, no edited app functionality, no stock/AI photo implied to be a real Tabriz station/train, no `docs/banner.webp` (inaccurate figures and "live position" wording).
4. **Screenshots** — only `/images/screenshots/{fa,en}-{light,dark}-{screen}.webp` produced from the app; alt text must say it is a real app screenshot.
5. **Artwork** — decorative SVG scenes get `aria-hidden`; generated AI art is allowed only as clearly artistic supporting background, never for data, station names, UI or architecture claimed to be documentary.
6. **Performance** — WebP/AVIF for photos, explicit width/height, lazy below fold, no hot-linked fragile URLs. Delete temporary audit scripts/screenshots from `scripts/` and temp dirs before committing.

Data provenance lives in `CONTENT-SOURCE.md`, `src/data/source-manifest.json` (`scripts/sync-data.mjs`).
