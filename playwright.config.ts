import { defineConfig, devices } from '@playwright/test';

/**
 * Browser tests run against the production build served by `astro preview`.
 * Run: npm run build && npm run test:e2e
 *
 * CI runners have no GPU, so WebGL 2 runs on SwiftShader (CPU). There we use
 * the bundled Chromium with explicit SwiftShader flags, one worker and one
 * retry; locally we use the installed Chrome/Edge (set PW_CHANNEL=msedge).
 */
const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './tests/e2e',
  timeout: isCI ? 180_000 : 60_000,
  fullyParallel: true,
  workers: isCI ? 1 : 3,
  retries: isCI ? 1 : 0,
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:4321',
    trace: 'off',
    ...(isCI
      ? {
          launchOptions: {
            args: [
              '--use-gl=angle',
              '--use-angle=swiftshader',
              '--enable-unsafe-swiftshader',
              '--ignore-gpu-blocklist',
              '--disable-dev-shm-usage',
            ],
          },
        }
      : { channel: (process.env.PW_CHANNEL as 'chrome' | 'msedge' | undefined) ?? 'chrome' }),
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4321',
    url: 'http://127.0.0.1:4321/',
    reuseExistingServer: !isCI,
    timeout: 60_000,
  },
});
