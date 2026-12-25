import { describe, expect, it } from 'vitest';
import raw from '../../src/data/tabriz-metro-line1-schedules.json';
import {
  validateTimetable,
  toMinutes,
  fromMinutes,
  departureMinutes,
  departureClocks,
  nextDepartureMinute,
  upcomingDepartures,
  serviceEnded,
  directionBetween,
  rideMinutes,
  stopsBetween,
  planTrip,
  stationIndex,
  type Timetable,
} from '../../src/utils/timetable';

const data: Timetable = validateTimetable(raw);

describe('timetable data and indexing', () => {
  it('has 18 stations in order from eyl-goli to noor', () => {
    expect(data.stations).toHaveLength(18);
    expect(data.stations[0]?.id).toBe('eyl-goli');
    expect(data.stations[17]?.id).toBe('noor');
    data.stations.forEach((s, i) => expect(s.index).toBe(i));
  });

  it('rejects malformed data', () => {
    expect(() => validateTimetable(null)).toThrow();
    expect(() => validateTimetable({ stations: [] })).toThrow();
    const broken = structuredClone(raw) as Timetable;
    broken.schedules.weekday.directions['eyl-goli-to-noor'].trips[0]!.pop();
    expect(() => validateTimetable(broken)).toThrow();
  });

  it('maps station ids and rejects unknown ids', () => {
    expect(stationIndex(data, 'meydan-saat')).toBe(10);
    expect(() => stationIndex(data, 'not-a-station')).toThrow();
  });

  it('parses and formats clock times', () => {
    expect(toMinutes('05:55')).toBe(355);
    expect(fromMinutes(355)).toBe('05:55');
    expect(fromMinutes(1440)).toBe('00:00');
    expect(() => toMinutes('25:00')).toThrow();
    expect(() => toMinutes('bad')).toThrow();
  });
});

describe('departures', () => {
  it('weekday first and last departures match published data', () => {
    const toNoor = departureMinutes(data, 'weekday', 'eyl-goli-to-noor', 0);
    expect(toNoor).toHaveLength(60);
    expect(fromMinutes(toNoor[0]!)).toBe('05:55');
    expect(fromMinutes(toNoor[toNoor.length - 1]!)).toBe('20:40');

    const toEyl = departureMinutes(data, 'weekday', 'noor-to-eyl-goli', 17);
    expect(toEyl).toHaveLength(61);
    expect(fromMinutes(toEyl[0]!)).toBe('06:15');
    expect(fromMinutes(toEyl[toEyl.length - 1]!)).toBe('21:15');
  });

  it('holiday first and last departures match published data', () => {
    const toNoor = departureMinutes(data, 'holiday', 'eyl-goli-to-noor', 0);
    expect(toNoor).toHaveLength(49);
    expect(fromMinutes(toNoor[0]!)).toBe('07:30');
    expect(fromMinutes(toNoor[toNoor.length - 1]!)).toBe('20:18');

    const toEyl = departureMinutes(data, 'holiday', 'noor-to-eyl-goli', 17);
    expect(toEyl).toHaveLength(50);
    expect(fromMinutes(toEyl[0]!)).toBe('07:40');
    expect(fromMinutes(toEyl[toEyl.length - 1]!)).toBe('20:44');
  });

  it('returns departures in ascending order at an intermediate station', () => {
    const list = departureClocks(data, 'weekday', 'eyl-goli-to-noor', 10);
    const minutes = list.map(toMinutes);
    expect(minutes.length).toBeGreaterThan(50);
    expect([...minutes].sort((a, b) => a - b)).toEqual(minutes);
    // 3-minute gap between Meydan-e Sa'at (10) and Meydan-e Kohan (11)
    const trip = data.schedules.weekday.directions['eyl-goli-to-noor'].trips[0]!;
    expect(toMinutes(trip[11]!) - toMinutes(trip[10]!)).toBe(3);
  });

  it('returns no departures at the end-of-line station', () => {
    expect(departureMinutes(data, 'weekday', 'eyl-goli-to-noor', 17)).toEqual([]);
    expect(departureMinutes(data, 'weekday', 'noor-to-eyl-goli', 0)).toEqual([]);
  });

  it('returns no departures for an out-of-range station index', () => {
    expect(departureMinutes(data, 'weekday', 'eyl-goli-to-noor', -1)).toEqual([]);
    expect(departureMinutes(data, 'weekday', 'eyl-goli-to-noor', 99)).toEqual([]);
  });

  it('selects the next departure at or after the given minute (deterministic clock)', () => {
    const times = departureMinutes(data, 'weekday', 'eyl-goli-to-noor', 0);
    expect(nextDepartureMinute(times, toMinutes('05:00'))).toBe(toMinutes('05:55'));
    expect(nextDepartureMinute(times, toMinutes('05:55'))).toBe(toMinutes('05:55'));
    expect(nextDepartureMinute(times, toMinutes('05:56'))).toBe(toMinutes('06:10'));
    expect(nextDepartureMinute(times, toMinutes('20:39'))).toBe(toMinutes('20:40'));
  });

  it('handles times after the final departure', () => {
    const times = departureMinutes(data, 'weekday', 'eyl-goli-to-noor', 0);
    expect(nextDepartureMinute(times, toMinutes('20:41'))).toBeNull();
    expect(nextDepartureMinute(times, 23 * 60 + 59)).toBeNull();
    expect(serviceEnded(times, toMinutes('20:41'))).toBe(true);
    expect(serviceEnded(times, toMinutes('20:40'))).toBe(false);
    expect(serviceEnded([], 600)).toBe(false);
  });

  it('lists upcoming departures', () => {
    const times = departureMinutes(data, 'weekday', 'eyl-goli-to-noor', 0);
    const up = upcomingDepartures(times, toMinutes('06:00'), 3);
    expect(up.map(fromMinutes)).toEqual(['06:10', '06:25', '06:40']);
  });

  it('handles midnight boundaries safely', () => {
    const times = departureMinutes(data, 'weekday', 'eyl-goli-to-noor', 0);
    expect(nextDepartureMinute(times, 0)).toBe(toMinutes('05:55'));
    expect(nextDepartureMinute([], 0)).toBeNull();
    expect(fromMinutes(toMinutes('23:59') + 1)).toBe('00:00');
  });
});

