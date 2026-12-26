import { test, expect, devices } from '@playwright/test';

test.describe('V7 API v1 (static JSON)', () => {
  test('serves network, lines, stations, timetables, alerts, config and OpenAPI', async ({ request }) => {
    const net = await request.get('/api/v1/network.json');
    expect(net.status()).toBe(200);
    expect(net.headers()['content-type']).toContain('application/json');
    const netJson = await net.json();
    expect(netJson.meta.apiVersion).toBe('v1');
    expect(netJson.network.lines).toHaveLength(1);
    expect(netJson.network.lines[0].id).toBe('line-1');
    expect(netJson.network.lines[0].stationCount).toBe(18);
    expect(netJson.network.stations).toHaveLength(18);
    expect(netJson.network.edges).toHaveLength(17);

    const lines = await (await request.get('/api/v1/lines.json')).json();
    expect(lines.lines[0].stations).toHaveLength(18);
    expect(lines.lines[0].stations[0].id).toBe('eyl-goli');
    expect(lines.lines[0].stations[17].id).toBe('noor');

    const line = await request.get('/api/v1/lines/line-1.json');
    expect(line.status()).toBe(200);
    expect((await line.json()).line.number).toBe(1);

    const stations = await request.get('/api/v1/stations.json');
    expect(stations.status()).toBe(200);
    const stJson = await stations.json();
    expect(stJson.count).toBe(18);
    expect(stJson.stations[0].id).toBe('eyl-goli');
    expect(stJson.stations[0].facilities).toBeNull(); // not published rather than invented

    const station = await request.get('/api/v1/stations/meydan-saat.json');
    expect(station.status()).toBe(200);
    const stationJson = (await station.json()).station;
    expect(stationJson.nameFa).toBe('میدان ساعت');
    expect(stationJson.index).toBe(10);
    expect(stationJson.neighbours.previous.id).toBe('shahid-beheshti');
    expect(stationJson.neighbours.next.id).toBe('meydan-kohan');
    expect(stationJson.web.fa).toBe('/stations/meydan-saat/');
    expect(typeof stationJson.geo.lat).toBe('number');

    // Unknown ids have no generated file.
    const unknown = await request.get('/api/v1/stations/no-such-station.json');
    expect(unknown.status()).toBe(404);

    const tt = await (await request.get('/api/v1/timetables.json')).json();
    expect(tt.schedules.map((s: { id: string }) => s.id)).toEqual(['weekday', 'holiday']);
    expect(tt.scheduleCount).toBeUndefined();
    expect(tt.schedules[0].direction['eyl-goli-to-noor'].trips.length).toBeGreaterThan(0);

    const alerts = await (await request.get('/api/v1/service-alerts.json')).json();
    expect(alerts.liveFeed).toBe(false);
    expect(alerts.alerts.length).toBeGreaterThan(0);
    expect(alerts.alerts[0].type).toBe('planned-closure');
    expect(alerts.alerts[0].date).toMatch(/^\d{4}-\d{2}-\d{2}$/);

    const config = await (await request.get('/api/v1/config.json')).json();
    expect(config.meta.apiVersion).toBe('v1');
    expect(config.service.hours.length).toBeGreaterThan(0);
    expect(config.service.fares.length).toBeGreaterThan(0);

    const openapi = await (await request.get('/api/v1/openapi.json')).json();
    expect(openapi.openapi).toBe('3.1.0');
    expect(Object.keys(openapi.paths)).toContain('/api/v1/stations/{id}.json');

    const index = await (await request.get('/api/v1/index.json')).json();
    expect(index.readOnly).toBe(true);
    expect(index.endpoints.network).toBe('/api/v1/network.json');
  });
});

test.describe('V7 interactive 3D network section', () => {
  // Software WebGL on CI runners is slow; allow the first shader compile to finish.
  test.describe.configure({ timeout: 180_000 });
  const READY_TIMEOUT = 90_000;

  test('loads a WebGL scene, plans routes and selects stations', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    await page.goto('/');
    const root = page.locator('[data-network3d]');
    await root.scrollIntoViewIfNeeded();
    await expect(root).toHaveAttribute('data-ready', 'true', { timeout: READY_TIMEOUT });
    await expect(root.locator('canvas')).toBeVisible();
    await expect(root.locator('.n3d__fallback')).toBeHidden();
    const size = await root.locator('canvas').evaluate((el: HTMLCanvasElement) => ({ w: el.width, h: el.height }));
    expect(size.w).toBeGreaterThan(100);
    expect(size.h).toBeGreaterThan(100);

    // Default plan: Eyl Goli -> Meydan-e Saat = 10 stops.
    await expect(root.locator('.n3d__result-head strong')).toContainText('۱۰');
    await expect(root.locator('.n3d__route-list li')).toHaveCount(11);

    // Change destination to Khayyam (index 3): 3 stops, 4 stations.
    await root.locator('[data-n3d-destination]').selectOption('khayyam');
    await expect(root.locator('.n3d__route-list li')).toHaveCount(4);
    await expect(root.locator('.n3d__result-head strong')).toContainText('۳');
    await expect(root.locator('.n3d__marker.is-route')).toHaveCount(4);

    // Same origin and destination shows the error.
    await root.locator('[data-n3d-origin]').selectOption('khayyam');
    await expect(root.locator('[data-n3d-error]')).not.toBeEmpty();

    // Marker click selects a station and updates the link.
    await root.locator('.n3d__marker').nth(10).click();
    await expect(root.locator('[data-n3d-selected-name]')).toContainText('میدان ساعت');
    await expect(root.locator('[data-n3d-selected-link]')).toHaveAttribute('href', '/stations/meydan-saat/');
    expect(errors).toEqual([]);
  });

  test('keeps the fallback list and planner when WebGL 2 is unavailable', async ({ browser }) => {
    const context = await browser.newContext({ ...devices['Desktop Chrome'] });
    await context.addInitScript(() => {
      const orig = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...args: unknown[]) {
        if (type === 'webgl2') return null;
        return (orig as unknown as (...a: unknown[]) => unknown).call(this, type, ...args);
      } as typeof HTMLCanvasElement.prototype.getContext;
    });
    const page = await context.newPage();
    await page.goto('/');
    const root = page.locator('[data-network3d]');
    await root.scrollIntoViewIfNeeded();
    await expect(root).toHaveAttribute('data-n3d-state', 'fallback', { timeout: 15_000 });
    await expect(root.locator('.n3d__fallback')).toBeVisible();
    await expect(root.locator('.n3d__fallback-list li')).toHaveCount(18);
    await expect(root.locator('.n3d__fallback-note')).not.toBeEmpty();
    await root.locator('[data-n3d-destination]').selectOption('khayyam');
    await expect(root.locator('.n3d__route-list li')).toHaveCount(4);
    await context.close();
  });

  test('draws a still 3D frame under reduced motion', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce', ...devices['Desktop Chrome'] });
    const page = await context.newPage();
    await page.goto('/');
    const root = page.locator('[data-network3d]');
    await root.scrollIntoViewIfNeeded();
    await expect(root).toHaveAttribute('data-ready', 'true', { timeout: READY_TIMEOUT });
    await root.locator('.n3d__marker').nth(8).click({ timeout: 15_000 });
    await expect(root.locator('[data-n3d-selected-name]')).toContainText('سالار ملی');
    await context.close();
  });

  test('mobile layout has no horizontal overflow at 390px', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const root = page.locator('[data-network3d]');
    await root.scrollIntoViewIfNeeded();
    await expect(root).toHaveAttribute('data-ready', 'true', { timeout: READY_TIMEOUT });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });
});
