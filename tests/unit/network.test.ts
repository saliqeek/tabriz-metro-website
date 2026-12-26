import { describe, it, expect } from 'vitest';
import { planRoute, buildEdges, line1Line, type NetworkLine } from '../../src/utils/network';
import raw from '../../src/data/tabriz-metro-line1-schedules.json';
import { validateTimetable } from '../../src/utils/timetable';

const timetable = validateTimetable(raw);
const stations = timetable.stations;

const line1 = line1Line(stations.map((s) => s.id));

describe('network graph and route planning', () => {
  it('builds 17 undirected edges for Line 1 (34 directed edges)', () => {
    const edges = buildEdges([line1], timetable);
    expect(edges).toHaveLength(34);
    expect(edges.every((e) => e.minutes >= 1)).toBe(true);
  });

  it('plans Eyl Goli to Meydan-e Saat with 10 stops and no transfer', () => {
    const plan = planRoute({ from: 'eyl-goli', to: 'meydan-saat', lines: [line1] });
    expect(plan).not.toBeNull();
    expect(plan!.stops).toBe(10);
    expect(plan!.path).toHaveLength(11);
    expect(plan!.path[0]).toBe('eyl-goli');
    expect(plan!.path[10]).toBe('meydan-saat');
    expect(plan!.transfers).toBe(0);
    expect(plan!.lineIds).toEqual(['line-1']);
    expect(plan!.minutes).toBeGreaterThan(0);
  });

  it('plans in the reverse direction as well', () => {
    const plan = planRoute({ from: 'noor', to: 'salar-melli', lines: [line1] });
    expect(plan).not.toBeNull();
    expect(plan!.stops).toBe(9);
    expect(plan!.path[0]).toBe('noor');
    expect(plan!.path[9]).toBe('salar-melli');
  });

  it('returns null for the same station, unknown ids or missing input', () => {
    expect(planRoute({ from: 'khayyam', to: 'khayyam', lines: [line1] })).toBeNull();
    expect(planRoute({ from: 'khayyam', to: 'no-such-station', lines: [line1] })).toBeNull();
    expect(planRoute({ from: '', to: 'noor', lines: [line1] })).toBeNull();
  });

  it('uses Dijkstra on weighted edges when a shorter line is added', () => {
    const fast: NetworkLine = {
      id: 'line-x',
      number: 2,
      nameFa: 'تست',
      nameEn: 'Test',
      status: 'under-construction',
      stationIds: ['eyl-goli', 'noor'],
    };
    const plan = planRoute({ from: 'eyl-goli', to: 'noor', lines: [line1, fast] });
    expect(plan).not.toBeNull();
    // Direct edge costs 1 minute; the 17-stop ride costs 17.
    expect(plan!.stops).toBe(1);
    expect(plan!.lineIds).toEqual(['line-x']);
  });
});
