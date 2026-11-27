// Router + filter state. Hash routes: #/ (all deals), #/top10, #/budget,
// #/how, #/deal/<id>. Filter changes re-render the deal list in place
// without a reload; the budget slider re-renders its page the same way.

import { deals } from './data.js';
import { list, top10, budget, deal, how, missing, applyFilters, card } from './views.js';

const root = document.getElementById('app');

const state = { q: '', cat: '', store: '', tier: '', sort: 'pct', amount: 200 };

function readHash() {
  const h = location.hash.replace(/^#\/?/, '');
  const [page, arg] = h.split('/');
  return { page: page || '', arg: arg ? decodeURIComponent(arg) : '' };
}

function render() {
  const { page, arg } = readHash();
  if (page === 'top10') root.innerHTML = top10();
  else if (page === 'budget') root.innerHTML = budget(state);
  else if (page === 'how') root.innerHTML = how();
  else if (page === 'deal') {
    const d = deals.find((x) => x.id === arg);
    root.innerHTML = d ? deal(d) : missing();
  } else root.innerHTML = list(state);
  bind();
  window.scrollTo(0, 0);
}

function renderListInto(listEl) {
  const shown = applyFilters(state);
  const count = document.getElementById('count');
  if (count) count.textContent = `${shown.length} of ${deals.length} deals`;
  listEl.innerHTML = shown.length
    ? shown.map(card).join('')
    : '<li class="empty">No deal matches those filters. Loosen one and try again.</li>';
}

function bind() {
  const form = document.getElementById('filters');
  if (form) {
    form.addEventListener('input', (e) => {
      state[e.target.name] = e.target.value;
      const listEl = document.querySelector('ul.deals');
      if (listEl) renderListInto(listEl);
    });
    form.addEventListener('submit', (e) => e.preventDefault());
    const count = document.getElementById('count');
    if (count) count.textContent = `${deals.length} of ${deals.length} deals`;
  }
  const budgetForm = document.getElementById('budget-form');
  if (budgetForm) {
    budgetForm.addEventListener('input', (e) => {
      state.amount = Number(e.target.value);
      render();
    });
  }
}

addEventListener('hashchange', render);
render();
