import type { Lang } from '@/utils/routes';
import { commonFa, metaFa } from './fa/common';
import { homeFa, featuresFa, faqFa } from './fa/home';
import { pagesFa } from './fa/pages';
import { showcaseFa } from './fa/showcase';
import { mediaFa } from './fa/media';
import { guideFa } from './fa/guide';
import { commonEn, metaEn } from './en/common';
import { homeEn, featuresEn, faqEn } from './en/home';
import { pagesEn } from './en/pages';
import { showcaseEn } from './en/showcase';
import { mediaEn } from './en/media';
import { guideEn } from './en/guide';

export const content = {
  fa: {
    common: commonFa,
    meta: metaFa,
    home: homeFa,
    features: featuresFa,
    faq: faqFa,
    pages: pagesFa,
    showcase: showcaseFa,
    media: mediaFa,
    guide: guideFa,
  },
  en: {
    common: commonEn,
    meta: metaEn,
    home: homeEn,
    features: featuresEn,
    faq: faqEn,
    pages: pagesEn,
    showcase: showcaseEn,
    media: mediaEn,
    guide: guideEn,
  },
} as const;

export type Content = (typeof content)[Lang];

export function getContent(lang: Lang): Content {
  return content[lang];
}

/** Formats a number with Persian digits in Persian content. */
export function num(n: number | string, lang: Lang): string {
  const s = String(n);
  if (lang === 'en') return s;
  return s.replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]!);
}
