import { test, expect } from '@playwright/test';

test.describe('V9 product-launch experience', () => {
  test('home nav anchors land below the floating header and mark the active section', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const link = page.locator('.main-nav a[data-nav-link="features"]');
    await link.click();
    await expect(page).toHaveURL(/\/#features$/);
    await expect(link).toHaveClass(/is-section-active/);
    await expect(page.locator('#tour-title')).toBeVisible();
    const top = await page.locator('#features').evaluate((el) => el.getBoundingClientRect().top);
    expect(top).toBeGreaterThanOrEqual(70);
  });

  test('product tour swaps the real app screen as steps scroll past', async ({ page }) => {
    await page.goto('/');
    const step = page.locator('[data-tour-step="line-map"]');
    await step.evaluate((el) => el.scrollIntoView({ block: 'center' }));
    await expect(page.locator('[data-tour-shot="line-map"]')).toHaveClass(/is-active/);
    await expect(page.locator('[data-tour-current]')).toHaveText('۲');
    await expect(page.locator('[data-tour-stage-kicker]')).toHaveText('نقشه خط');
  });

  test('city chapter keeps real photos and cited sources', async ({ page }) => {
    await page.goto('/');
    const city = page.locator('#city');
    await city.scrollIntoViewIfNeeded();
    await expect(city.locator('.v9-city__fact')).toHaveCount(4);
    await expect(city.locator('a[href="https://whc.unesco.org/en/list/1346/"]')).toHaveCount(1);
    await expect(city.locator('a[href="https://www.iranicaonline.org/articles/tabriz-x-monuments/"]')).toHaveCount(2);
    await expect(city.locator('img')).toHaveCount(2);
    await expect(city).toContainText('۲۰۱۰');
    await expect(city).toContainText('۱۴۶۵');
  });

  test('app showcase switches real screenshots by theme and language', async ({ page }) => {
    await page.goto('/');
    const showcase = page.locator('[data-v9-showcase]');
    await showcase.scrollIntoViewIfNeeded();
    const main = showcase.locator('[data-showcase-main]');
    await expect(main).toHaveAttribute('src', '/images/screenshots/fa-light-home.webp');
    await showcase.locator('[data-showcase-theme="dark"]').click();
    await showcase.locator('[data-showcase-screen="map"]').click();
    await expect(main).toHaveAttribute('src', '/images/screenshots/fa-dark-map.webp');
    await expect(showcase.locator('[data-showcase-caption]')).toHaveText('نقشه خط و شهر');
    await showcase.locator('[data-showcase-lang="en"]').click();
    await expect(main).toHaveAttribute('src', '/images/screenshots/en-dark-map.webp');
  });

  test('download actions and creator credits are visible and verified', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.v9-hero a.v9-btn--gold')).toHaveAttribute('href', '/download/');
    const final = page.locator('#download');
    await final.scrollIntoViewIfNeeded();
    await expect(final.locator('a.v9-btn--gold')).toHaveAttribute('href', '/download/');
    await expect(final.locator('a[href="https://github.com/saliqeek/tabriz-metro/releases/latest"]')).toHaveCount(1);
    const credits = page.locator('.v9-credits');
    await credits.scrollIntoViewIfNeeded();
    await expect(credits).toContainText('IRAN DEVELOPER');
    await expect(credits).toContainText('سالار حاویزری');
    await expect(page.locator('.footer-credit')).toContainText('IRAN DEVELOPER');
    await expect(page.locator('.footer-credit')).toContainText('سالار حاویزری');
  });
});
