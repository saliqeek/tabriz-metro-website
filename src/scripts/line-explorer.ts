/**
 * Interactive Line 1 route explorer.
 * The train marker is an illustrative timetable-based indicator, not a live position.
 */
import {
  departureMinutes,
  minutesOfDay,
  nextDepartureMinute,
  fromMinutes,
  type Timetable,
  type DirectionId,
  type ScheduleType,
} from '@/utils/timetable';

const lang = document.documentElement.lang.startsWith('fa') ? 'fa' : 'en';
const persian = lang === 'fa';
const digits = (s: string) => (persian ? s.replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]!) : s);

function stationName(el: Element, which: 'fa' | 'en'): string {
  return el.getAttribute(`data-name-${which}`) ?? '';
}

function init(explorer: HTMLElement) {
  const svg = explorer.querySelector<SVGSVGElement>('svg.route-svg');
  const panel = explorer.querySelector<HTMLElement>('[data-panel]');
  if (!svg || !panel) return;

  const stationEls = Array.from(svg.querySelectorAll<SVGGElement>('.route-station'));
  const order = [...stationEls].sort((a, b) => Number(a.dataset.index) - Number(b.dataset.index));
  const train = svg.querySelector<SVGGElement>('.route-train');
  const dirButtons = Array.from(explorer.querySelectorAll<HTMLButtonElement>('[data-dir]'));
  const els = {
    order: panel.querySelector<HTMLElement>('[data-p-order]'),
    fa: panel.querySelector<HTMLElement>('[data-p-fa]'),
    en: panel.querySelector<HTMLElement>('[data-p-en]'),
    hub: panel.querySelector<HTMLElement>('[data-p-hub]'),
    prev: panel.querySelector<HTMLElement>('[data-p-prev]'),
    prevLabel: panel.querySelector<HTMLElement>('[data-p-prev-label]'),
    next: panel.querySelector<HTMLElement>('[data-p-next]'),
    nextLabel: panel.querySelector<HTMLElement>('[data-p-next-label]'),
    link: panel.querySelector<HTMLAnchorElement>('[data-p-link]'),
    nextTrain: panel.querySelector<HTMLElement>('[data-p-nexttrain]'),
    nextTrainLabel: panel.querySelector<HTMLElement>('[data-p-nexttrain-label]'),
  };

  let timetable: Timetable | null = null;
  let selected = Number(order.find((el) => el.getAttribute('aria-pressed') === 'true')?.dataset.index ?? 0);
  let direction: DirectionId = 'eyl-goli-to-noor';

  const stationHref = (id: string) => (persian ? `/stations/${id}/` : `/en/stations/${id}/`);

  function scheduleForToday(): ScheduleType {
    return new Date().getDay() === 5 ? 'holiday' : 'weekday';
  }

  function updateNextTrain() {
    if (!els.nextTrain || !els.nextTrainLabel) return;
    if (!timetable) {
      els.nextTrain.textContent = '…';
      return;
    }
    const type = scheduleForToday();
    const times = departureMinutes(timetable, type, direction, selected);
    const next = nextDepartureMinute(times, minutesOfDay(new Date()));
    const dirName = direction === 'eyl-goli-to-noor' ? (persian ? 'به سمت نور' : 'towards Noor') : (persian ? 'به سمت ائل گؤلی' : 'towards Eyl Goli');
    els.nextTrainLabel.textContent = `${persian ? 'قطار بعدی امروز' : 'Next train today'} · ${dirName}`;
    els.nextTrain.textContent = next === null ? (persian ? 'سرویس امروز پایان یافته' : 'Service ended for today') : digits(fromMinutes(next));
  }

  function render() {
    order.forEach((el) => {
      el.setAttribute('aria-pressed', String(Number(el.dataset.index) === selected));
    });
    const current = order[selected];
    if (!current) return;
    const id = current.dataset.id ?? '';
    const idx = Number(current.dataset.index);
    const prev = order[idx - 1];
    const next = order[idx + 1];
    const fa = stationName(current, 'fa');
    const en = stationName(current, 'en');
    if (els.order) els.order.textContent = `${persian ? 'ایستگاه' : 'Station'} ${digits(String(idx + 1))} / ${digits('18')}`;
    if (els.fa) els.fa.textContent = fa;
    if (els.en) els.en.textContent = en;
    if (els.hub) els.hub.hidden = current.dataset.hub !== 'true';
    if (els.prev && els.prevLabel) {
      els.prevLabel.textContent = persian ? 'ایستگاه قبلی' : 'Previous station';
      els.prev.textContent = prev ? stationName(prev, persian ? 'fa' : 'en') : '—';
    }
    if (els.next && els.nextLabel) {
      els.nextLabel.textContent = persian ? 'ایستگاه بعدی' : 'Next station';
      els.next.textContent = next ? stationName(next, persian ? 'fa' : 'en') : '—';
    }
    if (els.link) els.link.setAttribute('href', stationHref(id));
    updateNextTrain();
    // Move the placeholder train marker on the selected direction only as illustration.
    if (train) train.dataset.anchor = String(idx);
  }

  order.forEach((el) => {
    el.addEventListener('click', () => {
      selected = Number(el.dataset.index);
      render();
    });
    el.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        selected = Number(el.dataset.index);
        render();
      }
    });
  });

  dirButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      direction = (btn.dataset.dir as DirectionId) ?? 'eyl-goli-to-noor';
      dirButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      updateNextTrain();
    });
  });

  // Fetch timetable lazily; page works without it.
  fetch('/data/timetable.json')
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error('timetable'))))
    .then((data: Timetable) => {
      timetable = data;
      updateNextTrain();
      window.setInterval(updateNextTrain, 30_000);
    })
    .catch(() => {
      if (els.nextTrain) els.nextTrain.textContent = '—';
    });

  // Illustrative marker animation (paused under reduced motion).
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (train) {
    if (reduce) {
      const anchor = order[selected];
      const x = anchor?.querySelector('circle')?.getAttribute('cx') ?? '60';
      train.setAttribute('transform', `translate(${x} 0)`);
    } else {
      const xs = order.map((el) => Number(el.querySelector('circle')?.getAttribute('cx') ?? 0));
      const minX = Math.min(...xs);
      const maxX = Math.max(...xs);
      const start = performance.now();
      const period = 46_000;
      const tick = (now: number) => {
        const t = ((now - start) % period) / period;
        const phase = t < 0.5 ? t * 2 : (1 - t) * 2;
        const x = minX + (maxX - minX) * phase;
        train.setAttribute('transform', `translate(${x.toFixed(1)} 0)`);
        window.requestAnimationFrame(tick);
      };
      window.requestAnimationFrame(tick);
    }
  }

  render();
  window.addEventListener('pageshow', render);
}

document.querySelectorAll<HTMLElement>('[data-line-explorer]').forEach(init);
