/**
 * Shared API builders for the versioned static API (v1).
 * Every endpoint is generated at build time from the same source files the
 * pages use, so the website, the API and (through scripts/sync-data.mjs) the
 * Android app share one data model.
 */
import { stations, geoStations, stationGeo, sourceManifest, timetable, rawSchedule } from '@/data/line';
import rawClosures from '@/data/metro-service-closures.json';
import { SITE } from '@/config/site';
import { guideFa } from '@/i18n/fa/guide';
import { planRoute, line1Line, type NetworkLine } from './network';

export const API_VERSION = 'v1';

const line1 = line1Line(stations.map((s) => s.id));
export const networkLines: NetworkLine[] = [line1];

const closures = (rawClosures as {
  closures: { date: string; jalali: string; nameFa: string; nameEn: string; kind: string; sourceFa: string; sourceEn: string }[];
}).closures;

export interface ApiMeta {
  apiVersion: string;
  dataVersion: string;
  lastUpdated: string;
  generatedAt: string;
  sources: { name: string; url?: string; note?: string }[];
}

const generatedAt = new Date().toISOString().slice(0, 10);

export function meta(): ApiMeta {
  return {
    apiVersion: API_VERSION,
    dataVersion: sourceManifest.sourceCommit,
    lastUpdated: sourceManifest.syncedAt,
    generatedAt,
    sources: [
      { name: 'Tabriz Metro Android app data', url: SITE.appRepo, note: `commit ${sourceManifest.sourceCommit}, synced ${sourceManifest.syncedAt}` },
      { name: 'OpenStreetMap station coordinates', note: 'ODbL 1.0; not field-verified' },
      { name: 'Operator announcements and news reports', note: 'see /guide/ sources' },
    ],
  };
}

export function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    // Static builds write only the body and Content-Type to disk. Cache headers for
    // this folder are set in public/_headers (applied by the host, e.g. Cloudflare Pages).
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
}

export function stationPayload(id: string) {
  const s = stations.find((x) => x.id === id);
  if (!s) return null;
  const geo = stationGeo(id);
  const prev = stations[s.index - 1] ?? null;
  const next = stations[s.index + 1] ?? null;
  const closureList = closures.map((c) => ({
    date: c.date,
    jalali: c.jalali,
    name: c.nameFa,
    nameEn: c.nameEn,
    kind: c.kind,
    source: c.sourceEn,
  }));
  return {
    id: s.id,
    index: s.index,
    nameFa: s.nameFa,
    nameEn: s.nameEn,
    isHub: Boolean(s.isHub),
    lines: [line1.id],
    status: 'operational',
    direction: {
      toNoor: s.index < stations.length - 1,
      toEylGoli: s.index > 0,
    },
    neighbours: {
      previous: prev ? { id: prev.id, nameFa: prev.nameFa, nameEn: prev.nameEn } : null,
      next: next ? { id: next.id, nameFa: next.nameFa, nameEn: next.nameEn } : null,
    },
    geo: geo ? { lat: geo.lat, lng: geo.lng, source: geo.source, verified: geo.verified, license: 'ODbL-1.0' } : null,
    web: { fa: `/stations/${s.id}/`, en: `/en/stations/${s.id}/` },
    facilities: null,
    nearbyPlaces: null,
    notes: {
      facilities: 'No official per-station facility list was found. Not published rather than invented.',
    },
    closures: closureList,
  };
}

export function networkPayload() {
  return {
    meta: meta(),
    network: {
      city: 'Tabriz',
      cityFa: 'تبریز',
      operator: { nameFa: rawSchedule.line.operatorFa, website: rawSchedule.line.website },
      lines: networkLines.map((l) => ({
        id: l.id,
        number: l.number,
        nameFa: l.nameFa,
        nameEn: l.nameEn,
        status: l.status,
        stationCount: l.stationIds.length,
        terminalFa: [stations[0]!.nameFa, stations[stations.length - 1]!.nameFa],
        terminalEn: [stations[0]!.nameEn, stations[stations.length - 1]!.nameEn],
        lengthKm: 17.2,
        stationIds: l.stationIds,
      })),
      linesUnderConstruction: [
        { id: 'line-2', status: 'under-construction', note: 'About 23 km, 20 stations; first phase about 10 km, 8 stations. No opening date announced.' },
        { id: 'line-3', status: 'under-construction', note: 'About 10 km, 10 stations. No opening date announced.' },
        { id: 'line-4', status: 'under-construction', note: 'Planned as a tram line, about 19 km, 24 stations, including the airport.' },
      ],
      stations: stations.map((s) => ({
        id: s.id,
        index: s.index,
        nameFa: s.nameFa,
        nameEn: s.nameEn,
        isHub: Boolean(s.isHub),
        lineIds: [line1.id],
        web: { fa: `/stations/${s.id}/`, en: `/en/stations/${s.id}/` },
      })),
      edges: networkLines.flatMap((l) =>
        l.stationIds.slice(0, -1).map((from, i) => ({ from, to: l.stationIds[i + 1]!, lineId: l.id })),
      ),
    },
  };
}

export function linesPayload() {
  return {
    meta: meta(),
    lines: networkLines.map((l) => ({
      id: l.id,
      number: l.number,
      city: rawSchedule.line.cityEn,
      nameFa: l.nameFa,
      nameEn: l.nameEn,
      routeFa: rawSchedule.line.routeFa,
      status: l.status,
      operatorFa: rawSchedule.line.operatorFa,
      website: rawSchedule.line.website,
      stationCount: l.stationIds.length,
      tripDurationMinutes: rawSchedule.line.tripDurationMinutes,
      lengthKm: 17.2,
      stations: l.stationIds.map((id, index) => {
        const s = stations.find((x) => x.id === id)!;
        return { id: s.id, index, nameFa: s.nameFa, nameEn: s.nameEn, isHub: Boolean(s.isHub) };
      }),
    })),
  };
}

