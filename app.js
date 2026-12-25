'use strict';
(() => {
// ---------------------------------------------------------------- basics
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = { get(k) { try { return localStorage.getItem('spendoo.' + k); } catch (e) { return null; } }, set(k, v) { try { v === null ? localStorage.removeItem('spendoo.' + k) : localStorage.setItem('spendoo.' + k, v); } catch (e) {} } };
const MO = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const p2 = n => (n < 10 ? '0' : '') + n;
const utc = s => Date.parse(s + 'T00:00:00Z');
const iso = ms => new Date(ms).toISOString().slice(0, 10);
const plus = (s, n) => iso(utc(s) + n * 864e5);
const gap = (a, b) => Math.round((utc(b) - utc(a)) / 864e5);
const today = () => { try { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); } catch (e) { const d = new Date(); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); } };
const dm = s => +s.slice(8) + ' ' + MO[+s.slice(5, 7) - 1];
const clock = ms => { const d = new Date(ms); return p2(d.getHours()) + ':' + p2(d.getMinutes()); };
const nextMonth = s => { const y = +s.slice(0, 4), m = +s.slice(5, 7), d = +s.slice(8), last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate(); return iso(Date.UTC(y, m, Math.min(d, last))); };
const r2 = n => Math.round(n * 100) / 100;
const f0 = n => Math.round(Math.abs(n)).toLocaleString('en-US');
const f2 = n => Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const OPENED = ['logo', 'goal', 'check', 'payGoal', 'edit', 'name', 'diff', 'purchase', 'split', 'amount']; // a payment you tapped on shows its numbers
const hid = s => S.hide && !S.peek ? '••••' : s;
const m0 = n => hid((n < -0.5 ? '−' : '') + f0(n)), m2 = n => hid(f2(n));
const net = t => t.r ? -t.a : t.a - Math.min(t.gp || 0, t.a), // gp = what a goal's pot already paid
   sum = l => r2(l.reduce((s, t) => s + net(t), 0));
const bdi = s => `<bdi>${esc(s)}</bdi>`;

