/** Accessible screenshot gallery lightbox using <dialog>. */
function init(gallery: HTMLElement) {
  const dialog = gallery.querySelector<HTMLDialogElement>('dialog[data-lightbox]')!;
  if (!dialog) return;
  const triggers = Array.from(gallery.querySelectorAll<HTMLButtonElement>('[data-lightbox-open]'));
  const img = dialog.querySelector<HTMLImageElement>('[data-lightbox-img]');
  const title = dialog.querySelector<HTMLElement>('[data-lightbox-title]');
  const closeBtn = dialog.querySelector<HTMLButtonElement>('[data-lightbox-close]');
  const prevBtn = dialog.querySelector<HTMLButtonElement>('[data-lightbox-prev]');
  const nextBtn = dialog.querySelector<HTMLButtonElement>('[data-lightbox-next]');
  if (!img || !title || triggers.length === 0) return;

  let current = 0;

  function show(index: number) {
    current = (index + triggers.length) % triggers.length;
    const trigger = triggers[current]!;
    img!.src = trigger.dataset.src ?? '';
    img!.alt = trigger.dataset.alt ?? '';
    title!.textContent = trigger.dataset.title ?? '';
  }

  function open(index: number) {
    show(index);
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    closeBtn?.focus();
  }

  triggers.forEach((btn, i) => btn.addEventListener('click', () => open(i)));
  closeBtn?.addEventListener('click', () => dialog.close());
  prevBtn?.addEventListener('click', () => show(current - 1));
  nextBtn?.addEventListener('click', () => show(current + 1));
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => triggers[current]?.focus());
}

document.querySelectorAll<HTMLElement>('[data-gallery]').forEach(init);
