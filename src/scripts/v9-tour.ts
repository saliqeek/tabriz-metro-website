/** V9 product tour: pick the step nearest the viewport centre on scroll. */
function initTour(root: HTMLElement) {
  const steps = Array.from(root.querySelectorAll<HTMLElement>('[data-tour-step]'));
  const shots = Array.from(root.querySelectorAll<HTMLImageElement>('[data-tour-shot]'));
  const dots = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-tour-dot]'));
  const current = root.querySelector<HTMLElement>('[data-tour-current]');
  const kicker = root.querySelector<HTMLElement>('[data-tour-stage-kicker]');
  const stage = root.querySelector<HTMLElement>('[data-tour-stage]');
  if (steps.length === 0 || shots.length === 0) return;

  let active = '';
  function activate(id: string) {
    if (id === active) return;
    active = id;
    steps.forEach((step) => step.classList.toggle('is-active', step.dataset.tourStep === id));
    shots.forEach((img) => {
      const on = img.dataset.tourShot === id;
      if (on && img.dataset.shotSrc && !img.getAttribute('src')) img.src = img.dataset.shotSrc;
      img.classList.toggle('is-active', on);
    });
    dots.forEach((dot) => {
      const on = dot.dataset.tourDot === id;
      dot.classList.toggle('is-active', on);
      if (on) dot.setAttribute('aria-current', 'step');
      else dot.removeAttribute('aria-current');
    });
    const step = steps.find((s) => s.dataset.tourStep === id);
    if (step && current) current.textContent = step.dataset.tourIndex ?? '';
    if (step && kicker) kicker.textContent = step.dataset.tourKicker ?? '';
  }

  let frame = 0;
  function update() {
    frame = 0;
    const vh = window.innerHeight;
    // On narrow screens the sticky stage covers the top of the viewport, so use
    // the centre of the area below it as the reading line.
    let readY = vh * 0.5;
    if (stage && window.matchMedia('(max-width: 899px)').matches) {
      const bottom = stage.getBoundingClientRect().bottom;
      if (bottom > 0 && bottom < vh - 120) readY = bottom + (vh - bottom) * 0.46;
    }
    let best = steps[0]!;
    let bestDist = Infinity;
    for (const step of steps) {
      const rect = step.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > vh) continue;
      const dist = Math.abs(rect.top + rect.height / 2 - readY);
      if (dist < bestDist) {
        bestDist = dist;
        best = step;
      }
    }
    activate(best.dataset.tourStep ?? '');
  }
  function requestUpdate() {
    if (!frame) frame = window.requestAnimationFrame(update);
  }

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const id = dot.dataset.tourDot;
      const step = steps.find((s) => s.dataset.tourStep === id);
      if (!step) return;
      activate(id ?? '');
      step.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
    });
  });

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  update();
}

document.querySelectorAll<HTMLElement>('[data-v9-tour]').forEach(initTour);
