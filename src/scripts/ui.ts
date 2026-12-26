/** Shared UI behaviour: header state, mobile menu, theme toggle, scroll reveal. */

const root = document.documentElement;

/** Header shadow on scroll */
const header = document.querySelector<HTMLElement>('[data-header]');
if (header) {
  const onScroll = () => header.setAttribute('data-scrolled', String(window.scrollY > 8));
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/** V9 active section indication for home-page nav anchors */
if (header?.dataset.home === 'true') {
  const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]'));
  const sections = navLinks
    .map((link) => ({ link, id: link.dataset.navLink ?? '' }))
    .map((entry) => ({ ...entry, el: document.getElementById(entry.id) }))
    .filter((entry): entry is { link: HTMLAnchorElement; id: string; el: HTMLElement } => Boolean(entry.el));
  if (sections.length) {
    let navFrame = 0;
    const syncNav = () => {
      navFrame = 0;
      const mid = window.innerHeight * 0.42;
      let activeId = '';
      for (const entry of sections) {
        const rect = entry.el.getBoundingClientRect();
        if (rect.top <= mid && rect.bottom > mid) activeId = entry.id;
      }
      sections.forEach(({ link, id }) => {
        const on = id === activeId;
        link.classList.toggle('is-section-active', on);
        if (on) link.setAttribute('aria-current', 'location');
        else if (link.getAttribute('aria-current') === 'location') link.removeAttribute('aria-current');
      });
    };
    const requestNav = () => {
      if (!navFrame) navFrame = window.requestAnimationFrame(syncNav);
    };
    window.addEventListener('scroll', requestNav, { passive: true });
    window.addEventListener('resize', requestNav);
    syncNav();
  }
}

/** Mobile menu */
const menuToggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const mobileMenu = document.querySelector<HTMLElement>('[data-mobile-menu]');
if (menuToggle && mobileMenu) {
  const label = menuToggle.getAttribute('data-label-open') ?? 'Menu';
  const setOpen = (open: boolean) => {
    mobileMenu.setAttribute('data-open', String(open));
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? (menuToggle.dataset.labelClose ?? label) : label);
    if (open) {
      mobileMenu.querySelector<HTMLElement>('a, button')?.focus();
    }
  };
  menuToggle.addEventListener('click', () => {
    setOpen(mobileMenu.getAttribute('data-open') !== 'true');
  });
  const focusableInMenu = () =>
    Array.from(mobileMenu.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')).filter(
      (el) => el.getClientRects().length > 0,
    );
  document.addEventListener('keydown', (event) => {
    if (mobileMenu.getAttribute('data-open') !== 'true') return;
    if (event.key === 'Escape') {
      setOpen(false);
      menuToggle.focus();
      return;
    }
    // Keep keyboard focus inside the open menu until it closes.
    if (event.key === 'Tab') {
      const items = focusableInMenu();
      if (items.length === 0) return;
      const first = items[0]!;
      const last = items[items.length - 1]!;
      const active = document.activeElement as HTMLElement | null;
      if (event.shiftKey && (active === first || !mobileMenu.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
  mobileMenu.addEventListener('click', (event) => {
    if ((event.target as HTMLElement).closest('a')) setOpen(false);
  });
}

/** Theme toggle with persistence */
function currentTheme(): 'light' | 'dark' {
  return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}
function applyTheme(theme: 'light' | 'dark', persist: boolean) {
  root.classList.add('theme-changing');
  root.setAttribute('data-theme', theme);
  document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(theme === 'dark'));
    btn.setAttribute('aria-label', theme === 'dark' ? (btn.dataset.labelLight ?? '') : (btn.dataset.labelDark ?? ''));
  });
  if (persist) {
    try {
      localStorage.setItem('tm-theme', theme);
    } catch {
      /* storage unavailable: theme still applies for this page view */
    }
  }
  window.setTimeout(() => root.classList.remove('theme-changing'), 260);
}
document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((btn) => {
  const sync = () => btn.setAttribute('aria-pressed', String(currentTheme() === 'dark'));
  sync();
  btn.addEventListener('click', () => {
    applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
    sync();
  });
});

/** Scroll reveal (skipped when reduced motion is requested) */
const revealItems = document.querySelectorAll<HTMLElement>('.reveal');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reducedMotion || !('IntersectionObserver' in window)) {
  revealItems.forEach((el) => el.classList.add('is-visible'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
  );
  revealItems.forEach((el) => io.observe(el));
}

/** Header reading progress */
const progressBar = document.querySelector<HTMLElement>('[data-header-progress]');
if (progressBar) {
  let ticking = false;
  const update = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const value = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    progressBar.style.setProperty('--progress', value.toFixed(4));
    progressBar.style.opacity = value > 0.005 ? '1' : '0';
  };
  const request = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  };
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  update();
}

/** Count-up statistics (server-rendered values stay for no-JS and reduced motion) */
const counters = document.querySelectorAll<HTMLElement>('[data-count]');
if (counters.length && !reducedMotion && 'IntersectionObserver' in window) {
  const localize = (value: number, lang: string) => {
    const s = String(value);
    return lang === 'fa' ? s.replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]!) : s;
  };
  const run = (el: HTMLElement) => {
    const target = Number(el.dataset.count ?? 0);
    const lang = el.dataset.digits ?? 'en';
    const start = performance.now();
    const duration = 1100;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = localize(Math.round(target * eased), lang);
      if (t < 1) window.requestAnimationFrame(tick);
      else el.textContent = localize(target, lang);
    };
    window.requestAnimationFrame(tick);
  };
  counters.forEach((el) => {
    el.textContent = localize(0, el.dataset.digits ?? 'en');
  });
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          run(entry.target as HTMLElement);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 },
  );
  counters.forEach((el) => counterObserver.observe(el));
}

/** Pointer spotlight on cards (hover-capable devices only) */
if (!reducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document
    .querySelectorAll<HTMLElement>('.value-card, .scenario, .privacy-tile, .step-card, .stat-tile')
    .forEach((card) => {
      card.classList.add('spotlight');
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        card.style.setProperty('--my', `${event.clientY - rect.top}px`);
      });
    });
}
