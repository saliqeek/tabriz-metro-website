# Reference — QA matrix and script shape

## Screenshot/measure script shape (temporary, outside or deleted from the repo)

```js
import { chromium } from 'playwright';
import sharp from 'sharp';
const browser = await chromium.launch({ channel: 'chrome' });
const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
const errs = [];
page.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
page.on('pageerror', (e) => errs.push(String(e)));
const resp = await page.goto('http://127.0.0.1:4321' + path, { waitUntil: 'networkidle' });
await page.evaluate(async () => {            // load lazy photos, fire reveals
  for (let y = 0; y < document.body.scrollHeight; y += 700) {
    window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40));
  }
  window.scrollTo(0, 0);
});
await page.waitForTimeout(700);
const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
const broken = await page.evaluate(() =>
  [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && !i.closest('.lightbox__stage')).map((i) => i.getAttribute('src')));
const buf = await page.screenshot({ type: 'jpeg', quality: 75 });
await sharp(buf).resize({ width: Math.min(780, w) }).jpeg({ quality: 62 }).toFile(outPath);
```

Pass criteria: `resp.status() === 200 && over === 0 && broken.length === 0 && errs.length === 0`.

## Latest recorded run — 2026-12-25

- `npm run check`: 0 errors, 0 warnings, 16 hints (103 files).
- `npm run build`: 60 pages.
- `npm run test`: 23/23. `npx playwright test`: 42/42.
- Matrix: 8 widths × 9 pages = 72 combos, 0 failures. One empty-lightbox placeholder excluded (not a real broken image).
- Sitemap: 61 `<loc>`, includes `/credits/` and `/en/credits/`.
- Viewed: hero 1440 fa / 1920 / 1024 / 430 / 390 / 360; `LineStory` 1440 fa + 390; `CityBand` 1440 fa + 768 + 390; `/features/` head 1440 + 390; `/credits/` 1440 + 390; `/en/credits/` 1440; `/stations/`, `/schedule/`, `/about/` heads 1440.
- Not done: non-Chrome browsers, real devices, Lighthouse/lab scores, dark-theme screenshots of the new photo sections (fixed scrims), network throttling.

## Performance capture shape

Measure response bodies by content-type (`image/`, `css`, `javascript`, `font`, `html`) on network idle after full scroll; see `docs/engineering/PERFORMANCE-BUDGET.md` for the last numbers. Run against the built `dist/` preview, not `astro dev`.
