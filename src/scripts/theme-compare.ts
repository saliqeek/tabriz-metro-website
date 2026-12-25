/** Theme comparison slider: a native range input drives a clip position. */
function initCompare(root: HTMLElement) {
  const frame = root.querySelector<HTMLElement>('[data-compare-frame]');
  const range = root.querySelector<HTMLInputElement>('[data-compare-range]');
  if (!frame || !range) return;
  const apply = () => frame.style.setProperty('--pos', `${range.value}%`);
  range.addEventListener('input', apply);
  range.addEventListener('change', apply);
  apply();
}

document.querySelectorAll<HTMLElement>('[data-theme-compare]').forEach(initCompare);
