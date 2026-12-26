import { test, expect } from '@playwright/test';

test.describe('V8 brand, quick access and station atlas', () => {
  test('header and footer use the real app logo, not the old navy tile', async ({ page }) => {
    await page.goto('/');
    const headerLogo = page.locator('header .brand__logo img');
    await expect(headerLogo).toHaveAttribute('src', '/images/brand/logo-192.png');
    await expect(page.locator('header .brand__logo source[type="image/webp"]')).toHaveAttribute('srcset', /logo-384\.webp/);
    const footerLogo = page.locator('footer .brand__logo img');
    await expect(footerLogo).toHaveAttribute('src', '/images/brand/logo-192.png');
    expect(await page.locator('header img[src*="logo-navy"], footer img[src*="logo-navy"]').count()).toBe(0);
  });

  test('quick access exposes six real service shortcuts', async ({ page }) => {
    await page.goto('/');
    const quick = page.locator('[data-quick-access]');
    await expect(quick).toBeVisible();
    const links = quick.locator('[data-quick-link]');
    await expect(links).toHaveCount(6);
    await expect(quick.locator('[data-quick-link="line"]')).toHaveAttribute('href', '#line');
    await expect(quick.locator('[data-quick-link="planner"]')).toHaveAttribute('href', '/schedule/#planner');
    await expect(quick.locator('[data-quick-link="alerts"]')).toHaveAttribute('href', '/schedule/#alerts');
    await expect(quick.locator('[data-quick-link="guide"]')).toHaveAttribute('href', '/guide/');
    await expect(quick.locator('[data-quick-link="stations"]')).toHaveAttribute('href', '/stations/');
    await expect(quick.locator('a')).toHaveCount(6);
  });

  test('station directory and station page show the 18-station rail', async ({ page }) => {
    await page.goto('/stations/');
    const rail = page.locator('[data-station-rail]').first();
    await expect(rail.locator('[data-station-rail-item]')).toHaveCount(18);
    await expect(rail.locator('[data-station-rail-item="eyl-goli"]')).toBeVisible();
    await expect(rail.locator('[data-station-rail-item="noor"]')).toHaveCount(1);

    await page.goto('/stations/meydan-saat/');
    const active = page.locator('[data-station-rail-item="meydan-saat"] a');
    await expect(active).toHaveAttribute('aria-current', 'page');
    await expect(page.locator('[data-station-rail]').first().locator('[data-station-rail-item]')).toHaveCount(18);
  });

  test('English home uses the same sentence-case editorial voice', async ({ page }) => {
    await page.goto('/en/');
    await expect(page.locator('h1')).toContainText('From the city of firsts');
    await expect(page.locator('h1')).toContainText('tomorrow’s routes');
    await expect(page.locator('#quick-access-title')).toHaveText('Start your trip from here');
  });
});

test.describe('V8 service day and sourced alerts', () => {
  test('schedule page draws four real departure lanes and a Tehran-time marker', async ({ page }) => {
    await page.goto('/schedule/');
    const day = page.locator('[data-service-day]');
    await expect(day).toBeVisible();
    await expect(day.locator('[data-service-lane]')).toHaveCount(4);
    await expect(day.locator('.service-lane__bar')).toHaveCount(4);
    await expect(day.locator('.service-day__axis span')).toHaveCount(6);
    await expect(day.locator('[data-service-now-label]')).toContainText('اکنون به وقت تهران');
    await expect(day.locator('[data-service-now-label]')).toContainText(/\d{2}:\d{2}|[۰-۹]{2}:[۰-۹]{2}/);
    expect(await day.evaluate((el) => el.style.getPropertyValue('--now'))).not.toBe('');
  });

  test('alerts show every sourced closure and keep past ones in the archive', async ({ page }) => {
    await page.goto('/schedule/');
    const alerts = page.locator('#alerts');
    await alerts.scrollIntoViewIfNeeded();
    await expect(alerts).toBeVisible();
    await expect(alerts.locator('[data-alert-row]')).toHaveCount(12);
    await expect(alerts.locator('[data-alert-row]').first()).toContainText('منبع');
    // The archive is closed by default; the total is split between upcoming and archive.
    const archive = alerts.locator('.service-alerts__archive');
    expect(await archive.evaluate((el) => (el as HTMLDetailsElement).open)).toBe(false);
    await archive.locator('summary').click();
    await expect(archive.locator('[data-alert-row]').first()).toBeVisible();
    await expect(alerts.locator('[data-alerts-upcoming-count]')).toContainText(/مورد/);
    await expect(alerts.locator('[data-alerts-archive-count]')).toContainText(/مورد/);
  });

  test('mobile menu has the planner shortcut and keeps focus inside when open', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.locator('[data-menu-toggle]').click();
    const menu = page.locator('[data-mobile-menu]');
    await expect(menu).toBeVisible();
    await expect(menu.locator('.mobile-menu__planner')).toHaveAttribute('href', '/schedule/#planner');
    // Tab through the menu should never land outside it while it is open.
    for (let i = 0; i < 14; i += 1) {
      await page.keyboard.press('Tab');
      const inside = await page.evaluate(() => Boolean(document.activeElement?.closest('[data-mobile-menu]')));
      expect(inside).toBe(true);
    }
    await page.keyboard.press('Escape');
    await expect(page.locator('[data-menu-toggle]')).toHaveAttribute('aria-expanded', 'false');
  });

  test('guide fares use the ticket-stub layout', async ({ page }) => {
    await page.goto('/guide/#fares');
    const fares = page.locator('#fares .guide-rows--compact');
    await expect(fares).toBeVisible();
    await expect(fares.locator('.guide-row')).toHaveCount(2);
  });
});
