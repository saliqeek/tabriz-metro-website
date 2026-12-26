export type Lang = 'fa' | 'en';

export type PageKey =
  | 'home'
  | 'features'
  | 'stations'
  | 'schedule'
  | 'howItWorks'
  | 'privacy'
  | 'faq'
  | 'about'
  | 'support'
  | 'download'
  | 'credits'
  | 'guide';

const EN_SEGMENT: Record<Exclude<PageKey, 'home'>, string> = {
  features: 'features',
  stations: 'stations',
  schedule: 'schedule',
  howItWorks: 'how-it-works',
  privacy: 'privacy',
  faq: 'faq',
  about: 'about',
  support: 'support',
  download: 'download',
  credits: 'credits',
  guide: 'guide',
};

/** Extra routes that only get crawled through the sitemap. */

/** Site-relative path for a page in a language. Persian lives at the root. */
export function pagePath(lang: Lang, page: PageKey): string {
  if (page === 'home') return lang === 'fa' ? '/' : '/en/';
  const seg = EN_SEGMENT[page];
  return lang === 'fa' ? `/${seg}/` : `/en/${seg}/`;
}

export function stationPath(lang: Lang, slug: string): string {
  return lang === 'fa' ? `/stations/${slug}/` : `/en/stations/${slug}/`;
}

/** Same page in the other language, or the other language home when no translation exists. */
export function alternatePath(lang: Lang, page: PageKey, slug?: string): string {
  const other: Lang = lang === 'fa' ? 'en' : 'fa';
  if (page === 'stations' && slug) return stationPath(other, slug);
  return pagePath(other, page);
}