const G = { ok: 'M5 12.5l4.5 4.5L19 7.5', coin: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7', ingot: 'M7.5 9h9L20 18H4zM4 18v1.5h16V18', shop: 'M6 8h12l1 12H5zM9 8a3 3 0 0 1 6 0', food: 'M6 3v7a2 2 0 0 0 4 0V3M8 12v9M17 3c-2 1-3 4-3 8h3v10', car: 'M5 16v3M19 16v3M4 16h16v-4l-2-5H6l-2 5zM7 13h1M16 13h1', bill: 'M7 3h10v18l-2.5-2-2.5 2-2.5-2L7 21zM10 8h4M10 12h4', fun: 'M4 8h16v3a2 2 0 0 0 0 4v2H4v-2a2 2 0 0 0 0-4z', pay: 'M7 7h11l-3-3M17 17H6l3 3', kids: 'M3 9l9-4 9 4-9 4zM7 11v5c3 2 7 2 10 0v-5', gift: 'M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-5 0-5-4-2-4 2 0 2 4 2 4zM12 7c5 0 5-4 2-4-2 0-2 4-2 4z', save: 'M5 11h14v9H5zM8 11V8a4 4 0 0 1 8 0v3', more: 'M6 12h.01M12 12h.01M18 12h.01',
  smoke: 'M3 14h13v4H3zM19 14v4M17 10c2 0 2-2 0-3s-1-3 1-3', loop: 'M19 8a8 8 0 0 0-14 2M5 5v5h5M5 16a8 8 0 0 0 14-2M19 19v-5h-5', heart: 'M12 20s-7-4.500-7-10a4 4 0 0 1 7-2.500A4 4 0 0 1 19 10c0 5.500-7 10-7 10z', care: 'M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z', plane: 'M3 13l18-8-7 16-3-6z', hand: 'M4 8h13l-3-3M20 16H7l3 3', q: 'M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2M12 17.500h.01',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', eyeoff: 'M4 4l16 16M9 5.500A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3 3.500M6 7a17 17 0 0 0-4 5s4 7 10 7a10 10 0 0 0 4-1', find: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l4 4', x: 'M7 7l10 10M17 7L7 17', plus: 'M12 5v14M5 12h14', home: 'M4 11l8-7 8 7v9H4z', list: 'M4 7h16M4 12h16M4 17h10', bars: 'M5 20V10M12 20V4M19 20v-7', gear: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2', prev: 'M15 5l-7 7 7 7', tag: 'M4 12V4h8l8 8-8 8zM8 8h.01', split: 'M12 20v-7M12 13L6 7M12 13l6-6M6 11V7h4M18 11V7h-4', back: 'M9 7L4 12l5 5M4 12h11a5 5 0 0 1 5 5', bin: 'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13', del: 'M9 6h11v12H9l-6-6zM12 10l4 4M16 10l-4 4' };
const CAT = { 'Shopping': ['#B79CFF', 'shop', 'Shopping'], 'Food & Groceries': ['#FF9F68', 'food', 'Food'], 'Car & Transport': ['#F5C45B', 'car', 'Car'], 'Bills & Utilities': ['#6FB6FF', 'bill', 'Bills'], 'Education': ['#7FE0E6', 'kids', 'Education'], 'Entertainment': ['#FF85B3', 'fun', 'Fun'], 'Gifts & Family': ['#FF9FB0', 'gift', 'Gifts'],
  'Healthcare': ['#FF8A8A', 'heart', 'Health'], 'Personal Care': ['#E6A3D8', 'care', 'Care'], 'Subscriptions': ['#A9B4FF', 'loop', 'Subs'], 'IQOS': ['#D7B98C', 'smoke', 'IQOS'], 'Travel': ['#7FD4B8', 'plane', 'Travel'], 'Car Loan': ['#F5C45B', 'car', 'Car loan'], 'Loans & IOUs': ['#C9C27A', 'hand', 'Loans'], 'My savings': ['#5EE6A8', 'save', 'Savings'], 'Uncategorized': ['#98989F', 'q', 'Not sorted'] };
const cat = c => CAT[c] || CAT.Uncategorized;
const ico = (g, s = 20, w = 1.7) => `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0"><path d="${G[g]}"/></svg>`;
const tile = (c, s = 36) => { const [col, g] = c === 'pay' ? ['#F5C45B', 'pay'] : c === 'gold' ? ['#F5C45B', 'coin'] : c === 'ingot' ? ['#F5C45B', 'ingot'] : cat(c); return `<span class="tile" style="width:${s}px;height:${s}px;border-radius:${Math.round(s * .32)}px;background:${col}1F;color:${col}">${ico(g, Math.round(s * .53))}</span>`; };
const RING = (() => { const a = (a0, a1, c, k) => { const p = d => [50 + 26.5 * Math.cos(d * Math.PI / 180), 50 + 26.5 * Math.sin(d * Math.PI / 180)].map(n => n.toFixed(2)).join(' '); return `<path class="${k}" pathLength="1" d="M${p(a0)}A26.5 26.5 0 0 1 ${p(a1)}" fill="none" stroke="${c}" stroke-width="15" stroke-linecap="round"/>`; };
  return s => `<svg role="img" aria-label="Spendoo logo" width="${s}" height="${s}" viewBox="0 0 100 100" style="display:block;margin:0 auto"><circle cx="50" cy="50" r="26.5" fill="none" stroke="#3A3A3C" stroke-width="15"/><g class="rg">${a(-72, 30, '#4C8DFF', 'r1')}${a(68, 122, '#FFC043', 'r2')}${a(160, 184, '#FF5F87', 'r3')}</g></svg>`; })();

// ---------------------------------------------------------------- state
const S = { tab: 'home', ci: -1, hide: true, me: store.get('me') || 'Amr', key: store.get('key'), data: null, at: 0, trail: [], lockOn: !!store.get('face'), lockMin: +(store.get('lockmin') || 1), locked: false, net: 'busy', why: '', q: '', find: false, filter: 'all', pending: 0 };
let cyc = [];

function build() {
  const mk = S.data.cycles, tx = S.data.tx; cyc = [];
  const first = tx.reduce((a, t) => t.d < a ? t.d : a, '9999');
  if (mk.length && first < mk[0].date) cyc.push({ start: first, end: mk[0].date, salary: 0 });
  mk.forEach((m, i) => { const end = mk[i + 1] ? mk[i + 1].date : null; if (end !== m.date) cyc.push({ start: m.date, end, salary: m.amount }); });
  if (!cyc.length) cyc.push({ start: today().slice(0, 8) + '01', end: null, salary: 0 });
  if (S.ci < 0 || S.ci >= cyc.length) S.ci = cyc.length - 1;
}
const isSaving = t => t.c === 'My savings';
const everyday = t => !t.f && !isSaving(t);
const toSort = t => t.c === 'Uncategorized' || (t.fx && !t.a);
function calc(i) {
  const c = cyc[i], live = !c.end, now = today(), last = c.end || nextMonth(c.start), days = Math.max(gap(c.start, last), 1);
  const all = S.data.tx.filter(t => t.d >= c.start && (!c.end || t.d < c.end)), ev = all.filter(everyday);
  const n = live ? Math.max(gap(c.start, now) + 1, 1) : days;
  const fixed = sum(all.filter(t => t.f)), spent = sum(ev), held = S.data.held[c.start] || 0, left = r2(c.salary - fixed - held - spent);
  const prev = i > 0 ? cyc[i - 1] : null, cut = prev && plus(prev.start, n);
  const pv = prev ? S.data.tx.filter(t => everyday(t) && t.d >= prev.start && t.d < prev.end && (!live || t.d < cut)) : [];
  return { c, live, days, n, all, ev, fixed, spent, held, left, per: Math.max(left, 0) / Math.max(days - n + 1, 1), today: sum(ev.filter(t => t.d === now)), prev, pv, last };
}
const byCat = l => { const o = {}; l.forEach(t => { o[t.c] = (o[t.c] || 0) + net(t); }); return o; };
const range = c => dm(c.start) + ' – ' + dm(plus(c.end || nextMonth(c.start), -1));
// ---- Insights: what counts, and what is "big"
const BIG = 5000, NEVER_BIG = ['Food & Groceries', 'Bills & Utilities']; // a large grocery run is normal living
const noName = t => t.ip && !t.f && toSort(t);
const autoBig = t => !t.r && t.a >= BIG && !NEVER_BIG.includes(t.c);
const isBig = t => { if (t.r) { const of = t.of && byId(t.of); return !!of && isBig(of); } return t.m === 'big' || t.m === 'year' || (t.m !== 'day' && autoBig(t)); };
const inCycle = i => S.data.tx.filter(t => t.d >= cyc[i].start && (!cyc[i].end || t.d < cyc[i].end));
const counted = i => inCycle(i).filter(t => everyday(t) && !noName(t));
const parts = i => { const l = counted(i); return { d: sum(l.filter(t => !isBig(t))), b: sum(l.filter(isBig)) }; };
const median = l => { const x = l.slice().sort((a, b) => a - b), m = x.length >> 1; return !x.length ? 0 : x.length % 2 ? x[m] : (x[m - 1] + x[m]) / 2; };
const cycName = i => MO[+cyc[i].start.slice(5, 7) - 1];
const isFull = i => { if (!cyc[i].salary) return false; const first = S.data.tx.reduce((a, t) => t.d < a ? t.d : a, '9999'); return gap(cyc[i].start, first) <= 5; }; // the app started mid-way through the very first cycle
const nextYear = s => { const y = +s.slice(0, 4) + 1, e = s.slice(4); return y + (e === '-02-29' ? '-02-28' : e); };
function yearly() { // the newest payment of each yearly bill sets the next date
  const o = {};
  S.data.tx.filter(t => t.m === 'year' && !t.r).forEach(t => {
    const l = S.data.tx.filter(x => !x.r && !x.f && x.n === t.n && x.a >= t.a * .5 && gap(t.d, x.d) >= 300).concat(t).sort((a, b) => a.d < b.d ? 1 : -1)[0];
    const due = nextYear(l.d); o[l.id] = { id: l.id, n: dirName(l), c: l.c, a: l.a, due, in: gap(today(), due) };
  });
  return Object.values(o).filter(x => x.in > -60).sort((a, b) => a.due < b.due ? -1 : 1);
}
const byId = id => S.data.tx.find(t => t.id === id);
// ---- shop logos: the list of shops lives in your Sheet, the pictures come from Google and are then kept on this phone
let logoFrom = null, logoList = []; const logoMemo = new Map(), noLogo = new Set();
function siteOf(name) {
  const L = (S.data && S.data.logos) || [];
  if (L !== logoFrom) { logoFrom = L; logoMemo.clear(); logoList = L.map(([k, w]) => [new RegExp('(^|[^\\p{L}\\p{N}])' + k.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\p{L}\\p{N}])', 'u'), w, k.length]).sort((a, b) => b[2] - a[2]); }
  const n = String(name || '').toLowerCase(); if (!logoMemo.has(n)) { const x = logoList.find(y => y[0].test(n)); logoMemo.set(n, x ? x[1] : ''); }
  return logoMemo.get(n);
}
const logoTile = (site, c, s = 36) => !site || noLogo.has(site) ? tile(c, s) : `<span class="tile logo" style="width:${s}px;height:${s}px;border-radius:${Math.round(s * .32)}px"><img src="https://www.google.com/s2/favicons?domain=${encodeURIComponent(site.replace('#', ''))}&amp;sz=128" alt="" decoding="async" referrerpolicy="no-referrer" data-w="${esc(site)}" data-c="${esc(c)}" data-s="${s}"></span>`;
const hasFace = t => !t.f && !(t.ip && toSort(t)), face = (t, s) => logoTile(hasFace(t) ? siteOf(t.n) : '', t.c, s);
function badLogo(i) { noLogo.add(i.dataset.w); const p = i.parentElement; if (p) p.outerHTML = tile(i.dataset.c, +i.dataset.s); if ($('sitesay')) $('sitesay').textContent = 'No logo found there. Try another address.'; }
document.addEventListener('error', e => { if (e.target.dataset && e.target.dataset.w) badLogo(e.target); }, true);
document.addEventListener('load', e => { const i = e.target; if (i.dataset && i.dataset.w && i.naturalWidth <= 16 && !i.dataset.w.endsWith('#')) badLogo(i); }, true); // Google's "no logo" globe is 16 wide
const dirName = t => t.ip && (t.n === 'InstaPay Transfer') ? 'InstaPay sent' : t.n;

// ---------------------------------------------------------------- talking to the Sheet
class Net extends Error { constructor(kind, msg) { super(msg); this.kind = kind; } }
async function api(body) {
  const read = body.action === 'data' || body.action === 'gold' || body.action === 'push', t0 = Date.now();
  if (!read) body = { ...body, rq: crypto.randomUUID ? crypto.randomUUID() : b64(rnd(18)) }; // lets the script spot a repeat, so asking again never saves twice
  for (let n = 1; ; n++) {
    try { return await ask(body); }
    catch (e) { if (n > 2 || e.kind !== 'server' || body.what === 'test' || document.hidden || Date.now() - t0 > 2e4) throw e; await new Promise(r => setTimeout(r, n * 400)); }
  }
}
async function ask(body) {
  if (!window.SPENDOO_API) throw new Net('server', 'the app is not connected to a Sheet yet');
  if (navigator.onLine === false) throw new Net('offline', 'no internet');
  const ac = new AbortController(), t = setTimeout(() => ac.abort(), 45000);
  let j;
  try {
    const r = await fetch(window.SPENDOO_API, { method: 'POST', body: JSON.stringify({ ...body, token: S.key }), signal: ac.signal, credentials: 'omit' }); // text/plain, so no CORS preflight
    j = JSON.parse(await r.text());
  } catch (e) { throw new Net(navigator.onLine === false ? 'offline' : 'server', 'Google didn’t answer'); }
  finally { clearTimeout(t); }
  if (j.lost || body.action === 'data' && j.ok && !j.same && !j.tx) throw new Net('server', 'Google didn’t answer'); // an empty reply
  if (!j.ok) throw new Net(j.error === 'unauthorized' ? 'key' : 'app', j.error || 'something went wrong');
  return j;
}
let loading = null;
// how: 'quiet' = the small check while the app is open, 'fresh' = read the Sheet itself
function load(how) {
  if (!S.key) return Promise.resolve();
  if (loading) return how === 'fresh' ? loading.then(() => load('fresh')) : loading;
  const quiet = how === 'quiet' && S.net === 'ok'; if (!quiet) { S.net = 'busy'; status(); }
  const mark = S.writes;
  return loading = api({ action: 'data', tag: S.data && !S.touched && S.data.tag || undefined, fresh: how === 'fresh' || undefined }).then(j => {
    S.miss = 0;
    if (S.pending || mark !== S.writes) { S.net = 'ok'; return; } // something changed meanwhile, the next load brings it
    if (j.same) { S.at = Date.now(); S.net = 'ok'; S.why = ''; store.set('at', String(S.at)); if (S.tab === 'settings' && !quiet) render(); return; }
    S.touched = false;
    const fresh = JSON.stringify(j) !== S.json; S.at = Date.now(); S.net = 'ok'; S.why = '';
    if (fresh) { S.json = JSON.stringify(j); const wasLast = S.ci === cyc.length - 1; S.data = j; if (wasLast) S.ci = -1; build(); store.set('data', S.json); }
    store.set('at', String(S.at));
    if (fresh || S.tab === 'settings') { if (!$('view').contains(document.activeElement) || document.activeElement.tagName !== 'INPUT') render(); }
  }).catch(e => { if (quiet && e.kind === 'server' && (S.miss = (S.miss || 0) + 1) < 3) return; S.net = e.kind === 'offline' ? 'off' : 'bad'; S.why = e.kind; if (!S.data) render(); if (S.tab === 'settings') render(); })
    .finally(() => { loading = null; status(); if (S.again) { S.again = false; load(); } });
}
S.writes = 0;
// Shows the change at once, saves it, and puts things back if saving fails.
async function save(body, change, done) {
  if (S.net === 'off' || navigator.onLine === false) { S.net = 'off'; status(); toast('You’re offline. Nothing was changed.', null, true); return null; }
  const before = JSON.stringify(S.data);
  S.pending++; S.writes++; S.touched = true;
  if (change) { change(); build(); }
  render(); status();
  try {
    const j = await api(body); S.pending--; S.writes++;
    if (done) toast(done[0], done[1]);
    if (loading) S.again = true; else if (!S.pending) load();
    return j;
  } catch (e) {
    S.pending--; S.writes++; S.data = JSON.parse(before); build(); render();
    if (e.kind !== 'app') { S.net = e.kind === 'offline' ? 'off' : 'bad'; S.why = e.kind; }
    status(); toast(e.kind === 'app' ? 'Not saved: ' + e.message : e.kind === 'key' ? 'Not saved: the key is wrong' : 'Not sure that saved. Checking…', null, true);
    if (e.kind === 'server') setTimeout(load, 1500);
    return null;
  }
}
function statusHtml(long) {
  const from = S.at ? clock(S.at) : '';
  if (S.pending) return '<span class="st busy"><i></i>Saving…</span>';
  if (S.net === 'busy') return '<span class="st busy"><i></i>Updating…</span>';
  if (S.net === 'off') return `<span class="st am"><i></i>Offline${from && !long ? ' · from ' + from : ''}</span>`;
  if (S.net === 'bad') return `<span class="st rd"><i></i>${S.why === 'key' ? 'Wrong key' : 'Can’t reach the Sheet'}</span>`;
  return `<span class="st ok${long ? ' gr' : ''}"><i></i>${long ? 'Connected' : 'Synced'}</span>`;
}
function status() { document.querySelectorAll('[data-st]').forEach(e => { e.innerHTML = statusHtml(e.dataset.st === 'long'); }); }

// ---------------------------------------------------------------- pieces
const head = (t, sub, btn = '') => `<div class="head">${S.trail.length ? `<button class="bk" data-a="goBack" aria-label="Back">${ico('prev', 24, 2.2)}</button>` : ''}<div class="g"><h1>${t}</h1><div class="sub">${sub}</div></div>${btn}</div>`;
const when = c => `<button data-a="cycles" aria-label="Choose a cycle">${range(c)} ⌄</button>`;
const stat = '<button data-a="status" data-st="short">' + '</button>';
function row(t, showDay) {
  const bits = [];
  if (showDay) bits.push(dm(t.d));
  if (t.f) bits.push(t.lk ? 'Linked to your InstaPay' : fixedOf(t) && fixedOf(t).how === 'instapay' ? 'Fixed · not linked yet' : 'Fixed');
  else { bits.push(t.t); if (t.ip && toSort(t)) bits.push('tap to name'); else if (toSort(t)) bits.push(t.fx && !t.a ? 'needs an amount' : 'needs a category'); else bits.push(esc(t.by)); }
  if (t.fx) bits.push(esc(t.fx.split(' @')[0]) + ' · estimate');
  const back = refundsOf(t.id);
  if (back) bits.push(back >= t.a - .01 ? 'Refunded' : 'Partly refunded');
  if (t.of) bits.push('refund');
  if (t.x) bits.push(esc(t.x));
  return `<div class="swp" data-id="${esc(t.id)}"><div class="acts" aria-hidden="true"><button tabindex="-1" data-a="swCat" data-id="${esc(t.id)}">${ico(t.ip && toSort(t) ? 'pay' : 'tag', 18)}${t.ip && toSort(t) ? 'Name' : 'Category'}</button><button tabindex="-1" data-a="swDel" data-id="${esc(t.id)}">${ico('bin', 18)}Delete</button></div><button class="tx${t.wait ? ' wait' : ''}" data-a="open" data-id="${esc(t.id)}">${t.ip && t.c === 'Uncategorized' ? tile('pay') : face(t)}<span class="in"><span class="g"><span class="n el" style="display:block">${bdi(dirName(t))}</span><span class="s el" style="display:block">${bits.join(' · ')}</span></span><span class="a${toSort(t) ? ' am' : t.r ? ' gr' : ''}">${t.r ? hid('+' + f2(t.a)) : m2(t.a)}</span></span></button></div>`;
}
const fixedOf = t => S.data.fixed.find(f => f.id === t.f);
const refundsOf = id => r2(S.data.tx.reduce((s, t) => t.of === id ? s + t.a : s, 0));
function pct(a, b) { if (!(b > 0)) return '<span class="pct mu">new</span>'; const p = Math.round((a - b) / b * 100); return p === 0 ? '<span class="pct mu">same</span>' : `<span class="pct ${p > 0 ? 'rd' : 'gr'}">${p > 0 ? '▲' : '▼'} ${Math.min(Math.abs(p), 999)}%</span>`; }

// ---------------------------------------------------------------- screens
const V = {
  home() {
    const k = calc(S.ci), c = k.c, w = n => c.salary > 0 ? Math.max(Math.min(n / c.salary * 100, 100), 0) : 0;
    const cats = Object.entries(byCat(k.ev)).filter(e => e[0] !== 'Uncategorized' && e[1] > .5).sort((a, b) => b[1] - a[1]), pv = byCat(k.pv), top = cats.length ? cats[0][1] : 1;
    const ip = k.all.filter(t => t.ip && toSort(t)), oth = k.all.filter(t => !t.ip && toSort(t));
    const seg = (n, col) => n > 0 ? `<i style="width:${w(n)}%;background:var(--${col})"></i>` : '';
    const lg = (l, col, n, a) => `<${a ? 'button data-a="held"' : 'div'}><span class="k"><i style="background:var(--${col})"></i>${l}</span><span class="v" style="display:block">${m0(n)}</span></${a ? 'button' : 'div'}>`;
    let h = head('Spendoo', when(c) + stat, `<button class="rb" data-a="hide" aria-label="${S.hide ? 'Show' : 'Hide'} amounts">${ico(S.hide ? 'eyeoff' : 'eye', 20)}</button>`);
    h += `<div class="hero"><div class="mu" style="font-weight:500">${k.live ? (k.left < 0 ? 'Over by' : 'Left to spend') : 'Left at the end'}</div><div class="big${k.left < 0 ? ' rd' : ''}" data-a="hide">${k.left < 0 && k.live ? hid(f0(k.left)) : m0(k.left)}</div><div class="s13 mu" style="margin-top:2px">of ${m0(c.salary)} salary</div>
      <div class="bar" role="img" aria-label="Fixed ${Math.round(w(k.fixed))}%, held ${Math.round(w(k.held))}%, spent ${Math.round(w(k.spent))}% of salary">${seg(k.fixed, 'fx')}${seg(k.held, 'hd')}${seg(k.spent, 'sp')}<i style="flex:1;background:var(--ln)"></i></div>
      <div class="lg">${lg('Fixed', 'fx', k.fixed)}${lg(k.live ? 'Held ›' : 'Held', 'hd', k.held, k.live)}${lg('Spent', 'sp', k.spent)}</div></div>`;
    h += k.live ? `<div class="mini-s"><span>Per day<b>${m0(k.per)}</b></span><span>Today<b class="${k.today > (k.left + k.today) / Math.max(k.days - k.n + 1, 1) ? 'rd' : ''}">${m0(k.today)}</b></span><span>Day<b>${k.n} of ${Math.max(k.days, k.n)}</b></span></div>`
      : `<div class="mini-s"><span>Per day<b>${m0(k.spent / k.days)}</b></span><span>Days<b>${k.days}</b></span><span>Items<b>${k.all.length}</b></span></div>`;
    if (k.live) h += checkCard();
    if (ip.length) h += `<button class="nag" data-a="nameNext"><span class="am">${ico('pay')}</span><span class="g">Name ${ip.length} InstaPay transfer${ip.length > 1 ? 's' : ''}</span><span>${m0(ip.reduce((s, t) => s + t.a, 0))}</span><span class="am">›</span></button>`;
    else if (oth.length) h += `<button class="nag" data-a="tosort"><span class="am">${ico('q')}</span><span class="g">Sort ${oth.length} payment${oth.length > 1 ? 's' : ''}</span><span class="am">›</span></button>`;
    const fl = k.all.filter(t => t.f).sort((x, y) => y.a - x.a);
    if (fl.length) h += `<div class="sec" style="margin-top:16px"><h2>Fixed payments</h2><span class="s13 b">${m0(k.fixed)}</span></div><div style="margin-top:2px">${fl.map(t => `<button class="fx" data-a="open" data-id="${esc(t.id)}">${tile(t.c, 32)}<span class="g el"><span class="n">${bdi(t.n)}</span><span class="s">${t.lk ? 'linked' : fixedOf(t) && fixedOf(t).how === 'instapay' && k.live ? 'not linked yet' : ''}</span></span><span class="b" style="font-size:15px">${t.r ? hid('+' + f0(t.a)) : m0(t.a)}</span></button>`).join('')}</div>`;
    h += `<div class="sec" style="margin-top:14px"><h2>Categories</h2><span class="s12 mu">${k.prev ? (k.live ? 'vs same days last cycle' : 'vs the cycle before') : ''}</span></div><div style="margin-top:4px">`;
    const show = S.allCats ? cats : cats.slice(0, 4);
    h += show.map(([n, a]) => `<button class="cat" data-a="cat" data-c="${esc(n)}">${tile(n, 34)}<span class="g"><span class="n el" style="display:block">${esc(n)}</span><span class="l" style="display:block;width:${Math.max(a / top * 100, 2)}%;background:${cat(n)[0]}"></span></span><span class="b" style="font-size:15px">${m0(a)}</span>${pct(a, pv[n])}</button>`).join('') || '<div class="empty">Nothing spent yet this cycle.</div>';
    if (cats.length > 4) h += `<div class="sec" style="margin-top:2px"><span></span><button data-a="allcats">${S.allCats ? 'Show less' : `${cats.length - 4} more`}</button></div>`;
    h += `</div><div class="sec" style="margin-top:12px"><h2>Latest</h2><button data-a="seeAll">See all ›</button></div><div>${k.all.filter(t => !t.f).sort(order).slice(0, 2).map(t => row(t)).join('')}</div>`;
    return h;
  },
  activity() {
    const k = calc(S.ci), n = k.all.filter(toSort).length;
    const chip = (id, l) => `<button class="chip${S.filter === id ? ' on' : ''}" data-a="filter" data-f="${esc(id)}" aria-pressed="${S.filter === id}">${l}</button>`;
    let h = head('Activity', when(k.c) + stat, `<button class="rb" data-a="hide" aria-label="${S.hide ? 'Show' : 'Hide'} amounts">${ico(S.hide ? 'eyeoff' : 'eye', 20)}</button>`);
    const q = S.find ? `<input id="q" type="search" placeholder="Search all cycles" value="${esc(S.q)}" autocomplete="off" style="margin-top:12px">` : '';
    const own = CAT[S.filter] ? chip(S.filter, esc(cat(S.filter)[2]) + ' ✕') : '';
    h += `<div class="frow"><button class="rb fb${S.find ? ' on' : ''}" data-a="find" aria-label="${S.find ? 'Close search' : 'Search'}">${ico(S.find ? 'x' : 'find', 17, 2)}</button><div class="chips">${own}${chip('all', 'All')}${chip('sort', 'To name' + (n ? ' · ' + n : ''))}${chip('fixed', 'Fixed')}${chip('fx', 'Foreign')}${chip('back', 'Money in')}</div></div>${q}<div id="list">${listHtml()}</div>`;
    return h;
  },
  insights() {
    const eye = `<button class="rb" data-a="hide" aria-label="${S.hide ? 'Show' : 'Hide'} amounts">${ico(S.hide ? 'eyeoff' : 'eye', 20)}</button>`, full = cyc.map((c, i) => i).filter(i => cyc[i].end && isFull(i));
    const on = S.goals ? 'l' : S.gold ? 'g' : S.year ? '1' : '', tabs = `<div class="top2" role="tablist">${[['', 'This cycle'], ['1', 'Year'], ['g', 'Gold'], ['l', 'Goals']].map(([y, n]) => `<button data-a="insTab" data-y="${y}" role="tab" aria-selected="${on === y}" class="${on === y ? 'on' : ''}">${n}</button>`).join('')}</div>`;
    if (S.goals) return head('Insights', '<span>What you’re saving for</span>', eye) + tabs + goalsHtml();
    if (S.gold) return head('Insights', '<span>What your gold is worth</span>', eye) + tabs + goldHtml();
    const key = '<span class="key"><span><i style="background:var(--gr)"></i>Day-to-day</span><span><i style="background:#B79CFF"></i>Big</span></span>';
    const secn = (t, r = '') => `<div class="sec"><h2>${t}</h2>${r}</div>`, note = s => `<span class="s12 mu">${s}</span>`;
    const line = (c, n, s, r, a = '', site = '') => `<${a ? 'button ' + a : 'div'} class="wh">${logoTile(site, c)}<span class="g"><span class="n el">${n}</span><span class="s el">${s}</span></span><span class="r">${r}</span></${a ? 'button' : 'div'}>`;
    const bars = (l, h, g) => { const v = l.map(x => [x.d, x.b].map(y => Math.max(y, 0))), mx = Math.max(...v.map(x => x[0] + x[1]), 1); return `<div class="bars" style="height:${h + 38}px;gap:${g}px">${l.map((x, i) => `<button data-a="cycleCard" data-i="${x.i}" aria-label="${x.n} cycle, see what was big"><span>${hid(kk(v[i][0] + v[i][1]).toUpperCase())}</span><i style="height:${v[i][1] / mx * h}px;background:#B79CFF;border-radius:6px 6px 2px 2px"></i><i style="height:${Math.max(v[i][0] / mx * h, 2)}px;background:var(--gr);border-radius:2px 2px 6px 6px"></i><span class="x">${x.n}</span></button>`).join('')}</div>`; };
    const bar = i => ({ ...parts(i), i, n: cyc[i].end ? cycName(i) : 'Now' });
    const places = l => { const o = {}; l.forEach(t => { const p = o[t.n] = o[t.n] || { a: 0, n: 0, c: t.c, f: hasFace(t) }; p.a += net(t); if (!t.r) p.n++; }); return Object.entries(o).filter(x => x[1].a > 0).sort((a, b) => b[1].a - a[1].a); };
    const more = (l, f, k) => l.length > 3 ? `<button data-a="insMore" data-k="${k}">${S.more === k ? 'Less' : 'See all ›'}</button>` : '';

    if (S.year) {
      const l = full.slice(-12);
      if (!l.length) return head('Insights', stat, eye) + tabs + '<div class="empty">Finish one full cycle and your year starts here.</div>';
      const P12 = l.map(bar), tot = P12.reduce((s, x) => s + x.d + x.b, 0), of = x => x.d + x.b, lo = P12.reduce((a, x) => of(x) < of(a) ? x : a), hi = P12.reduce((a, x) => of(x) > of(a) ? x : a);
      const my = i => cycName(i) + ' ' + cyc[i].start.slice(0, 4), ev = l.flatMap(i => counted(i)), cs = Object.entries(byCat(ev)).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]), pl = places(ev);
      const top = x => { const b = counted(x.i).filter(isBig).filter(t => !t.r).sort((a, c) => c.a - a.a); return b.length ? m0(b[0].a) + ' at ' + bdi(dirName(b[0])) : 'No big payments'; };
      return head('Insights', `<span>${my(l[0])} – ${my(l[l.length - 1])}</span>` + stat, eye) + tabs +
        `<div class="hero"><div class="s13 mu">Everyday spending, ${l.length} cycle${l.length > 1 ? 's' : ''}</div><div class="fin" style="font-size:36px">${m0(tot)}</div><div class="s13 mu" style="margin-top:3px">${m0(tot / l.length)} a cycle on average</div></div>` +
        secn('Day-to-day vs big', key) + bars(P12, 120, 4) +
        (l.length > 1 ? `<div class="duo">${[['Lowest', lo], ['Highest', hi]].map(([n, x]) => `<div><span class="s12 mu">${n} · ${x.n}</span><b>${m0(of(x))}</b><span class="s12 mu el">${top(x)}</span></div>`).join('')}</div>` : '') +
        secn('Where it went', more(cs, 0, 'c')) + cs.slice(0, S.more === 'c' ? 99 : 3).map(([c, a]) => line(c, esc(c), Math.round(a / tot * 100) + '% of the year', m0(a))).join('') +
        secn('Top places', more(pl, 0, 'p')) + pl.slice(0, S.more === 'p' ? 12 : 3).map(([n, p]) => line(p.c, bdi(n), p.n === 1 ? 'Once' : `${p.n} times · ${m0(p.a / p.n)} each`, m0(p.a), '', p.f ? siteOf(n) : '')).join('');
    }

    const k = calc(S.ci), me = parts(S.ci), past = full.filter(i => i < S.ci), six = past.slice(-6);
    let h = head('Insights', when(k.c) + stat, eye) + tabs;
    // the card: where this cycle is heading, or how it ended
    const over = n => n < 0 ? 'over' : 'left', near = n => { const r = Math.abs(n) >= 1000 ? Math.round(n / 1000) * 1000 : Math.round(n / 100) * 100; return m0(Math.abs(r)); }, two = (a, b, c = '') => `<div class="row sb two2"><span class="s13">${a}</span><b class="${c}">${b}</b></div>`;
    const usual = past.length >= 3 ? past.slice(-12).reduce((s, i) => s + parts(i).d, 0) / Math.min(past.length, 12) : 0, room = usual ? k.c.salary - k.fixed - usual : 0;
    const big = usual ? two('Big payments', `${m0(me.b)} <span class="mu" style="font-weight:500">of ${m0(Math.max(room, 0))}</span>`, me.b > Math.max(room, 0) ? 'rd' : '') : '';
    if (k.live && six.length >= 3) {
      const rest = six.map(i => counted(i).filter(t => !isBig(t) && gap(cyc[i].start, t.d) + 1 > k.n).reduce((s, t) => s + net(t), 0)), end = k.left - median(rest), best = k.left - Math.min(...rest), worst = k.left - Math.max(...rest), early = k.n <= 7;
      const say = `${near(end)} ${over(end)}`, span = `Could be ${near(best)} ${over(best)}${over(best) === over(worst) ? ' to ' : ' or '}${near(worst)} ${over(worst)}, going by your last ${six.length} cycles. No new big payments counted.`;
      h += `<div class="card"><div class="s13 mu">${early ? 'To stay within budget' : 'Where you’ll finish'}</div><div class="fin ${early ? k.left > 0 ? 'gr' : 'rd' : end < 0 ? 'rd' : 'gr'}">${early ? m0(k.per) + ' a day' : 'About ' + say}</div><div class="s13 mu" style="margin-top:5px;line-height:1.45">${early ? `At your usual pace you’d finish about ${say}. It’s early, so this is a rough guess.` : span}</div><div class="rule"></div>${early ? '' : two('To stay within budget', m0(k.per) + ' a day')}${two('You usually spend', m0(Math.max(median(rest), 0) / Math.max(k.days - k.n + 1, 1)) + ' a day')}${big}</div>`;
    } else h += `<div class="card"><div class="s13 mu">${k.live ? 'Left so far' : 'How it ended'}</div><div class="fin ${k.left < 0 ? 'rd' : 'gr'}">${m0(Math.abs(k.left))} ${over(k.left)}</div><div class="rule"></div>${two('Day-to-day', m0(me.d))}${big || two('Big payments', m0(me.b))}</div>`;
    const un = k.ev.filter(noName).length;
    if (un) h += `<button class="hint" data-a="tosort">${un} unnamed InstaPay${un > 1 ? 's' : ''} not counted here. Name ${un > 1 ? 'them' : 'it'} ›</button>`;
    h += secn('Day-to-day vs big', key) + bars(past.slice(-5).concat(S.ci).map(bar), 92, 8);
    // what changed: the first week is too short to compare, so it shows the cycle before
    const ci = k.live && k.n <= 7 && past.length ? past[past.length - 1] : S.ci, days = cyc[ci].end ? 999 : k.n, base = full.filter(i => i < ci).slice(-6);
    if (base.length >= 3) {
      const day = i => byCat(counted(i).filter(t => !isBig(t) && gap(cyc[i].start, t.d) < days)), now = day(ci), was = base.map(day), all = [...new Set(Object.keys(now).concat(...was.map(Object.keys)))];
      const ch = all.map(c => { const u = median(was.map(x => x[c] || 0)); return { c, u, d: (now[c] || 0) - u }; }).filter(x => Math.abs(x.d) >= 300 && x.c !== 'Uncategorized').sort((a, b) => Math.abs(b.d) - Math.abs(a.d)).slice(0, 3);
      h += secn('What changed', note(cyc[ci].end ? cycName(ci) + ' cycle vs your usual' : 'Day ' + k.n + ' vs your usual')) + (ch.map(x => line(x.c, esc(x.c), x.u >= 50 ? 'Usually ' + m0(x.u) : 'Usually nothing', `<span class="${x.d > 0 ? 'rd' : 'gr'}">${m0(Math.abs(x.d))} ${x.d > 0 ? 'more' : 'less'}</span>`, `data-a="insCat" data-i="${ci}" data-c="${esc(x.c)}"`)).join('') || '<div class="s13 mu" style="padding:8px 0">Nothing unusual, everything is close to normal.</div>');
    }
    if (k.live) {
      const y = yearly();
      h += secn('Coming up', y.length ? note('Put aside ' + m0(y.reduce((s, x) => s + x.a, 0) / 12) + ' a cycle') : '') + (y.map(x => line(x.c, bdi(x.n), x.in <= 45 ? `<span class="am">${x.in < 0 ? 'Was due ' + dm(x.due) : x.in === 0 ? 'Due today' : 'In ' + x.in + ' day' + (x.in > 1 ? 's' : '')}</span>` : `${dm(x.due)} ${x.due.slice(0, 4)}`, m0(x.a), `data-a="open" data-id="${esc(x.id)}"`)).join('') || '<div class="s13 mu" style="padding:6px 0;line-height:1.45">Car insurance, school fees? Open the payment, tap <b>Counts as</b> until it says “Big, every year”, and it shows up here before it’s due.</div>');
    }
    const who = {}; k.ev.forEach(t => { who[t.by] = (who[t.by] || 0) + net(t); });
    const wl = Object.entries(who).filter(x => x[1] > .5).sort((a, b) => b[1] - a[1]), wt = wl.reduce((s, x) => s + x[1], 0), wc = { Amr: '#6FB6FF', Mai: '#FF85B3' };
    if (wl.length > 1) h += secn('Who spent') + `<div class="bar" style="height:8px;margin:10px 0">${wl.map(x => `<i style="width:${x[1] / wt * 100}%;background:${wc[x[0]] || '#98989F'}"></i>`).join('')}</div><div class="row sb b" style="flex-wrap:wrap;gap:8px">${wl.map(x => `<span>${esc(x[0])} ${m0(x[1])} · ${Math.round(x[1] / wt * 100)}%</span>`).join('')}</div>`;
    return h;
  },
  settings() {
    const D = S.data, sms = D.tx.filter(t => t.t && !t.f && (t.ip || t.sms)).sort(order)[0];
    const sr = (n, s, r, a, extra = '') => `<${a ? `button data-a="${a}" ${extra}` : 'div'} class="sr"><span class="g"><span class="n el" style="display:block">${n}</span><span class="s el" style="display:block">${s}</span></span><span class="r">${r}</span>${a ? '<span class="ch" style="margin:0">›</span>' : ''}</${a ? 'button' : 'div'}>`;
    let h = head('Settings', 'Also saved in your Google Sheet');
    h += `<div class="sec"><h2>Google Sheet</h2><button class="gr" data-a="sync">Sync now</button></div><div class="grp">${sr('Connection', S.at ? 'Last synced ' + (Date.now() - S.at < 60000 ? 'just now' : (iso(S.at + 72e5) === today() ? 'today ' : dm(iso(S.at)) + ' ') + clock(S.at)) : 'Not synced yet', `<span data-st="long" class="s13"></span>`)}${sr('Last bank message', sms ? bdi(dirName(sms)) + ' ' + m2(sms.a) : 'None yet', sms ? `<span class="mu" style="font-size:13px;font-weight:400">${sms.d === today() ? 'Today' : dm(sms.d)} ${sms.t}</span>` : '')}</div>`;
    if (S.net === 'bad' || S.net === 'off') h += `<div class="warn"><div class="b">${S.net === 'off' ? 'No internet' : S.why === 'key' ? 'The key is wrong' : 'Google didn’t answer'}</div><div class="s13 mu" style="margin-top:3px">${S.net === 'off' ? 'You’re seeing your last numbers. Changes are paused until you’re back.' : S.why === 'key' ? 'Type it again and it will reconnect.' : 'You’re seeing your last numbers. Try again in a moment.'}</div><button class="cta alt" data-a="${S.why === 'key' ? 'key' : 'sync'}">${S.why === 'key' ? 'Check the key' : 'Try again'}</button></div>`;
    h += `<div class="sec"><h2>Fixed payments</h2><button class="gr" data-a="fixed">+ Add</button></div><div class="grp">${D.fixed.map(f => `<button class="sr" data-a="fixed" data-id="${esc(f.id)}">${tile(f.category, 34)}<span class="g"><span class="n el" style="display:block">${bdi(f.name)}</span><span class="s" style="display:block">${f.how === 'instapay' ? 'You link the InstaPay yourself' : 'Bank account · no message expected'}</span></span><span class="r">${m0(f.amount)}</span><span class="ch" style="margin:0">›</span></button>`).join('') || '<div class="empty" style="padding:20px">None yet</div>'}</div><div class="s12 mu" style="padding:8px 4px 0">Added by themselves when a new salary arrives.</div>`;
    h += `<div class="sec"><h2>Money</h2></div><div class="grp">${sr('Foreign bank fee', 'Added to USD, AED and SAR charges', D.fee + '%', 'fee')}${sr('Category rules', 'Which place goes where', D.rules.length, 'rules')}${sr('Start a new cycle', 'If the salary message didn’t arrive', '', 'salary')}</div>`;
    h += `<div class="sec"><h2>Face ID</h2></div><div class="grp"><button class="sr" data-a="face" role="switch" aria-checked="${S.lockOn}"><span class="g"><span class="n" style="display:block">Lock Spendoo</span><span class="s" style="display:block">Asks for Face ID to open the app</span></span><span class="sw${S.lockOn ? ' on' : ''}"></span></button>${S.lockOn ? sr('Lock after', 'Counted from when you leave the app', { 0: 'Immediately', 1: '1 minute', 5: '5 minutes' }[S.lockMin], 'lockmin') : ''}</div>`;
    h += `<div class="sec"><h2>Notifications</h2></div><div class="grp"><button class="sr" data-a="push" role="switch" aria-checked="${!!S.push}"><span class="g"><span class="n" style="display:block">From Spendoo</span><span class="s" style="display:block">Salary, InstaPays, payments and refunds</span></span><span class="sw${S.push ? ' on' : ''}"></span></button>${S.push ? sr('Send a test', 'Arrives in about 10 seconds. Lock your phone', '', 'pushTest') : ''}</div>`;
    h += `<div class="sec"><h2>This phone</h2></div><div class="grp">${sr('Your name', 'Shown on what you add', esc(S.me), 'me')}${sr('Secret key', 'Saved on this phone only', '', 'key')}</div>`;
    return h;
  }
};
const kk = n => n >= 950 ? Math.round(n / 1000) + 'k' : String(Math.round(Math.max(n, 0)));
const order = (a, b) => a.d !== b.d ? (a.d < b.d ? 1 : -1) : a.t !== b.t ? (a.t < b.t ? 1 : -1) : 0;
function listHtml() {
  const q = S.q.trim().toLowerCase(), k = calc(S.ci);
  let l = q ? S.data.tx.filter(t => (dirName(t) + ' ' + t.c + ' ' + (t.x || '') + ' ' + (t.raw || '') + ' ' + t.a + ' ' + f2(t.a)).toLowerCase().includes(q)) : k.all;
  const F = { sort: toSort, fixed: t => t.f, fx: t => t.fx, back: t => t.r };
  if (F[S.filter]) l = l.filter(F[S.filter]); else if (CAT[S.filter]) l = l.filter(t => t.c === S.filter && !t.f);
  l = l.slice().sort(order).slice(0, 250);
  if (!l.length) return `<div class="empty">${q ? 'Nothing found.' : S.filter === 'sort' ? 'All done, nothing to name.' : 'Nothing here.'}</div>`;
  const g = []; const now = today(), yes = plus(now, -1);
  l.forEach(t => { const key = t.d + (t.f ? 'f' : ''); let x = g.find(y => y.key === key); if (!x) g.push(x = { key, d: t.d, f: t.f, l: [] }); x.l.push(t); });
  const yr = now.slice(0, 4);
  return g.map(x => `<div class="day"><span>${x.d === now ? 'Today' : x.d === yes ? 'Yesterday' : dm(x.d) + (x.d.slice(0, 4) !== yr ? ' ' + x.d.slice(0, 4) : '')}${x.f ? ' · fixed' : ''}</span><span>${m0(sum(x.l))}</span></div><div>${x.l.map(t => row(t)).join('')}</div>`).join('');
}
// ---- gold: pieces from the Gold Inventory sheet, priced at what a shop pays
let goldBusy = null;
function loadGold(fresh, price) {
  if (!S.key) return Promise.resolve();
  if (goldBusy && price === undefined) return goldBusy;
  const p = api({ action: 'gold', ...(fresh ? { fresh: 1 } : {}), ...(price ? { price } : {}) }).then(j => { S.goldAt = Date.now(); S.goldWhy = ''; S.goldData = j; store.set('gold', JSON.stringify(j)); return true; })
    .catch(e => { S.goldAt = Date.now() - 12 * 60000; S.goldWhy = e.kind === 'offline' ? 'You’re offline.' : 'Couldn’t get a new price.'; return false; }) // a failure tries again in 3 minutes
    .then(ok => { if (goldBusy === p) goldBusy = null; if (S.tab === 'insights' && S.gold && !S.locked) render(); return ok; });
  return goldBusy = p;
}
const goldTick = () => { if (S.key && (!S.goldAt || Date.now() - S.goldAt >= 15 * 60000)) loadGold(); };
const k24 = p => p.k24 || r2(p.k21 * 24 / 21), worth = (x, p) => x.g * (x.k === 24 ? k24(p) : p.k21);
function goldHtml() {
  const D = S.goldData;
  if (!D) return `<div class="empty">${S.goldWhy ? S.goldWhy + ' Pull down to try again.' : 'Getting the gold price…'}</div>`;
  if (!D.pieces.length) return `<div class="empty">${D.why ? 'Spendoo ' + esc(D.why) + '.' : 'No pieces in your Gold Inventory sheet yet.'}</div>`;
  const P0 = D.price, k = P0 || { k21: 0 }, tot = l => l.reduce((s, x) => s + worth(x, k), 0), paid = l => l.reduce((s, x) => s + x.p, 0), T = D.pieces, v = tot(T), c = paid(T), g = v - c;
  const gain = (n, base) => `<span class="${n < 0 ? 'rd' : 'gr'}">${hid((n < 0 ? '−' : '+') + f0(n) + (base > 0 ? ' · ' + Math.abs(n / base * 100).toFixed(0) + '%' : ''))}</span>`;
  const day = s => (s.slice(0, 10) === today() ? 'today' : dm(s.slice(0, 10))) + s.slice(10), got = P0 ? iso(P0.at + 72e5) + ' ' + clock(P0.at) : '', num = n => n % 1 ? f2(n) : f0(n);
  const src = !P0 ? 'No price yet' : P0.from === 'You' ? 'Typed by you, ' + day(got) : esc(P0.from) + ' · updated ' + day(P0.site || got), oth = P0 && P0.other && P0.other[0];
  const warn = P0 && (P0.old || S.goldWhy) ? (S.goldWhy || 'Couldn’t reach the price sites.') + ' This is the last price.' : '';
  let h = P0 ? `<div class="card"><div class="s13 mu">If you sold it all now</div><div class="fin" style="font-size:36px">${m0(v)}</div><div class="s13 b" style="margin-top:3px">${gain(g, c)}</div><div class="rule"></div><div class="row sb two2"><span class="s13">You paid</span><b>${m0(c)}</b></div>` : '<div class="card">';
  h += [[21, k.k21], [24, P0 ? k24(P0) : 0]].map(([n, v]) => `<button class="gpr" data-a="goldPrice" data-k="${n}"><span class="g s13" style="font-weight:400">${n}k, per gram</span><b>${P0 ? num(v) : 'Type it'}</b><span class="ch">›</span></button>`).join('') + `<div class="s12 mu" style="line-height:1.5;margin-top:4px">${src}${oth ? `<br>${esc(oth.from)} says ${num(oth.k21)} and ${num(oth.k24)}${oth.site ? ' · ' + day(oth.site) : ''}` : ''}</div>${warn ? `<div class="s12 am" style="margin-top:4px">${warn}</div>` : ''}</div>`;
  if (!P0) return h;
  const pts = D.days.map(([d, x]) => [d, T.filter(y => y.d <= d).reduce((s, y) => s + worth(y, { k21: x }), 0)]);
  if (pts.length > 1) {
    const lo = Math.min(...pts.map(x => x[1])), hi = Math.max(...pts.map(x => x[1])), sp = Math.max(hi - lo, hi * .01), t0 = utc(pts[0][0]), t1 = utc(pts[pts.length - 1][0]) || 1, x = p => (6 + (utc(p[0]) - t0) / Math.max(t1 - t0, 1) * 388).toFixed(1), y = p => (90 - (p[1] - lo) / sp * 76).toFixed(1), z = pts[pts.length - 1], df = z[1] - pts[0][1];
    h += `<div class="sec"><h2>Value over time</h2><span class="s12">${gain(df, 0)}</span></div><svg viewBox="0 0 400 100" width="100%" style="display:block;margin-top:8px" role="img" aria-label="Value of your gold over time"><path d="M${pts.map(p => x(p) + ' ' + y(p)).join('L')}" fill="none" stroke="#F5C45B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${x(z)}" cy="${y(z)}" r="4.5" fill="#F5C45B"/></svg><div class="row sb s12 mu"><span>${dm(pts[0][0])}</span><span>${dm(z[0])}</span></div>`;
  }
  const gr = {}; T.forEach(x => (gr[x.t] = gr[x.t] || []).push(x));
  const grams = l => +l.reduce((s, x) => s + x.g, 0).toFixed(2);
  const list = Object.entries(gr).sort((a, b) => tot(b[1]) - tot(a[1])), top = Math.max(tot(list[0][1]), 1), up = (w, p) => { const n = p > 0 ? Math.round((w - p) / p * 100) : 0; return `<span class="pct ${n < 0 ? 'rd' : 'gr'}">${hid((n < 0 ? '−' : '+') + Math.abs(n) + '%')}</span>`; };
  h += `<div class="sec"><h2>Your gold</h2><span class="s12 mu">vs what you paid</span></div><div style="margin-top:4px">` + list.map(([t, l]) => {
    const open = S.more === t, w = tot(l), p = paid(l);
    return `<button class="cat" data-a="insMore" data-k="${esc(t)}" aria-expanded="${open}">${tile(l[0].k === 24 ? 'ingot' : 'gold', 34)}<span class="g"><span class="n el" style="display:block">${esc(t)}<span class="mu" style="font-weight:400"> × ${l.length}</span></span><span class="l" style="display:block;width:${Math.max(w / top * 100, 2)}%;background:#F5C45B"></span></span><span class="b" style="font-size:15px">${m0(w)}</span>${up(w, p)}</button>` +
      (open ? `<table class="gt"><thead><tr><th>Piece</th><th>Bought</th><th>Paid</th><th>Now</th><th>Profit</th></tr></thead><tbody>${l.slice().sort((a, b) => a.d < b.d ? 1 : -1).map(x => `<tr><td>${bdi(x.n || t)}</td><td>${dm(x.d)} ${x.d.slice(0, 4)}</td><td class="pd">${m0(x.p)}</td><td>${m0(worth(x, k))}</td><td>${up(worth(x, k), x.p)}</td></tr>`).join('')}</tbody><tfoot><tr><td>Total</td><td>${grams(l)} g</td><td class="pd">${m0(p)}</td><td>${m0(w)}</td><td>${up(w, p)}</td></tr></tfoot></table>` : '');
  }).join('') + `</div><div class="s12 mu" style="padding-top:8px">${T.length} pieces · ${grams(T)} g</div>`;
  if (T.some(x => !x.g)) h += '<div class="s12 am" style="padding-top:8px">Some pieces have no weight, so they count as 0. Check their type in the sheet.</div>';
  return h + '<div class="s12 mu" style="padding:12px 0;line-height:1.5">An estimate: a shop may take off a little more. To add a piece, add a row in your Gold Inventory sheet.</div>';
}
function goldPrice(n) {
  const P0 = S.goldData && S.goldData.price;
  open({ k: 'amount', a: amt(P0 ? n === 24 ? k24(P0) : P0.k21 : 0), c: 'gold', title: n + 'k, per gram', sub: 'What a shop pays you', hint: 'Used until the next price arrives', done: 'Use this price', on(v) { if (!(v >= 500 && v <= 100000)) return toast('Enter the price of one gram', null, true); close(); loadGold(false, n === 24 ? v * 21 / 24 : v).then(ok => toast(ok ? 'Price saved' : 'Not saved. ' + S.goldWhy, null, !ok)); } });
}
// The planning sums. This block is the same in the app and in Spendoo.gs (test.js checks that).
// goals: {id, amount, kind: must|want, month: 'yyyy-mm' or '', per, paid, pot}   rows: one per cycle plan or extra money
// base: month of the first salary that can still help   soft: a cycle whose unanswered plan is taken as saved
function goalPlan(goals, rows, base, soft) {
  const r2 = function (n) { return Math.round((n + Number.EPSILON) * 100) / 100; }, up = function (n) { return Math.ceil(r2(n) / 10) * 10; };
  const months = function (m) { return (Number(m.slice(0, 4)) - Number(base.slice(0, 4))) * 12 + Number(m.slice(5, 7)) - Number(base.slice(5, 7)); };
  let m = 0; const w = {}, have = {}, need = {}, left = {}, short = {}, want = {};
  rows.forEach(function (r) {
    const u = r.used || {}, g = r.got || (r.plan && r.cycle === soft ? { m: (r.plan.m || 0) - (u.m || 0), w: Object.keys(r.plan.w || {}).reduce(function (o, k) { o[k] = r.plan.w[k] - ((u.w || {})[k] || 0); return o; }, {}) } : null);
    if (!g) return;
    m += g.m || 0; Object.keys(g.w || {}).forEach(function (k) { w[k] = (w[k] || 0) + g.w[k]; });
  });
  goals.forEach(function (g) { if (g.paid) { if (g.kind === 'must') m -= g.pot || 0; else w[g.id] = (w[g.id] || 0) - (g.pot || 0); } });
  const live = goals.filter(function (g) { return !g.paid; }), byDue = function (a, b) { return (a.month || '9999') < (b.month || '9999') ? -1 : (a.month || '9999') > (b.month || '9999') ? 1 : 0; };
  const must = live.filter(function (g) { return g.kind === 'must'; }).sort(byDue), wish = live.filter(function (g) { return g.kind !== 'must'; }).sort(byDue);
  Object.keys(w).forEach(function (k) { if (!wish.some(function (g) { return g.id === k; })) { m += w[k]; delete w[k]; } }); // money of a goal that's gone goes back to the pot
  const pot = r2(Object.keys(w).reduce(function (s, k) { return s + w[k]; }, m));
  must.forEach(function (g) { const x = Math.max(Math.min(m, g.amount), 0); have[g.id] = r2(x); m -= x; });
  wish.forEach(function (g) { const x = Math.min(w[g.id] || 0, g.amount); m += (w[g.id] || 0) - x; have[g.id] = x; });
  wish.forEach(function (g) { const x = Math.max(Math.min(m, g.amount - have[g.id]), 0); have[g.id] = r2(have[g.id] + x); m -= x; });
  live.forEach(function (g) { need[g.id] = r2(Math.max(g.amount - have[g.id], 0)); if (g.month) { left[g.id] = Math.max(months(g.month), 0); if (left[g.id] < 1 && need[g.id] > 0) short[g.id] = need[g.id]; } });
  let sum = 0, rate = 0;
  must.forEach(function (g) { if (g.month && left[g.id] > 0) { sum += need[g.id]; rate = Math.max(rate, sum / left[g.id]); } });
  rate = r2(Math.min(up(rate), sum));
  let each = rate;
  wish.forEach(function (g) { const x = g.per ? Math.min(g.per, need[g.id]) : g.month && left[g.id] > 0 ? Math.min(up(need[g.id] / left[g.id]), need[g.id]) : 0; if (x > 0) { want[g.id] = r2(x); each += x; } });
  return { pot: pot, have: have, need: need, left: left, short: short, must: rate, want: want, each: r2(each), spare: r2(Math.max(m, 0)) };
}
// What was really saved: must-pays first, then the wants in proportion. Anything extra goes to the must-pays.
function goalShare(saved, plan) {
  const r2 = function (n) { return Math.round((n + Number.EPSILON) * 100) / 100; }, w = plan.w || {}, k = Object.keys(w), all = k.reduce(function (s, x) { return s + w[x]; }, 0);
  const m = Math.min(saved, plan.m || 0), rest = r2(saved - m), got = { m: m, w: {} };
  if (rest >= all) { k.forEach(function (x) { got.w[x] = w[x]; }); got.m = r2(m + rest - all); return got; }
  let give = rest; k.forEach(function (x, i) { const y = i === k.length - 1 ? r2(give) : r2(rest * w[x] / all); got.w[x] = y; give -= y; });
  return got;
}
// end of the planning sums

// ---- goals
const goalsOf = () => S.data.goals || [], savedOf = () => S.data.saved || [], ymOf = d => d.slice(0, 7), addYm = (m, n) => { const x = (+m.slice(0, 4)) * 12 + (+m.slice(5, 7)) - 1 + n; return Math.floor(x / 12) + '-' + p2(x % 12 + 1); };
const myName = m => MO[+m.slice(5, 7) - 1] + ' ' + m.slice(0, 4), many = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`, FULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const nextPay = () => ymOf(nextMonth(cyc[cyc.length - 1].start));
const openPlan = () => savedOf().filter(r => r.type === 'plan' && r.saved === null); // cycles not checked yet
const planLeft = r => { const t = x => x ? (x.m || 0) + Object.values(x.w || {}).reduce((a, b) => a + b, 0) : 0; return r2(t(r.plan) - t(r.used)); };
const goalNow = goals => { const o = openPlan(), l = o[o.length - 1]; return goalPlan(goals || goalsOf(), savedOf(), nextPay(), l && l.cycle === cyc[cyc.length - 1].start ? l.cycle : ''); };
const goalPot = () => goalPlan(goalsOf(), savedOf(), nextPay(), '').pot;
function canSpare() { // a normal salary, minus fixed payments, minus usual day-to-day
  const full = cyc.map((c, i) => i).filter(i => cyc[i].end && isFull(i)).slice(-12); if (full.length < 3) return null;
  return median(cyc.slice(-6).map(c => c.salary)) - S.data.fixed.filter(f => f.active !== false).reduce((a, f) => a + f.amount, 0) - full.reduce((a, i) => a + parts(i).d, 0) / full.length;
}
function dueCheck() { // the last 3 days of a cycle, and after it until you answer
  return openPlan().map(r => ({ r, i: cyc.findIndex(c => c.start === r.cycle) })).filter(x => x.i >= 0 && planLeft(x.r) > 0).find(x => cyc[x.i].end || gap(today(), nextMonth(cyc[x.i].start)) <= 3);
}
const checkCard = () => { const d = dueCheck(); return d ? `<button class="nag" data-a="goalCheck"><span class="am">${ico('save')}</span><span class="g">Did you save ${m0(planLeft(d.r))}${cyc[d.i].end ? ' in the ' + cycName(d.i) + ' cycle' : ''}?</span><span class="am">›</span></button>` : ''; };
function goalsHtml() {
  const L = goalsOf(), live = L.filter(g => !g.paid), x = goalNow(), pot = goalPot(), can = canSpare(), over = can === null ? 0 : x.each - Math.max(can, 0), o = openPlan(), cur = o.find(r => r.cycle === cyc[cyc.length - 1].start);
  const two = (a, b, c = '', act = '') => `<${act ? `button data-a="${act}"` : 'div'} class="row sb two2${act ? ' two3' : ''}"><span class="s13" style="font-weight:400">${a}</span><b class="${c}">${b}${act ? '<span class="ch">›</span>' : ''}</b></${act ? 'button' : 'div'}>`;
  const noMonth = live.filter(g => !g.month && !g.per && x.need[g.id] > 0), wants = Object.values(x.want).reduce((a, b) => a + b, 0);
  let h = checkCard() + `<div class="card"><div class="s13 mu">Set aside from the next salary</div>${x.each > 0 ? `<div class="fin" style="font-size:36px">${m0(x.each)}</div>` : `<div class="fin" style="font-size:28px">${live.length ? noMonth.length ? 'Add months to see' : Object.keys(x.short).length ? 'No salary left' : 'All covered' : 'Add your first goal'}</div>`}${noMonth.length ? `<div class="s13 mu" style="margin-top:4px">${many(noMonth.length, 'goal')} with no month, ${m0(noMonth.reduce((a, g) => a + x.need[g.id], 0))}${x.each > 0 ? ', not counted yet' : ' in total'}</div>` : ''}<div class="rule"></div>${x.each > 0 && x.must > 0 && wants > 0 ? two('Must pay', m0(x.must)) + two('Want', m0(wants)) : ''}${cur && planLeft(cur) > 0 ? two('Held this cycle', m0(planLeft(cur))) : ''}${two('Saved so far', m0(pot), '', 'goalPot')}${can === null ? '' : two('You can usually spare', m0(Math.max(can, 0)))}`;
  if (over > 0 && x.each > 0) { const w = live.filter(g => x.want[g.id]).sort((a, b) => x.want[b.id] - x.want[a.id])[0]; h += `<div class="s13 rd" style="margin-top:11px;line-height:1.45;font-weight:500">${m0(over)} more than you can usually spare. Spend about ${m0(Math.ceil(over / 30 / 10) * 10)} less a day${w ? `, or give ${bdi(w.name)} more time` : ''}.</div>`; }
  h += '</div>';
  const line = g => {
    const have = x.have[g.id] || 0, need = x.need[g.id], n = x.left[g.id], sal = g.per && need > 0 ? Math.ceil(need / g.per) : 0;
    const right = need <= 0 ? '<span class="gr">Ready</span>' : g.per ? `<span class="mu">${myName(addYm(nextPay(), sal - 1))}</span>` : g.month ? `<span class="mu">${myName(g.month)}</span>` : '<span class="gr">Add month</span>';
    const sub = x.short[g.id] ? `<span class="rd">${m0(x.short[g.id])} short, no salary left</span>` : (have > 0 && need > 0 ? m0(have) + ' saved · ' : '') + (need <= 0 ? 'Fully saved' : g.per ? m0(g.per) + ' a salary' : g.month ? many(n, 'salary').replace('salarys', 'salaries') + ' to go' : 'No month yet');
    return `<button class="cat gl" data-a="goal" data-id="${esc(g.id)}">${tile(g.category, 34)}<span class="g"><span class="n el" style="display:block">${bdi(g.name)}</span><span class="s el">${sub}</span>${have > 0 ? `<span class="l" style="display:block;margin-top:4px;width:${Math.max(have / g.amount * 100, 2)}%;background:var(--gr)"></span>` : ''}</span><span style="text-align:right"><b style="display:block;font-size:15px">${m0(g.amount)}</b><span class="s12 b">${right}</span></span></button>`;
  };
  const by = (a, b) => (a.month || '9') < (b.month || '9') ? -1 : (a.month || '9') > (b.month || '9') ? 1 : 0, sec = (k, t, e) => `<div class="sec"><h2>${t}</h2><button class="gr" data-a="goalNew" data-k="${k}">+ Add</button></div><div>${live.filter(g => g.kind === k).sort(by).map(line).join('') || `<div class="s13 mu" style="padding:6px 0;line-height:1.45">${e}</div>`}</div>`;
  h += sec('must', 'Must pay', 'School, insurance, car service. Anything with a date you can’t miss.') + sec('want', 'Want', 'A trip, a new car, anything you like. When you save less than planned, these wait first.');
  const hist = savedOf().filter(r => r.type === 'plan').reverse(), all = S.more === 'h';
  if (hist.length) h += `<div class="sec"><h2>Planned vs saved</h2>${hist.length > 3 ? `<button data-a="insMore" data-k="h">${all ? 'Less' : 'See all ›'}</button>` : ''}</div>` + hist.slice(0, all ? 99 : 3).map(r => { const i = cyc.findIndex(c => c.start === r.cycle), t = planLeft(r), d = r.saved === null ? 0 : r.saved - t; return `<button class="wh" data-a="goalCheck" data-c="${r.cycle}"${i < 0 || t <= 0 ? ' disabled' : ''}><span class="g"><span class="n">${MO[+r.cycle.slice(5, 7) - 1]} cycle</span><span class="s">Planned ${m0(t)}</span></span><span class="r" style="text-align:right">${r.saved === null ? `<span class="${i >= 0 && !cyc[i].end ? 'mu' : 'am'}">${i >= 0 && !cyc[i].end ? 'In Held' : 'Not checked'}</span>` : m0(r.saved) + `<span class="s ${d < -0.5 ? 'rd' : 'gr'}">${Math.abs(d) < 0.5 ? 'As planned' : m0(Math.abs(d)) + (d < 0 ? ' less' : ' more')}</span>`}</span></button>`; }).join('');
  const paid = L.filter(g => g.paid);
  if (paid.length) h += '<div class="sec"><h2>Paid</h2></div>' + paid.map(g => `<button class="wh" data-a="goal" data-id="${esc(g.id)}">${tile(g.category, 34)}<span class="g"><span class="n el">${bdi(g.name)}</span><span class="s">${dm(g.paid)} ${g.paid.slice(0, 4)}</span></span><span class="r mu">${m0(g.amount)}</span></button>`).join('');
  return h + '<div class="s12 mu" style="padding:12px 0;line-height:1.5">Spendoo keeps count, but it can’t move money. Move it to a separate account yourself.</div>';
}
const goalDraft = p => ({ id: p.id || 'new', name: p.n, amount: val(p.a), kind: p.kind, category: p.c, month: p.how === 'per' ? '' : p.month, per: p.how === 'per' ? val(p.per) : 0 });
function goalSay(p) { // the answer, worked out as you tap
  const g = goalDraft(p), list = goalsOf().filter(x => x.id !== g.id).concat(g); if (!(g.amount > 0)) return ['Enter the amount first', '', ''];
  const x = goalNow(list), need = x.need[g.id], n = x.left[g.id], sal = k => many(k, 'salary').replace('salarys', 'salaries'), tot = list.filter(y => !y.paid).length > 1 && x.each > 0 ? `All goals together: ${f0(x.each)}` : '';
  if (need <= 0) return ['Already covered', 'The pot has enough for this one', tot];
  if (p.how === 'per') return g.per > 0 ? ['Ready in ' + myName(addYm(nextPay(), Math.ceil(need / g.per) - 1)), sal(Math.ceil(need / g.per)) + ' of ' + f0(g.per), tot] : ['How much each salary?', 'Tap the amount below', ''];
  if (!g.month) return ['Pick a month', 'To see how much to set aside', ''];
  if (n < 1) return [f0(need) + ' short', 'No salary comes before ' + FULL[+g.month.slice(5) - 1], '', 1];
  return [f0(Math.ceil(need / n / 10) * 10) + ' from each salary', sal(n) + ' before ' + FULL[+g.month.slice(5) - 1], tot];
}
function keyPage(err) {
  return `<div class="keyp">${RING(104)}<div class="name up">Spendoo</div><div class="up2"><p class="mu" style="margin-bottom:28px">Enter your secret key. Once per phone, that’s it.</p><form data-f="key"><input id="key" type="password" placeholder="Secret key" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Secret key">${err ? `<p class="rd s13" role="alert" style="margin-top:10px">${esc(err)}</p>` : ''}<button class="cta" style="margin-top:12px">Open</button></form></div></div>`;
}
function render(top) {
  const v = $('view'), y = v.scrollTop;
  document.body.classList.toggle('key', !S.key || !S.data);
  if (!S.key) { v.innerHTML = keyPage(S.keyErr); return; }
  if (!S.data) { v.innerHTML = S.net === 'busy' ? '' : `<div class="keyp">${RING(104)}<div class="warn" style="text-align:left"><div class="b">${S.net === 'off' ? 'No internet' : 'Can’t reach the Sheet'}</div><div class="s13 mu" style="margin-top:3px">${S.net === 'off' ? 'Connect and try again.' : 'Google didn’t answer.'}</div><button class="cta alt" data-a="sync">Try again</button></div></div>`; return; }
  v.innerHTML = V[S.tab](); v.scrollTop = top ? 0 : y;
  const T = [['home', 'Home', 'home'], ['activity', 'Activity', 'list'], ['add'], ['insights', 'Insights', 'bars'], ['settings', 'Settings', 'gear']];
  $('tabs').innerHTML = T.map(t => t[0] === 'add' ? `<div><button class="add" data-a="add" aria-label="Add spending">${ico('plus', 24, 2.2)}</button></div>` : `<div><button class="${S.tab === t[0] ? 'on' : ''}" data-a="tab" data-t="${t[0]}"${S.tab === t[0] ? ' aria-current="page"' : ''}>${ico(t[2], 22)}${t[1]}</button></div>`).join('');
  status();
}
let tt;
function toast(msg, undo, bad) {
  const e = $('toast'); clearTimeout(tt); e.className = 'on' + (bad ? ' err' : ''); S.undo = undo;
  e.innerHTML = `<span style="padding:10px 0">${esc(msg)}</span>${undo ? '<button data-a="undo">Undo</button>' : ''}`;
  tt = setTimeout(() => { e.className = bad ? 'err' : ''; }, undo ? 7000 : bad ? 5000 : 2200);
}

