/**
 * Archival photo banners for inner pages (CC BY-SA 4.0, via Wikimedia Commons).
 * Credits are rendered on-page by PageHead; see /credits/ for full details.
 */
import type { Lang } from './routes';

export interface BannerPhoto {
  id: string;
  group: 'tabriz-metro' | 'tabriz-architecture';
  alt: string;
  credit: string;
  width: number;
  height: number;
  widths?: number[];
}

const ALTS = {
  station: {
    fa: 'عکس آرشیوی: سکوی ایستگاه استاد شهریار مترو تبریز با سقف طاق‌دار، آبان ۱۳۹۴',
    en: 'Archival photo: platform and vaulted ceiling of Ostad Shahriar station, Tabriz Metro, October 2015',
  },
  bridge: {
    fa: 'عکس آرشیوی: قطار مترو تبریز روی پل خط یک، آبان ۱۳۹۴',
    en: 'Archival photo: a Tabriz Metro train on the Line 1 viaduct, October 2015',
  },
  saat: {
    fa: 'عکس آرشیوی: برج ساعت شهرداری تبریز و میدان ساعت، اردیبهشت ۱۳۹۳',
    en: 'Archival photo: Saat Tower (Tabriz Municipality Palace) and Saat Square, May 2014',
  },
};

const CREDIT = {
  station: 'Ostad Shahriar station, 2015 · AmirAK · CC BY-SA 4.0 · Wikimedia Commons',
  bridge: 'Line 1 viaduct, 2015 · AmirAK · CC BY-SA 4.0 · Wikimedia Commons',
  saat: 'Saat Square, Tabriz, 2014 · Ehsanurmia · CC BY-SA 4.0 · Wikimedia Commons',
};

export function pagePhotos(lang: Lang) {
  const fa = lang === 'fa';
  return {
    station: {
      id: 'tabriz-metro-ostad-shahriar-station-2015',
      group: 'tabriz-metro',
      alt: fa ? ALTS.station.fa : ALTS.station.en,
      credit: CREDIT.station,
      width: 2560,
      height: 1920,
    },
    bridge: {
      id: 'tabriz-metro-29-bahman-bridge-2015',
      group: 'tabriz-metro',
      alt: fa ? ALTS.bridge.fa : ALTS.bridge.en,
      credit: CREDIT.bridge,
      width: 1920,
      height: 1440,
    },
    saat: {
      id: 'tabriz-saat-tower-2014',
      group: 'tabriz-architecture',
      alt: fa ? ALTS.saat.fa : ALTS.saat.en,
      credit: CREDIT.saat,
      width: 4608,
      height: 3456,
    },
  } satisfies Record<string, BannerPhoto>;
}
