/**
 * V9 interactive 3D Line 1 section controller.
 * - Route planning works without WebGL (Dijkstra over the shared line graph).
 * - Train positions come from the published Line 1 timetable, the same method
 *   the Android app uses for its "trains on the line" screen. They are a
 *   simulation of the schedule, never a live GPS feed, and the copy says so.
 * - Three.js is imported lazily when the section nears the viewport and WebGL 2 exists.
 * - The scene pauses off-screen and in hidden tabs; reduced motion keeps one still frame.
 * - On failure the static station list, the planner and the train readout stay available.
 */
import { timetable } from '@/data/line';
import { line1Line, planRoute, type RoutePlan } from '@/utils/network';
import { type DirectionId, type ScheduleType } from '@/utils/timetable';
import { buildLineModel, preciseNowMinutes, runningTrains, type LineModel } from '@/utils/trains';
import { createNetworkScene, type SceneApi, type TrainPlacement } from '@/scripts/network3d-scene';

interface StationInfo {
  id: string;
  index: number;
  nameFa: string;
  nameEn: string;
  isHub: boolean;
}

const persian = document.documentElement.lang.startsWith('fa');
const digits = (s: string | number) => {
  const str = String(s);
  return persian ? str.replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]!) : str;
};

/** Friday is the Iranian weekend; the rest of the site uses the same rule. */
function scheduleForToday(): ScheduleType {
  return new Date().getDay() === 5 ? 'holiday' : 'weekday';
}

