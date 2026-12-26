/**
 * Train positions derived from the published Line 1 timetable.
 *
 * This mirrors the Android app's "قطارها روی خط" card: a train's place on the
 * line is simulated from the schedule (which station it has left, which one it
 * is heading to, how far along, and when it reaches your station). It is not a
 * live GPS feed and must never be presented as one.
 *
 * Pure functions, no DOM, no network: the same maths runs in the browser and in
 * unit tests.
 */
import { toMinutes, type DirectionId, type ScheduleType, type Timetable } from './timetable';

export type TravelDir = 1 | -1;

export const DIR_TO_NOOR: DirectionId = 'eyl-goli-to-noor';
export const DIR_TO_EYL_GOLI: DirectionId = 'noor-to-eyl-goli';

/** Station indexes in travel order, plus every trip's clock times in that order. */
export interface DirectionModel {
  direction: DirectionId;
  dir: TravelDir;
  /** Station indexes from the first to the last station of this direction. */
  seq: number[];
  /** trips[i][k] = minutes past midnight of trip i at seq[k]. */
  trips: number[][];
}

export interface LineModel {
  scheduleType: ScheduleType;
  stationCount: number;
  directions: Record<DirectionId, DirectionModel>;
}

/** Builds the per-direction trip tables for one schedule type. */
export function buildLineModel(data: Timetable, type: ScheduleType): LineModel {
  const stationCount = data.stations.length;
  const build = (direction: DirectionId): DirectionModel => {
    const d = data.directions[direction];
    const step: TravelDir = d.fromStationIndex <= d.toStationIndex ? 1 : -1;
    const seq: number[] = [];
    for (
      let i = d.fromStationIndex;
      step > 0 ? i <= d.toStationIndex : i >= d.toStationIndex;
      i += step
    ) {
      seq.push(i);
    }
    const trips = data.schedules[type].directions[direction].trips.map((trip) =>
      seq.map((s) => toMinutes(trip[s]!)),
    );
    return { direction, dir: step, seq, trips };
  };
  const toNoor = build(DIR_TO_NOOR);
  const toEylGoli = build(DIR_TO_EYL_GOLI);
  return {
    scheduleType: type,
    stationCount,
    directions: { 'eyl-goli-to-noor': toNoor, 'noor-to-eyl-goli': toEylGoli },
  };
}

/**
 * Local wall clock in fractional minutes past midnight. The timetable only
 * resolves to whole minutes, but the 3D scene needs a smooth clock so a train
 * glides along the line instead of jumping once per refresh.
 */
export function preciseNowMinutes(d: Date = new Date()): number {
  return d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60 + d.getMilliseconds() / 60000;
}

export interface RunningTrain {
  /** Stable identity of this trip: the 3D scene keeps one set of cars per id. */
  id: string;
  direction: DirectionId;
  dir: TravelDir;
  tripIndex: number;
  /** Station index the train has just left, or is stopped at. */
  fromIndex: number;
  /** Station index the train is heading to. */
  toIndex: number;
  /** 0..1 between fromIndex and toIndex, after the dwell window. */
  t: number;
  /** Fraction 0..1 along the whole line, in station coordinates. */
  u: number;
  /** True while the train is standing at fromIndex. */
  atStation: boolean;
  /** Whole minutes until it reaches toIndex. */
  minsToNext: number;
  /** Minutes until it reaches station `at`, or null when it will not. */
  etaTo: (at: number) => number | null;
}

/** Standing time at an intermediate station, capped so short segments still move. */
function dwellFor(segmentMinutes: number): number {
  return Math.min(1, Math.max(0, segmentMinutes * 0.3));
}

/**
 * Minutes a trip is held at each terminus: before its published departure and
 * after its published arrival. The timetable does not publish terminal
 * turnaround, so this is a small fixed hold, not an invented service time.
 * Without it the scene adds the consist at the exact second of departure and
 * removes it at the exact second of arrival, which reads as a pop at both ends
 * of the line. 0.6 min matches the shortest intermediate dwell the timetable
 * produces, so a terminus hold looks like any other stop.
 */
const TERMINAL_HOLD_MIN = 0.6;

/**
 * Every train of one direction that is on the line at `nowMinutes`.
 * A trip is on the line from just before its first departure to just after its
 * last arrival; at both ends it stands at the terminal station.
 * `nowMinutes` may be fractional; all the maths below is continuous in it.
 */
export function runningTrains(model: LineModel, direction: DirectionId, nowMinutes: number): RunningTrain[] {
  const m = model.directions[direction];
  const last = m.seq.length - 1;
  const span = Math.max(1, model.stationCount - 1);
  const out: RunningTrain[] = [];
  m.trips.forEach((times, tripIndex) => {
    const start = times[0]!;
    const end = times[last]!;
    if (nowMinutes < start - TERMINAL_HOLD_MIN || nowMinutes > end + TERMINAL_HOLD_MIN) return;
    let k = 0;
    while (k < last && times[k + 1]! <= nowMinutes) k++;
    const a = times[k]!;
    const b = times[Math.min(last, k + 1)]!;
    const segment = Math.max(0.5, b - a);
    const dwell = k === 0 ? 0 : dwellFor(segment);
    const elapsed = nowMinutes - a;
    const atStation = elapsed < dwell;
    const t = atStation ? 0 : Math.min(1, (elapsed - dwell) / Math.max(0.5, segment - dwell));
    const fromIndex = m.seq[k]!;
    const toIndex = m.seq[Math.min(last, k + 1)]!;
    const p = fromIndex + t * (toIndex - fromIndex);
    out.push({
      id: `${direction}:${tripIndex}`,
      direction,
      dir: m.dir,
      tripIndex,
      fromIndex,
      toIndex,
      t,
      u: Math.max(0, Math.min(1, p / span)),
      atStation,
      minsToNext: Math.max(0, Math.round(b - nowMinutes)),
      etaTo: (at: number) => {
        const j = m.seq.indexOf(at);
        if (j < 0 || j <= k) return null;
        return Math.max(0, Math.round(times[j]! - nowMinutes));
      },
    });
  });
  return out;
}

/** The running train of a direction that reaches station `at` soonest. */
export function nearestTrainTo(
  model: LineModel,
  direction: DirectionId,
  nowMinutes: number,
  at: number,
): RunningTrain | null {
  let best: RunningTrain | null = null;
  let bestEta = Infinity;
  for (const train of runningTrains(model, direction, nowMinutes)) {
    const eta = train.etaTo(at);
    if (eta === null) continue;
    if (eta < bestEta) {
      bestEta = eta;
      best = train;
    }
  }
  return best;
}

/** Whole percent of the line a train has covered, for the "٪۱۰ مسیر" readout. */
export function pathPercent(train: RunningTrain): number {
  return Math.round(train.u * 100);
}