// ---------------------------------------------------------------- panels
// Amounts use our own number pad, so the iPhone keyboard (and its zoom) never appears for numbers.
let P = null, stack = [];
const amt = n => ({ s: n ? String(r2(n)) : '', fresh: !!n }), val = a => r2(parseFloat(a.s) || 0);
const amtText = a => { if (!a.s) return '0'; const [i, d] = a.s.split('.'); return Number(i || 0).toLocaleString('en-US') + (d !== undefined ? '.' + d : ''); };
function press(a, k) {
  if (a.fresh) { a.fresh = false; a.s = ''; if (k === 'del') return; }
  if (k === 'del') { a.s = a.s.slice(0, -1); return; }
  if (k === '.') { if (!a.s.includes('.')) a.s = (a.s || '0') + '.'; return; }
  const [i, d] = a.s.split('.'); if (d !== undefined ? d.length >= 2 : i.length >= 8) return;
  a.s = a.s === '0' ? k : a.s + k;
}
const pad = () => `<div class="pad">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'del'].map(k => `<button data-k="${k}"${k === 'del' ? ' aria-label="Delete digit"' : ''}>${k === 'del' ? ico('del', 24) : k}</button>`).join('')}</div>`;
const amount = (a, sub = '') => `<div class="amt${amtText(a).length > 9 ? ' sm' : ''}${a.fresh ? ' fresh' : ''}" id="amt" aria-live="polite"><span class="v">${amtText(a)}</span><span class="caret"></span>${sub ? `<small>${sub}</small>` : ''}</div>`;
const sh = (c, t, s, pic) => `<div class="grab"></div><div class="sh">${pic || tile(c, 40)}<div class="g"><h1 class="el">${t}</h1><div class="s12 mu" style="margin-top:2px">${s}</div></div><button class="rb" data-a="${stack.length ? 'back' : 'close'}" aria-label="${stack.length ? 'Back' : 'Close'}">${ico(stack.length ? 'back' : 'x', 18, 2)}</button></div>`;
const noteBox = t => t.raw ? `<div class="note"><div class="row sb mu"><span>Note</span><span class="s12">Original message kept</span></div><div dir="auto" style="margin-top:4px">${esc(t.raw)}</div></div>` : '';
function open(p, keep) { if (keep && P) stack.push(P); else if (!keep) stack = []; P = p; draw(true); }
function draw(first) {
  const e = $('sheet'); if (!P) return;
  const y = first ? 0 : e.scrollTop; e.hidden = false; S.peek = OPENED.includes(P.k); try { e.innerHTML = PANEL[P.k](P); } finally { S.peek = false; } e.scrollTop = y;
  if (!e.classList.contains('on')) { e.getBoundingClientRect(); requestAnimationFrame(() => { e.classList.add('on'); $('dim').classList.add('on'); }); $('view').inert = true; $('tabs').inert = true; }
}
function close() { const e = $('sheet'); if (document.activeElement) document.activeElement.blur(); P = null; stack = []; e.style.transform = ''; e.classList.remove('on'); $('dim').classList.remove('on'); $('view').inert = false; $('tabs').inert = false; setTimeout(() => { if (!P) { e.hidden = true; e.innerHTML = ''; } }, 280); }
function back() { if (!stack.length) return close(); P = stack.pop(); draw(true); }

