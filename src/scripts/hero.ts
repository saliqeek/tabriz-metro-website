/**
 * Hero scene behaviour: live next-train chip from the published timetable and
 * gentle pointer parallax. No live tracking is claimed or fetched.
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

const fa = document.documentElement.lang.startsWith('fa');
const digits = (s: string) => (fa ? s.replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]!) : s);
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initHero(root: HTMLElement) {
  const label = root.querySelector<HTMLElement>('[data-hero-label]');
  const time = root.querySelector<HTMLElement>('[data-hero-time]');
  const min = root.querySelector<HTMLElement>('[data-hero-min]');
  const visual = root.querySelector<HTMLElement>('[data-hero-visual]');
  const tilt = root.querySelector<HTMLElement>('[data-hero-tilt]');
  const ds = root.dataset;

  /* ---------- Next-train chip ---------- */
  if (label && time && min) {
    const direction: DirectionId = 'eyl-goli-to-noor';
    let timetable: Timetable | null = null;

    const render = () => {
      if (!timetable) return;
      const now = new Date();
      const type: ScheduleType = now.getDay() === 5 ? 'holiday' : 'weekday';
      const times = departureMinutes(timetable, type, direction, 0);
      const nowMin = minutesOfDay(now);
      const next = nextDepartureMinute(times, nowMin);
      if (next === null) {
        (label as HTMLElement).textContent = ds.liveEmpty ?? '';
        (time as HTMLElement).textContent = '—';
        (min as HTMLElement).textContent = '';
        return;
      }
      (label as HTMLElement).textContent = ds.liveLabel ?? '';
      (time as HTMLElement).textContent = digits(fromMinutes(next));
      const wait = Math.max(0, next - nowMin);
      (min as HTMLElement).textContent = wait <= 0 ? (ds.liveNow ?? '') : `${digits(String(wait))} ${ds.liveMin ?? ''}`;
    };

    fetch('/data/timetable.json')
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('timetable'))))
      .then((data: Timetable) => {
        timetable = data;
        render();
        window.setInterval(render, 15_000);
      })
      .catch(() => {
        (time as HTMLElement).textContent = '—';
        (min as HTMLElement).textContent = '';
      });
  }

  /* ---------- Pointer parallax on the phone ---------- */
  if (visual && tilt && !reduce && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let frame = 0;
    let px = 0;
    let py = 0;
    const apply = () => {
      frame = 0;
      tilt.style.setProperty('--tilt-y', `${(px * 7).toFixed(2)}deg`);
      tilt.style.setProperty('--tilt-x', `${(-py * 5).toFixed(2)}deg`);
      /* the rosette layer in the scene shifts a few pixels: depth without touching the photo */
      visual.style.setProperty('--px', px.toFixed(3));
      visual.style.setProperty('--py', py.toFixed(3));
    };
    visual.addEventListener('pointermove', (event) => {
      const rect = visual.getBoundingClientRect();
      px = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      py = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      if (!frame) frame = window.requestAnimationFrame(apply);
    });
    visual.addEventListener('pointerleave', () => {
      px = 0;
      py = 0;
      if (!frame) frame = window.requestAnimationFrame(apply);
    });
  }
}

document.querySelectorAll<HTMLElement>('[data-hero]').forEach(initHero);
