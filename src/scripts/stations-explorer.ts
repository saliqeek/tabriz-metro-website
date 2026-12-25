/** Station explorer: search (Persian-aware), direction filter, accessible live results. */
import { searchMatches } from '@/utils/persian';

function init(root: HTMLElement) {
  const input = root.querySelector<HTMLInputElement>('[data-stations-search]');
  const filterButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-stations-filter]'));
  const items = Array.from(root.querySelectorAll<HTMLLIElement>('[data-station-item]'));
  const empty = root.querySelector<HTMLElement>('[data-stations-empty]');
  const count = root.querySelector<HTMLElement>('[data-stations-count]');
  if (!input) return;

  let direction = 'all';

  function apply() {
    const query = input!.value.trim();
    let visible = 0;
    items.forEach((li) => {
      const order = Number(li.dataset.index ?? 0);
      const dirOk =
        direction === 'all' ||
        (direction === 'to-noor' && order < 17) ||
        (direction === 'to-eyl-goli' && order > 0);
      const textOk =
        searchMatches(li.dataset.nameFa ?? '', query) || searchMatches(li.dataset.nameEn ?? '', query);
      const show = dirOk && textOk;
      li.hidden = !show;
      if (show) visible++;
    });
    if (empty) empty.hidden = visible !== 0;
    if (count) count.textContent = String(visible);
  }

  input.addEventListener('input', apply);
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      direction = btn.dataset.stationsFilter ?? 'all';
      filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      apply();
    });
  });
  apply();
}

document.querySelectorAll<HTMLElement>('[data-stations-explorer]').forEach(init);
