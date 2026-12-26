// @ts-check
import { defineConfig } from 'astro/config';

/**
 * Static-first configuration. No SSR adapter: the whole site is pre-rendered.
 * SITE_URL is read at build time for canonical / hreflang / sitemap URLs.
 */
const site = process.env.SITE_URL || 'https://metrotabriz.loc.cc';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  devToolbar: { enabled: false },
  vite: {
    build: {
      cssMinify: 'lightningcss',
      // public/_headers sends `script-src 'self'` with no 'unsafe-inline'. Astro copies small
      // script chunks straight into the HTML, and the browser then blocks them, so those
      // sections lose all their behaviour (product tour, station clock, showcase, compare
      // slider). Ship every script as a same-origin file. Returning undefined keeps the
      // default rule for images and other assets.
      assetsInlineLimit: (assetPath) => (/\.m?js$/.test(assetPath) ? false : undefined),
    },
  },
});
