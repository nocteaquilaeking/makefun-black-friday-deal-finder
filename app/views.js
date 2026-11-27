// HTML for each page, built from the deal data. Every value is escaped
// before it goes into the page. No network at runtime: all data is local.

import { deals, CATEGORIES, STORES, pct, saved, verdict, CHECKED } from './data.js';

const escape = (s) => String(s).replace(/[&<>\"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const usd = (n) => `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
const day = (iso) => new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC';
const byPct = [...deals].sort((a, b) => pct(b) - pct(a));
const totalSaved = deals.reduce((s, d) => s + saved(d), 0);
const avgPct = Math.round(deals.reduce((s, d) => s + pct(d), 0) / deals.length);

function badge(d) {
  const v = verdict(d);
  return `<span class="badge ${v.tone}">${v.label}</span>`;
}

export function card(d) {
  return `<li class="card">
  <a class="card-link" href="#/deal/${encodeURIComponent(d.id)}">
    <span class="card-top"><span class="pct">−${pct(d)}%</span>${badge(d)}</span>
    <span class="card-title">${escape(d.title)}</span>
    <span class="card-meta">${escape(d.store)} · ${escape(d.category)}</span>
    <span class="card-price">${usd(d.price)} <s>${usd(d.was)}</s></span>
    <span class="card-save">You save ${usd(saved(d))}</span>
  </a></li>`;
}

function filterBar(state) {
  const opt = (v, cur, label) => `<option value="${v}"${v === cur ? ' selected' : ''}>${label}</option>`;
  return `<form class="filters" id="filters">
  <label>Search <input type="search" name="q" value="${escape(state.q)}" placeholder="TV, AirPods, laptop…"></label>
  <label>Category <select name="cat"><option value="">All categories</option>${CATEGORIES.map((c) => opt(c, state.cat, escape(c))).join('')}</select></label>
  <label>Store <select name="store"><option value="">All stores</option>${STORES.map((s) => opt(s, state.store, escape(s))).join('')}</select></label>
  <label>Discount <select name="tier">
    ${opt('', state.tier, 'Any discount')}
    ${opt('40', state.tier, '40% off or more')}
    ${opt('25', state.tier, '25% off or more')}
    ${opt('low', state.tier, 'All-time lows only')}
  </select></label>
  <label>Sort <select name="sort">
    ${opt('pct', state.sort, 'Biggest % off')}
    ${opt('saved', state.sort, 'Most dollars saved')}
    ${opt('price', state.sort, 'Lowest price')}
    ${opt('price-desc', state.sort, 'Highest price')}
  </select></label>
  <span class="count" id="count"></span>
</form>`;
}

export function applyFilters(state) {
  let out = [...deals];
  const q = state.q.trim().toLowerCase();
  if (q) out = out.filter((d) => `${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q));
  if (state.cat) out = out.filter((d) => d.category === state.cat);
  if (state.store) out = out.filter((d) => d.store === state.store);
  if (state.tier === '40') out = out.filter((d) => pct(d) >= 40);
  else if (state.tier === '25') out = out.filter((d) => pct(d) >= 25);
  else if (state.tier === 'low') out = out.filter((d) => d.low);
  if (state.sort === 'saved') out.sort((a, b) => saved(b) - saved(a));
  else if (state.sort === 'price') out.sort((a, b) => a.price - b.price);
  else if (state.sort === 'price-desc') out.sort((a, b) => b.price - a.price);
  else out.sort((a, b) => pct(b) - pct(a));
  return out;
}

export function list(state) {
  const shown = applyFilters(state);
  const top = byPct.slice(0, 10);
  return `<header class="hero">
  <p class="kicker">BLACK FRIDAY 2026 · CHECKED ${day(CHECKED).toUpperCase()}</p>
  <h1>Deal or no deal?<br><span>Every price, checked.</span></h1>
  <p class="lede">${deals.length} real Black Friday deals from ${STORES.length} stores — each with its sale price, its usual price, and the time it was checked. No inflated "was" prices, no dead links: every deal carries a verdict on whether it is really a deal.</p>
  <dl class="stats">
    <div><dt>Deals checked</dt><dd>${deals.length}</dd></div>
    <div><dt>Average discount</dt><dd>${avgPct}%</dd></div>
    <div><dt>All-time lows</dt><dd>${deals.filter((d) => d.low).length}</dd></div>
    <div><dt>Total you could save</dt><dd>${usd(totalSaved)}</dd></div>
  </dl>
  <p class="hero-links"><a href="#/top10">Top 10 by discount</a> · <a href="#/budget">Best deals under your budget</a> · <a href="#/how">How we check</a></p>
</header>
${filterBar(state)}
<ul class="deals">${shown.length ? shown.map(card).join('') : '<li class="empty">No deal matches those filters. Loosen one and try again.</li>'}</ul>
<p class="foot">Prices checked ${day(CHECKED)}. Prices move all day on Black Friday — always check the price at checkout before you buy.</p>`;
}

export function top10() {
  const top = byPct.slice(0, 10);
  return `<p><a href="#/">&larr; All deals</a></p>
<h1>Top 10 by discount</h1>
<p class="lede">The deepest cuts on the board, ranked by percentage off the usual price.</p>
<ol class="ranked">${top.map((d, i) => `<li><span class="rank">#${i + 1}</span> <a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a> <span>${escape(d.store)} — ${usd(d.price)} <s>${usd(d.was)}</s> (−${pct(d)}%, save ${usd(saved(d))})</span> ${badge(d)}</li>`).join('')}</ol>`;
}

export function budget(state) {
  const amount = Number(state.amount) || 200;
  const under = deals.filter((d) => d.price <= amount).sort((a, b) => pct(b) - pct(a));
  return `<p><a href="#/">&larr; All deals</a></p>
<h1>Best deals under your budget</h1>
<p class="lede">Tell us what you can spend and we rank what fits — biggest discount first.</p>
<form class="filters" id="budget-form">
  <label>My budget <span class="budget-val">${usd(amount)}</span>
  <input type="range" name="amount" min="20" max="2000" step="10" value="${amount}"></label>
</form>
<p class="count-line">${under.length} deal${under.length === 1 ? '' : 's'} at or under ${usd(amount)} — biggest saving ${under.length ? usd(Math.max(...under.map(saved))) : '$0'}.</p>
<ul class="deals">${under.length ? under.map(card).join('') : '<li class="empty">Nothing fits that budget. Raise it a little.</li>'}</ul>`;
}

export function deal(d) {
  const v = verdict(d);
  const siblings = deals.filter((x) => x.category === d.category && x.id !== d.id).sort((a, b) => pct(b) - pct(a)).slice(0, 3);
  return `<p><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <p class="kicker">${escape(d.category).toUpperCase()} · ${escape(d.store).toUpperCase()}</p>
  <h1>${escape(d.title)}</h1>
  <p class="big-price">${usd(d.price)} <s>${usd(d.was)}</s> <span class="pct big">−${pct(d)}%</span></p>
  <p class="verdict ${v.tone}">${v.label} — ${v.note}</p>
  <dl class="facts">
    <div><dt>Sale price</dt><dd>${usd(d.price)}</dd></div>
    <div><dt>Usual price</dt><dd>${usd(d.was)}</dd></div>
    <div><dt>You save</dt><dd>${usd(saved(d))} (${pct(d)}% off)</dd></div>
    <div><dt>Store</dt><dd>${escape(d.store)}</dd></div>
    <div><dt>Checked</dt><dd>${day(d.checked)}</dd></div>
    <div><dt>Read in</dt><dd>${escape(d.source)}</dd></div>
  </dl>
  <p><a class="cta" href="${escape(d.url)}" rel="noopener" target="_blank">Find it at ${escape(d.store)} &rarr;</a></p>
  <p class="fine">The link opens the store's search for this exact product. Prices move on Black Friday — check the price at checkout.</p>
  ${siblings.length ? `<h2>More in ${escape(d.category)}</h2><ul class="deals">${siblings.map(card).join('')}</ul>` : ''}
</article>`;
}

export function how() {
  return `<p><a href="#/">&larr; All deals</a></p>
<h1>How we check a deal</h1>
<p class="lede">A deal only earns a place on this board if a store or a deals source showed the price when we checked it — on Black Friday itself, 27 November 2026.</p>
<ol class="steps">
  <li><strong>Read it live.</strong> Every price here was read from a live Black Friday roundup on 27 November 2026 — TradingView / Benzinga, 9to5Toys, TechSpot, beebulletin, the trendthread deals diary, thatshoppingchick — and cross-checked against a second source wherever two disagreed.</li>
  <li><strong>Demand a "was".</strong> A deal needs a usual price stated by the source. Deals with no stated usual price were left out, however cheap they looked — a discount you cannot verify is not a deal.</li>
  <li><strong>Verdict by numbers.</strong> 60%+ off or an all-time low is a real deal; 40–59% is a real deal too; 25–39% is solid; under 25% is mild, and we say so on the card.</li>
  <li><strong>Link to the store.</strong> Every card links to the store's own search for that exact product, so you can verify the price yourself before you buy.</li>
  <li><strong>Time-stamped.</strong> Every deal carries the time it was checked. Prices move all day on Black Friday — a price from this morning is not a promise for tonight.</li>
</ol>
<h2>Sources</h2>
<p>TradingView / Benzinga — Black Friday 2026 tech deals (27 Nov) · 9to5Toys — Best Buy main event Black Friday sale (26 Nov) · TechSpot — best Black Friday 2026 deals (27 Nov) · beebulletin — Black Friday deals 2026 electronics (27 Nov) · trendthread — Black Friday deals diary 2026 (27 Nov) · thatshoppingchick — 33 best Black Friday deals 2026 (26 Nov) · Montgomery Daily News — 21 top Best Buy deals (27 Nov) · News Unc — Black Friday 2026 store by store (21 Nov) · petematheson.com — Black Friday tech deals (26 Nov).</p>
<p class="fine">This is an independent deal board. It is not affiliated with Amazon, Best Buy, Walmart, Target, Newegg, or any brand named here. Product and store names belong to their owners.</p>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