const catGrid = (list, on, a) => `<div class="cg">${list.map(c => { const [col, g, n] = c === '+' ? ['#98989F', 'more', 'More'] : cat(c); return `<button data-a="${a}" data-c="${esc(c)}" aria-pressed="${c === on}"${c === on ? ` style="background:${col}22;box-shadow:inset 0 0 0 2px ${col}"` : ''}><span style="color:${col}">${ico(g, 22)}</span><span class="el" style="max-width:100%">${n}</span></button>`; }).join('')}</div>`;
const MAIN = ['Food & Groceries', 'Shopping', 'Car & Transport', 'Bills & Utilities', 'Education', 'Entertainment', 'Gifts & Family'];
const allCats = () => S.data.cats.filter(c => c !== 'Uncategorized');
const sentence = t => (t.d === today() ? 'Today' : t.d === plus(today(), -1) ? 'Yesterday' : dm(t.d)) + (t.f ? '' : ' ' + t.t);
const openFixed = t => S.data.tx.filter(f => f.f && !f.lk && fixedOf(f) && fixedOf(f).how === 'instapay' && Math.abs(gap(f.d, t.d)) <= 35).sort(order);
function lastNames(t) { // names used before, best first: same sender, then most recent
  const sender = x => (String(x.raw || '').match(/إلى\s+حسابك[\s\S]*?من\s+(.+?)\s*برقم/) || [])[1], me = sender(t), seen = {}, out = [];
  S.data.tx.filter(x => x.ip && !x.f && !toSort(x) && x.n !== 'InstaPay Transfer' && !!x.r === !!t.r).sort((a, b) => (me && sender(b) === me) - (me && sender(a) === me) || order(a, b)).forEach(x => { const k = x.n.toLowerCase(); if (!seen[k]) { seen[k] = 1; out.push([x.n, x.c]); } });
  return out;
}
function sugHtml(p) {
  const t = byId(p.id), q = p.name.trim().toLowerCase(); let l = lastNames(t).filter(x => !q || x[0].toLowerCase().includes(q)).slice(0, q ? 4 : 3);
  if (!t.r && !q && !l.some(x => x[1] === 'My savings')) l = l.concat([['My savings', 'My savings']]);
  return l.length ? `<div class="lab">${q ? 'Used before' : 'One tap fills name and category'}</div><div class="box">${l.map(x => `<button class="sug" data-a="use" data-n="${esc(x[0])}" data-c="${esc(x[1])}">${tile(x[1])}<span class="g"><span class="el" style="display:block;font-size:15px">${bdi(x[0])}</span><span class="s12 mu" style="font-weight:400">${x[1] === 'My savings' ? 'Not counted as spending' : esc(x[1])}</span></span><span class="u">Use</span></button>`).join('')}</div>` : '';
}
const PANEL = {
  edit(p) {
    const t = byId(p.id); if (!t) { setTimeout(close); return ''; }
    const back = refundsOf(t.id), of = t.of && byId(t.of), changed = !t.ip && !t.f && (p.c !== t.c || p.n.trim() !== t.n);
    let link = '';
    if (t.f && fixedOf(t) && fixedOf(t).how === 'instapay') link = `<button class="fr" data-a="${t.lk ? 'unlink' : ''}"${t.lk ? '' : ' disabled'}><span class="k">Linked to</span><span class="v">${t.lk ? 'Your InstaPay' : 'Nothing yet'}</span>${t.lk ? '<span class="rd s13">Unlink</span>' : ''}</button>`;
    else if (t.r) link = `<button class="fr" data-a="${of ? 'unlink' : 'pickPurchase'}"><span class="k">Linked to</span><span class="v el">${of ? bdi(of.n) + ' ' + m2(of.a) : 'Choose the purchase'}</span>${of ? '<span class="rd s13">Unlink</span>' : '<span class="ch">›</span>'}</button>`;
    else if (t.ip && !t.f && openFixed(t).length) link = '<button class="fr" data-a="pickFixed"><span class="k">Linked to</span><span class="v">No fixed payment</span><span class="ch">›</span></button>';
    return sh(p.c, bdi(p.n || dirName(t)), sentence(t) + (t.ip ? (t.r ? ' · InstaPay received' : ' · InstaPay sent') : t.r ? ' · money back' : t.f ? ' · fixed payment' : '') + (back ? ` · ${m0(back)} refunded` : ''), hasFace(t) ? `<button data-a="logo" aria-label="Change the logo">${logoTile(siteOf(t.n), p.c, 40)}</button>` : '') +
      `<button class="amt" data-a="amount">${hid(amtText(p.a))}<small>${t.fx ? esc(t.fx.split(' @')[0]) + ' · estimated with ' + S.data.fee + '% fee · tap to change' : 'Tap to change'}</small></button>
      <div class="box"><label class="fr"><span class="k">Name</span><input data-i="n" dir="auto" value="${esc(p.n)}" autocomplete="off" maxlength="80"></label>
      <button class="fr" data-a="pickCat"><span class="k">Category</span><span class="v el">${esc(p.c)}</span><span class="ch">›</span></button>${link}
      <button class="fr" data-a="who"><span class="k">Paid by</span><span class="v">${esc(p.by)}</span><span class="mu s13">change</span></button>
      ${t.f || t.r ? '' : `<button class="fr" data-a="counts"><span class="k">Counts as</span><span class="v">${{ day: 'Day-to-day', big: 'Big, one time', year: 'Big, every year' }[p.m]}</span><span class="mu s13">change</span></button>`}
      ${hasFace(t) && !t.ip && (!siteOf(t.n) || noLogo.has(siteOf(t.n))) ? '<button class="fr" data-a="logo"><span class="k">Logo</span><span class="v">Add the shop’s logo</span><span class="ch">›</span></button>' : ''}
      <label class="fr"><span class="k">${t.raw ? 'My note' : 'Note'}</span><input data-i="x" dir="auto" value="${esc(p.x)}" placeholder="Optional" autocomplete="off" maxlength="200"></label>${noteBox(t)}</div>
      <div id="rem">${changed ? remHtml(p, t) : ''}</div>
      <div class="minis">${t.f || t.r ? '' : `<button class="mini" data-a="split">${ico('split', 18)}Split</button><button class="mini" data-a="repaid">${ico('back', 18)}Repaid</button>`}<button class="mini rd" data-a="del">${ico('bin', 18)}Delete</button></div><button class="cta" data-a="saveEdit">Save</button>`;
  },
  amount: p => sh(p.c, p.title, p.sub) + amount(p.a, p.hint) + pad() + `<button class="cta" data-a="amountDone">${p.done || 'Done'}</button>`,
  cyc(p) {
    const me = parts(p.i), b = counted(p.i).filter(t => !t.r && (isBig(t) || t.m === 'day' && autoBig(t))).sort((a, c) => c.a - a.a), n = b.filter(isBig).length, un = inCycle(p.i).filter(t => everyday(t) && noName(t)).length;
    return `<div class="grab"></div><div class="sh"><div class="g"><h1>${cycName(p.i)} cycle</h1><div class="s13 mu">${m0(me.d + me.b)} ${cyc[p.i].end ? 'in total' : 'so far'}</div></div><button class="rb" data-a="close" aria-label="Close">${ico('x', 18, 2)}</button></div>
      <div class="duo in2"><div><span class="s12 mu">Day-to-day</span><b>${m0(me.d)}</b></div><div><span class="s12 mu">Big · ${n} payment${n === 1 ? '' : 's'}</span><b>${m0(me.b)}</b></div></div>` +
      (b.map(t => `<div class="wh ln${isBig(t) ? '' : ' off'}">${face(t)}<span class="g"><span class="n el">${bdi(dirName(t))}</span><span class="s el">${dm(t.d)} · ${esc(t.m === 'year' ? 'Every year' : t.c)}</span></span><span class="r">${m0(t.a)}</span><button class="pill" data-a="notBig" data-id="${esc(t.id)}"${t.wait ? ' disabled' : ''}>${isBig(t) ? 'Not big' : 'Big'}</button></div>`).join('') || '<div class="empty" style="padding:20px">No big payments.</div>') +
      `<div class="s12 mu" style="padding:12px 2px 14px;line-height:1.5">Big means ${f0(BIG)} or more, except food and bills.${un ? ` ${un} unnamed InstaPay${un > 1 ? 's' : ''} not counted.` : ''}</div><button class="cta alt" data-a="cycle" data-i="${p.i}">Open this cycle</button>`;
  },
  goal(p) {
    const g = p.id && goalsOf().find(x => x.id === p.id);
    if (g && g.paid) { const t = g.tx && byId(g.tx); return sh(g.category, bdi(g.name), 'Paid ' + dm(g.paid) + ' ' + g.paid.slice(0, 4)) + `<div class="amt sm">${hid(f0(t ? t.a : g.amount))}</div><div class="box" style="margin-bottom:14px">${[['From the pot', g.pot], ['From this cycle’s Held', g.held], ['From Left to spend', t ? Math.max(t.a - g.pot - g.held, 0) : 0]].filter(x => x[1] > 0).map(x => `<div class="sum">${x[0]}<b>${m0(x[1])}</b></div>`).join('') || '<div class="sum">Paid outside Spendoo</div>'}</div><button class="cta alt" data-a="goalUnpay">It’s not paid, undo</button>`; }
    const say = goalSay(p), y = p.y, first = nextPay();
    const months = `<div class="row sb s13 mu" style="height:44px"><span>${p.kind === 'must' ? 'Due in' : 'I need it in'}</span><span class="row" style="color:var(--fg)"><button class="yr" data-a="goalYear" data-n="-1" aria-label="Year before"${y <= +today().slice(0, 4) ? ' disabled' : ''}>‹</button><b>${y}</b><button class="yr" data-a="goalYear" data-n="1" aria-label="Next year"${y >= +today().slice(0, 4) + 15 ? ' disabled' : ''}>›</button></span></div><div class="mg">${MO.map((n, i) => { const m = y + '-' + p2(i + 1); return `<button data-a="goalMonth" data-m="${m}" class="${p.month === m ? 'on' : ''}" aria-pressed="${p.month === m}"${m < ymOf(today()) ? ' disabled' : ''}>${n}</button>`; }).join('')}</div>`;
    return sh(p.c, p.id ? bdi(p.n) : p.kind === 'must' ? 'New must-pay' : 'Something you want', p.kind === 'must' ? 'Must pay' : 'Want') +
      `<button class="amt sm" data-a="goalAmt">${amtText(p.a)}<small>Tap to ${val(p.a) ? 'change' : 'enter the amount'}</small></button>
      <div class="box"><label class="fr"><span class="k">Name</span><input data-i="n" dir="auto" value="${esc(p.n)}" placeholder="${p.kind === 'must' ? 'School' : 'Trip'}" autocomplete="off" maxlength="60"></label><button class="fr" data-a="pickCat"><span class="k">Category</span><span class="v el">${esc(p.c)}</span><span class="ch">›</span></button></div>` +
      (p.kind === 'want' ? `<div class="seg" style="margin:12px 0 0"><button data-a="goalHow" data-h="by" class="${p.how === 'per' ? '' : 'on'}">I need it by</button><button data-a="goalHow" data-h="per" class="${p.how === 'per' ? 'on' : ''}">I can put aside</button></div>` : '') +
      (p.how === 'per' ? `<div class="box" style="margin-top:12px"><button class="fr" data-a="goalPer"><span class="k">Each salary</span><span class="v">${val(p.per) ? f0(val(p.per)) : 'Tap to enter'}</span><span class="ch">›</span></button></div>` : months) +
      `<div class="say${say[3] ? ' bad' : ''}"><div class="b" style="font-size:17px">${say[0]}</div>${say[1] ? `<div class="s13 mu" style="margin-top:3px">${say[1]}</div>` : ''}${say[2] ? `<div class="s13 mu" style="margin-top:1px">${say[2]}</div>` : ''}</div>` +
      (p.id ? `<div class="minis"><button class="mini" data-a="goalPaid">${ico('ok', 18)}Paid</button><button class="mini rd" data-a="goalDel">${ico('bin', 18)}Delete</button></div>` : '') + '<button class="cta" data-a="goalSave">Save</button>';
  },
  pot: p => sh('My savings', 'Your pot', m0(goalPot()) + ' saved so far') + amount(p.a, p.out ? 'Taken out for something else' : 'Extra money you put aside') + `<div class="seg"><button data-a="potOut" data-o="" class="${p.out ? '' : 'on'}">Put in</button><button data-a="potOut" data-o="1" class="${p.out ? 'on' : ''}">Take out</button></div>` + pad() + '<button class="cta" data-a="savePot">Save</button>',
  check(p) {
    const r = savedOf().find(x => x.type === 'plan' && x.cycle === p.cycle); if (!r) { setTimeout(close); return ''; }
    const i = cyc.findIndex(c => c.start === p.cycle), plan = planLeft(r), k = calc(i);
    return sh('My savings', 'Did you save ' + m0(plan) + '?', cycName(i) + ' cycle' + (k.left < 0 ? ` · you went ${m0(-k.left)} over` : '')) + amount(p.a, k.left < 0 && val(p.a) < plan ? 'Suggested, because you overspent' : 'What you really put aside') + `<div class="say" id="checksay">${checkSay(p)}</div>` + pad() + '<button class="cta" data-a="saveCheck">Yes, this is what I saved</button>';
  },
  payGoal(p) {
    const g = goalsOf().find(x => x.id === p.id), used = new Set(goalsOf().map(x => x.tx).filter(Boolean));
    const l = S.data.tx.filter(t => !t.r && !t.f && !t.wait && t.a > 0 && !used.has(t.id) && gap(t.d, today()) <= 60).sort((a, b) => Math.abs(a.a - g.amount) - Math.abs(b.a - g.amount)).slice(0, 4);
    return sh(g.category, 'Which payment was it?', bdi(g.name) + ' · ' + m0(g.amount)) + `<div class="box" style="margin-top:14px">${l.map(t => `<button class="sug" data-a="goalPayTx" data-id="${esc(t.id)}">${face(t, 34)}<span class="g"><span class="el" style="display:block">${bdi(dirName(t))}</span><span class="s12 mu" style="display:block;font-weight:400;margin-top:1px">${dm(t.d)}</span></span><span>${m2(t.a)}</span></button>`).join('') || '<div class="empty">No payments in the last 60 days.</div>'}</div><div class="s12 mu" style="padding:12px 2px;line-height:1.5">The pot pays first, then this cycle’s Held. Only the rest comes off Left to spend.</div><button class="cta alt" data-a="goalPayTx" data-id="">It’s not in Spendoo</button>`;
  },
  logo(p) {
    const w = cleanSite(p.q), was = siteOf(p.place).replace('#', '');
    return sh(p.c, 'Logo', bdi(p.place), `<span id="sitepic">${logoTile(okSite(w) ? w : '', p.c, 40)}</span>`) + `<div class="box" style="margin-top:14px"><label class="fr"><span class="k">Website</span><input data-i="q" type="url" inputmode="url" value="${esc(p.q)}" placeholder="shop.com" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="120"></label></div><div class="s12 mu" id="sitesay" style="padding:10px 2px 14px;line-height:1.5">Type the shop’s website. Every payment from here gets its logo, on both phones.</div>${was ? '<button class="cta alt" data-a="logoNone" style="margin-bottom:8px">Use the category icon</button>' : ''}<button class="cta" data-a="saveLogo">Save</button>`;
  },
  cats: p => sh(p.on || 'Uncategorized', 'Category', p.sub || 'Choose one') + `<div style="height:14px"></div>` + catGrid(allCats(), p.on, 'catPick'),
  add: p => sh(p.c, p.r ? 'Money in' : 'Add spending', 'Today · ' + (p.r ? 'received' : 'paid') + ' by ' + esc(p.by)) + amount(p.a) +
    `<div class="seg"><button data-a="type" data-r="" class="${p.r ? '' : 'on'}">Spent</button><button data-a="type" data-r="1" class="${p.r ? 'on' : ''}">Money in</button><button data-a="by" class="on">${esc(p.by)} ⇄</button></div>` +
    catGrid((MAIN.includes(p.c) ? MAIN : [p.c].concat(MAIN.slice(0, 6))).concat('+'), p.c, 'addCat') + `<input data-i="n" dir="auto" placeholder="Name (optional)" value="${esc(p.n)}" autocomplete="off" maxlength="80" style="height:48px;margin-bottom:10px">` + pad() + `<button class="cta" id="go" data-a="saveAdd"${val(p.a) ? '' : ' disabled'}>Add ${amtText(p.a)}</button>`,
  split(p) {
    const t = byId(p.id), left = r2(t.a - p.parts.slice(0, -1).reduce((s, x) => s + val(x.a), 0)), ok = left > 0 && p.parts.every((x, i) => x.c && (i === p.parts.length - 1 || val(x.a) > 0));
    return sh(t.c, 'Split ' + m2(t.a), bdi(t.n) + ' · ' + sentence(t)) + '<div style="height:6px"></div>' + p.parts.map((x, i) => { const last = i === p.parts.length - 1; return `<div class="part${p.on === i ? ' on' : ''}"><button class="g" data-a="partCat" data-i2="${i}" style="gap:12px">${tile(x.c || 'Uncategorized')}<span class="g"><span class="el" style="display:block;font-size:15px">${x.c ? esc(x.c) : 'Choose a category'}</span>${last ? '<span class="s12 mu" style="font-weight:400">Fills in the rest</span>' : ''}</span></button><button class="pa${last && left <= 0 ? ' rd' : ''}" data-a="partOn" data-i2="${i}"${last ? ' disabled style="opacity:1"' : ''}>${last ? (left < 0 ? '−' : '') + f2(left) : amtText(x.a)}</button></div>`; }).join('') +
      (p.parts.length < 6 ? '<button data-a="partAdd" style="width:100%;height:46px;color:var(--gr)">+ Add another part</button>' : '<div style="height:12px"></div>') + pad() + `<button class="cta" data-a="saveSplit"${ok ? '' : ' disabled'}>Save split</button>`;
  },
  name(p) {
    const t = byId(p.id), fx = t.r ? [] : openFixed(t), rest = S.data.tx.filter(x => x.ip && toSort(x) && x.d >= cyc[S.ci].start && (!cyc[S.ci].end || x.d < cyc[S.ci].end)).length;
    return sh('pay', t.r ? 'What was this for?' : 'Who was this for?', (t.r ? (t.n === 'InstaPay received' ? 'InstaPay received' : 'From ' + bdi(t.n)) : 'InstaPay sent') + ' · ' + sentence(t) + (rest > 1 && !p.one ? ` · ${rest} to go` : '')) + `<div class="amt">${m2(t.a)}</div>` +
      (fx.length ? `<div class="lab" style="margin-top:0">Fixed payment</div><div class="box">${fx.map(f => `<button class="sug" data-a="linkFixed" data-id="${esc(f.id)}">${tile(f.c)}<span class="g"><span class="el" style="display:block;font-size:15px">${bdi(f.n)}</span><span class="s12 mu" style="font-weight:400">${m0(f.a)} · not linked yet</span></span><span class="lk">Link</span></button>`).join('')}</div><div class="lab">Or something else</div>` : '') +
      (t.r ? `<div class="box" style="margin-bottom:10px"><button class="sug" data-a="pickPurchase">${tile('pay')}<span class="g"><span style="display:block;font-size:15px">Paying me back</span><span class="s12 mu" style="font-weight:400">Link it to a purchase</span></span><span class="ch">›</span></button></div>` : '') +
      `<input data-i="name" dir="auto" placeholder="Person or activity" value="${esc(p.name)}" autocomplete="off" maxlength="80"><div id="sug">${sugHtml(p)}</div><div class="box" style="margin-top:10px"><button class="fr" data-a="nameCat"><span class="k">Category</span><span class="v el${p.c ? '' : ' mu'}">${p.c ? esc(p.c) : 'Choose one'}</span><span class="ch">›</span></button>${noteBox(t)}</div>
      <div class="two"><button class="cta alt" data-a="later">Later</button><button class="cta" id="go" data-a="saveName"${p.c && p.name.trim() ? '' : ' disabled'}>${rest > 1 && !p.one ? 'Save and next' : 'Save'}</button></div>`;
  },
  diff(p) {
    const t = byId(p.id), f = byId(p.to), more = t.a > f.a, o = (id, a, b) => `<button class="opt${p.mode === id ? ' on' : ''}" data-a="mode" data-m="${id}"><i></i><span class="g"><span style="display:block;font-size:15px">${a}</span><span class="s13 mu" style="font-weight:400">${b}</span></span></button>`, nm = esc(f.n.replace(/^Zeina.s /, ''));
    return sh(f.c, 'Link to ' + bdi(f.n), 'The amounts are different') + `<div class="box" style="margin-top:14px"><div class="sum">You sent<b>${m2(t.a)}</b></div><div class="sum">${bdi(f.n)}<b>${m2(f.a)}</b></div><div class="sum">Difference<b class="am">${m2(t.a - f.a)}</b></div></div>` +
      (more ? o('rest', 'The rest was for something else', `${nm} stays ${m0(f.a)}, then you name the ${m0(t.a - f.a)}`) : o('keep', 'It’s part of the payment', `${nm} stays ${m0(f.a)}`)) + o('all', `${nm} was ${m0(t.a)} this time`, 'Changes this cycle only') + '<button class="cta" data-a="saveDiff" style="margin-top:14px">Link</button>';
  },
  purchase(p) {
    const t = byId(p.id), q = p.q.trim().toLowerCase(), w = t.n.toLowerCase().split(/\s+/)[0], like = x => x.n.toLowerCase().includes(w) || t.n.toLowerCase().includes(x.n.toLowerCase());
    const l = S.data.tx.filter(x => !x.r && !x.f && x.a > 0 && x.d <= t.d && gap(x.d, t.d) <= 120 && (!q || (x.n + ' ' + x.a).toLowerCase().includes(q))).map(x => [x, (like(x) ? 4 : 0) + (Math.abs(x.a - t.a) < .01 ? 3 : 0) - (refundsOf(x.id) >= x.a ? 3 : 0)]).sort((a, b) => b[1] - a[1] || order(a[0], b[0])).slice(0, 8);
    return sh(t.c, 'Which purchase?', bdi(t.n) + ' gave back ' + m2(t.a)) + `<input data-i="q" type="search" placeholder="Search purchases" value="${esc(p.q)}" style="margin:14px 0 10px"><div class="box" id="plist">${l.map(([x]) => `<button class="sug" data-a="linkPurchase" data-id="${esc(x.id)}">${tile(x.c)}<span class="g"><span class="el" style="display:block;font-size:15px">${bdi(x.n)}</span><span class="s12 mu" style="font-weight:400">${dm(x.d)} · ${m2(x.a)}${refundsOf(x.id) ? ' · already refunded ' + m0(refundsOf(x.id)) : ''}</span></span><span class="lk">Link</span></button>`).join('') || '<div class="empty">Nothing found.</div>'}</div>`;
  },
  held(p) {
    const k = calc(cyc.length - 1);
    return sh('My savings', 'Held this cycle', 'Starts at 0 with every salary') + amount(p.a) + `<div class="box" style="margin-bottom:12px" id="heldsum">${heldSum(p, k)}</div>` + pad() + (goalsOf().length ? '<div class="two" style="margin-top:0"><button class="cta alt" data-a="seeGoals">Goals ›</button><button class="cta" data-a="saveHeld">Save</button></div>' : '<button class="cta" data-a="saveHeld">Save</button>');
  },
  fixed: p => sh(p.c || 'Bills & Utilities', p.id ? 'Fixed payment' : 'New fixed payment', 'Added when a new salary arrives') + `<button class="amt" data-a="fixedAmt">${amtText(p.a)}<small>Tap to change</small></button><div class="box"><label class="fr"><span class="k">Name</span><input data-i="n" dir="auto" value="${esc(p.n)}" placeholder="Rent, school…" maxlength="60"></label><button class="fr" data-a="fixedCat"><span class="k">Category</span><span class="v">${p.c ? esc(p.c) : 'Choose one'}</span><span class="ch">›</span></button><button class="fr" data-a="fixedHow"><span class="k">Paid by</span><span class="v">${p.how === 'instapay' ? 'InstaPay (you link it)' : 'Bank account'}</span><span class="mu s13">change</span></button>${p.id ? '' : `<button class="fr" data-a="fixedNow" role="switch" aria-checked="${p.now}"><span class="v">Add it to this cycle too</span><span class="sw${p.now ? ' on' : ''}"></span></button>`}</div><p class="s12 mu" style="margin:10px 4px 0">${p.id ? 'A new amount starts from the next cycle. To change this cycle, edit it in Activity.' : ''}</p><div class="two">${p.id ? '<button class="cta alt rd" data-a="fixedDel">Remove</button>' : ''}<button class="cta" data-a="saveFixed">Save</button></div>`,
  rules(p) {
    const q = p.q.trim().toLowerCase(), l = S.data.rules.filter(r => !q || r.join(' ').toLowerCase().includes(q));
    return sh('Bills & Utilities', 'Category rules', 'If the message contains the word, use the category') + `<input data-i="q" type="search" placeholder="Search ${S.data.rules.length} rules" value="${esc(p.q)}" style="margin:14px 0 10px"><button data-a="rule" style="width:100%;height:44px;color:var(--gr)">+ Add a rule</button><div class="box" id="rlist">${l.map(r => `<button class="sug" data-a="rule" data-n="${esc(r[0])}">${tile(r[1])}<span class="g"><span class="el" style="display:block;font-size:15px">${bdi(r[0])}</span><span class="s12 mu el" style="font-weight:400;display:block">${esc(r[1])}${r[2] ? ' · shows as ' + bdi(r[2]) : ''}</span></span><span class="ch">›</span></button>`).join('') || '<div class="empty">No rule found.</div>'}</div>`;
  },
  rule: p => sh(p.c || 'Uncategorized', p.old ? 'Edit rule' : 'New rule', 'Used from the next message on') + `<div class="box" style="margin-top:14px"><label class="fr"><span class="k">Word</span><input data-i="w" dir="auto" value="${esc(p.w)}" placeholder="TALABAT" autocapitalize="characters" autocomplete="off" maxlength="60"></label><label class="fr"><span class="k">Show as</span><input data-i="n" dir="auto" value="${esc(p.n)}" placeholder="Talabat" maxlength="60"></label><button class="fr" data-a="ruleCat"><span class="k">Category</span><span class="v">${p.c ? esc(p.c) : 'Choose one'}</span><span class="ch">›</span></button></div><div class="two">${p.old ? '<button class="cta alt rd" data-a="ruleDel">Remove</button>' : ''}<button class="cta" data-a="saveRule">Save</button></div>`,
  cycles: () => sh('Bills & Utilities', 'Choose a cycle', 'From one salary to the next') + `<div class="box" style="margin-top:14px">${cyc.map((c, i) => [c, i]).reverse().map(([c, i]) => { const k = calc(i); return `<button class="sug" data-a="cycle" data-i="${i}"><span class="g"><span style="display:block;font-size:15px">${range(c)}${c.end ? ' ' + plus(c.end, -1).slice(0, 4) : ''}</span><span class="s12 mu" style="font-weight:400">Spent ${m0(k.spent)} · fixed ${m0(k.fixed)}</span></span>${i === S.ci ? '<span class="gr">✓</span>' : ''}</button>`; }).join('')}</div>`,
  key: () => sh('My savings', 'Secret key', 'Saved on this phone only') + `<form data-f="key2" style="margin-top:14px"><input id="key2" type="password" placeholder="Type the key" autocomplete="off" autocapitalize="off" aria-label="Secret key"><button class="cta" style="margin-top:12px">Save</button></form><button data-a="signout" class="rd" style="width:100%;height:48px;margin-top:6px">Remove Spendoo’s data from this phone</button>`,
  confirm: p => sh('Uncategorized', p.t, p.s) + `<div class="two"><button class="cta alt" data-a="back">No</button><button class="cta bad" data-a="yes">${p.y}</button></div>`
};
const remHtml = (p, t) => `<div class="box" style="margin-top:10px"><button class="fr" data-a="remember" role="switch" aria-checked="${p.rem}"><span class="v" style="font-size:14px;font-weight:500">Do this every time for ${bdi(t.n)}</span><span class="sw${p.rem ? ' on' : ''}"></span></button></div>`;
let siteWait = 0;
function setLogo(place, site, say) { close(); save({ action: 'logoSave', place, site }, () => { S.data.logos = [[place, site]].concat((S.data.logos || []).filter(x => x[0].toLowerCase() !== place.toLowerCase())); }, [say]); }
const cleanSite = s => String(s || '').trim().toLowerCase().replace(/^[a-z]+:\/\//, '').replace(/^www\./, '').split(/[/?\s]/)[0], okSite = s => /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(s);
const checkSay = p => { // what the answer does to the next salaries
  const v = val(p.a), rows = savedOf(), r = rows.find(x => x.type === 'plan' && x.cycle === p.cycle), u = r.used || {}, plan = { m: r2((r.plan.m || 0) - (u.m || 0)), w: {} }; Object.keys(r.plan.w || {}).forEach(k => { plan.w[k] = r2(r.plan.w[k] - ((u.w || {})[k] || 0)); });
  const o = openPlan().filter(x => x.cycle > p.cycle)[0], x = goalPlan(goalsOf(), rows.map(y => y === r ? { ...y, saved: v, got: goalShare(v, plan) } : y), o ? ymOf(o.cycle) : nextPay(), ''), d = v - planLeft(r);
  return `<div class="b" style="font-size:15px">${Math.abs(d) < .5 ? 'On track' : f0(Math.abs(d)) + (d < 0 ? ' less than planned' : ' more than planned')}</div><div class="s13 mu" style="margin-top:3px">${x.each > 0 ? `${o ? 'This' : 'Next'} salary: ${f0(x.each)}` : 'Nothing more to set aside'}${Object.keys(x.short).length ? ` · <span class="rd">${f0(Object.values(x.short).reduce((a, b) => a + b, 0))} short</span>` : ''}</div>`;
};
const heldSum = (p, k) => { const h = val(p.a), l = r2(k.c.salary - k.fixed - h - k.spent), r = (n, v, c) => `<div class="sum">${n}<b style="color:var(--${c})">${v}</b></div>`; return r('Salary', m0(k.c.salary), 'fg') + r('Fixed', '− ' + m0(k.fixed), 'fx') + r('Held', '− ' + m0(h), 'hd') + r('Spent', '− ' + m0(k.spent), 'sp') + r('Left to spend', m0(l), l < 0 ? 'rd' : 'gr'); };
const editP = t => ({ k: 'edit', id: t.id, a: amt(t.a), n: dirName(t), c: t.c, by: t.by, x: t.x || '', rem: true, m: t.m === 'year' ? 'year' : isBig(t) ? 'big' : 'day' });
function nextToName(skip) {
  const l = calc(S.ci).all.filter(t => t.ip && toSort(t) && !t.wait && !(skip || []).includes(t.id)).sort(order)[0];
  if (l) { stack = []; P = { k: 'name', id: l.id, name: '', c: '', skip: skip || [] }; draw(true); } else close();
}
const drop = id => { S.data.tx = S.data.tx.filter(t => t.id !== id); };

// ---------------------------------------------------------------- taps
const A = {
  tab(d) { const same = S.tab === d.t; S.trail = []; S.tab = d.t; S.q = ''; S.find = false; if (d.t !== 'activity' || !d.keep) S.filter = 'all'; if (same) { render(); toTop(); } else slide('fade', () => render(true)); },
  seeAll() { drill(() => { S.tab = 'activity'; S.filter = 'all'; S.find = false; S.q = ''; }); },
  goBack() { const b = S.trail.pop(); if (!b) return; slide('back', () => { Object.assign(S, b.s); render(true); $('view').scrollTop = b.y; }); },
  swCat(d) { const t = byId(d.id); shut(); if (!t || t.wait) return; if (t.ip && !t.f && toSort(t)) return open({ k: 'name', id: t.id, name: '', c: '', one: true }); open({ k: 'cats', on: t.c, sub: bdi(dirName(t)), quick: t.id }); },
  swDel(d) { shut(); const t = byId(d.id); if (t && !t.wait) A.del({ id: t.id }); },
  hide() { S.hide = !S.hide; render(); },
  status() { if (S.net === 'ok' || S.net === 'busy') load(); else A.tab({ t: 'settings' }); },
  sync() { if (!S.data) { S.net = 'busy'; render(); } load('fresh'); }, allcats() { S.allCats = !S.allCats; render(); },
  insTab(d) { S.year = d.y === '1'; S.gold = d.y === 'g'; S.goals = d.y === 'l'; S.more = ''; slide('fade', () => render(true)); if (S.gold) goldTick(); }, goldPrice(d) { goldPrice(+d.k); }, insMore(d) { S.more = S.more === d.k ? '' : d.k; render(); },
  seeGoals() { close(); if (S.tab === 'insights') { S.goals = true; S.gold = S.year = false; return render(true); } drill(() => { S.tab = 'insights'; S.goals = true; S.gold = S.year = false; S.more = ''; }); },
  goal(d) { const g = goalsOf().find(x => x.id === d.id); if (g) open({ k: 'goal', id: g.id, n: g.name, a: amt(g.amount), c: g.category, kind: g.kind, month: g.month, how: g.per ? 'per' : 'by', per: amt(g.per), y: +(g.month || nextPay()).slice(0, 4) }); },
  goalNew(d) { open({ k: 'goal', id: '', n: '', a: amt(0), c: d.k === 'must' ? 'Education' : 'Travel', kind: d.k, month: '', how: 'by', per: amt(0), y: +nextPay().slice(0, 4) }); },
  goalAmt() { open({ k: 'amount', a: amt(val(P.a)), c: P.c, title: P.n ? bdi(P.n) : 'Amount', sub: 'How much you need in total', set: 'a' }, true); },
  goalPer() { open({ k: 'amount', a: amt(val(P.per)), c: P.c, title: 'From each salary', sub: P.n ? bdi(P.n) : 'What you can put aside', set: 'per' }, true); },
  goalMonth(d) { P.month = P.month === d.m ? '' : d.m; draw(); }, goalYear(d) { P.y += +d.n; draw(); }, goalHow(d) { P.how = d.h; draw(); },
  goalSave() {
    const p = P, g = goalDraft(p); if (!g.name.trim()) return toast('Give it a name', null, true); if (!(g.amount > 0)) return toast('Enter the amount', null, true); if (p.how === 'per' && !(g.per > 0)) return toast('Enter how much each salary', null, true);
    g.name = g.name.trim(); close(); save({ action: 'goalSave', ...g, id: p.id }, () => { const L = S.data.goals = goalsOf(), i = L.findIndex(x => x.id === p.id); if (i < 0) L.push({ ...g, id: 'new' + Date.now() }); else L[i] = { ...L[i], ...g }; }, ['Saved']);
  },
  goalDel() { const g = goalsOf().find(x => x.id === P.id); close(); save({ action: 'goalRemove', id: g.id }, () => { S.data.goals = goalsOf().filter(x => x !== g); }, [g.name + ' deleted', () => save({ action: 'goalSave', name: g.name, amount: g.amount, kind: g.kind, category: g.category, month: g.month, per: g.per }, null, ['Back where it was'])]); },
  goalPaid() { open({ k: 'payGoal', id: P.id }, true); },
  goalPayTx(d) { const g = goalsOf().find(x => x.id === P.id); close(); save({ action: 'goalPay', id: g.id, tx: d.id }, null, [g.name + ' is paid']); },
  goalUnpay() { const id = P.id; close(); save({ action: 'goalUnpay', id }, null, ['Back on the list']); },
  goalCheck(d) { const x = d && d.c ? { r: savedOf().find(r => r.type === 'plan' && r.cycle === d.c) } : dueCheck(); if (!x || !x.r) return; const i = cyc.findIndex(c => c.start === x.r.cycle), t = planLeft(x.r); open({ k: 'check', cycle: x.r.cycle, a: amt(x.r.saved !== null ? x.r.saved : Math.max(Math.round(t + Math.min(calc(i).left, 0)), 0)) }); },
  saveCheck() { const c = P.cycle, v = val(P.a); close(); save({ action: 'goalCheck', cycle: c, saved: v }, null, ['Saved, the plan is updated']); },
  goalPot() { open({ k: 'pot', a: amt(0), out: false }); }, potOut(d) { P.out = !!d.o; draw(); },
  savePot() { const v = val(P.a) * (P.out ? -1 : 1); if (!v) return toast('Enter an amount', null, true); if (P.out && -v > goalPot()) return toast('There isn’t that much in the pot', null, true); close(); save({ action: 'goalPot', amount: v }, null, [v > 0 ? 'Added to the pot' : 'Taken out']); },
  logo() { const t = byId(P.id); open({ k: 'logo', place: t.n, c: t.c, q: siteOf(t.n).replace('#', '') }, true); },
  saveLogo() { const w = cleanSite(P.q); if (!okSite(w)) return toast('Type a website, like shop.com', null, true); if (noLogo.has(w)) return toast('No logo found there', null, true); setLogo(P.place, w, 'Logo saved'); },
  logoNone() { setLogo(P.place, '', 'Back to the category icon'); },
  cycleCard(d) { open({ k: 'cyc', i: +d.i }); },
  insCat(d) { drill(() => { S.ci = +d.i; S.tab = 'activity'; S.filter = d.c; S.find = false; S.q = ''; }); },
  notBig(d) { const t = byId(d.id); if (!t) return; const to = isBig(t) ? 'day' : autoBig(t) ? '' : 'big'; save({ action: 'edit', id: t.id, mark: to }, () => { t.m = to; }).then(() => { if (P && P.k === 'cyc') draw(); }); draw(); },
  counts() { const l = ['day', 'big', 'year']; P.m = l[(l.indexOf(P.m) + 1) % 3]; draw(); },
  cycles() { open({ k: 'cycles' }); }, cycle(d) { S.ci = +d.i; if (P) close(); S.year = S.gold = S.goals = false; render(true); },
  cat(d) { drill(() => { S.tab = 'activity'; S.filter = d.c; S.find = false; S.q = ''; }); }, place(d) { drill(() => { S.tab = 'activity'; S.find = true; S.q = d.n; S.filter = 'all'; }); },
  tosort() { drill(() => { S.tab = 'activity'; S.filter = 'sort'; S.find = false; S.q = ''; }); }, filter(d) { S.filter = CAT[d.f] && S.filter === d.f ? 'all' : d.f; render(); },
  find() { S.find = !S.find; S.q = ''; render(); if (S.find) $('q').focus(); },
  async push() { const on = !S.push; toast(on ? 'Turning on…' : 'Turning off…'); const r = await (on ? pushOn() : pushOff()); render(); toast(r === true ? (on ? 'Notifications are on' : 'Notifications are off') : r, null, r !== true); },
  pushTest() { pushTest(); },
  open(d) { const t = byId(d.id); if (!t || t.wait) return; open(t.ip && !t.f && toSort(t) ? { k: 'name', id: t.id, name: '', c: '', one: true } : editP(t)); },
  nameNext() { nextToName(); }, close, back,
  add() { open({ k: 'add', a: amt(0), c: 'Food & Groceries', n: '', by: S.me, r: 0 }); },
  type(d) { P.r = d.r ? 1 : 0; draw(); }, by() { P.by = P.by === 'Amr' ? 'Mai' : 'Amr'; draw(); }, who() { P.by = P.by === 'Amr' ? 'Mai' : 'Amr'; draw(); },
  addCat(d) { if (d.c === '+') return open({ k: 'cats', on: P.c, set: 'c' }, true); P.c = d.c; draw(); },
  pickCat() { open({ k: 'cats', on: P.c, set: 'c', sub: bdi(P.n) }, true); }, nameCat() { open({ k: 'cats', on: P.c, set: 'c' }, true); }, fixedCat() { open({ k: 'cats', on: P.c, set: 'c' }, true); }, ruleCat() { open({ k: 'cats', on: P.c, set: 'c' }, true); },
  partCat(d) { P.on = Math.min(+d.i2, P.parts.length - 2); open({ k: 'cats', on: P.parts[+d.i2].c, part: +d.i2 }, true); },
  catPick(d) { const c = P; if (c.quick) { const t = byId(c.quick); close(); if (t && t.c !== d.c) save({ action: 'edit', id: t.id, category: d.c }, () => { t.c = d.c; }, ['Moved to ' + d.c]); return; } P = stack.pop(); if (c.part !== undefined) P.parts[c.part].c = d.c; else P[c.set] = d.c; draw(true); },
  amount() { const t = byId(P.id); open({ k: 'amount', a: amt(val(P.a)), c: P.c, title: bdi(P.n), sub: t.fx ? esc(t.fx.split(' @')[0]) + ' · estimated with ' + S.data.fee + '% fee' : 'Change the amount', hint: 'First tap replaces it', set: 'a' }, true); },
  fixedAmt() { open({ k: 'amount', a: amt(val(P.a)), c: P.c || 'Bills & Utilities', title: bdi(P.n || 'Amount'), sub: 'Every cycle', set: 'a' }, true); },
  amountDone() {
    const p = P, v = val(p.a);
    if (p.on) return p.on(v);
    if (!(v > 0)) return toast('Enter an amount', null, true);
    P = stack.pop(); P[p.set] = amt(v); draw(true);
  },
  remember() { P.rem = !P.rem; draw(); },
  async saveEdit() {
    const p = P, t = byId(p.id), n = p.n.trim(), b = { action: 'edit', id: t.id };
    if (!(val(p.a) > 0)) return toast('Enter an amount', null, true);
    if (!n) return toast('Give it a name', null, true);
    if (val(p.a) !== t.a) b.amount = val(p.a);
    if (n !== dirName(t)) b.merchant = n;
    if (p.c !== t.c) b.category = p.c;
    if (p.by !== t.by) b.by = p.by;
    const had = t.m === 'year' ? 'year' : isBig(t) ? 'big' : 'day', mk = p.m === had || t.f || t.r ? null : p.m; if (mk) b.mark = mk;
    if (p.x !== (t.x || '')) b.desc = p.x;
    if (Object.keys(b).length === 2) return close();
    if ((b.merchant || b.category) && !t.ip && !t.f && p.rem) b.remember = true;
    const old = t.n; close();
    save(b, () => { t.a = val(p.a); if (b.merchant) t.n = n; t.c = p.c; t.by = p.by; t.x = p.x; if (mk) t.m = mk; if (b.remember && b.merchant) S.data.tx.forEach(x => { if (x.n === old && !x.ip && !x.f) x.n = n; }); }, ['Saved']);
  },
  del(d) {
    const t = byId(d && d.id || P.id); if (t.lk) return toast('Unlink the InstaPay first', null, true); if (P) close();
    save({ action: 'remove', id: t.id }, () => drop(t.id), [`${dirName(t)} ${S.hide ? '' : f2(t.a)} deleted`, () => save({ action: 'restore', id: t.id }, () => S.data.tx.push(t), ['Back where it was'])]);
  },
  undo() { const u = S.undo; $('toast').className = ''; if (u) u(); },
  split() { const t = byId(P.id); open({ k: 'split', id: t.id, on: 0, parts: [{ a: amt(0), c: t.c === 'Uncategorized' ? '' : t.c }, { a: amt(0), c: '' }] }, true); },
  partOn(d) { P.on = +d.i2; P.parts[P.on].a.fresh = !!P.parts[P.on].a.s; draw(); }, partAdd() { P.parts.splice(P.parts.length - 1, 0, { a: amt(0), c: '' }); P.on = P.parts.length - 2; draw(); },
  saveSplit() {
    const p = P, t = byId(p.id), parts = p.parts.map(x => ({ amount: val(x.a), category: x.c })); parts[parts.length - 1].amount = r2(t.a - parts.slice(0, -1).reduce((s, x) => s + x.amount, 0));
    close(); save({ action: 'split', id: t.id, parts }, () => { parts.slice(1).forEach((x, i) => S.data.tx.push({ ...t, id: 'new' + i + Date.now(), a: x.amount, c: x.category, wait: 1 })); t.a = parts[0].amount; t.c = parts[0].category; }, ['Split saved']);
  },
  repaid() {
    const t = byId(P.id);
    open({ k: 'amount', a: amt(r2(t.a - refundsOf(t.id)) || t.a), c: t.c, title: 'Repaid', sub: 'For ' + bdi(t.n) + ' ' + m2(t.a), hint: 'How much did you get back?', done: 'Save', on(v) { if (!(v > 0)) return toast('Enter an amount', null, true); close(); save({ action: 'add', type: 'Refund', merchant: t.n, amount: v, category: t.c, by: S.me, of: t.id }, () => S.data.tx.push({ id: 'new' + Date.now(), d: today(), t: clock(Date.now()), n: t.n, a: v, c: t.c, by: S.me, r: 1, of: t.id, wait: 1 }), ['Repayment added']); } }, true);
  },
  use(d) { P.name = d.n; P.c = d.c; A.saveName(); },
  saveName() {
    const p = P, t = byId(p.id), n = p.name.trim(); if (!n || !p.c) return;
    save({ action: 'edit', id: t.id, merchant: n, category: p.c }, () => { t.n = n; t.c = p.c; }, ['Saved']); if (p.one) close(); else nextToName(p.skip);
  },
  later() { if (P.one) return close(); nextToName((P.skip || []).concat(P.id)); },
  linkFixed(d) { const t = byId(P.id), f = byId(d.id); if (Math.abs(t.a - f.a) < .01) return A.doLink(t, f, ''); open({ k: 'diff', id: t.id, to: f.id, mode: t.a > f.a ? 'rest' : 'all' }, true); },
  pickFixed() { const t = byId(P.id), f = openFixed(t); if (f.length === 1) return A.linkFixed({ id: f[0].id }); open({ k: 'name', id: t.id, name: '', c: '', one: true }, true); },
  mode(d) { P.mode = d.m; draw(); }, saveDiff() { A.doLink(byId(P.id), byId(P.to), P.mode); },
  doLink(t, f, mode) {
    const id = t.id, rest = r2(t.a - f.a); close();
    save({ action: 'link', id, to: f.id, mode }, () => { f.lk = { was: f.a, mode }; f.raw = t.raw; f.ip = 1; if (mode === 'all') f.a = t.a; if (mode === 'rest') t.a = rest; else drop(id); }, ['Linked to ' + f.n]);
    if (mode === 'rest') open({ k: 'name', id, name: '', c: '', one: true });
  },
  pickPurchase() { open({ k: 'purchase', id: P.id, q: '' }, true); },
  linkPurchase(d) { const t = byId(P.id), b = byId(d.id); close(); save({ action: 'link', id: t.id, to: b.id }, () => { t.of = b.id; t.c = b.c; }, ['Linked to ' + b.n]); },
  unlink() { const t = byId(P.id); close(); save({ action: 'unlink', id: t.id }, () => { if (t.lk) { t.a = t.lk.was; delete t.lk; delete t.raw; delete t.ip; } else delete t.of; }, ['Unlinked']); },
  held() { open({ k: 'held', a: amt(S.data.held[cyc[cyc.length - 1].start] || 0) }); },
  saveHeld() { const c = cyc[cyc.length - 1].start, v = val(P.a); close(); save({ action: 'held', cycle: c, amount: v }, () => { S.data.held[c] = v; }, ['Saved']); },
  saveAdd() {
    const p = P, a = val(p.a), n = p.n.trim(); if (!a) return; close();
    save({ action: 'add', type: p.r ? 'Refund' : 'Expense', merchant: n || p.c, amount: a, category: p.c, by: p.by }, () => S.data.tx.push({ id: 'new' + Date.now(), d: today(), t: clock(Date.now()), n: n || p.c, a, c: p.c, by: p.by, r: p.r || undefined, wait: 1 }), ['Added']);
  },
  fixed(d) { const f = S.data.fixed.find(x => x.id === d.id); open({ k: 'fixed', id: f ? f.id : '', a: amt(f ? f.amount : 0), n: f ? f.name : '', c: f ? f.category : '', how: f ? f.how : 'bank', now: true }); },
  fixedHow() { P.how = P.how === 'instapay' ? 'bank' : 'instapay'; draw(); }, fixedNow() { P.now = !P.now; draw(); },
  saveFixed() { const p = P; if (!p.n.trim() || !p.c || !val(p.a)) return toast('Add a name, amount and category', null, true); close(); save({ action: 'fixedSave', id: p.id, name: p.n, amount: val(p.a), category: p.c, how: p.how, now: p.now }, () => { const f = { id: p.id || 'new', name: p.n, amount: val(p.a), category: p.c, how: p.how, active: true }, i = S.data.fixed.findIndex(x => x.id === p.id); if (i < 0) S.data.fixed.push(f); else S.data.fixed[i] = f; }, ['Saved']); },
  fixedDel() { const id = P.id; open({ k: 'confirm', t: 'Remove it?', s: 'Past cycles stay as they are', y: 'Remove', yes() { close(); save({ action: 'fixedRemove', id }, () => { S.data.fixed = S.data.fixed.filter(f => f.id !== id); }, ['Removed']); } }, true); },
  yes() { P.yes(); },
  fee() { open({ k: 'amount', a: { s: String(S.data.fee), fresh: true }, c: 'Travel', title: 'Foreign bank fee', sub: 'Percent added to foreign charges', hint: 'For new charges only', done: 'Save', on(v) { if (v > 20) return toast('Use 20 or less', null, true); close(); save({ action: 'setting', key: 'fx_fee_pct', value: v }, () => { S.data.fee = v; }, ['Saved']); } }); },
  salary() { open({ k: 'amount', a: amt(cyc[cyc.length - 1].salary), c: 'My savings', title: 'Start a new cycle', sub: 'Only if the salary message didn’t come', hint: 'Starts today and adds fixed payments', done: 'Start', on(v) { if (!(v > 0)) return toast('Enter the salary', null, true); close(); S.ci = -1; save({ action: 'cycle', amount: v }, null, ['New cycle started']); } }); },
  rules() { open({ k: 'rules', q: '' }); }, rule(d) { const r = S.data.rules.find(x => x[0] === d.n); open({ k: 'rule', old: r ? r[0] : '', w: r ? r[0] : '', n: r ? r[2] : '', c: r ? r[1] : '' }, true); },
  saveRule() { const p = P, w = p.w.trim().toUpperCase(); if (!w || !p.c) return toast('Add a word and a category', null, true); back(); save({ action: 'ruleSave', old: p.old, keyword: w, category: p.c, name: p.n }, () => { const i = S.data.rules.findIndex(r => r[0] === p.old), r = [w, p.c, p.n || w]; if (i < 0) S.data.rules.push(r); else S.data.rules[i] = r; }, ['Saved']); if (P) draw(); },
  ruleDel() { const w = P.old; back(); save({ action: 'ruleRemove', keyword: w }, () => { S.data.rules = S.data.rules.filter(r => r[0] !== w); }, ['Removed']); if (P) draw(); },
  me() { S.me = S.me === 'Amr' ? 'Mai' : 'Amr'; store.set('me', S.me); render(); }, key() { open({ k: 'key' }); },
  async face() {
    if (S.lockOn) { if (await faceAsk()) { S.lockOn = false; store.set('face', null); render(); toast('Face ID lock is off'); } else toast('Face ID didn’t confirm, so the lock stays on', null, true); return; }
    const ok = await faceSet(); if (ok === true) { S.lockOn = true; render(); toast('Face ID lock is on'); } else toast(ok, null, true);
  },
  lockmin() { S.lockMin = { 0: 1, 1: 5, 5: 0 }[S.lockMin]; store.set('lockmin', S.lockMin); render(); }, unlock() { unlock(); }, useKey() { lockPage('key'); },
  signout() { S.lockOn = false; S.goldData = null; ['key', 'data', 'at', 'gold', 'face', 'lockmin', 'push', 'pushEnd', 'left'].forEach(k => store.set(k, null)); S.key = null; S.data = null; S.json = ''; S.keyErr = ''; cyc = []; S.ci = -1; S.tab = 'home'; close(); render(true); }
};
document.addEventListener('click', e => {
  if (swiped) { swiped = false; return; }
  if (openRow && !e.target.closest('.acts')) { shut(); return; }
  const k = e.target.closest('[data-k]');
  if (k && P) { if (document.activeElement && document.activeElement.tagName === 'INPUT') document.activeElement.blur(); press(P.k === 'split' ? P.parts[P.on].a : P.a, k.dataset.k); refreshAmt(); return; }
  const b = e.target.closest('[data-a]');
  if (b && b.dataset.a && !b.disabled) { A[b.dataset.a](b.dataset); return; }
  if (e.target.id === 'dim') close();
});
function refreshAmt() { // only touches the number, so nothing else on the panel moves
  if (P.k === 'split') return draw();
  const o = $('amt'), w = document.createElement('div'); w.innerHTML = amount(P.a, P.hint || ''); o.replaceWith(w.firstChild);
  if (P.k === 'add') { $('go').disabled = !val(P.a); $('go').textContent = 'Add ' + amtText(P.a); }
  if (P.k === 'check') $('checksay').innerHTML = checkSay(P);
  if (P.k === 'held') $('heldsum').innerHTML = heldSum(P, calc(cyc.length - 1));
}
document.addEventListener('input', e => {
  const i = e.target;
  if (i.id === 'q') { S.q = i.value; $('list').innerHTML = listHtml(); return; }
  if (!P || !i.dataset.i) return;
  P[i.dataset.i] = i.value;
  if (P.k === 'logo') { clearTimeout(siteWait); siteWait = setTimeout(() => { if (!P || P.k !== 'logo') return; const w = cleanSite(P.q); $('sitesay').textContent = 'Every payment from here gets this logo, on both phones.'; $('sitepic').innerHTML = logoTile(okSite(w) ? w : '', P.c, 40); if (noLogo.has(w)) $('sitesay').textContent = 'No logo found there. Try another address.'; }, 500); return; }
  if (P.k === 'name') { $('sug').innerHTML = sugHtml(P); $('go').disabled = !(P.c && P.name.trim()); }
  if (P.k === 'edit' && i.dataset.i === 'n') { const t = byId(P.id); if (!t.ip && !t.f) $('rem').innerHTML = P.c !== t.c || (P.n.trim() && P.n.trim() !== t.n) ? remHtml(P, t) : ''; }
  const part = { rules: 'rlist', purchase: 'plist' }[P.k];
  if (part) { const w = document.createElement('div'); S.peek = OPENED.includes(P.k); try { w.innerHTML = PANEL[P.k](P); } finally { S.peek = false; } $(part).innerHTML = w.querySelector('#' + part).innerHTML; }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.tagName === 'INPUT' && !e.target.form) e.target.blur();
  if (e.key === 'Escape' && P) back();
  if (P && P.a && e.target.tagName !== 'INPUT' && /^[\d.]$|^Backspace$/.test(e.key) && $('amt')) { press(P.a, e.key === 'Backspace' ? 'del' : e.key); refreshAmt(); }
});
document.addEventListener('submit', async e => {
  e.preventDefault(); if (e.target.dataset.f === 'unlock') { if ($('lkey').value.trim() === S.key) unlocked(); else { $('lkey').value = ''; toast('That key isn’t right', null, true); } return; }
  const two = e.target.dataset.f === 'key2', i = $(two ? 'key2' : 'key'), v = i.value.trim(); if (!v) return;
  const old = S.key; S.key = v; const b = e.target.querySelector('.cta'); b.disabled = true; b.textContent = 'Checking…';
  try {
    const j = await api({ action: 'data' }); store.set('key', v); S.keyErr = ''; S.data = j; S.json = JSON.stringify(j); store.set('data', S.json); S.at = Date.now(); store.set('at', String(S.at)); S.net = 'ok'; S.why = ''; S.ci = -1; build(); if (two) { close(); toast('Connected'); } render(true);
  } catch (x) { S.key = old; const m = x.kind === 'key' ? 'That key isn’t right. Check it and try again.' : x.kind === 'offline' ? 'No internet. Connect and try again.' : 'Couldn’t check it: ' + x.message; if (two) { toast(m, null, true); b.disabled = false; b.textContent = 'Save'; } else { S.keyErr = m; render(); $('key').value = v; } }
});
// pull a panel down to close it
(() => { let y0 = null, d = 0; const e = $('sheet');
  e.addEventListener('pointerdown', x => { if (x.target.closest('.grab,.sh') && !x.target.closest('button')) { y0 = x.clientY; d = 0; e.setPointerCapture(x.pointerId); e.classList.add('drag'); } });
  e.addEventListener('pointermove', x => { if (y0 !== null) { d = Math.max(x.clientY - y0, 0); e.style.transform = `translateY(${d}px)`; } });
  const up = () => { if (y0 === null) return; y0 = null; e.classList.remove('drag'); e.style.transform = ''; if (d > 90) close(); };
  e.addEventListener('pointerup', up); e.addEventListener('pointercancel', up); })();
