/** V9 showcase: screenshot language/theme switches and lightbox. */
function initShowcase(root: HTMLElement) {
  const pageFa = (root.dataset.lang ?? 'fa') === 'fa';
  const digits = (value: number | string) => (pageFa ? String(value).replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]!) : String(value));
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-showcase-screen]'));
  const mainBtn = root.querySelector<HTMLButtonElement>('[data-lightbox-open]');
  const mainImg = root.querySelector<HTMLImageElement>('[data-showcase-main]');
  const caption = root.querySelector<HTMLElement>('[data-showcase-caption]');
  const indexEl = root.querySelector<HTMLElement>('[data-showcase-index]');
  const dialog = root.querySelector<HTMLDialogElement>('dialog[data-lightbox]');
  const dialogImg = root.querySelector<HTMLImageElement>('[data-lightbox-img]');
  const dialogTitle = root.querySelector<HTMLElement>('[data-lightbox-title]');
  const closeBtn = root.querySelector<HTMLButtonElement>('[data-lightbox-close]');
  if (!mainBtn || !mainImg || !dialog || !dialogImg || buttons.length === 0) return;

  const keys = buttons.map((b) => b.dataset.showcaseScreen ?? '');
  const state = { lang: root.dataset.lang ?? 'fa', theme: 'light', index: 0 };
  const srcOf = (lang: string, theme: string, key: string) => `/images/screenshots/${lang}-${theme}-${key}.webp`;
  const altOf = (label: string) =>
    pageFa ? `تصویر واقعی صفحه «${label}» برنامه مترو تبریز` : `Real screenshot of the Tabriz Metro app: ${label}`;

  function update() {
    const key = keys[state.index]!;
    const btn = buttons[state.index]!;
    const label = btn.dataset.label ?? key;
    const src = srcOf(state.lang, state.theme, key);
    mainImg!.src = src;
    mainImg!.alt = altOf(label);
    mainBtn!.dataset.src = src;
    mainBtn!.dataset.alt = altOf(label);
    mainBtn!.dataset.title = label;
    if (caption) caption.textContent = label;
    if (indexEl) indexEl.textContent = digits(state.index + 1);
    buttons.forEach((b, i) => {
      b.classList.toggle('is-active', i === state.index);
      b.setAttribute('aria-pressed', i === state.index ? 'true' : 'false');
      const thumb = b.querySelector<HTMLImageElement>('[data-showcase-thumb]');
      if (thumb) thumb.src = srcOf(state.lang, state.theme, keys[i]!);
    });
    root.querySelectorAll<HTMLButtonElement>('[data-showcase-theme]').forEach((b) => {
      b.setAttribute('aria-pressed', b.dataset.showcaseTheme === state.theme ? 'true' : 'false');
    });
    root.querySelectorAll<HTMLButtonElement>('[data-showcase-lang]').forEach((b) => {
      b.setAttribute('aria-pressed', b.dataset.showcaseLang === state.lang ? 'true' : 'false');
    });
    if (dialog?.open && dialogImg) {
      dialogImg.src = src;
      dialogImg.alt = altOf(label);
      if (dialogTitle) dialogTitle.textContent = label;
    }
  }

  root.querySelectorAll<HTMLButtonElement>('[data-showcase-theme]').forEach((b) => {
    b.addEventListener('click', () => {
      state.theme = b.dataset.showcaseTheme ?? 'light';
      update();
    });
  });
  root.querySelectorAll<HTMLButtonElement>('[data-showcase-lang]').forEach((b) => {
    b.addEventListener('click', () => {
      state.lang = b.dataset.showcaseLang ?? 'fa';
      update();
    });
  });
  buttons.forEach((b, i) => {
    b.addEventListener('click', () => {
      state.index = i;
      update();
    });
  });

  function open() {
    update();
    if (typeof dialog!.showModal === 'function') dialog!.showModal();
    else dialog!.setAttribute('open', '');
    closeBtn?.focus();
  }
  mainBtn.addEventListener('click', open);
  closeBtn?.addEventListener('click', () => dialog.close());
  root.querySelector('[data-lightbox-prev]')?.addEventListener('click', () => {
    state.index = (state.index - 1 + keys.length) % keys.length;
    update();
  });
  root.querySelector('[data-lightbox-next]')?.addEventListener('click', () => {
    state.index = (state.index + 1) % keys.length;
    update();
  });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      state.index = (state.index - 1 + keys.length) % keys.length;
      update();
    }
    if (event.key === 'ArrowRight') {
      state.index = (state.index + 1) % keys.length;
      update();
    }
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => mainBtn.focus());
  update();
}

document.querySelectorAll<HTMLElement>('[data-v9-showcase]').forEach(initShowcase);
