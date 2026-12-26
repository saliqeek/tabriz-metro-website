import type { APIRoute } from 'astro';
import { stations } from '@/data/line';
import { pagePath, stationPath, type Lang, type PageKey } from '@/utils/routes';

const keys: PageKey[] = [
  'home',
  'features',
  'stations',
  'schedule',
  'howItWorks',
  'privacy',
  'faq',
  'about',
  'support',
  'download',
  'credits',
  'guide',
];

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://tabriz-metro-website.pages.dev');
  const abs = (path: string) => new URL(path, base).toString();
  const urls: string[] = [];

  for (const key of keys) {
    const fa = abs(pagePath('fa', key));
    const en = abs(pagePath('en', key));
    urls.push(
      `<url><loc>${fa}</loc><xhtml:link rel="alternate" hreflang="fa-IR" href="${fa}"/><xhtml:link rel="alternate" hreflang="en" href="${en}"/><xhtml:link rel="alternate" hreflang="x-default" href="${fa}"/></url>`,
    );
    urls.push(
      `<url><loc>${en}</loc><xhtml:link rel="alternate" hreflang="fa-IR" href="${fa}"/><xhtml:link rel="alternate" hreflang="en" href="${en}"/><xhtml:link rel="alternate" hreflang="x-default" href="${fa}"/></url>`,
    );
  }
  for (const s of stations) {
    for (const lang of ['fa', 'en'] as Lang[]) {
      const self = abs(stationPath(lang, s.id));
      const other = abs(stationPath(lang === 'fa' ? 'en' : 'fa', s.id));
      const faUrl = abs(stationPath('fa', s.id));
      urls.push(
        `<url><loc>${self}</loc><xhtml:link rel="alternate" hreflang="fa-IR" href="${faUrl}"/><xhtml:link rel="alternate" hreflang="en" href="${abs(stationPath('en', s.id))}"/><xhtml:link rel="alternate" hreflang="x-default" href="${faUrl}"/></url>`,
      );
    }
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
