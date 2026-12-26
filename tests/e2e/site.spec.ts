import { test, expect, type Page } from '@playwright/test';

const consoleErrors: string[] = [];
test.beforeEach(async ({ page }) => {
  page.on('console', (msg) => {
    // The dedicated 404 test intentionally requests a missing URL.
    if (msg.type() === 'error' && !page.url().includes('/this-page-does-not-exist/')) {
      consoleErrors.push(`${page.url()} :: ${msg.text()}`);
    }
  });
  page.on('pageerror', (err) => consoleErrors.push(`${page.url()} :: ${err.message}`));
});
test.afterAll(() => {
  expect(consoleErrors, `Console errors:\n${consoleErrors.join('\n')}`).toEqual([]);
});

const routes = [
  '/',
  '/en/',
  '/features/',
  '/en/features/',
  '/stations/',
  '/en/stations/',
  '/stations/meydan-saat/',
  '/en/stations/eyl-goli/',
  '/schedule/',
  '/en/schedule/',
  '/how-it-works/',
  '/en/how-it-works/',
  '/privacy/',
  '/en/privacy/',
  '/faq/',
  '/en/faq/',
  '/about/',
  '/en/about/',
  '/support/',
  '/en/support/',
  '/download/',
  '/en/download/',
];

test('all routes load directly with correct lang and direction', async ({ page }) => {
  test.setTimeout(180_000);
  for (const route of routes) {
    const res = await page.goto(route, { waitUntil: 'domcontentloaded' });
    expect(res?.status(), route).toBe(200);
    const html = page.locator('html');
    if (route.startsWith('/en/')) {
      await expect(html).toHaveAttribute('lang', 'en');
      await expect(html).toHaveAttribute('dir', 'ltr');
    } else {
      await expect(html).toHaveAttribute('lang', 'fa-IR');
      await expect(html).toHaveAttribute('dir', 'rtl');
    }
    await expect(page.locator('h1')).toHaveCount(1);
  }
});

test('homepage is Persian by default and English at /en/', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toContainText('از شهرِ اولین‌ها');
  await page.goto('/en/');
  await expect(page.locator('h1')).toContainText('From the city of firsts');
});

test('language switch keeps the current page', async ({ page }) => {
  await page.goto('/en/features/');
  await page.locator('[data-lang-switch]').click();
  await expect(page).toHaveURL(/\/features\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'fa-IR');
  await page.locator('[data-lang-switch]').click();
  await expect(page).toHaveURL(/\/en\/features\/$/);
});

test('theme toggle switches and persists', async ({ page }) => {
  await page.goto('/');
  const html = page.locator('html');
  const before = await html.getAttribute('data-theme');
  await page.locator('[data-theme-toggle]').first().click();
  const after = await html.getAttribute('data-theme');
  expect(after).not.toBe(before);
  await page.reload();
  await expect(html).toHaveAttribute('data-theme', after ?? 'light');
});

test('mobile navigation opens and closes with Escape', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const toggle = page.locator('[data-menu-toggle]');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('[data-mobile-menu]')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
});

