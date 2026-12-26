/**
 * Photo archive rails: horizontal scroll that follows the document direction
 * (RTL in Persian, LTR in English). Native scroll and keyboard work without
 * this script; it only adds previous/next buttons, shown when the rail really
 * overflows. No autoplay, no scroll hijacking.
 */
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll<HTMLElement>('[data-archive-scope]').forEach((scope) => {
  const rails = Array.from(scope.querySelectorAll<HTMLElement>('[data-archive-rail]'));
  const navs = Array.from(scope.querySelectorAll<HTMLElement>('[data-archive-nav]'));
  if (!rails.length || !navs.length) return;

  const rtl = getComputedStyle(scope).direction === 'rtl';
  const step = (rail: HTMLElement) => {
    const card = rail.querySelector<HTMLElement>('.archive__card');
    if (!card) return 360;
    const track = rail.querySelector<HTMLElement>('.archive__track');
    const gap = track ? parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || '0') || 0 : 0;
    return card.getBoundingClientRect().width + gap;
  };
  const overflow = (rail: HTMLElement) => rail.scrollWidth - rail.clientWidth > 4;
  const atStart = (rail: HTMLElement) => (rtl ? Math.abs(rail.scrollLeft) <= 4 : rail.scrollLeft <= 4);
  const atEnd = (rail: HTMLElement) => (rtl ? Math.abs(rail.scrollLeft) >= rail.scrollWidth - rail.clientWidth - 4 : rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 4);

  const sync = () => {
    rails.forEach((rail, i) => {
      const nav = navs[i];
      if (!nav) return;
      const over = overflow(rail);
      nav.hidden = !over;
      const prev = nav.querySelector<HTMLButtonElement>('[data-archive-prev]');
      const next = nav.querySelector<HTMLButtonElement>('[data-archive-next]');
      if (prev) prev.disabled = atStart(rail);
      if (next) next.disabled = atEnd(rail);
    });
  };
  const go = (rail: HTMLElement, dir: -1 | 1) => {
    const amount = step(rail) * dir;
    const delta = rtl ? -amount : amount;
    rail.scrollBy({ left: delta, behavior: reduced ? 'auto' : 'smooth' });
  };

  rails.forEach((rail, i) => {
    const nav = navs[i];
    if (!nav) return;
    nav.hidden = true;
    nav.querySelector('[data-archive-prev]')?.addEventListener('click', () => go(rail, -1));
    nav.querySelector('[data-archive-next]')?.addEventListener('click', () => go(rail, 1));
    rail.addEventListener('scroll', sync, { passive: true });
  });
  window.addEventListener('resize', sync);
  sync();
});
