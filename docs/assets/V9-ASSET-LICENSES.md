# V9 — Asset Inventory and Licences

No new third-party imagery, 3D models, fonts, icons or motion libraries were downloaded for V9. Assets used are the verified V3–V8 inventory.

## Reused product assets

| Asset | Source | Licence | V9 use |
|---|---|---|---|
| Real app logo (`public/images/brand/logo.png` and 96/192/384 AVIF/WebP/PNG derivatives, touch icon) | Tabriz Metro app repo, `saliqeek/tabriz-metro` | MIT project asset / original app artwork | Header, footer, credits mark, favicon (192 PNG), social cover |
| 32 real app screenshots (780×1688, fa/en × light/dark × 8 screens) | App repo `docs/screenshots/` | MIT project assets | Hero phone, tour, showcase, live demos, theme compare |
| Vazirmatn Regular/Medium/SemiBold/Bold/ExtraBold WOFF2 | App repo / rastikerdar | SIL OFL 1.1 | Persian UI and display type |
| Manrope Variable WOFF2 | npm `@fontsource-variable/manrope` | SIL OFL 1.1 | English type |

## Real archival photographs (CC BY-SA 4.0)

| Photo | Creator | Date | Source | V9 use |
|---|---|---|---|---|
| `tabriz-blue-mosque-2012` | Neeku Shamekhi | 23 Mar 2012 | Wikimedia Commons: `TabrizBlueMosque.jpg` | City chapter, portrait crop |
| `tabriz-saat-tower-2014` | Ehsanurmia | 2 May 2014 | Wikimedia Commons: `Sa'at_Tower.jpg` | City chapter, wide crop |

Derivatives are resized/re-encoded and cropped in CSS; they remain CC BY-SA 4.0. Attribution and the archival note appear on the city chapter and on `/credits/`. Other line photos from the earlier V3/V4 inventories remain used on secondary pages.

## Original V9 work

- All V9 component code, interactions and scripts: MIT (site code).
- Hero vault/girih SVG, route path generation, body copy, design tokens and styles: original, written for this project.
- Icons: existing hand-written `Icon.astro` set.
- Generated phone frame and mini “IRAN DEVELOPER” wordmark are text/CSS treatments, not a claimed official company logo.

## Explicit exclusions

- No assets, layouts, illustrations or code from Bevel Health, YumLog, Awwwards or CSS Design Awards.
- No AI-generated imagery of Tabriz.
- No stock photos of other cities.
- No new data claims or downloadable binaries.
- No paid services or dependencies added.

## Full record

Existing detailed manifests stay authoritative: `docs/assets/ASSET-CREDITS.md`, `docs/assets/ASSET-LICENSES.md`, `ASSET-SOURCES.md`, `src/data/media-assets.json`, and the public `/credits/` page.
