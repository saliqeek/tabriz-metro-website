/**
 * Timetable engine, ported from the Android app domain layer
 * (lib/domain/schedule/schedule_engine.dart and lib/domain/trip/trip_planner.dart).
 * Pure functions, local wall-clock time, no network.
 */
import { localizeDigits } from './persian';

export type DirectionId = 'eyl-goli-to-noor' | 'noor-to-eyl-goli';
export type ScheduleType = 'weekday' | 'holiday';

export interface Station {
  index: number;
  id: string;
  nameFa: string;
  nameEn: string;
  isHub?: boolean;
}

export interface ScheduleDirection {
  firstDeparture: string;
  lastDeparture: string;
  tripCount: number;
  /** trips[i][s] = clock time (HH:MM) of trip i at station index s. */
  trips: string[][];
}

export interface Schedule {
  id: ScheduleType;
  labelFa: string;
  appliesTo: string[];
  sourceFile: string;
  updatedAtJalali: string;
  headwayMinutes: number;
  notesFa: string[];
  directions: Record<DirectionId, ScheduleDirection>;
}

export interface Timetable {
  schemaVersion: number;
  line: {
    number: number;
    city: string;
    cityEn: string;
    nameFa: string;
    nameEn: string;
    routeFa: string;
    operatorFa: string;
    stationCount: number;
    tripDurationMinutes: number;
  };
  stations: Station[];
  directions: Record<DirectionId, { fromStationIndex: number; toStationIndex: number; labelFa: string }>;
  schedules: Record<ScheduleType, Schedule>;
}

export const DIRECTIONS: DirectionId[] = ['eyl-goli-to-noor', 'noor-to-eyl-goli'];
export const SCHEDULE_TYPES: ScheduleType[] = ['weekday', 'holiday'];

/** "05:55" -> 355 minutes since local midnight. Throws on malformed input. */
export function toMinutes(clock: string): number {
  const m = /^(\d{1,2}):(\d{2})$/.exec(clock);
  if (!m) throw new Error(`Invalid clock time: ${clock}`);
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (h > 23 || min > 59) throw new Error(`Invalid clock time: ${clock}`);
  return h * 60 + min;
}

