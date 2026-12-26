/**
 * Local timetable demo used on the schedule page and the home "next train" widget.
 * All calculations run in the browser from /data/timetable.json (static snapshot).
 */
import {
  departureMinutes,
  minutesOfDay,
  nextDepartureMinute,
  fromMinutes,
  upcomingDepartures,
  serviceEnded,
  type Timetable,
  type DirectionId,
  type ScheduleType,
} from '@/utils/timetable';

const persian = document.documentElement.lang.startsWith('fa');
const digits = (s: string) => (persian ? s.replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]!) : s);

async function loadTimetable(): Promise<Timetable> {
  const res = await fetch('/data/timetable.json');
  if (!res.ok) throw new Error('Timetable request failed');
  return (await res.json()) as Timetable;
}

let cached: Promise<Timetable> | null = null;
function getTimetable() {
  cached ??= loadTimetable();
  return cached;
}

function init(root: HTMLElement) {
  const stationSelect = root.querySelector<HTMLSelectElement>('[data-tt-station]')!;
  const directionSelect = root.querySelector<HTMLSelectElement>('[data-tt-direction]')!;
  const typeSelect = root.querySelector<HTMLSelectElement>('[data-tt-type]')!;
  const nextCard = root.querySelector<HTMLElement>('[data-tt-next]')!;
  const nextClock = root.querySelector<HTMLElement>('[data-tt-next-clock]')!;
  const nextSub = root.querySelector<HTMLElement>('[data-tt-next-sub]')!;
  const upcoming = root.querySelector<HTMLElement>('[data-tt-upcoming]');
  const allWrap = root.querySelector<HTMLElement>('[data-tt-all]');
  const stats = root.querySelector<HTMLElement>('[data-tt-stats]');
  const toggleAll = root.querySelector<HTMLButtonElement>('[data-tt-toggle-all]');
  if (!stationSelect || !directionSelect || !typeSelect || !nextCard || !nextClock || !nextSub) return;

  let timetable: Timetable | null = null;
  let showAll = false;

  const labels = root.dataset;

  function currentType(): ScheduleType {
    return typeSelect!.value === 'holiday' ? 'holiday' : 'weekday';
  }
  function currentDirection(): DirectionId {
    return directionSelect!.value === 'noor-to-eyl-goli' ? 'noor-to-eyl-goli' : 'eyl-goli-to-noor';
  }

  function render() {
    if (!timetable) return;
    const index = Number(stationSelect!.value);
    const type = currentType();
    const direction = currentDirection();
    const times = departureMinutes(timetable, type, direction, index);
    const now = minutesOfDay(new Date());
    const next = nextDepartureMinute(times, now);
    const ended = serviceEnded(times, now);

    nextCard.setAttribute('data-empty', String(next === null));
    if (next === null) {
      nextClock.textContent = labels.emptyTitle ?? '—';
      nextSub.textContent = ended ? (labels.emptyHint ?? '') : '';
    } else {
      const diff = next - now;
      nextClock.innerHTML = `${digits(fromMinutes(next))} <small>${digits(String(diff))} ${labels.minUnit ?? ''}</small>`;
      nextSub.textContent = labels.nextSub ?? '';
    }

    if (upcoming) {
      const list = upcomingDepartures(times, now, 5);
      upcoming.innerHTML = '';
      list.forEach((t, i) => {
        const chip = document.createElement('span');
        chip.className = `departure-chip${i === 0 ? ' departure-chip--next' : ''}`;
        const diff = t - now;
        chip.textContent = `${digits(fromMinutes(t))} · ${digits(String(diff))}`;
        upcoming.appendChild(chip);
      });
      if (list.length === 0) {
        const chip = document.createElement('span');
        chip.className = 'departure-chip';
        chip.textContent = labels.emptyTitle ?? '—';
        upcoming.appendChild(chip);
      }
    }

    if (allWrap) {
      allWrap.innerHTML = '';
      allWrap.hidden = !showAll;
      times.forEach((t) => {
        const span = document.createElement('span');
        span.textContent = digits(fromMinutes(t));
        if (t < now) span.classList.add('is-past');
        if (t === next) span.classList.add('is-next');
        allWrap.appendChild(span);
      });
      if (toggleAll) toggleAll.setAttribute('aria-expanded', String(showAll));
    }

    if (stats) {
      const count = stats.querySelector<HTMLElement>('[data-stat-count]');
      const first = stats.querySelector<HTMLElement>('[data-stat-first]');
      const last = stats.querySelector<HTMLElement>('[data-stat-last]');
      if (count) count.textContent = digits(String(times.length));
      if (first) first.textContent = times.length ? digits(fromMinutes(times[0]!)) : '—';
      if (last) last.textContent = times.length ? digits(fromMinutes(times[times.length - 1]!)) : '—';
    }
  }

  Promise.resolve(getTimetable())
    .then((data) => {
      timetable = data;
      render();
      window.setInterval(render, 15_000);
    })
    .catch(() => {
      nextCard.setAttribute('data-empty', 'true');
      nextClock.textContent = '—';
    });

  stationSelect.form?.addEventListener('submit', (event) => event.preventDefault());
  stationSelect.addEventListener('change', render);
  directionSelect.addEventListener('change', render);
  typeSelect.addEventListener('change', render);
  toggleAll?.addEventListener('click', () => {
    showAll = !showAll;
    render();
  });
}

document.querySelectorAll<HTMLElement>('[data-timetable-demo]').forEach(init);