['gesturestart', 'gesturechange'].forEach(n => document.addEventListener(n, e => e.preventDefault())); // no pinch zoom
// Tapping the clock. iPhone only tells a web app by scrolling the page itself to its top, so the page rests 4 points
// down and the list follows when it is sent to 0 without a finger, a keyboard or a return to the app causing it.
const toTop = () => $('view').scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
let kbAt = 0, fingerAt = 0, backAt = Date.now(), spot = 4, arming = [];
// It moves between 4 and 5 every time: iPhone ignores being sent to a place it thinks it's already at, and it also ignores
// us while its own scroll is still finishing, so this is repeated for a second.
const typing = () => /^(INPUT|TEXTAREA)$/.test((document.activeElement || {}).tagName || '');
const rest = () => { if (typing()) return; spot = spot === 4 ? 5 : 4; scrollTo(0, spot); }, arm = () => { arming.forEach(clearTimeout); arming = [150, 500, 1100].map(t => setTimeout(rest, t)); };
['touchstart', 'touchmove', 'touchend', 'touchcancel'].forEach(n => document.addEventListener(n, () => { fingerAt = Date.now(); if (n === 'touchend' || n === 'touchcancel') arm(); }, { capture: true, passive: true }));
addEventListener('scroll', () => {
  const now = Date.now();
  if (scrollY <= 0 && !P && !S.locked && S.key && S.data && !$('splash') && now - kbAt > 1000 && now - fingerAt > 350 && now - backAt > 800) toTop();
  if (scrollY <= 0) arm();
}, { passive: true });
addEventListener('load', rest); rest();
if (window.visualViewport) { const f = () => { const kb = Math.max(innerHeight - visualViewport.height - visualViewport.offsetTop, 0); document.documentElement.style.setProperty('--kb', (kb > 80 ? kb : 0) + 'px'); if (kb > 80) kbAt = Date.now(); else if (scrollY > 8 || Date.now() - kbAt < 1000) arm(); }; visualViewport.addEventListener('resize', f); visualViewport.addEventListener('scroll', f); }
addEventListener('online', load); addEventListener('offline', () => { S.net = 'off'; status(); });
// The welcome screen: when the app opens, and when you come back after 10 minutes. Tap to skip.
function welcome(ready) {
  const old = $('splash'), sp = old || document.createElement('div'); if (!old) { sp.id = 'splash'; document.body.append(sp); }
  sp.innerHTML = RING(220) + '<div class="name up">Spendoo</div>';
  let gone = false; const go = () => { if (gone) return; gone = true; sp.classList.add('off'); setTimeout(() => sp.remove(), 300); };
  sp.addEventListener('click', () => { if (S.data) go(); });
  setTimeout(() => { if (S.data || !ready) go(); else { sp.classList.add('slow'); ready.then(() => { render(); go(); }); } }, matchMedia('(prefers-reduced-motion:reduce)').matches ? 300 : 1400);
}
let away = 0, beat = 0, fresh = false; // fresh: an update is ready for the next time you open the app
const left = () => { if (S.key && !S.locked) store.set('left', String(Date.now())); };
addEventListener('pagehide', left);
document.addEventListener('visibilitychange', () => {
  backAt = Date.now();
  if (document.hidden) { away = Date.now(); left(); S.hide = true; $('cover').hidden = false; if (S.data && S.key) render(); return; }
  if (S.lockOn && S.key && away && Date.now() - away >= S.lockMin * 60000) lock();
  if (away && Date.now() - away > 18e5 && !P && !S.pending) { if (fresh) return location.reload(); if (navigator.serviceWorker) navigator.serviceWorker.getRegistration().then(r => r && r.update()).catch(() => {}); }
  if (S.key && S.data && away && Date.now() - away >= 6e5) setTimeout(() => { if (!document.hidden) welcome(); $('cover').hidden = true; }, 250); // back after 10 minutes; the pause lets a tapped notification go first
  else $('cover').hidden = true;
  tapped(); setTimeout(tapped, 700); setTimeout(tapped, 2500);
  if (S.key && !S.pending) { if (S.data) { build(); render(); } load().then(goldTick); }
});
setInterval(() => { if (!document.hidden && !P && !S.pending && S.key && S.net !== 'off') { load('quiet'); if (++beat % 6 === 0) goldTick(); } }, 10000); // a new payment shows within about 10 seconds

