import rawTimetable from './tabriz-metro-line1-schedules.json';
import rawGeo from './stations-geo.json';
import manifest from './source-manifest.json';
import { validateTimetable, type Station, type Timetable } from '@/utils/timetable';

export const timetable: Timetable = validateTimetable(rawTimetable);
export const sourceManifest = manifest;

export interface GeoStation {
  id: string;
  lat: number;
  lng: number;
  source: string;
  osmName: string;
  verified: boolean;
  note?: string;
}

export const geoStations: GeoStation[] = (rawGeo as { stations: GeoStation[] }).stations;
export const geoAttribution = (rawGeo as { attribution: string }).attribution;
export const geoLicense = (rawGeo as { license: string }).license;
export const geoRetrievedAt = (rawGeo as { retrievedAt: string }).retrievedAt;

export const stations: Station[] = timetable.stations;

export function stationGeo(id: string): GeoStation | undefined {
  return geoStations.find((s) => s.id === id);
}

export const rawSchedule = rawTimetable;
