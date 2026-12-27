/**
 * Single central site configuration.
 * Owner-verification items are marked TODO(owner) and listed in docs/research/CONTENT-SOURCE.md.
 */
export const SITE = {
  name: 'Tabriz Metro',
  nameFa: 'مترو تبریز',
  packageId: 'ir.irdev.tabriz_metro',
  appRepo: 'https://github.com/saliqeek/tabriz-metro',
  issuesNew: 'https://github.com/saliqeek/tabriz-metro/issues/new',
  releasesLatest: 'https://github.com/saliqeek/tabriz-metro/releases/latest',
  releases: 'https://github.com/saliqeek/tabriz-metro/releases',
  // TODO(owner): verify which address should be the public website support inbox.
  // The Android PRIVACY.md and README use dev.cfg.ir@gmail.com; the Cafe Bazaar
  // build About screen and store listing use salitubex@gmail.com.
  supportEmail: 'dev.cfg.ir@gmail.com',
  // TODO(owner): set the verified public Cafe Bazaar listing URL once the listing
  // is published. The draft listing returned HTTP 404 on 2026-12-25, so the
  // Bazaar CTA stays hidden while this value is null.
  bazaarListingUrl: null as string | null,
  developerSite: 'https://ir-dev.ir/',
  // Latest public GitHub release observed during the source audit (2026-12-27).
  // The website links to the "latest release" page and never hardcodes assets.
  observedLatestRelease: 'v1.1.4',
  observedLatestReleaseDate: '2026-12-27',
  observedRepoVersion: '1.1.4+7',
  sourceCommit: '196f7267dd3e50ceb96a99c383a1d70f4e2c1822',
  license: 'MIT',
} as const;

export type SiteConfig = typeof SITE;
