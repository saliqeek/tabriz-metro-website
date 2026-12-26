# Deployment

The site is fully pre-rendered (`output: 'static'`). No Worker code, Pages Functions, server rendering, database or API is needed. `wrangler.jsonc` configures a Workers static-assets worker named `tabriz-metro-website` that serves `./dist`.

## Status at handover

- The site builds locally and passes all checks.
- **Not deployed yet.** No GitHub or Cloudflare credentials were available in the build environment, and `saliqeek/tabriz-metro-website` did not exist on GitHub at the time of the audit (2026-12-25).
- No paid plan, custom domain or DNS change is required for the free path below.

## 1. Create and push the repository

```bash
git remote add origin https://github.com/saliqeek/tabriz-metro-website.git
git push -u origin main
```

Create the empty repository `saliqeek/tabriz-metro-website` on GitHub first (no README, no .gitignore).

## 2. Cloudflare free static hosting (Workers Static Assets, recommended)

1. In the Cloudflare dashboard (free plan), open **Workers & Pages** and note the `workers.dev` subdomain.
2. Create an API token with the **Edit Cloudflare Workers** template (minimum scope: Workers Scripts edit, account read). Store it only as the GitHub secret `CLOUDFLARE_API_TOKEN`.
3. Store your Cloudflare account ID as the GitHub secret `CLOUDFLARE_ACCOUNT_ID`.
4. Create the GitHub repository variable `SITE_URL` with the final URL, for example `https://tabriz-metro-website.<your-subdomain>.workers.dev`. Canonical, `hreflang`, Open Graph and `sitemap.xml` URLs are built from this value.
5. Push to `main` (or run **Actions → Deploy to Cloudflare → Run workflow**). The workflow runs the type check, unit tests, build and `wrangler deploy`.
6. Open the live URL and check `/`, `/en/`, `/stations/meydan-saat/`, `/en/schedule/`, `/sitemap.xml`, `/robots.txt` and a missing path (should show the Persian 404 page with status 404).

`public/_headers` supplies a Content-Security-Policy and other security headers. Verify them after the first deploy: `curl -I https://<your-url>/`. If the CSP blocks anything, adjust the single header line rather than removing the policy.

## V3 media notes for deploy

- `dist/media/photos/` (~9.4 MB, 81 files) must be uploaded with the rest of `dist/`; `public/_headers` adds `Cache-Control: public, max-age=604800` for `/media/*` (file names are not content-hashed).
- CSP already allows the photos: they are self-hosted under `img-src 'self' data:`. The hero preload uses a same-origin AVIF srcset, also allowed.
- New pages after deploy: `/credits/` and `/en/credits/`. Check they render, that the sitemap lists them, and that a photo loads at `/media/photos/tabriz-metro/tabriz-metro-khayam-2018-1440.avif`.
- Source originals are not needed for deploy; only the derivatives in `public/media/photos/` are.

`public/robots.txt` contains the default Sitemap URL. Replace the host with your production host before the first production deploy, or keep the `SITE_URL` default in `astro.config.mjs` and `robots.txt` in sync.

### Manual dashboard alternative

If you prefer the dashboard, connect the GitHub repository as a **Workers** static asset project with build command `npm run build`, output directory `dist`, and the `SITE_URL` environment variable set. The same checks apply.

### GitHub Pages fallback

If Cloudflare cannot be used, `.github/workflows/ci.yml` uploads `dist` as an artifact; publish it to GitHub Pages and set `SITE_URL` and the `base` option accordingly. This path is untested.

## Verified limits and documentation read

Cloudflare documentation was not re-fetched at deploy time (no network access to the dashboard). Before the first production deploy, re-check:

- https://developers.cloudflare.com/workers/static-assets/
- https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/
- https://developers.cloudflare.com/workers/platform/limits/

The free plan gives unlimited static asset requests with limits on file count and file size. This build has 58 HTML pages and fewer than 200 files; the largest asset is an app screenshot well below 1 MB.

## Local production check

```bash
npm ci
npm run check
npm run test
npm run build
npm run preview -- --host 127.0.0.1 --port 4321
```