export function linePayload(id: string) {
  const line = linesPayload().lines.find((l) => l.id === id);
  return line ? { meta: meta(), line } : null;
}

export function stationsPayload() {
  return {
    meta: meta(),
    count: stations.length,
    stations: stations.map((s) => stationPayload(s.id)),
  };
}

export function stationPayloadById(id: string) {
  const station = stationPayload(id);
  return station ? { meta: meta(), station } : null;
}

export function timetablesPayload() {
  const schema = rawSchedule as typeof rawSchedule & { line: { stationCount: number } };
  return {
    meta: meta(),
    note: 'Times are estimates from the published Line 1 posters (Mehr 1404). They are not live train positions.',
    schemaVersion: schema.schemaVersion,
    line: rawSchedule.line,
    directions: rawSchedule.directions,
    schedules: (['weekday', 'holiday'] as const).map((id) => ({
      id,
      labelFa: rawSchedule.schedules[id].labelFa,
      appliesTo: rawSchedule.schedules[id].appliesTo,
      updatedAtJalali: rawSchedule.schedules[id].updatedAtJalali,
      headwayMinutes: rawSchedule.schedules[id].headwayMinutes,
      sourceFile: rawSchedule.schedules[id].sourceFile,
      direction: {
        'eyl-goli-to-noor': {
          firstDeparture: rawSchedule.schedules[id].directions['eyl-goli-to-noor'].firstDeparture,
          lastDeparture: rawSchedule.schedules[id].directions['eyl-goli-to-noor'].lastDeparture,
          tripCount: rawSchedule.schedules[id].directions['eyl-goli-to-noor'].tripCount,
          trips: rawSchedule.schedules[id].directions['eyl-goli-to-noor'].trips,
        },
        'noor-to-eyl-goli': {
          firstDeparture: rawSchedule.schedules[id].directions['noor-to-eyl-goli'].firstDeparture,
          lastDeparture: rawSchedule.schedules[id].directions['noor-to-eyl-goli'].lastDeparture,
          tripCount: rawSchedule.schedules[id].directions['noor-to-eyl-goli'].tripCount,
          trips: rawSchedule.schedules[id].directions['noor-to-eyl-goli'].trips,
        },
      },
    })),
    /** Validated copy used by the website build. */
    stationOrder: timetable.stations.map((s) => s.id),
  };
}

export function serviceAlertsPayload() {
  return {
    meta: meta(),
    note: 'Only announced full-day closures with a public source are listed. There is no live disruption feed for Tabriz Metro; absence of an alert does not mean normal service.',
    liveFeed: false,
    alerts: closures.map((c) => ({
      id: `closure-${c.date}`,
      type: 'planned-closure',
      status: 'sourced',
      date: c.date,
      jalali: c.jalali,
      titleFa: c.nameFa,
      titleEn: c.nameEn,
      kind: c.kind,
      scope: 'line-1',
      sourceFa: c.sourceFa,
      sourceEn: c.sourceEn,
    })),
  };
}

export function configPayload() {
  const hours = guideFa.hours;
  const fares = guideFa.fares;
  return {
    meta: meta(),
    site: {
      name: SITE.name,
      nameFa: SITE.nameFa,
      appRepo: SITE.appRepo,
      releasesLatest: SITE.releasesLatest,
      license: SITE.license,
      packageId: SITE.packageId,
    },
    service: {
      note: 'Operator announcements; check the official operator site before travel.',
      checked: '2026-12-26',
      hours: hours.rows.map((r) => ({ label: r.label, value: r.value, source: r.source })),
      headway: hours.rows[2]?.value ?? null,
      hoursConflict: hours.conflict,
      fares: fares.rows.map((r) => ({ label: r.label, value: r.value })),
      faresSource: fares.source,
      faresNewerUnconfirmed: fares.newer,
      freeTravel: fares.free,
    },
    website: {
      langs: ['fa-IR', 'en'],
      timetableUrl: '/data/timetable.json',
      stationsGeoUrl: '/data/stations.json',
    },
    appIntegration: {
      status: 'contract only; Android repository not available in this workspace',
      deepLinkPattern: 'https://tabriz-metro-website.pages.dev/stations/{id}/',
      stationIdScheme: 'stable lowercase slug from the shared station data',
    },
  };
}

export function apiIndexPayload() {
  return {
    name: 'Tabriz Metro public data API',
    version: API_VERSION,
    readOnly: true,
    auth: 'none; all endpoints are public static JSON',
    format: 'application/json; charset=utf-8',
    meta: meta(),
    endpoints: {
      network: '/api/v1/network.json',
      lines: '/api/v1/lines.json',
      line: '/api/v1/lines/line-1.json',
      stations: '/api/v1/stations.json',
      station: '/api/v1/stations/{id}.json',
      timetables: '/api/v1/timetables.json',
      serviceAlerts: '/api/v1/service-alerts.json',
      config: '/api/v1/config.json',
      openapi: '/api/v1/openapi.json',
    },
  };
}

export function routePayload(from: string, to: string) {
  const plan = planRoute({ from, to, lines: networkLines });
  return plan;
}
