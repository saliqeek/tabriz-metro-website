# Reference — real media first (V3 §33)

## Order of preference for any real-world subject

1. Real photograph or video of the actual place/train/stations with a verified free licence.
2. Real photograph/video that is archival — use it **dated and labelled**.
3. Nothing. State the gap in `docs/media/CONTENT-GAPS.md`; keep the section text/UI-only.

Never go to: stock photo of another city, AI-generated “Tabriz”, CSS/SVG cartoon city posing as real, generic footage.

## Asset classification (name it in the register/manifest)

- `DOCUMENTARY` — real places, trains, people, or real product captures. All 7 photos + 32 screenshots.
- `CONCEPTUAL` — original identity artwork (logo, route overlay, dial, lattice).
- `GENERIC STOCK` — not used; rejected for Tabriz subjects.
- `3D RECONSTRUCTION` — not used; would need a real-data basis and clear labelling.
- `PRODUCT CAPTURE` — real app screenshots (`classification: documentary` in manifest; UI capture).

## Where photos live

| Use | Component | Notes |
|---|---|---|
| Home hero | `src/components/home/Hero.astro` (inline `<picture>`) | eager, preloaded via `BaseLayout.astro` on `page === 'home'`, credit + archive note line |
| Photo essay | `src/components/home/LineStory.astro` | lead + 2 side, date pills, credit link to `/credits/` |
| City band | `src/components/home/CityBand.astro` | Saat Tower 4:3 + Blue Mosque arched portrait |
| Inner page heads | `PageHead.astro` `photo` prop via `src/utils/pagePhotos.ts` | full-bleed photo, scrim, credit line |
| Credits | `src/components/pages/CreditsPage.astro` | generated from `src/data/media-assets.json` |

## Video policy

No video is used while no verified free Tabriz Metro footage exists. Do not embed other cities' clips, stock “metro” reels or AI video. Record the absence in `docs/media/CONTENT-GAPS.md` and on `/credits/`.
