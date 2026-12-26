import type { guideFa } from '../fa/guide';

/** English translation of the sourced Tabriz Metro passenger guide. */
export const guideEn: typeof guideFa = {
  meta: {
    title: 'Tabriz Metro Guide | Hours, Tickets, Lines and Stations',
    description: 'An independent, sourced guide to Tabriz Metro: Line 1 and its 18 stations, officially announced hours, ticket prices, Line 2 and 3 status and new entrances, with a source and check date for every number.',
  },
  title: 'Tabriz Metro guide',
  intro: 'Line 1 and its stations, the officially announced hours, tickets, and the status of the lines under construction, all on one page with a source and check date beside every number.',
  updatedLabel: 'Sources last checked',
  updated: '5 Dey 1405 · 26 December 2026',
  notice: 'This guide is part of the independent Tabriz Metro website and is not affiliated with the Rail Transport Organization of Tabriz Municipality. The numbers come from public operator notices and reputable news reports and may change. Check the operator’s notices for the day of your trip too.',
  officialLabel: 'Official operator website',
  officialUrl: 'http://tabrizmetro.ir/',
  tocLabel: 'In this guide',
  toc: [
    { id: 'line-1', label: 'Line 1 at a glance' },
    { id: 'hours', label: 'Hours and train frequency' },
    { id: 'fares', label: 'Tickets and fares' },
    { id: 'lines', label: 'Lines under construction' },
    { id: 'access', label: 'Entrances and access' },
    { id: 'app', label: 'What this website does' },
    { id: 'sources', label: 'Sources' },
  ],
  line1: {
    title: 'Line 1 at a glance',
    body: 'Line 1 is the only operating Tabriz Metro line and links the west of the city to the east: from Eyl Goli to Noor Laleh. Trains pass 18 stations, with Salar-e Melli (Qotb) as the hub near the middle.',
    facts: [
      { label: 'Stations', value: '18 stations' },
      { label: 'Terminals', value: 'Eyl Goli ↔ Noor Laleh (Noor)' },
      { label: 'Line length', value: '17.2 km' },
      { label: 'Opened', value: 'Shahrivar 1394 (2015); completed in three phases by Bahman 1398 (2020)' },
      { label: 'Hub station', value: 'Salar-e Melli (Qotb), station 9' },
    ],
    note: 'The operator’s network page gives 17.2 km while its official report of Azar 1405 (December 2026) says about 18 km. Both are official, so both are shown.',
    stationsCta: 'The 18 stations and each station page',
    timetableCta: 'Line 1 timetable',
  },
  hours: {
    title: 'Hours and train frequency',
    lead: 'The most recent hours announced officially:',
    rows: [
      { label: 'Every day', value: '06:00 to 22:00', source: 'Official operator report, 14 Azar 1405 (5 December 2026)' },
      { label: 'Thursdays, Fridays and holidays', value: '07:30 to 21:00', source: 'Official notice, 17 Azar 1405 (8 December 2026); for the holiday on 18 Azar service was announced “the same as Thursdays and Fridays”' },
      { label: 'Time between trains', value: 'About 15 minutes', source: 'IRNA quoting the operator, 26 Azar 1404 (17 December 2025)' },
    ],
    conflictTitle: 'Why you may hear a different number',
    conflict: 'Official notices have not been identical through 1404 and 1405. In Ordibehesht 1404, for example, service was announced as 05:30 to 21:00 for a period (Thursdays from 06:30). The official wording about Thursdays and Fridays is not fully consistent either. If you travel at a particular hour, check the official timetable for that day first.',
    appTitle: 'How this differs from the app timetable',
    appNote: 'The timetable inside the Tabriz Metro app and in the web demo is built from published posters (Mehr 1404) and is an estimate. The numbers above come from official notices and can differ from the app timetable.',
    cta: 'See today’s estimated departures',
  },
  fares: {
    title: 'Tickets and fares',
    lead: 'The latest official fare published on the operator’s website has applied since 1 Farvardin 1404 (21 March 2025):',
    rows: [
      { label: 'Rechargeable card (per journey)', value: '4,400 toman' },
      { label: 'Paper single ticket', value: '5,000 toman' },
    ],
    source: 'Operator fare notice, 27 Esfand 1403 (17 March 2025)',
    newerTitle: 'The 1405 fare',
    newer: 'In Farvardin 1405 (March–April 2026) the ILNA news agency reported a new fare: 6,000 toman by card and 7,000 toman for a paper ticket, from 6 Farvardin 1405. We could not find a fresh official page confirming it, so do not treat it as certain; ask at the ticket office or an official channel for today’s price.',
    freeTitle: 'Free travel',
    free: 'Under the same 1404 notice, travel is free for veterans, war-disabled people and families of martyrs with the municipality’s “Manzelat” card, and for people with disabilities with the State Welfare Organization (Behzisti) card.',
  },
  lines: {
    title: 'Other lines: still under construction',
    lead: 'Apart from Line 1, no other line in Tabriz carries passengers yet. According to the operator’s official report (14 Azar 1405 / 5 December 2026):',
    items: [
      { name: 'Line 2', status: 'Under construction', body: 'About 23 km and 20 stations from Qaramalek to Meydan Basij, meeting Line 1 at Meydan Kohan. Phase 1 is about 10 km and 8 stations. No opening date has been announced.' },
      { name: 'Line 3', status: 'Under construction', body: 'About 10 km and 10 stations from Tabriz central bus terminal to Rezvan Shahr, meeting Line 1 at Miyar Miyar. No opening date has been announced.' },
      { name: 'Line 4', status: 'Under construction · tram', body: 'In the current plan this is a tram line of about 19 km with 24 at-grade stations, also covering Tabriz airport and Azerbaijan Square.' },
    ],
    airportTitle: 'Airport and railway station',
    airport: 'Line 1 does not reach Tabriz International Airport or the railway station. Until the new lines open, use a taxi, bus or car for those destinations.',
  },
  access: {
    title: 'Station entrances and access',
    body: 'In Aban 1405 (November 2026), new entrances and 10 escalators opened at four stations: Salar-e Melli, Meydan Qonqa, Emam Hossein and Shahid Bakeri (Laleh).',
    bodySource: 'Official operator release, 12 Aban 1405 (3 November 2026)',
    a11yTitle: 'Access for people with reduced mobility',
    a11y: 'The operator’s equipment page lists escalators and lifts as part of metro station equipment, but we could not find a complete official list of lift status and access at each station. To be sure, contact the station or ask the operator before you travel.',
  },
  app: {
    title: 'What this website does',
    body: 'Tabriz Metro is an independent, open-source Android app for Line 1 riders. This website shows estimated departures, has a page for each station and helps you plan a trip, with no account and core features that work offline.',
    schedule: ' See today’s departures',
    stations: ' Station pages',
    planner: ' Trip planner',
    download: ' Download for Android',
  },
  sources: {
    title: 'Sources and check date',
    intro: 'Every link below was checked on 5 Dey 1405 (26 December 2026). For official, current information see the operator’s website.',
    items: [
      { label: 'Rail Transport Organization of Tabriz Municipality (Tabriz Metro) — official website', url: 'http://tabrizmetro.ir/', note: 'Notice of daily 06:00–22:00 service, 14 Azar 1405; network and stations; 1404 fare; new entrances release, 12 Aban 1405' },
      { label: 'Official notice on Thursday, Friday and holiday hours', url: 'http://tabrizmetro.ir/?MID=21&Type=News&id=1929', note: '17 Azar 1405' },
      { label: 'Official report on the status of lines 1 to 4', url: 'http://tabrizmetro.ir/?MID=21&Type=News&id=1926', note: '14 Azar 1405 (5 December 2026)' },
      { label: '1404 ticket fare notice', url: 'http://tabrizmetro.ir/?ID=1567&MID=21&Type=News', note: '27 Esfand 1403' },
      { label: 'IRNA news agency — time between trains', url: 'https://www.irna.ir/news/86028360/', note: '26 Azar 1404' },
      { label: 'ILNA news agency — report on the 1405 fare', url: 'https://www.ilna.ir/%D8%A8%D8%AE%D8%B4-%D8%A7%D8%B3%D8%AA%D8%A7%D9%86-%D9%87%D8%A7-15/1765593', note: 'Farvardin 1405; not confirmed on the official website' },
    ],
    officialCta: 'Open the official operator website',
  },
  faqTitle: 'Tabriz Metro: frequently asked questions',
  faq: [
    {
      q: 'What are the Tabriz Metro opening hours?',
      a: 'The latest official statement (14 Azar 1405 / 5 December 2026) gives Line 1 hours as 06:00 to 22:00 every day. A notice of 17 Azar 1405 also gives 07:30 to 21:00 for Thursdays, Fridays and holidays. The notices are not fully consistent, so check the official timetable for your day before travelling.',
    },
    {
      q: 'How many stations does Tabriz Metro have?',
      a: 'Line 1 has 18 stations, from Eyl Goli to Noor Laleh. Lines 2, 3 and 4 are under construction and do not carry passengers yet.',
    },
    {
      q: 'How much is a Tabriz Metro ticket?',
      a: 'The latest official published fare (1404) is 4,400 toman by rechargeable card and 5,000 toman for a paper single ticket. In Farvardin 1405 ILNA reported new fares of 6,000 and 7,000 toman that we could not confirm on the official website; ask at the ticket office for today’s price.',
    },
    {
      q: 'When will Tabriz Metro Line 2 open?',
      a: 'No official opening date has been announced for Line 2. According to the official report of Azar 1405, Line 2 is under construction with about 23 km and 20 stations, and its first phase has about 10 km and 8 stations.',
    },
    {
      q: 'Can I get to Tabriz airport by metro?',
      a: 'No. Line 1 does not reach the airport or the railway station, and the other lines are not open yet. The planned Line 4 tram would also serve the airport, but it is under construction too.',
    },
  ],
};
