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

/**
 * V4: archive photograph per station (station entrance series, Ziraksima,
 * 1 October 2015, CC BY-SA 4.0). Only stations with a verified photo are
 * listed; station pages without one keep the plain route-line head.
 */
interface StationPhotoCopy {
  asset: string;
  credit: { fa: string; en: string };
  alt: { fa: string; en: string };
}
const STATION_PHOTOS: Record<string, StationPhotoCopy> = {
  'eyl-goli': {
    asset: 'tabriz-metro-elgoli-station-2015',
    credit: { fa: 'ورودی ایستگاه ائل گؤلی، مهر ۱۳۹۴ — عکس آرشیوی · Ziraksima · CC BY-SA 4.0', en: 'Elgoli station entrance, October 2015 — archival photo · Ziraksima · CC BY-SA 4.0' },
    alt: { fa: 'عکس آرشیوی: ورودی ایستگاه ائل گؤلی مترو تبریز زیر سقف قوسی فولادی، مهر ۱۳۹۴', en: 'Archival photo: Elgoli station entrance beneath its large arched steel canopy, Tabriz Metro, October 2015' },
  },
  sahand: {
    asset: 'tabriz-metro-sahand-station-2015',
    credit: { fa: 'ورودی ایستگاه سهند، مهر ۱۳۹۴ — عکس آرشیوی · Ziraksima · CC BY-SA 4.0', en: 'Sahand station entrance, October 2015 — archival photo · Ziraksima · CC BY-SA 4.0' },
    alt: { fa: 'عکس آرشیوی: ورودی ایستگاه سهند مترو تبریز با سقف سفید قوسی و نمای شیشه‌ای، مهر ۱۳۹۴', en: 'Archival photo: Sahand station entrance with white barrel canopy, glazed frontage and Line 1 signage, Tabriz Metro, October 2015' },
  },
  'emam-reza': {
    asset: 'tabriz-metro-emam-reza-station-2015',
    credit: { fa: 'ورودی ایستگاه امام رضا (ع)، مهر ۱۳۹۴ — عکس آرشیوی · Ziraksima · CC BY-SA 4.0', en: 'Emam Reza station entrance, October 2015 — archival photo · Ziraksima · CC BY-SA 4.0' },
    alt: { fa: 'عکس آرشیوی: ورودی ایستگاه امام رضا (ع) مترو تبریز با سقف، درهای شیشه‌ای و تابلوی خط یک، مهر ۱۳۹۴', en: 'Archival photo: Emam Reza station entrance with canopy, glass doors and Line 1 signage, Tabriz Metro, October 2015' },
  },
  khayyam: {
    asset: 'tabriz-metro-khayyam-station-2015',
    credit: { fa: 'ورودی ایستگاه خیام، مهر ۱۳۹۴ — عکس آرشیوی · Ziraksima · CC BY-SA 4.0', en: 'Khayyam station entrance, October 2015 — archival photo · Ziraksima · CC BY-SA 4.0' },
    alt: { fa: 'عکس آرشیوی: ورودی ایستگاه خیام مترو تبریز با سقف سفید قوسی و نمای شیشه‌ای، مهر ۱۳۹۴', en: 'Archival photo: Khayyam station entrance with white barrel canopy, glazed frontage and Line 1 signage, Tabriz Metro, October 2015' },
  },
  '29-bahman': {
    asset: 'tabriz-metro-29-bahman-station-2015',
    credit: { fa: 'ورودی ایستگاه ۲۹ بهمن، مهر ۱۳۹۴ — عکس آرشیوی · Ziraksima · CC BY-SA 4.0', en: '29 Bahman station entrance, October 2015 — archival photo · Ziraksima · CC BY-SA 4.0' },
    alt: { fa: 'عکس آرشیوی: ورودی ایستگاه ۲۹ بهمن مترو تبریز در نمای پنل‌بندی‌شده، مهر ۱۳۹۴', en: 'Archival photo: entrance of 29 Bahman station in a panel-clad facade with Line 1 signage, Tabriz Metro, October 2015' },
  },
  'ostad-shahriar': {
    asset: 'tabriz-metro-ostad-shahriar-entrance-2015',
    credit: { fa: 'دیوار ورودی ایستگاه استاد شهریار، مهر ۱۳۹۴ — عکس آرشیوی · Ziraksima · CC BY-SA 4.0', en: 'Ostad Shahriar station entrance wall, October 2015 — archival photo · Ziraksima · CC BY-SA 4.0' },
    alt: { fa: 'عکس آرشیوی: دیوار ورودی ایستگاه استاد شهریار با نام ایستگاه و نشان مترو، مهر ۱۳۹۴', en: 'Archival photo: entrance gateway wall of Ostad Shahriar station with the station name and metro emblem, October 2015' },
  },
};

/** Photograph id, group and copy for one station, or undefined when none exists. */
export function stationPhoto(lang: Lang, stationId: string): BannerPhoto | undefined {
  const entry = STATION_PHOTOS[stationId];
  if (!entry) return undefined;
  const fa = lang === 'fa';
  return {
    id: entry.asset,
    group: 'tabriz-metro',
    alt: fa ? entry.alt.fa : entry.alt.en,
    credit: fa ? entry.credit.fa : entry.credit.en,
    width: 2560,
    height: 1920,
  };
}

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
