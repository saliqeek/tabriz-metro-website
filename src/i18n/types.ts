export type FeatureId =
  | 'nextTrain'
  | 'smartTimetable'
  | 'lineMap'
  | 'cityMap'
  | 'tripPlanner'
  | 'reminders'
  | 'search'
  | 'personalization'
  | 'updates';

export interface FeatureCopy {
  id: FeatureId;
  icon: string;
  title: string;
  benefit: string;
  body: string;
  points: string[];
  screenshot: string;
  note?: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface MetaCopy {
  title: string;
  description: string;
}

export interface PageMeta {
  features: MetaCopy;
  stations: MetaCopy;
  schedule: MetaCopy;
  howItWorks: MetaCopy;
  privacy: MetaCopy;
  faq: MetaCopy;
  about: MetaCopy;
  support: MetaCopy;
  download: MetaCopy;
  notFound: MetaCopy;
}

export interface CommonCopy {
  lang: 'fa' | 'en';
  dir: 'rtl' | 'ltr';
  htmlLang: string;
  brand: string;
  brandSub: string;
  skipToContent: string;
  nav: {
    home: string;
    features: string;
    line: string;
    stations: string;
    schedule: string;
    planner: string;
    howItWorks: string;
    about: string;
    guide: string;
    download: string;
    menu: string;
    closeMenu: string;
    openMenu: string;
    language: string;
    switchLanguage: string;
    theme: string;
    themeLight: string;
    themeDark: string;
    themeToggle: string;
    primaryNav: string;
  };
  footer: {
    tagline: string;
    product: string;
    explore: string;
    help: string;
    legal: string;
    appVersion: string;
    independent: string;
    osm: string;
    fontLicense: string;
    rights: string;
    sourceCode: string;
    madeIn: string;
  };
  common: {
    downloadApp: string;
    downloadAndroid: string;
    exploreFeatures: string;
    viewSchedule: string;
    viewStations: string;
    viewAllStations: string;
    openStation: string;
    learnMore: string;
    backHome: string;
    next: string;
    prev: string;
    from: string;
    to: string;
    selectStation: string;
    selectOrigin: string;
    selectDestination: string;
    direction: string;
    scheduleType: string;
    weekday: string;
    holiday: string;
    towardsNoor: string;
    towardsEylGoli: string;
    station: string;
    stations: string;
    stops: string;
    minutes: string;
    hour: string;
    firstTrain: string;
    lastTrain: string;
    headway: string;
    source: string;
    sourceDate: string;
    demo: string;
    illustrative: string;
    estimateNote: string;
    independentNotice: string;
    githubReleases: string;
    emailSupport: string;
    openOnGithub: string;
    externalLink: string;
    updated: string;
    notFoundTitle: string;
    notFoundBody: string;
  };
}