describe('directions and trip planner', () => {
  it('derives direction from station order', () => {
    expect(directionBetween(data, 0, 17)).toBe('eyl-goli-to-noor');
    expect(directionBetween(data, 17, 0)).toBe('noor-to-eyl-goli');
    expect(directionBetween(data, 5, 5)).toBeNull();
    expect(directionBetween(data, 0, 99)).toBeNull();
  });

  it('estimates ride time and stops', () => {
    expect(rideMinutes(data, 'weekday', 0, 17)).toBe(35);
    expect(rideMinutes(data, 'weekday', 17, 0)).toBe(35);
    expect(rideMinutes(data, 'weekday', 3, 3)).toBeNull();
    expect(stopsBetween(data, 0, 2).map((s) => s.id)).toEqual(['eyl-goli', 'sahand', 'emam-reza']);
    expect(stopsBetween(data, 2, 0).map((s) => s.id)).toEqual(['emam-reza', 'sahand', 'eyl-goli']);
  });

  it('plans a weekday trip with a deterministic clock', () => {
    const plan = planTrip({
      data,
      type: 'weekday',
      originId: 'eyl-goli',
      destinationId: 'meydan-saat',
      nowMinutes: toMinutes('06:00'),
      walkMinutes: 0,
    });
    expect(plan).not.toBeNull();
    expect(plan!.direction).toBe('eyl-goli-to-noor');
    expect(plan!.departAt).toBe('06:10');
    expect(plan!.arrivalAt).toBe('06:30');
    expect(plan!.rideMinutes).toBe(20);
    expect(plan!.waitMinutes).toBe(10);
    expect(plan!.stopCount).toBe(10);
    expect(plan!.totalMinutes).toBe(30);
  });

  it('adds walking time before choosing the catchable train', () => {
    const plan = planTrip({
      data,
      type: 'weekday',
      originId: 'eyl-goli',
      destinationId: 'noor',
      nowMinutes: toMinutes('05:45'),
      walkMinutes: 12,
    });
    expect(plan?.departAt).toBe('06:10');
    expect(plan?.walkMinutes).toBe(12);
    expect(plan?.waitMinutes).toBe(13);
    expect(plan?.arrivalAt).toBe('06:45');
  });

  it('plans in the reverse direction', () => {
    const plan = planTrip({
      data,
      type: 'holiday',
      originId: 'noor',
      destinationId: 'eyl-goli',
      nowMinutes: toMinutes('07:00'),
    });
    expect(plan?.direction).toBe('noor-to-eyl-goli');
    expect(plan?.departAt).toBe('07:40');
    expect(plan?.arrivalAt).toBe('08:15');
    expect(plan?.stopCount).toBe(17);
  });

  it('rejects invalid plans', () => {
    expect(planTrip({ data, type: 'weekday', originId: 'noor', destinationId: 'noor', nowMinutes: 600 })).toBeNull();
    expect(planTrip({ data, type: 'weekday', originId: 'x', destinationId: 'noor', nowMinutes: 600 })).toBeNull();
    // No service left after the last train
    expect(planTrip({ data, type: 'weekday', originId: 'eyl-goli', destinationId: 'noor', nowMinutes: toMinutes('22:00') })).toBeNull();
  });
});
