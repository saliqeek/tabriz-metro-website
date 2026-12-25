import { defineConfig, devices } from '@playwright/test';

/**
 * Browser tests run against the production build served by `astro preview`.
 * Run: npm run build && npm run test:e2e
 */
export default defineConfig({
  testDir: './tests/e2e',
  timeout: 60_000,
  fullyParallel: true,
  workers: 3,
  retries: 0,
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:4321',
    trace: 'off',
    // Uses the locally installed Chrome/Edge (set PW_CHANNEL=msedge to switch).
    channel: (process.env.PW_CHANNEL as 'chrome' | 'msedge' | undefined) ?? 'chrome',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4321',
    url: 'http://127.0.0.1:4321/',
    reuseExistingServer: true,
    timeout: 60_000,
  },
});
