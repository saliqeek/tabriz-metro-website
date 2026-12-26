/** Persian-tolerant station search demo, using the app's normalization logic. */
import { searchMatches } from '@/utils/persian';

const fa = document.documentElement.lang.startsWith('fa');
const digits = (s: string) => (fa ? s.replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]!) : s);

interface DemoStation {
  id: string;
  index: number;
  fa: string;
  en: string;
  hub: boolean;
  href: string;
}

function initSearch(root: HTMLElement) {
  const input = root.querySelector<HTMLInputElement>('[data-search-input]');
  const clear = root.querySelector<HTMLButtonElement>('[data-search-clear]');
  const results = root.querySelector<HTMLUListElement>('[data-search-results]');
  const count = root.querySelector<HTMLElement>('[data-search-count]');
  if (!input || !results || !count) return;

  let data: DemoStation[] = [];
  try {
    data = JSON.parse(root.dataset.stations ?? '[]') as DemoStation[];
  } catch {
    data = [];
  }

  const emptyText = root.dataset.empty ?? '';
  const countLabel = root.dataset.countLabel ?? '';
  const openLabel = root.dataset.openLabel ?? '';
  // Non-null aliases so nested functions keep the narrowed types.
  const field = input;
  const list = results;
  const counter = count;
  // Snapshot of the server-rendered list (with hub badges) for the empty query.
  const ssrItems = Array.from(list.children).map((el) => el.cloneNode(true) as HTMLLIElement);

  function restore() {
    list.replaceChildren(...ssrItems.map((el) => el.cloneNode(true) as HTMLLIElement));
  }

  function buildRow(st: DemoStation): HTMLLIElement {
    const li = document.createElement('li');
    li.className = 'search-demo__item';
    const a = document.createElement('a');
    a.href = st.href;
    const idx = document.createElement('span');
    idx.className = 'search-demo__idx';
    idx.setAttribute('aria-hidden', 'true');
    idx.textContent = digits(String(st.index + 1));
    const names = document.createElement('span');
    names.className = 'search-demo__names';
    const b = document.createElement('b');
    b.textContent = fa ? st.fa : st.en;
    const em = document.createElement('em');
    em.dir = fa ? 'ltr' : 'rtl';
    em.textContent = fa ? st.en : st.fa;
    names.append(b, em);
    a.append(idx, names);
    a.setAttribute('aria-label', `${fa ? st.fa : st.en} — ${openLabel}`);
    if (st.hub) {
      const badge = document.createElement('span');
      badge.className = 'chip chip--line chip--xs';
      badge.textContent = fa ? 'قطب' : 'Hub';
      a.append(badge);
    }
    li.append(a);
    return li;
  }

  function render() {
    const query = field.value.trim();
    if (query === '') {
      restore();
      counter.textContent = `${digits(String(data.length))} ${countLabel}`;
      counter.hidden = false;
      return;
    }
    const matches = data.filter((st) => searchMatches(`${st.fa} ${st.en}`, query));
    counter.textContent = matches.length ? `${digits(String(matches.length))} ${countLabel}` : '';
    counter.hidden = matches.length === 0;
    list.replaceChildren(...matches.map(buildRow));
    if (!matches.length) {
      const li = document.createElement('li');
      li.className = 'search-demo__empty';
      li.textContent = emptyText;
      list.append(li);
    }
  }

  field.addEventListener('input', render);
  /* The form has no submit button, but Enter in the field would still submit
     it. CSP forbids inline handlers, so the guard lives here. */
  field.form?.addEventListener('submit', (event) => event.preventDefault());

  root.querySelectorAll<HTMLButtonElement>('[data-search-example]').forEach((btn) => {
    btn.addEventListener('click', () => {
      field.value = btn.dataset.searchExample ?? '';
      field.focus();
      render();
    });
  });

  clear?.addEventListener('click', () => {
    field.value = '';
    render();
    field.focus();
  });

  render();
}

document.querySelectorAll<HTMLElement>('[data-search-demo]').forEach(initSearch);
