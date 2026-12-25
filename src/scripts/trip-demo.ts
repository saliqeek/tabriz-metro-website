/** Browser demo of the app trip planner. Uses the same timetable rules as the app. */
import { planTrip, minutesOfDay, type Timetable, type ScheduleType } from '@/utils/timetable';

const persian = document.documentElement.lang.startsWith('fa');
const digits = (s: string) => (persian ? s.replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]!) : s);

function init(root: HTMLElement) {
  const origin = root.querySelector<HTMLSelectElement>('[data-trip-origin]')!;
  const destination = root.querySelector<HTMLSelectElement>('[data-trip-destination]')!;
  const type = root.querySelector<HTMLSelectElement>('[data-trip-type]')!;
  const walk = root.querySelector<HTMLInputElement>('[data-trip-walk]')!;
  const form = root.querySelector<HTMLFormElement>('form')!;
  const error = root.querySelector<HTMLElement>('[data-trip-error]')!;
  const result = root.querySelector<HTMLElement>('[data-trip-result]')!;
  if (!origin || !destination || !type || !form || !error || !result) return;

  const msg = {
    invalidSame: root.dataset.invalidSame ?? '',
    noService: root.dataset.noService ?? '',
    empty: root.dataset.empty ?? '',
  };

  let timetable: Timetable | null = null;

  function render() {
    if (!timetable) return;
    const walkMinutes = Math.max(0, Math.min(120, Number(walk?.value || 0) || 0));
    const scheduleType: ScheduleType = type.value === 'holiday' ? 'holiday' : 'weekday';
    if (origin.value === destination.value) {
      error.textContent = msg.invalidSame;
      result.innerHTML = '';
      return;
    }
    const plan = planTrip({
      data: timetable,
      type: scheduleType,
      originId: origin.value,
      destinationId: destination.value,
      nowMinutes: minutesOfDay(new Date()),
      walkMinutes,
    });
    if (!plan) {
      error.textContent = msg.noService;
      result.innerHTML = '';
      return;
    }
    error.textContent = '';
    const dirText = plan.direction === 'eyl-goli-to-noor' ? (root.dataset.dirToNoor ?? '') : (root.dataset.dirToEyl ?? '');
    const t = {
      stops: root.dataset.labelStops ?? '',
      wait: root.dataset.labelWait ?? '',
      ride: root.dataset.labelRide ?? '',
      arrival: root.dataset.labelArrival ?? '',
      depart: root.dataset.labelDepart ?? '',
      total: root.dataset.labelTotal ?? '',
      min: root.dataset.labelMin ?? '',
      direction: root.dataset.labelDirection ?? '',
    };
    result.innerHTML = `
      <div class="result-grid">
        <div class="result-tile result-tile--accent">
          <span>${t.arrival}</span>
          <strong>${digits(plan.arrivalAt)}</strong>
        </div>
        <div class="result-tile">
          <span>${t.stops}</span>
          <strong>${digits(String(plan.stopCount))}</strong>
        </div>
        <div class="result-tile">
          <span>${t.depart}</span>
          <strong>${digits(plan.departAt)}</strong>
        </div>
        <div class="result-tile">
          <span>${t.ride}</span>
          <strong>${digits(String(plan.rideMinutes))} ${t.min}</strong>
        </div>
        <div class="result-tile">
          <span>${t.wait}</span>
          <strong>${digits(String(plan.waitMinutes))} ${t.min}</strong>
        </div>
        <div class="result-tile">
          <span>${t.total}</span>
          <strong>${digits(String(plan.totalMinutes))} ${t.min}</strong>
        </div>
        <div class="result-tile" style="grid-column: span 2">
          <span>${t.direction}</span>
          <strong style="font-size:1rem">${dirText}</strong>
        </div>
      </div>`;
  }

  fetch('/data/timetable.json')
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error('timetable'))))
    .then((data: Timetable) => {
      timetable = data;
      render();
    })
    .catch(() => {
      result.innerHTML = `<div class="result-empty">${msg.empty}</div>`;
    });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    render();
  });
  [origin, destination, type, walk].forEach((el) => el?.addEventListener('change', render));
}

document.querySelectorAll<HTMLElement>('[data-trip-demo]').forEach(init);
