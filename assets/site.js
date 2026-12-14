const toggle = document.querySelector('.toggle');
const nav = document.querySelector('nav');
const setMenu = open => toggle.setAttribute('aria-expanded', String(open));

toggle.hidden = false;
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') === 'false'));
nav.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});

const filters = document.querySelector('#filters');
if (filters) {
  const search = filters.querySelector('input');
  const year = filters.querySelector('select');
  const clear = filters.querySelector('button');
  const status = filters.querySelector('[role=status]');
  const normalize = value => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ß', 'ss');
  const entries = Array.from(document.querySelectorAll('.entries li'), row => ({
    row,
    year: row.querySelector('time').dateTime.slice(0, 4),
    text: normalize(row.querySelector('div').innerText)
  }));

  for (const value of new Set(entries.map(entry => entry.year))) {
    year.add(new Option(value, value));
  }

  function filter() {
    const terms = normalize(search.value).trim().split(/\s+/);
    let count = 0;
    for (const entry of entries) {
      entry.row.hidden = (year.value && entry.year !== year.value) ||
        !terms.every(term => entry.text.includes(term));
      if (!entry.row.hidden) count++;
    }
    status.textContent = count ? count + (count === 1 ? ' event' : ' events') : 'No matching events';
    clear.hidden = !year.value && !search.value;
  }

  search.addEventListener('input', filter);
  year.addEventListener('change', filter);
  clear.addEventListener('click', () => {
    search.value = year.value = '';
    filter();
    search.focus();
  });
  window.addEventListener('pageshow', filter);
  filters.hidden = false;
  filter();
}
