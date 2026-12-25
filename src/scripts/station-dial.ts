/**
 * 18-station clock. Native buttons sit on the ring; the script turns the hand,
 * updates the hub, links to the station page and offers optional auto-rotation
 * (off under reduced motion, paused on hover/focus, stops when the user picks).
 */
const fa = document.documentElement.lang.startsWith('fa');
const digits = (s: string) => (fa ? s.replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]!) : s);
const dialReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initDial(root: HTMLElement) {
  const ticks = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-dial-station]'));
  if (!ticks.length) return;
  const scope = root.closest<HTMLElement>('[data-dial-scope]') ?? root.parentElement ?? document.body;
  const hand = root.querySelector<HTMLElement>('[data-dial-hand]');
  const indexEl = root.querySelector<HTMLElement>('[data-dial-index]');
  const nameEl = root.querySelector<HTMLElement>('[data-dial-name]');
  const subEl = root.querySelector<HTMLElement>('[data-dial-sub]');
  const orderEl = root.querySelector<HTMLElement>('[data-dial-order]');
  const stationLabelEl = root.querySelector<HTMLElement>('[data-dial-station-label]');
  const toggleBtn = root.querySelector<HTMLButtonElement>('[data-dial-toggle]');
  const prevBtn = scope.querySelector<HTMLButtonElement>('[data-dial-prev]');
  const nextBtn = scope.querySelector<HTMLButtonElement>('[data-dial-next]');
  const openLink = scope.querySelector<HTMLAnchorElement>('[data-dial-link]');
  const orderTpl = root.dataset.order ?? '';
  const hubWord = root.dataset.hub ?? '';
  const playLabel = root.dataset.playLabel ?? 'Play';
  const pauseLabel = root.dataset.pauseLabel ?? 'Pause';
  const stationWord = root.dataset.stationLabel ?? '';

  const total = ticks.length;
  let selected = 0;
  let auto = !dialReduced;
  let timer = 0;
  let hovered = false;

  function render() {
    ticks.forEach((tick, i) => tick.setAttribute('aria-pressed', String(i === selected)));
    const current = ticks[selected]!;
    const nameFa = current.dataset.nameFa ?? '';
    const nameEn = current.dataset.nameEn ?? '';
    const isHub = current.dataset.hub === 'true';
    if (indexEl) indexEl.textContent = digits(String(selected + 1));
    if (nameEl) nameEl.textContent = fa ? nameFa : nameEn;
    if (subEl) subEl.textContent = fa ? nameEn : nameFa;
    if (stationLabelEl) stationLabelEl.textContent = isHub ? `${stationWord} · ${hubWord}` : stationWord;
    if (orderEl) orderEl.textContent = orderTpl.replace('{n}', digits(String(selected + 1)));
    if (hand) hand.style.setProperty('--hand', `${(selected / total) * 360}deg`);
    if (openLink) openLink.setAttribute('href', fa ? `/stations/${current.dataset.id}/` : `/en/stations/${current.dataset.id}/`);
  }

  function stopAuto() {
    auto = false;
    if (timer) window.clearInterval(timer);
    timer = 0;
    syncToggle();
  }
  function startTimer() {
    if (!auto || timer || hovered || dialReduced) return;
    timer = window.setInterval(() => {
      if (document.hidden) return;
      selected = (selected + 1) % total;
      render();
    }, 2600);
  }
  function stopTimer() {
    if (timer) window.clearInterval(timer);
    timer = 0;
  }
  function syncToggle() {
    if (!toggleBtn) return;
    toggleBtn.setAttribute('aria-label', auto ? pauseLabel : playLabel);
    toggleBtn.setAttribute('aria-pressed', String(!auto));
    toggleBtn.dataset.state = auto ? 'playing' : 'paused';
  }
  function select(i: number, user = true) {
    selected = ((i % total) + total) % total;
    render();
    if (user) stopAuto();
  }

  ticks.forEach((tick, i) => {
    tick.addEventListener('click', () => select(i));
  });
  prevBtn?.addEventListener('click', () => select(selected - 1));
  nextBtn?.addEventListener('click', () => select(selected + 1));
  toggleBtn?.addEventListener('click', () => {
    if (auto) {
      stopAuto();
    } else {
      auto = true;
      syncToggle();
      startTimer();
    }
  });

  root.addEventListener('pointerenter', () => {
    hovered = true;
    stopTimer();
  });
  root.addEventListener('pointerleave', () => {
    hovered = false;
    startTimer();
  });
  root.addEventListener('focusin', () => {
    hovered = true;
    stopTimer();
  });
  root.addEventListener('focusout', (event) => {
    if (!root.contains(event.relatedTarget as Node | null)) {
      hovered = false;
      startTimer();
    }
  });

  render();
  syncToggle();
  if (dialReduced) {
    if (toggleBtn) toggleBtn.hidden = true;
    return;
  }
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) startTimer();
          else stopTimer();
        });
      },
      { threshold: 0.15 },
    );
    io.observe(root);
  } else {
    startTimer();
  }
}

document.querySelectorAll<HTMLElement>('[data-station-dial]').forEach(initDial);
