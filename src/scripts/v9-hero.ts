/** V9 hero: subtle pointer/scroll depth and reduced-motion handling. */
const hero = document.querySelector<HTMLElement>('.v9-hero');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (hero && !reduce) {
  let frame = 0;
  let px = 0;
  const apply = () => {
    frame = 0;
    const progress = Math.min(1, Math.max(0, window.scrollY / Math.max(1, hero.offsetHeight)));
    hero.style.setProperty('--v9-px', px.toFixed(3));
    hero.style.setProperty('--v9-scroll', progress.toFixed(3));
  };
  const request = () => {
    if (!frame) frame = window.requestAnimationFrame(apply);
  };
  hero.addEventListener('pointermove', (event) => {
    const rect = hero.getBoundingClientRect();
    px = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
    request();
  });
  hero.addEventListener('pointerleave', () => {
    px = 0;
    request();
  });
  window.addEventListener('scroll', request, { passive: true });
  apply();
}
if (reduce) {
  document.querySelectorAll<SVGSVGElement>('.v9-hero__route svg').forEach((svg) => svg.pauseAnimations());
}