/** 355 -> "05:55". */
export function fromMinutes(total: number): string {
  const t = ((Math.round(total) % 1440) + 1440) % 1440;
  const h = Math.floor(t / 60);
  const m = t % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

/** Formats a clock string with Persian or Latin digits. */
export function displayClock(clock: string, persian: boolean): string {
  return localizeDigits(clock, persian);
}

/** Validates the raw JSON shape. Throws a descriptive error when malformed. */
export function validateTimetable(raw: unknown): Timetable {
  const data = raw as Partial<Timetable> | null;
  if (!data || typeof data !== 'object') throw new Error('Timetable: not an object');
  if (!Array.isArray(data.stations) || data.stations.length === 0) {
    throw new Error('Timetable: stations missing');
  }
  const seen = new Set<string>();
  data.stations.forEach((s, i) => {
    if (s.index !== i) throw new Error(`Timetable: station ${s.id} has index ${s.index}, expected ${i}`);
    if (!s.id || !s.nameFa || !s.nameEn) throw new Error(`Timetable: station ${i} is incomplete`);
    if (seen.has(s.id)) throw new Error(`Timetable: duplicate station id ${s.id}`);
    seen.add(s.id);
  });
  if (!data.schedules?.weekday || !data.schedules?.holiday) {
    throw new Error('Timetable: schedules missing');
  }
  for (const type of SCHEDULE_TYPES) {
    for (const dir of DIRECTIONS) {
      const d = data.schedules[type].directions?.[dir];
      if (!d || !Array.isArray(d.trips) || d.trips.length === 0) {
        throw new Error(`Timetable: ${type}/${dir} has no trips`);
      }
      for (const trip of d.trips) {
        if (trip.length !== data.stations.length) {
          throw new Error(`Timetable: ${type}/${dir} trip has ${trip.length} stations, expected ${data.stations.length}`);
        }
        trip.forEach((clock) => toMinutes(clock));
      }
    }
  }
  return data as Timetable;
}

export function stationById(data: Timetable, id: string): Station | undefined {
  return data.stations.find((s) => s.id === id);
}

export function stationIndex(data: Timetable, id: string): number {
  const s = stationById(data, id);
  if (!s) throw new Error(`Unknown station: ${id}`);
  return s.index;
}

/**
 * All departure clock times (minutes) at a station in a direction for a
 * schedule type, sorted ascending. Empty for the end-of-line station.
 */
export function departureMinutes(
  data: Timetable,
  type: ScheduleType,
  direction: DirectionId,
  index: number,
): number[] {
  if (index < 0 || index >= data.stations.length) return [];
  const dir = data.directions[direction];
  if (index === dir.toStationIndex) return [];
  const trips = data.schedules[type].directions[direction].trips;
  const out: number[] = [];
  for (const trip of trips) {
    const clock = trip[index];
    if (clock !== undefined) out.push(toMinutes(clock));
  }
  return out.sort((a, b) => a - b);
}

/** Clock strings at a station, sorted ascending. */
export function departureClocks(
  data: Timetable,
  type: ScheduleType,
  direction: DirectionId,
  index: number,
): string[] {
  return departureMinutes(data, type, direction, index).map(fromMinutes);
}

/** Next departure minute at or after nowMinutes, or null when service ended. */
export function nextDepartureMinute(times: number[], nowMinutes: number): number | null {
  return times.find((t) => t >= nowMinutes) ?? null;
}

/** Upcoming departures at or after nowMinutes. */
export function upcomingDepartures(times: number[], nowMinutes: number, count = 4): number[] {
  return times.filter((t) => t >= nowMinutes).slice(0, count);
}

/** True when the last train of the day already left. */
export function serviceEnded(times: number[], nowMinutes: number): boolean {
  return times.length > 0 && times[times.length - 1]! < nowMinutes;
}

/** Direction that travels from origin to destination, or null if equal/invalid. */
export function directionBetween(data: Timetable, origin: number, destination: number): DirectionId | null {
  if (origin === destination) return null;
  if (origin < 0 || destination < 0 || origin >= data.stations.length || destination >= data.stations.length) {
    return null;
  }
  return origin < destination ? 'eyl-goli-to-noor' : 'noor-to-eyl-goli';
}

/** Estimated ride time in minutes between two stations (from timetable offsets). */
export function rideMinutes(data: Timetable, type: ScheduleType, origin: number, destination: number): number | null {
  const direction = directionBetween(data, origin, destination);
  if (!direction) return null;
  const trips = data.schedules[type].directions[direction].trips;
  let best: number | null = null;
  for (const trip of trips) {
    const a = toMinutes(trip[origin]!);
    const b = toMinutes(trip[destination]!);
    const diff = Math.abs(b - a);
    if (best === null || diff < best) best = diff;
  }
  return best;
}

/** Station indexes from origin to destination inclusive. */
export function stopsBetween(data: Timetable, origin: number, destination: number): Station[] {
  const direction = directionBetween(data, origin, destination);
  if (!direction) return [];
  const step = direction === 'eyl-goli-to-noor' ? 1 : -1;
  const stops: Station[] = [];
  for (let i = origin; step > 0 ? i <= destination : i >= destination; i += step) {
    stops.push(data.stations[i]!);
  }
  return stops;
}

export interface TripPlan {
  direction: DirectionId;
  stops: Station[];
  stopCount: number;
  walkMinutes: number;
  waitMinutes: number;
  departAt: string;
  rideMinutes: number;
  arrivalAt: string;
  totalMinutes: number;
}

/**
 * Estimated journey from origin to destination. Mirrors planTrip() in the app:
 * walk -> earliest catchable train at origin -> arrival at destination.
 * Returns null when origin == destination, ids are invalid, or no train remains.
 */
export function planTrip(args: {
  data: Timetable;
  type: ScheduleType;
  originId: string;
  destinationId: string;
  nowMinutes: number;
  walkMinutes?: number;
}): TripPlan | null {
  const { data, type, originId, destinationId, nowMinutes } = args;
  const o = stationById(data, originId);
  const d = stationById(data, destinationId);
  if (!o || !d || o.index === d.index) return null;
  const direction = directionBetween(data, o.index, d.index);
  if (!direction) return null;
  const walk = Math.max(0, Math.round(args.walkMinutes ?? 0));
  const ready = nowMinutes + walk;
  const times = departureMinutes(data, type, direction, o.index);
  const depart = nextDepartureMinute(times, ready);
  if (depart === null) return null;
  const ride = rideMinutes(data, type, o.index, d.index);
  if (ride === null) return null;
  const stops = stopsBetween(data, o.index, d.index);
  const arrival = depart + ride;
  return {
    direction,
    stops,
    stopCount: stops.length - 1,
    walkMinutes: walk,
    waitMinutes: Math.max(0, depart - ready),
    departAt: fromMinutes(depart),
    rideMinutes: ride,
    arrivalAt: fromMinutes(arrival),
    totalMinutes: walk + Math.max(0, depart - ready) + ride,
  };
}

/** Minutes since local midnight for a Date (browser local time). */
export function minutesOfDay(date: Date): number {
  return date.getHours() * 60 + date.getMinutes();
}