test('route explorer selects a station and switches direction', async ({ page }) => {
  await page.goto('/');
  const explorer = page.locator('[data-line-explorer]').first();
  await explorer.scrollIntoViewIfNeeded();
  await explorer.locator('.route-station').nth(10).click();
  await expect(explorer.locator('[data-p-fa]')).toHaveText('میدان ساعت');
  await expect(explorer.locator('[data-p-order]')).toContainText('۱۱');
  await expect(explorer.locator('[data-p-link]')).toHaveAttribute('href', '/stations/meydan-saat/');
  await explorer.locator('[data-dir="noor-to-eyl-goli"]').click();
  await expect(explorer.locator('[data-dir="noor-to-eyl-goli"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(explorer.locator('[data-p-nexttrain]')).not.toHaveText('…');
});

test('station search normalizes Persian characters and filters', async ({ page }) => {
  await page.goto('/stations/');
  const input = page.locator('[data-stations-search]');
  const items = page.locator('[data-station-item]');
  await expect(items).toHaveCount(18);
  await input.fill('ميدان ساعت'); // Arabic yeh
  await expect(items.locator('visible=true')).toHaveCount(1);
  await input.fill('salar');
  await expect(items.locator('visible=true')).toHaveCount(1);
  await input.fill('zzzz');
  await expect(page.locator('[data-stations-empty]')).toBeVisible();
  await input.fill('');
  await page.locator('[data-stations-filter="to-noor"]').click();
  await expect(items.locator('visible=true')).toHaveCount(17);
});

test('schedule page calculates the next departure in the browser', async ({ page }) => {
  await page.goto('/schedule/');
  const nextClock = page.locator('[data-tt-next-clock]');
  await expect(nextClock).not.toHaveText('…', { timeout: 10_000 });
  await expect(page.locator('.next-train-card__sub')).not.toHaveText('در حال محاسبه…');
  await page.locator('[data-tt-type]').selectOption('holiday');
  await expect(nextClock).toBeVisible();
  await page.locator('[data-tt-toggle-all]').click();
  await expect(page.locator('[data-tt-all]')).toBeVisible();
  // Terminal station has no departures in this direction
  await page.locator('[data-tt-station]').selectOption('17');
  await expect(page.locator('[data-tt-next]')).toHaveAttribute('data-empty', 'true');
});

test('trip planner rejects same origin and destination and plans valid trips', async ({ page }) => {
  // Fix the browser clock to a Wednesday morning so trains are still running when the test executes.
  await page.clock.install({ time: new Date(2026, 11, 23, 8, 0, 0) });
  await page.goto('/schedule/');
  const origin = page.locator('[data-trip-origin]');
  const dest = page.locator('[data-trip-destination]');
  await dest.selectOption(await origin.inputValue());
  await page.locator('.demo-shell[data-trip-demo] button[type="submit"]').click();
  await expect(page.locator('[data-trip-error]')).not.toBeEmpty();
  await origin.selectOption('eyl-goli');
  await dest.selectOption('meydan-saat');
  await page.locator('.demo-shell[data-trip-demo] button[type="submit"]').click();
  await expect(page.locator('[data-trip-error]')).toBeEmpty();
  // Persian content uses Persian digits for the stop count (10 stops).
  await expect(page.locator('[data-trip-result]')).toContainText(/10|۱۰/);
});

test('gallery lightbox opens and closes with keyboard', async ({ page }) => {
  await page.goto('/');
  const gallery = page.locator('[data-gallery]').first();
  await gallery.scrollIntoViewIfNeeded();
  await gallery.locator('[data-lightbox-open]').first().click();
  await expect(page.locator('dialog[data-lightbox]')).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Escape');
  await expect(page.locator('dialog[data-lightbox]')).toBeHidden();
});

test('FAQ accordions open and close', async ({ page }) => {
  await page.goto('/faq/');
  const first = page.locator('.faq-item').first();
  await first.locator('summary').click();
  await expect(first).toHaveAttribute('open', '');
  await first.locator('summary').click();
  await expect(first).not.toHaveAttribute('open', '');
});

test('download page points to the verified GitHub releases and hides unverified Bazaar link', async ({ page }) => {
  await page.goto('/download/');
  const releases = page.locator('a[href="https://github.com/saliqeek/tabriz-metro/releases/latest"]');
  expect(await releases.count()).toBeGreaterThan(0);
  await expect(page.locator('a[href^="https://cafebazaar.ir"]')).toHaveCount(0);
});

test('404 page works and links home', async ({ page }) => {
  const res = await page.goto('/this-page-does-not-exist/');
  expect(res?.status()).toBe(404);
  await expect(page.locator('h1')).toBeVisible();
  await page.locator('main a[href="/"]').first().click();
  await expect(page).toHaveURL(/\/$/);
});

test('no horizontal overflow at tested widths in both languages', async ({ page }) => {
  const widths = [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920];
  for (const path of ['/', '/en/']) {
    await page.goto(path);
    for (const w of widths) {
      await page.setViewportSize({ width: w, height: 900 });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, `${path} at ${w}px`).toBeLessThanOrEqual(1);
    }
  }
});

test('all images load and internal links resolve', async ({ page }) => {
  for (const path of ['/', '/en/stations/', '/en/schedule/']) {
    await page.goto(path);
    const broken = await page.evaluate(() =>
      Array.from(document.images)
        .filter((img) => img.getAttribute('src') && img.complete && img.naturalWidth === 0)
        .map((img) => img.src),
    );
    expect(broken, `broken images on ${path}`).toEqual([]);
    const hrefs = await page.evaluate(() =>
      Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href^="/"]')).map((a) => a.getAttribute('href') ?? ''),
    );
    const unique = [...new Set(hrefs)];
    for (const href of unique) {
      const url = new URL(href, 'http://127.0.0.1:4321');
      const res = await page.request.get(url.pathname + url.search);
      expect(res.status(), `${path} -> ${href}`).toBeLessThan(400);
    }
  }
});

test('reduced motion keeps content visible', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.locator('h1')).toBeVisible();
  const hidden = await page.evaluate(
    () => Array.from(document.querySelectorAll('.reveal')).filter((el) => getComputedStyle(el).opacity === '0').length,
  );
  expect(hidden).toBe(0);
  await context.close();
});

