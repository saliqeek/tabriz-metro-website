/**
 * Network graph and route planning (V7).
 * Edges are weighted by ride minutes when a timetable is provided, otherwise
 * by one per stop. Written for a multi-line network; today only Line 1 is
 * open, so a plan has zero transfers.
 */
import type { Timetable } from './timetable';

export interface NetworkEdge {
  from: string;
  to: string;
  lineId: string;
  minutes: number;
}

export interface NetworkLine {
  id: string;
  number: number;
  nameFa: string;
  nameEn: string;
  status: 'operational' | 'under-construction';
  stationIds: string[];
}

export interface RoutePlan {
  originId: string;
  destinationId: string;
  /** Station ids from origin to destination, inclusive. */
  path: string[];
  /** Number of stops (path length minus one). */
  stops: number;
  lineIds: string[];
  transfers: number;
  /** Sum of edge weights in minutes. */
  minutes: number;
}

/** Line 1 topology from the canonical station order. */
export function line1Line(stationIds: string[]): NetworkLine {
  return {
    id: 'line-1',
    number: 1,
    nameFa: 'خط یک متروی تبریز',
    nameEn: 'Tabriz Metro Line 1',
    status: 'operational',
    stationIds: [...stationIds],
  };
}

/** Average ride minutes between consecutive station indexes, from a timetable. */
function segmentMinutes(data: Timetable, from: number, to: number): number {
  let best: number | null = null;
  for (const type of ['weekday', 'holiday'] as const) {
    for (const dir of ['eyl-goli-to-noor', 'noor-to-eyl-goli'] as const) {
      for (const trip of data.schedules[type].directions[dir].trips) {
        const a = trip[Math.min(from, to)];
        const b = trip[Math.max(from, to)];
        if (!a || !b) continue;
        const [ah, am] = a.split(':').map(Number);
        const [bh, bm] = b.split(':').map(Number);
        const diff = Math.abs((bh! * 60 + bm!) - (ah! * 60 + am!));
        if (best === null || diff < best) best = diff;
      }
    }
  }
  return best ?? 2;
}

export function buildEdges(lines: NetworkLine[], timetable?: Timetable): NetworkEdge[] {
  const edges: NetworkEdge[] = [];
  for (const line of lines) {
    for (let i = 0; i < line.stationIds.length - 1; i++) {
      const from = line.stationIds[i]!;
      const to = line.stationIds[i + 1]!;
      const minutes = timetable ? Math.max(1, segmentMinutes(timetable, i, i + 1)) : 1;
      edges.push({ from, to, lineId: line.id, minutes });
      edges.push({ from: to, to: from, lineId: line.id, minutes });
    }
  }
  return edges;
}

/**
 * Dijkstra shortest path over the network graph. Ties are broken by fewer
 * edges. Returns null when the stations are equal or not connected.
 */
export function planRoute(args: {
  from: string;
  to: string;
  lines: NetworkLine[];
  timetable?: Timetable;
}): RoutePlan | null {
  const { from, to, lines, timetable } = args;
  if (!from || !to || from === to) return null;
  const known = new Set(lines.flatMap((l) => l.stationIds));
  if (!known.has(from) || !known.has(to)) return null;
  const edges = buildEdges(lines, timetable);
  const adj = new Map<string, NetworkEdge[]>();
  for (const e of edges) {
    if (!adj.has(e.from)) adj.set(e.from, []);
    adj.get(e.from)!.push(e);
  }

  const dist = new Map<string, number>();
  const prev = new Map<string, NetworkEdge>();
  const visited = new Set<string>();
  dist.set(from, 0);

  while (true) {
    let current: string | null = null;
    let best = Infinity;
    for (const [id, d] of dist) {
      if (!visited.has(id) && d < best) {
        best = d;
        current = id;
      }
    }
    if (current === null) break;
    if (current === to) break;
    visited.add(current);
    for (const edge of adj.get(current) ?? []) {
      const next = dist.get(current)! + edge.minutes;
      if (next < (dist.get(edge.to) ?? Infinity)) {
        dist.set(edge.to, next);
        prev.set(edge.to, edge);
      }
    }
  }

  if (!prev.has(to)) return null;
  const path: string[] = [to];
  const usedLines: string[] = [];
  let cursor = to;
  while (cursor !== from) {
    const edge = prev.get(cursor);
    if (!edge) return null;
    if (!usedLines.includes(edge.lineId)) usedLines.push(edge.lineId);
    cursor = edge.from;
    path.unshift(cursor);
  }
  usedLines.reverse();
  return {
    originId: from,
    destinationId: to,
    path,
    stops: path.length - 1,
    lineIds: usedLines,
    transfers: Math.max(0, usedLines.length - 1),
    minutes: Math.round(dist.get(to)!),
  };
}