// Some iPhones report a Home Screen app as shorter than the screen by the height of the status bar,
// which leaves the bottom bar floating too high. Measure it and make up the difference.
function fit() {
  const root = document.documentElement, probe = document.createElement('div'); probe.style.cssText = 'position:fixed;top:0;height:env(safe-area-inset-top);width:0'; document.body.appendChild(probe);
  const top = probe.offsetHeight; probe.remove();
  const alone = navigator.standalone === true || matchMedia('(display-mode:standalone)').matches, short = Math.max(screen.height, screen.width) - innerHeight;
  const gap = alone && innerHeight > innerWidth && top > 20 && Math.abs(short - top) <= 6 ? short : 0;
  root.style.setProperty('--gap', gap + 'px'); root.style.setProperty('--H', innerHeight + gap + 'px');
}
fit(); addEventListener('resize', fit); addEventListener('orientationchange', () => setTimeout(fit, 300)); setTimeout(fit, 600);

// ---------------------------------------------------------------- moving between screens
const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
function slide(dir, change) {
  const v = $('view');
  if (calm() || !v.animate) return change();
  const g = v.cloneNode(true), y = v.scrollTop; g.removeAttribute('id'); g.className = 'ghost'; g.setAttribute('aria-hidden', 'true'); g.inert = true; g.querySelectorAll('[id]').forEach(e => e.removeAttribute('id'));
  document.querySelectorAll('.ghost').forEach(e => e.remove()); v.before(g); g.scrollTop = y; change();
  const o = { duration: dir === 'fade' ? 150 : 320, easing: 'cubic-bezier(.2,.8,.2,1)' }, end = () => { g.remove(); v.style.zIndex = ''; g.style.zIndex = ''; };
  let an;
  if (dir === 'fade') an = v.animate([{ opacity: 0 }, { opacity: 1 }], o);
  else if (dir === 'push') { v.style.zIndex = 1; g.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateX(-28%)', opacity: .4 }], o); an = v.animate([{ transform: 'translateX(100%)' }, { transform: 'none' }], o); }
  else { g.style.zIndex = 1; v.animate([{ transform: 'translateX(-28%)', opacity: .4 }, { transform: 'none', opacity: 1 }], o); an = g.animate([{ transform: 'none' }, { transform: 'translateX(100%)' }], o); }
  an.onfinish = an.oncancel = end;
}
function drill(change) { const { tab, filter, q, find, ci, year, gold, goals } = S; S.trail.push({ s: { tab, filter, q, find, ci, year, gold, goals }, y: $('view').scrollTop }); slide('push', () => { change(); render(true); }); }

// ---------------------------------------------------------------- swipes and pull to refresh
let swiped = false, openRow = null;
function shut() { if (!openRow) return; const e = openRow; openRow = null; e.querySelector('.tx').style.transform = ''; setTimeout(() => { if (openRow !== e) e.classList.remove('mv'); }, 230); }
(() => {
  const v = $('view'), W = 166, pull = $('pull'); let st = null;
  pull.innerHTML = RING(44);
  v.addEventListener('touchstart', e => {
    swiped = false; if (e.touches.length > 1 || P) { st = null; return; }
    const t = e.touches[0], row = e.target.closest('.swp'); st = { x: t.clientX, y: t.clientY, row, base: row && row === openRow ? -W : 0, mode: '', top: v.scrollTop <= 0, chips: e.target.closest('.chips') };
    if (openRow && row !== openRow) { shut(); st.row = null; swiped = true; }
  }, { passive: true });
  v.addEventListener('touchmove', e => {
    if (!st) return; const t = e.touches[0], dx = t.clientX - st.x, dy = t.clientY - st.y;
    if (!st.mode) {
      if (Math.abs(dx) < 9 && Math.abs(dy) < 9) return;
      const side = Math.abs(dx) > Math.abs(dy) * 1.3 && !st.chips;
      st.mode = side && st.x < 28 && dx > 0 && S.trail.length ? 'edge' : side && st.row && (dx < 0 || st.base) ? 'row' : !side && dy > 0 && st.top ? 'pull' : 'none';
      if (st.mode === 'row') { st.row.classList.add('mv'); st.row.querySelector('.tx').classList.add('drag'); }
    }
    st.dx = dx; st.dy = dy;
    if (st.mode === 'row') { if (e.cancelable) e.preventDefault(); swiped = true; const m = Math.min(st.base + dx, 0); st.now = m < -W ? -W + (m + W) * .25 : m; st.row.querySelector('.tx').style.transform = `translateX(${st.now}px)`; }
    if (st.mode === 'pull') { const k = Math.min(dy / 100, 1); pull.style.opacity = Math.min(k * 2, 1); pull.style.setProperty('--k', k); pull.firstChild.style.transform = `rotate(${k * 100 - 100}deg)`; }
  }, { passive: false });
  const end = () => {
    if (!st) return; const s = st; st = null;
    if (s.mode === 'row') { const x = s.row.querySelector('.tx'); x.classList.remove('drag'); if (s.now < (s.base ? -W * .75 : -W * .3)) { x.style.transform = `translateX(${-W}px)`; openRow = s.row; } else { openRow = s.row; shut(); } setTimeout(() => { swiped = false; }, 350); }
    if (s.mode === 'edge' && s.dx > 60) { swiped = true; setTimeout(() => { swiped = false; }, 350); A.goBack(); }
    if (s.mode === 'pull') { pull.style.opacity = ''; pull.firstChild.style.transform = ''; if (s.dy > 95) { pull.classList.add('go'); const t0 = Date.now(); (S.tab === 'insights' && S.gold ? loadGold(true) : load('fresh')).then(() => setTimeout(() => pull.classList.remove('go'), Math.max(500 - (Date.now() - t0), 0))); } }
  };
  v.addEventListener('touchend', end); v.addEventListener('touchcancel', end); v.addEventListener('scroll', () => { if (openRow && (!st || st.mode !== 'row')) shut(); }, { passive: true });
})();

// ---------------------------------------------------------------- Face ID lock
// Uses a passkey that never leaves the phone's own keychain. It guards the screen; the key itself is still stored on this phone.
const rnd = n => crypto.getRandomValues(new Uint8Array(n)), b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))), unb = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function faceSet() {
  if (!window.PublicKeyCredential || !navigator.credentials) return 'This phone can’t do Face ID in web apps';
  try {
    const c = await navigator.credentials.create({ publicKey: { challenge: rnd(32), rp: { name: 'Spendoo', id: location.hostname }, user: { id: rnd(16), name: 'Spendoo lock', displayName: 'Spendoo lock' }, pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }], authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required', residentKey: 'preferred' }, timeout: 60000 } });
    store.set('face', b64(c.rawId)); return store.get('face') ? true : 'This phone wouldn’t save the setting';
  } catch (e) { return e.name === 'NotAllowedError' ? 'Face ID was cancelled' : 'Face ID couldn’t be set up'; }
}
async function faceAsk() {
  try {
    const c = await navigator.credentials.get({ publicKey: { challenge: rnd(32), rpId: location.hostname, allowCredentials: [{ type: 'public-key', id: unb(store.get('face')), transports: ['internal'] }], userVerification: 'required', timeout: 60000 } });
    return !!(new Uint8Array(c.response.authenticatorData)[32] & 4); // 4 = the phone really checked Face ID or passcode
  } catch (e) { return false; }
}
function lockPage(mode) {
  $('lock').innerHTML = RING(104) + '<div class="name" style="font-size:38px;margin-top:20px">Spendoo</div>' + (mode === 'key'
    ? '<form data-f="unlock" style="width:100%;display:flex;flex-direction:column;align-items:center"><input id="lkey" type="password" placeholder="Secret key" autocomplete="off" autocapitalize="off" aria-label="Secret key"><button class="cta" style="margin-top:12px">Unlock</button></form><button class="alt2" data-a="unlock">Use Face ID</button>'
    : `<button class="cta" data-a="unlock">Unlock</button>${mode === 'failed' ? '<button class="alt2" data-a="useKey">Use the secret key instead</button>' : ''}`);
}
const freeze = on => { ['view', 'tabs', 'sheet'].forEach(i => { $(i).inert = on || (i !== 'sheet' && !!P); }); };
function lock() { S.locked = true; S.hide = true; $('lock').hidden = false; lockPage(''); freeze(true); setTimeout(() => { if (S.locked && !document.hidden) unlock(); }, 350); }
function unlocked() { setTimeout(goTo); S.locked = false; $('lock').hidden = true; $('lock').innerHTML = ''; freeze(false); render(); }
async function unlock() { if (S.asking) return; S.asking = true; const ok = await faceAsk(); S.asking = false; if (ok) unlocked(); else if (S.locked) lockPage('failed'); }

// ---------------------------------------------------------------- notifications
const pushSub = async () => { const r = await navigator.serviceWorker.ready; return r.pushManager ? r.pushManager.getSubscription() : null; };
const subBody = s => { const j = s.toJSON(); return { endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth, who: S.me }; };
async function pushOn() {
  if (!('Notification' in window) || !('serviceWorker' in navigator) || !('PushManager' in window)) return 'Open Spendoo from your Home Screen first';
  try {
    if (await Notification.requestPermission() !== 'granted') return 'Not allowed. Check iPhone Settings, Notifications, Spendoo';
    const k = await api({ action: 'push', what: 'key' }), r = await navigator.serviceWorker.ready, b = k.key.replace(/-/g, '+').replace(/_/g, '/');
    const old = await r.pushManager.getSubscription(); if (old) await old.unsubscribe();
    const s = await r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: unb(b + '='.repeat((4 - b.length % 4) % 4)) });
    await api({ action: 'push', what: 'on', ...subBody(s) }); S.push = true; store.set('push', '1'); store.set('pushEnd', s.endpoint); return true;
  } catch (e) { return 'Didn’t work: ' + (e.message || e.name); }
}
async function pushOff() { S.push = false; store.set('push', null); try { const s = await pushSub(); if (s) { await api({ action: 'push', what: 'off', ...subBody(s) }).catch(() => {}); await s.unsubscribe(); } } catch (e) {} return true; }
async function pushTest() {
  toast('Lock your phone in 3 seconds'); const t0 = Date.now();
  try { const s = await pushSub(); if (!s) { S.push = false; store.set('push', null); render(); return toast('Turn it on again', null, true); } await api({ action: 'push', what: 'test', ...subBody(s) }); toast('Sent'); } catch (e) { if (e.kind !== 'app' && away > t0) toast('Test sent. Check your notifications'); else toast('Test failed: ' + (e.message || 'no connection'), null, true); }
}
// A tapped notification leaves the payment's id; open it once the app is unlocked and has the payment.
async function tapped() { try { const c = await caches.open('spendoo-open'), r = await c.match('id'); if (r) { await c.delete('id'); S.goto = await r.text(); goTo(); } } catch (e) {} }
async function goTo(again) {
  if (!S.goto || S.locked || !S.key) return;
  const t = S.data && byId(S.goto); if (!t && !again) { toast('Opening your payment…'); await load(); return goTo(true); }
  S.goto = ''; if (!t) return toast('That payment isn’t here any more', null, true);
  if (P) close(); A.open({ id: t.id });
}