function hasWebGL2(): boolean {
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2', { failIfMajorPerformanceCaveat: false });
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function init(root: HTMLElement) {
  if (root.dataset.n3dInit === '1') return;
  root.dataset.n3dInit = '1';

  const lang = root.dataset.lang === 'en' ? 'en' : 'fa';
  const dataEl = root.querySelector<HTMLScriptElement>('[data-n3d-data]');
  const stationData: StationInfo[] = JSON.parse(dataEl?.textContent || '[]');
  if (stationData.length === 0) return;
  const line = line1Line(stationData.map((s) => s.id));
  const nameOf = (s: StationInfo) => (lang === 'fa' ? s.nameFa : s.nameEn);
  const secondaryOf = (s: StationInfo) => (lang === 'fa' ? s.nameEn : s.nameFa);
  const stationHref = (id: string) => (lang === 'fa' ? `/stations/${id}/` : `/en/stations/${id}/`);
  const byIndex = (i: number) => stationData[i];

  const stage = root.querySelector<HTMLElement>('[data-n3d-stage]')!;
  const canvas = root.querySelector<HTMLCanvasElement>('[data-n3d-canvas]')!;
  const markersEl = root.querySelector<HTMLElement>('[data-n3d-markers]')!;
  const fallback = root.querySelector<HTMLElement>('[data-n3d-fallback]')!;
  const badge = root.querySelector<HTMLElement>('[data-n3d-badge]')!;
  const orbitHint = root.querySelector<HTMLElement>('[data-n3d-orbit-hint]');
  const form = root.querySelector<HTMLFormElement>('[data-n3d-form]')!;
  const originSel = root.querySelector<HTMLSelectElement>('[data-n3d-origin]')!;
  const destSel = root.querySelector<HTMLSelectElement>('[data-n3d-destination]')!;
  const errorEl = root.querySelector<HTMLElement>('[data-n3d-error]')!;
  const routeEl = root.querySelector<HTMLElement>('[data-n3d-route]')!;
  const selName = root.querySelector<HTMLElement>('[data-n3d-selected-name]')!;
  const selLink = root.querySelector<HTMLAnchorElement>('[data-n3d-selected-link]')!;
  const resetBtn = root.querySelector<HTMLButtonElement>('[data-n3d-reset]');
  const trainsRows = root.querySelector<HTMLElement>('[data-n3d-trains-rows]');
  const trainsCount = root.querySelector<HTMLElement>('[data-n3d-trains-count]');

  let selectedIndex = stationData.findIndex((s) => s.isHub);
  if (selectedIndex < 0) selectedIndex = 0;
  let currentPlan: RoutePlan | null = null;
  let sceneApi: SceneApi | null = null;

  const markerButtons: HTMLButtonElement[] = stationData.map((s) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'n3d__marker';
    btn.dataset.stationIndex = String(s.index);
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-label', `${s.index + 1}. ${nameOf(s)} — ${secondaryOf(s)}`);
    const dot = document.createElement('span');
    dot.className = 'n3d__marker-dot';
    dot.textContent = digits(s.index + 1);
    const name = document.createElement('span');
    name.className = 'n3d__marker-name';
    name.textContent = nameOf(s);
    btn.append(dot, name);
    btn.addEventListener('click', () => selectStation(s.index));
    markersEl.append(btn);
    return btn;
  });

  function updateSelectedDom() {
    const s = stationData[selectedIndex]!;
    markerButtons.forEach((b, i) => {
      b.setAttribute('aria-pressed', String(i === selectedIndex));
      b.classList.toggle('is-hub', stationData[i]!.isHub);
    });
    const hubWord = lang === 'fa' ? 'قطب' : 'Hub';
    const baseName = nameOf(s);
    const duplicateHub = s.isHub && (lang === 'fa' ? baseName.includes('قطب') : baseName.toLowerCase().includes('qotb'));
    selName.textContent = `${digits(s.index + 1)} · ${baseName}${s.isHub && !duplicateHub ? ` · ${hubWord}` : ''}`;
    selLink.setAttribute('href', stationHref(s.id));
    selLink.dataset.stationId = s.id;
  }

  function computePlan() {
    const plan = planRoute({ from: originSel.value, to: destSel.value, lines: [line] });
    currentPlan = plan;
    if (!plan) {
      errorEl.textContent = root.dataset.labelSame ?? '';
      routeEl.innerHTML = '';
      sceneApi?.setRoute([]);
      sceneApi?.renderOnce();
      return;
    }
    errorEl.textContent = '';
    const stopsLabel = root.dataset.labelStops ?? '';
    const head = document.createElement('p');
    head.className = 'n3d__result-head';
    const strong = document.createElement('strong');
    strong.textContent = `${digits(plan.stops)} ${stopsLabel}`;
    head.append(strong, ` · ${root.dataset.labelTransfers ?? ''} · ${root.dataset.labelMinPrefix ?? ''} ${digits(plan.minutes)} ${root.dataset.labelMinSuffix ?? ''}`);
    const ol = document.createElement('ol');
    ol.className = 'n3d__route-list';
    for (const id of plan.path) {
      const s = stationData.find((x) => x.id === id);
      if (!s) continue;
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = stationHref(s.id);
      a.textContent = nameOf(s);
      const em = document.createElement('span');
      em.textContent = secondaryOf(s);
      li.append(a, em);
      if (s.isHub) li.classList.add('is-hub');
      ol.append(li);
    }
    routeEl.replaceChildren(head, ol);
    sceneApi?.setRoute(plan.path);
    sceneApi?.renderOnce();
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    computePlan();
  });
  originSel.addEventListener('change', computePlan);
  destSel.addEventListener('change', computePlan);

  /* ----- trains on the line, straight from the published timetable ----- */
  const model: LineModel = buildLineModel(timetable, scheduleForToday());
  const DIRS: DirectionId[] = ['eyl-goli-to-noor', 'noor-to-eyl-goli'];

  /** Terminal station name of a direction, used as its label. */
  function dirLabel(direction: DirectionId): string {
    const seq = model.directions[direction].seq;
    const last = byIndex(seq[seq.length - 1]!);
    return last ? nameOf(last) : direction;
  }

  function fill(label: string, map: Record<string, string | number>): string {
    return label.replace(/\{(\w+)\}/g, (_, k: string) => String(map[k] ?? ''));
  }

  function clockOf(minutes: number): string {
    const t = ((Math.round(minutes) % 1440) + 1440) % 1440;
    const h = Math.floor(t / 60);
    const m = t % 60;
    return digits(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`);
  }

  interface TrainRow {
    direction: DirectionId;
    dir: 1 | -1;
    u: number;
    eta: number | null;
    fromIndex: number;
    toIndex: number;
    atStation: boolean;
  }

  /** Everything the timetable says is on the line now, plus the panel rows. */
  function readTrains(nowMinutes: number): { placements: TrainPlacement[]; rows: Record<DirectionId, TrainRow[]> } {
    const now = nowMinutes;
    const at = stationData[selectedIndex]?.index ?? 0;
    const placements: TrainPlacement[] = [];
    const rows: Record<DirectionId, TrainRow[]> = {
      'eyl-goli-to-noor': [],
      'noor-to-eyl-goli': [],
    };
    for (const direction of DIRS) {
      const running = runningTrains(model, direction, now);
      for (const tr of running) placements.push({ id: tr.id, u: tr.u, dir: tr.dir, atStation: tr.atStation });
      const mine: TrainRow[] = running
        .map((tr) => ({
          direction,
          dir: tr.dir,
          u: tr.u,
          eta: tr.etaTo(at),
          fromIndex: tr.fromIndex,
          toIndex: tr.toIndex,
          atStation: tr.atStation,
        }))
        .sort((a, b) => {
          const ae = a.eta ?? Number.MAX_SAFE_INTEGER;
          const be = b.eta ?? Number.MAX_SAFE_INTEGER;
          return ae - be || a.u - b.u;
        });
      rows[direction] = mine;
    }
    return { placements, rows };
  }

  function renderTrainRow(row: TrainRow): HTMLElement {
    const wrap = document.createElement('div');
    wrap.className = `n3d__train-row n3d__train-row--${row.dir === 1 ? 'noor' : 'eyl'}`;

    const dir = document.createElement('span');
    dir.className = 'n3d__train-arrow';
    dir.setAttribute('aria-hidden', 'true');
    dir.textContent = row.dir === 1 ? '↑' : '↓';

    const body = document.createElement('div');
    body.className = 'n3d__train-body';
    const title = document.createElement('strong');
    title.textContent = dirLabel(row.direction);
    const meta = document.createElement('span');
    meta.className = 'n3d__train-meta';
    const from = byIndex(row.fromIndex);
    const to = byIndex(row.toIndex);
    const between = fill(root.dataset.labelBetween ?? '', {
      a: from ? nameOf(from) : '',
      b: to ? nameOf(to) : '',
    });
    const pct = Math.round(Math.max(0, Math.min(1, row.u)) * 100);
    meta.textContent = `${between} · ${fill(root.dataset.labelPath ?? '', { p: digits(pct) })}`;
    const bar = document.createElement('div');
    bar.className = 'n3d__train-bar';
    bar.setAttribute('aria-hidden', 'true');
    const fillEl = document.createElement('i');
    fillEl.style.setProperty('--f', row.u.toFixed(4));
    bar.append(fillEl);
    body.append(title, meta, bar);

    const eta = document.createElement('span');
    eta.className = 'n3d__train-eta';
    if (row.eta === null) {
      eta.classList.add('is-past');
      eta.textContent = root.dataset.labelBehind ?? '';
    } else {
      eta.textContent = `${digits(row.eta)}′`;
      const sub = document.createElement('small');
      sub.textContent = root.dataset.labelToYou ?? '';
      eta.append(sub);
    }

    wrap.append(dir, body, eta);
    return wrap;
  }

  function renderIdleRow(direction: DirectionId): HTMLElement {
    const wrap = document.createElement('div');
    wrap.className = `n3d__train-row n3d__train-row--idle n3d__train-row--${
      model.directions[direction].dir === 1 ? 'noor' : 'eyl'
    }`;
    const dir = document.createElement('span');
    dir.className = 'n3d__train-arrow';
    dir.setAttribute('aria-hidden', 'true');
    dir.textContent = model.directions[direction].dir === 1 ? '↑' : '↓';
    const body = document.createElement('div');
    body.className = 'n3d__train-body';
    const title = document.createElement('strong');
    title.textContent = dirLabel(direction);
    const meta = document.createElement('span');
    meta.className = 'n3d__train-meta';
    const first = model.directions[direction].trips[0]?.[0];
    meta.textContent = first === undefined
      ? (root.dataset.labelNone ?? '')
      : fill(root.dataset.labelFirst ?? '', { t: clockOf(first) });
    body.append(title, meta);
    wrap.append(dir, body);
    return wrap;
  }

  /** Where the published timetable puts every train at this exact minute. */
  function trainAt(nowMinutes: number): TrainPlacement[] {
    return readTrains(nowMinutes).placements;
  }

  function refreshTrains() {
    const { placements, rows } = readTrains(preciseNowMinutes());
    const total = placements.length;
    sceneApi?.renderOnce();
    if (trainsCount) {
      trainsCount.textContent = total === 0
        ? (root.dataset.labelWaiting ?? '')
        : fill(root.dataset.labelCount ?? '', { n: digits(total) });
      trainsCount.classList.toggle('is-zero', total === 0);
    }
    if (trainsRows) {
      const out: HTMLElement[] = [];
      for (const direction of DIRS) {
        const list = rows[direction];
        if (list.length === 0) {
          out.push(renderIdleRow(direction));
          continue;
        }
        for (const row of list.slice(0, 2)) out.push(renderTrainRow(row));
      }
      trainsRows.replaceChildren(...out);
    }
  }

  function selectStation(index: number) {
    if (index < 0 || index >= stationData.length) return;
    selectedIndex = index;
    updateSelectedDom();
    refreshTrains();
    sceneApi?.select(index);
    sceneApi?.renderOnce();
  }

  function resetStation() {
    const hub = stationData.findIndex((s) => s.isHub);
    selectedIndex = hub >= 0 ? hub : 0;
    updateSelectedDom();
    refreshTrains();
    sceneApi?.resetView();
    sceneApi?.renderOnce();
  }
  resetBtn?.addEventListener('click', resetStation);

  updateSelectedDom();
  computePlan();
  refreshTrains();
  /* The panel text only changes by whole minutes, so it refreshes every 30 s.
     The 3D scene asks the timetable for the places itself on every frame, so
     there is no sampler and no held history here. */
  window.setInterval(refreshTrains, 30_000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refreshTrains();
  });

  function showFallback() {
    root.dataset.n3dState = 'fallback';
    markersEl.hidden = true;
    if (orbitHint) orbitHint.hidden = true;
    const note = fallback.querySelector<HTMLElement>('.n3d__fallback-note');
    if (note) note.textContent = root.dataset.labelFallback ?? note.textContent ?? '';
  }

  async function startScene() {
    if (sceneApi || root.dataset.n3dState) return;
    if (!hasWebGL2()) {
      showFallback();
      return;
    }
    root.dataset.n3dState = 'loading';
    let THREE: typeof import('three');
    try {
      THREE = await import('three');
    } catch {
      showFallback();
      return;
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mobile = window.matchMedia('(max-width: 720px)').matches || (navigator.hardwareConcurrency ?? 8) <= 4;
    try {
      sceneApi = createNetworkScene({
        THREE,
        canvas,
        stage,
        stationData,
        lang,
        mobile,
        reduce,
        initialRoute: currentPlan?.path ?? [],
        initialSelected: selectedIndex,
        onSelect: selectStation,
        trainAt,
      });
    } catch {
      showFallback();
      return;
    }
    fallback.hidden = true;
    badge.hidden = false;
    markersEl.hidden = false;
    if (resetBtn) resetBtn.hidden = false;
    if (orbitHint) orbitHint.hidden = false;
    root.dataset.n3dState = 'ready';
    root.dataset.ready = 'true';
    refreshTrains();
    window.addEventListener('pagehide', () => sceneApi?.dispose(), { once: true });
  }

  if ('IntersectionObserver' in window) {
    const boot = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          boot.disconnect();
          void startScene();
        }
      },
      { rootMargin: '320px 0px' },
    );
    boot.observe(stage);
  } else {
    void startScene();
  }
}

document.querySelectorAll<HTMLElement>('[data-network3d]').forEach(init);