test('hero live chip fills the next departure from the published timetable', async ({ page }) => {
  // Fix the browser clock to a Wednesday morning so the result does not depend on the moment the tests run.
  await page.clock.install({ time: new Date(2026, 11, 23, 8, 0, 0) });
  await page.goto('/');
  const chip = page.locator('[data-hero-live]');
  await expect(chip.locator('[data-hero-time]')).not.toHaveText('…', { timeout: 10_000 });
  const time = (await chip.locator('[data-hero-time]').innerText()).trim();
  expect(time).toMatch(/^[0-9۰-۹]{2}:[0-9۰-۹]{2}$/);
  await expect(chip.locator('[data-hero-min]')).not.toHaveText('در حال محاسبه');
  await expect(chip.locator('[data-hero-label]')).toHaveText('قطار بعدی امروز · به سمت نور');
});

test('station clock selects stations, turns the hand and links to the station page', async ({ page }) => {
  await page.goto('/');
  const dial = page.locator('[data-station-dial]');
  await dial.scrollIntoViewIfNeeded();
  const ticks = dial.locator('[data-dial-station]');
  await expect(ticks).toHaveCount(18);
  // Clicking a tick stops auto-rotation and moves the hub and link.
  await expect(dial.locator('[data-dial-link]')).toHaveCount(0);
  const scope = page.locator('[data-dial-scope]');
  await ticks.nth(10).click();
  await expect(dial.locator('[data-dial-name]')).toHaveText('میدان ساعت');
  await expect(dial.locator('[data-dial-index]')).toHaveText('۱۱');
  await expect(scope.locator('[data-dial-link]')).toHaveAttribute('href', '/stations/meydan-saat/');
  await expect(ticks.nth(10)).toHaveAttribute('aria-pressed', 'true');
  const hand = await dial.locator('[data-dial-hand]').evaluate((el) => el.style.getPropertyValue('--hand'));
  expect(hand).toBe('200deg');
  // Hub station shows the hub label.
  await ticks.nth(8).click();
  await expect(dial.locator('[data-dial-name]')).toHaveText('سالار ملی (قطب)');
  await expect(dial.locator('[data-dial-station-label]')).toHaveText('ایستگاه · قطب');
  await expect(scope.locator('[data-dial-link]')).toHaveAttribute('href', '/stations/salar-melli/');
  // Next / previous buttons wrap around the 18 stations.
  await ticks.nth(17).click();
  await scope.locator('[data-dial-next]').click();
  await expect(dial.locator('[data-dial-name]')).toHaveText('ائل گؤلی');
  await expect(dial.locator('[data-dial-link]')).toHaveCount(0);
  await scope.locator('[data-dial-prev]').click();
  await expect(dial.locator('[data-dial-name]')).toHaveText('نور');
});

test('theme compare slider moves the dark overlay with the range input', async ({ page }) => {
  await page.goto('/');
  const root = page.locator('[data-theme-compare]');
  await root.scrollIntoViewIfNeeded();
  const range = root.locator('[data-compare-range]');
  const frame = root.locator('[data-compare-frame]');
  await range.fill('20');
  await expect.poll(() => frame.evaluate((el) => el.style.getPropertyValue('--pos'))).toBe('20%');
  await range.fill('80');
  await expect.poll(() => frame.evaluate((el) => el.style.getPropertyValue('--pos'))).toBe('80%');
});

test('station search demo normalizes Arabic yeh, filters and restores on clear', async ({ page }) => {
  await page.goto('/');
  const demo = page.locator('[data-search-demo]');
  await demo.scrollIntoViewIfNeeded();
  const input = demo.locator('[data-search-input]');
  await expect(demo.locator('[data-search-results] li')).toHaveCount(18);
  await input.fill('ميدان ساعت'); // Arabic yeh, as typed on many keyboards
  await expect(demo.locator('.search-demo__item')).toHaveCount(1);
  await expect(demo.locator('.search-demo__item')).toContainText('میدان ساعت');
  await expect(demo.locator('[data-search-count]')).toHaveText('۱ ایستگاه پیدا شد');
  await input.fill('zzzz');
  await expect(demo.locator('.search-demo__item')).toHaveCount(0);
  await expect(demo.locator('.search-demo__empty')).toBeVisible();
  await demo.locator('[data-search-clear]').click();
  await expect(demo.locator('.search-demo__item')).toHaveCount(18);
  await expect(input).toHaveValue('');
  await expect(demo.locator('[data-search-count]')).toHaveText('۱۸ ایستگاه پیدا شد');
});

test('keyboard focus reaches skip link and main navigation', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip-link')).toBeFocused();
  await page.keyboard.press('Tab');
  const focused = await page.evaluate(() => document.activeElement?.textContent?.trim() ?? '');
  expect(focused.length).toBeGreaterThan(0);
});

async function noop(_p: Page) {}
void noop;