// ---------------------------------------------------------------- start
(async () => {
  try { const d = JSON.parse(store.get('data') || 'null'); if (d && d.tx && S.key) { S.data = d; S.json = JSON.stringify(d); S.at = +store.get('at') || 0; build(); } } catch (e) {}
  const sp = $('splash'), q = new URLSearchParams(location.search).get('open'), gap = Date.now() - (+store.get('left') || 0);
  if (S.key && S.lockOn && (gap < 0 || gap >= S.lockMin * 60000)) lock(); // a tapped notification reloads the page; that isn't leaving
  if (!S.key) { sp.remove(); render(); }
  else {
    try { S.goldData = JSON.parse(store.get('gold')); } catch (e) {}
    const l = load(); l.then(goldTick); render(); S.push = store.get('push') === '1';
    if (q) { S.goto = q; history.replaceState(null, '', './'); goTo(); } l.then(async () => { await tapped(); goTo(); });
    if (S.push) pushSub().then(s => { if (!s) { S.push = false; store.set('push', null); if (S.tab === 'settings') render(); } else if (s.endpoint !== store.get('pushEnd')) api({ action: 'push', what: 'on', ...subBody(s) }).then(() => store.set('pushEnd', s.endpoint)).catch(() => {}); }).catch(() => {});
    if (q && S.data) sp.remove(); else welcome(l); // a tapped notification goes straight to the payment
  }
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    let had = !!navigator.serviceWorker.controller; // a new version arrived: it's used the next time you open the app, never while you're looking
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (had) fresh = true; had = true; });
    navigator.serviceWorker.addEventListener('message', e => { if (e.data && e.data.open) tapped(); });
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
  }
})();
})();
