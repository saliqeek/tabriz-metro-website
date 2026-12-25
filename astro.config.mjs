// @ts-check
import { defineConfig } from 'astro/config';

/**
 * Static-first configuration. No SSR adapter: the whole site is pre-rendered.
 * SITE_URL is read at build time for canonical / hreflang / sitemap URLs.
 */
const site = process.env.SITE_URL || 'https://tabriz-metro-website.pages.dev';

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
    },
  },
});
