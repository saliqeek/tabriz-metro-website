# Reference — pre-commit asset checklist

Run through this before committing any media change:

- [ ] Source page opened; author, date, licence read on the source (not a search snippet).
- [ ] Licence allows reuse and modification; share-alike obligations noted.
- [ ] Manifest entry complete: `id`, `group`, `type`, `classification`, `subject`, `location`, `creator`, `captured`, `sourcePage`, `sourceFile`, `originalSize`, `license`, `licenseUrl`, `attribution`, `sha256`, `widths`, `intendedUse`, `changes`, `altFa`, `altEn`.
- [ ] Derivatives exist for every width listed; `du -sh public/media` still under budget.
- [ ] On-page credit + date/archival label visible in both languages.
- [ ] `/credits/` card is generated (it reads the manifest) and `use`/`subject` copy exists for the id in fa and en.
- [ ] `docs/media/PHOTO-CREDITS.md`, `docs/assets/ASSET-CREDITS.md`, `docs/assets/RESOURCE-REGISTER.md` updated.
- [ ] `npm run check`, `npm run build`, `npm run test`, `npx playwright test` pass.
- [ ] No temp scripts/screenshots left in `scripts/`; originals not in Git.
- [ ] CSP still allows everything used: images are self-hosted (`img-src 'self' data:`), no external image hosts.
- [ ] No new npm dependency without a measured need.
