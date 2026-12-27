{
const F0 = d3.format(',.0f'), F2 = d3.format('.2%'), P0 = d3.format('.0%');
const FAIL = 'الجزء ده محمّلش من الشيت', NONE = 'مفيش بيانات لليوم ده';
// حالة المصدر: بيرجع الصفوف أو null
const rowsOf = (el, id) => {
  const g = dash.data(id);
  if (g.status !== 'loading') el.classList.remove('dash-skeleton');
  if (g.status === 'ok') return g.data || [];
  if (el.tagName === 'TBODY') el.replaceChildren(...(g.status === 'error' ? [msg(el, FAIL)] : []));
  else el.textContent = g.status === 'error' ? FAIL : '';
  return null;
};
const msg = (el, t) => { const tr = document.createElement('tr'), td = document.createElement('td'); td.colSpan = el.closest('table')?.rows[0]?.cells.length || 1; td.textContent = t; tr.append(td); return tr; };
const word = (name, id, pick) => dash.draw(name, (el) => { const g = dash.data(id), x = g.status === 'ok' && g.data ? pick(g.data) : null; el.textContent = x == null || x === '' ? '—' : x; });
const sum = (k, c = 'value') => (rows) => rows.find((r) => r.key === k)?.[c];
const fm = (f, p) => (rows) => { const x = p(rows); return typeof x === 'number' ? f(x) : x; };

word('day', 'summary', sum('day'));
word('loaded', 'summary', (r) => { const s = r.find((x) => x.key === 'status'), n = sum('loaded', 'note')(r); return s && s.value !== 'Loaded' ? 'التحديث: ' + s.value : String(n || '').replace('Loaded from BigQuery on', 'والشيت اتحدث'); });
for (const [n, k, f] of [['k-units', 'units', F0], ['k-value', 'value', F0], ['k-pct', 'pct', F2], ['k-barcodes', 'barcodes', F0], ['k-stores', 'stores', F0], ['k-exv', 'excess_value', F0], ['k-exu', 'excess_units', F0], ['k-dmv', 'damaged_value', F0], ['k-dmu', 'damaged_units', F0], ['p-totes', 'full_totes', F0], ['p-totesv', 'totes_value', F0], ['p-untr', 'untraced', F0], ['p-h', 'hcage', F0], ['p-sw', 'swapped', F0]]) word(n, 'summary', fm(f, sum(k)));
word('cmp-word', 'compare', (r) => r[1].change == null ? null : r[1].change >= 0 ? 'أعلى من' : 'أقل من');
word('cmp-pct', 'compare', (r) => r[1].change == null ? null : P0(Math.abs(r[1].change)));
word('k-avg', 'compare', (r) => F0(r[1].average));
for (const [n, k, f] of [['p-store', 'store', F0], ['p-rate', 'rate', F2], ['p-pick', 'pick', F0]]) { word(n, 'points', sum(k, 'name')); word(n + 'v', 'points', fm(f, sum(k))); }
word('h-pick', 'points', sum('pick', 'name')); word('h-mark', 'points', sum('mark', 'name'));
word('h-un', 'untraced', (r) => F0(r[0]?.value ?? 0));
word('s-share', 'topshare', (r) => P0(r[0].share)); word('w-share', 'topshare', (r) => P0(r[1].share));
word('r-done', 'progress', (r) => F0(r[0].checked)); word('r-all', 'progress', (r) => F0(r[0].barcodes));
word('q-units', 'qctotal', (r) => F0(r[0].units)); word('q-value', 'qctotal', (r) => F0(r[0].value));
word('x-n', 'swaptotal', (r) => F0(r[0].barcodes));
word('l-sku', 'logicinfo', (r) => F0(r[0].skus)); word('l-stores', 'logicinfo', (r) => r[0].stores);

const bars = (name, id, {rows: sel = (r) => r, label, sub, value, fmt = F0, under}) => dash.draw(name, (el) => {
  const all = rowsOf(el, id); if (!all) return;
  const rows = sel(all.slice()), max = d3.max(rows, value) || 1;
  if (!rows.length) { el.textContent = NONE; return; }
  el.replaceChildren(...rows.map((r, i) => {
    const d = (c, t) => { const e = document.createElement(c === 'small' ? 'small' : 'div'); if (c !== 'small') e.className = c; if (t != null) e.textContent = t; return e; };
    const row = d('bar'), lab = d('lab', label(r)), trk = d('trk'), b = document.createElement('i'), val = d('val', fmt(value(r)));
    if (sub && sub(r)) lab.append(d('small', sub(r)));
    if (under) val.append(d('small', under(r)));
    b.style.width = 100 * value(r) / max + '%'; b.style.background = i ? dash.colors[0] : 'var(--color-bad)';
    trk.append(b); row.append(lab, trk, val); return row;
  }));
});
const by = (c, n) => (r) => r.sort((a, b) => (b[c] || 0) - (a[c] || 0)).filter((x) => x[c] > 0).slice(0, n);
const units = (c) => (r) => F0(r[c]) + ' قطعة', lines = (r) => F0(r.lines) + ' سطر';
bars('fac', 'facility', {rows: (r) => r.filter((x) => x['Missing units'] > 0).sort((a, b) => b['Missing value'] - a['Missing value']), label: (r) => r['WH Facility'], sub: (r) => F0(r['Missing units']) + ' قطعة', value: (r) => r['Missing value'] || 0, under: (r) => F2(r['Missing % of units sent'])});
bars('b-stores', 'stores', {rows: by('Missing Value', 10), label: (r) => r.Store, sub: (r) => r['Store name'], value: (r) => r['Missing Value'], under: units('Missing Qty')});
bars('b-rate', 'stores', {rows: by('Missing % of units sent', 10), label: (r) => r.Store, sub: (r) => r['Store name'], value: (r) => r['Missing % of units sent'], fmt: F2, under: units('Missing Qty')});
bars('b-cats', 'categories', {rows: by('Missing Value', 10), label: (r) => r.Category === '(No category)' ? 'من غير قسم' : r.Category, value: (r) => r['Missing Value'], under: units('Missing Qty')});
bars('b-res', 'results', {label: (r) => r.result, value: (r) => r.lines});
const who = (role) => (r) => by('value', 10)(r.filter((x) => x.role === role && x.named));
bars('b-pick', 'workers', {rows: who('بيكر'), label: (r) => r.name, sub: (r) => r.user, value: (r) => r.value, under: units('units')});
bars('b-sort', 'workers', {rows: who('سورتر'), label: (r) => r.name, sub: (r) => r.user, value: (r) => r.value, under: units('units')});
bars('b-find', 'qcfind', {label: (r) => r.finding, value: (r) => r.value, under: lines});
bars('b-qcu', 'qcusers', {rows: (r) => r.slice(0, 10), label: (r) => r.name, sub: (r) => r.user, value: (r) => r.value, under: lines});

const cols = (name, v, u, avg) => dash.draw(name, (el) => {
  const all = rowsOf(el, 'hours'); if (!all) return;
  const rows = all.filter((r) => r.hour !== 'untraced'), em = parseFloat(getComputedStyle(el).fontSize), W = el.clientWidth || 600, H = 17 * em, top = d3.max(rows, (r) => r[v]);
  el.replaceChildren();
  if (!top) { el.textContent = NONE; return; }
  const L = 3.4 * em, B = 1.8 * em, T = 1.4 * em;
  const x = d3.scaleBand(rows.map((r) => r.hour), [L, W]).padding(.22), y = d3.scaleLinear([0, Math.max(top, avg ? d3.max(rows, (r) => r[avg]) : 0)], [H - B, T]).nice(4);
  const peak = rows.find((r) => r[v] === top), svg = d3.select(el).append('svg').attr('height', H).attr('viewBox', `0 0 ${W} ${H}`).attr('role', 'img').attr('aria-label', `قيمة الناقص بالساعة، الأعلى ${peak.hour} بقيمة ${F0(top)}`);
  for (const t of y.ticks(4)) { svg.append('line').attr('x1', L).attr('x2', W).attr('y1', y(t)).attr('y2', y(t)).style('stroke', 'var(--cds-chart-grid)'); svg.append('text').attr('x', L - .5 * em).attr('y', y(t)).attr('dy', '.32em').attr('text-anchor', 'end').text(F0(t)); }
  const every = W < 34 * em ? 4 : W < 56 * em ? 2 : 1;
  svg.selectAll('rect.b').data(rows).join('rect').attr('x', (r) => x(r.hour)).attr('width', x.bandwidth()).attr('y', (r) => y(r[v])).attr('height', (r) => y(0) - y(r[v])).style('fill', (r) => r === peak ? 'var(--color-bad)' : dash.colors[0]);
  if (avg) svg.append('g').selectAll('line').data(rows).join('line').attr('x1', (r) => x(r.hour) - 2).attr('x2', (r) => x(r.hour) + x.bandwidth() + 2).attr('y1', (r) => y(r[avg])).attr('y2', (r) => y(r[avg])).style('stroke', 'var(--color-fg)').style('stroke-width', 2);
  svg.append('g').selectAll('text').data(rows.filter((r, i) => i % every === 0)).join('text').attr('x', (r) => x(r.hour) + x.bandwidth() / 2).attr('y', H - .4 * em).attr('text-anchor', 'middle').text((r) => r.hour.slice(0, 2));
  svg.append('text').attr('x', x(peak.hour) + x.bandwidth() / 2).attr('y', y(top) - .4 * em).attr('text-anchor', 'middle').style('fill', 'var(--color-fg)').style('font-weight', 600).text(F0(top));
  const tip = document.createElement('div'); tip.className = 'tip'; tip.hidden = true; el.append(tip);
  svg.append('g').selectAll('rect').data(rows).join('rect').attr('x', (r) => x(r.hour) - x.step() * .11).attr('width', x.step()).attr('y', 0).attr('height', H).style('fill', 'transparent')
    .on('pointerenter pointerdown', (e, r) => { tip.hidden = false; tip.textContent = `الساعة ${r.hour}\nالقيمة ${F0(r[v])}\nالقطع ${F0(r[u])}` + (avg ? `\nمتوسط 7 أيام ${F0(r[avg])}` : ''); tip.style.top = T + 'px'; tip.style.left = Math.max(0, Math.min(W - tip.offsetWidth, x(r.hour) - tip.offsetWidth / 2)) + 'px'; })
    .on('pointerleave', () => { tip.hidden = true; });
});
cols('c-pick', 'picked_value', 'picked_units'); cols('c-mark', 'marked_value', 'marked_units', 'average_value');

const GOOD = /^اتلقى|^Active$/, BAD = /^مش |^Inactive$/;
const table = (name, id, keep = (r) => r) => dash.draw(name, (tb) => {
  const all = rowsOf(tb, id); if (!all) return;
  const t = tb.closest('table'); if (!t) return;
  const ths = [...t.querySelectorAll('th')], keys = (t.dataset.rowKey || '').split(','), rows = keep(all.slice());
  if (!rows.length) { tb.replaceChildren(msg(tb, NONE)); return; }
  tb.replaceChildren(...rows.map((r) => {
    const tr = document.createElement('tr');
    tr.dataset.key = keys.length > 1 ? keys.map((k) => encodeURIComponent(r[k] ?? '')).join(',') : String(r[keys[0]] ?? '');
    for (const th of ths) {
      const td = document.createElement('td'), x = r[th.dataset.field], f = th.dataset.f;
      if (typeof x === 'number') { td.className = 'n'; td.textContent = f === 'p' ? F2(x) : F0(x); }
      else { td.className = f === 'c' ? 'c' : f === 'w' ? 'w' : ''; td.textContent = x ?? ''; if (f === 'r' || f === 's') td.classList.add(GOOD.test(x) ? 'ok' : BAD.test(x) ? 'bad' : 'w0'); }
      tr.append(td);
    }
    return tr;
  }));
});
table('t-stores', 'stores'); table('t-cats', 'categories'); table('t-top', 'trace'); table('t-totes', 'totes'); table('t-h', 'hcage'); table('t-qc', 'qcdone'); table('t-swap', 'swapsrc'); table('t-dam', 'damage'); table('t-logic', 'logicpeople');
table('t-work', 'workers', (r) => r.sort((a, b) => b.value - a.value));
table('t-rev', 'workers', (r) => r.filter((x) => x.named && x.status !== 'Active').sort((a, b) => b.value - a.value));
let q = '';
table('t-all', 'barcodes', (r) => q ? r.filter((x) => ['Barcode', 'Category', 'Stores where missing (qty)', 'Stores where excess (qty)', 'WH Facility'].some((c) => String(x[c] ?? '').toLowerCase().includes(q))) : r);
for (const i of document.querySelectorAll('#find')) i.addEventListener('input', () => { q = i.value.trim().toLowerCase(); dash.draw('t-all'); });

// مشاكل كل واحد
const nd = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
word('n-people', 'persontotal', (r) => F0(r[0].people)); word('n-items', 'persontotal', (r) => F0(r[0].detailed));
word('sh-top', 'shifts', (r) => r[0]?.shift); word('sh-share', 'shifts', (r) => r[0] ? P0(r[0].share) : null);
const flt = {role: '', shift: '', name: ''}, opened = new Set();
dash.draw('f-shift', (sel) => { const g = dash.data('shifts'); sel.replaceChildren(new Option('كل الشيفتات', ''), ...(g.status === 'ok' ? g.data || [] : []).map((r) => new Option(r.shift))); sel.value = flt.shift; if (sel.value !== flt.shift) flt.shift = sel.value = ''; sel.onchange = () => { flt.shift = sel.value; dash.draw('cards'); }; });
for (const e of document.querySelectorAll('#f-role')) e.addEventListener('change', () => { flt.role = e.value; dash.draw('cards'); });
for (const e of document.querySelectorAll('#f-name')) e.addEventListener('input', () => { flt.name = e.value.trim().toLowerCase(); dash.draw('cards'); });
dash.draw('cards', (el) => {
  const all = rowsOf(el, 'persons'); if (!all) return;
  const rows = all.filter((p) => (!flt.role || p.role === flt.role) && (!flt.shift || p.shift === flt.shift) && (!flt.name || (p.name + ' ' + p.user).toLowerCase().includes(flt.name)));
  if (!rows.length) { el.textContent = 'مفيش حد بالاختيار ده'; return; }
  el.replaceChildren(...rows.map((p) => {
    const box = nd('details'), s = nd('summary'), nm = nd('div', 'nm', p.name), inn = nd('div', 'in');
    box.open = opened.has(p.id); box.ontoggle = () => box.open ? opened.add(p.id) : opened.delete(p.id);
    nm.append(' ', nd('small', '', p.user));
    s.append(nm, nd('div', 'vl', F0(p.value)), nd('div', 'mut', [p.role, p.shift, p.team].filter(Boolean).join('، ')), nd('div', 'mut', F0(p.units) + ' قطعة في ' + F0(p.totes) + ' توت'));
    if (p.flags) { const f = nd('div', 'fl', p.flags); f.style.gridColumn = '1 / -1'; s.append(f); }
    if (p.items.length) {
      const wrap = nd('div', 'scr'), t = nd('table'), h = nd('tr'), tb = nd('tbody'), th = nd('thead');
      for (const x of ['الصنف', 'الباركود', 'الستور', 'ناقص', 'النتيجة', 'التوت', 'اللوكيشن']) h.append(nd('th', '', x));
      th.append(h); t.append(th, tb); wrap.append(t); inn.append(wrap);
      for (const i of p.items) { const tr = nd('tr'); tr.append(nd('td', 'w', i.item), nd('td', 'c', i.barcode), nd('td', 'c', i.store), nd('td', 'n', F0(i.qty)), nd('td', GOOD.test(i.result) ? 'ok' : BAD.test(i.result) ? 'bad' : '', i.result), nd('td', 'c', i.tote), nd('td', 'w', i.location)); tb.append(tr); }
    } else inn.append(nd('p', 'mut', 'مفيش له أصناف في أغلى 20 باركود، فالشيت فيه الإجمالي بس.'));
    box.append(s, inn); return box;
  }));
});
bars('b-shift', 'shifts', {label: (r) => r.shift, sub: (r) => F0(r.pickers) + ' بيكر، ' + F0(r.sorters) + ' سورتر', value: (r) => r.value, under: units('units')});
bars('b-shavg', 'shifts', {rows: (r) => r.sort((a, b) => b.average - a.average), label: (r) => r.shift, value: (r) => r.average});
table('t-shift', 'shifts');
dash.draw('shift-tops', (el) => {
  const all = rowsOf(el, 'persons'); if (!all) return;
  const g = d3.groups(all, (p) => p.shift);
  el.replaceChildren(...g.map(([shift, ps]) => { const box = nd('div'), ul = nd('ul', 'pts'); box.append(nd('h3', '', 'أعلى 5 في شيفت ' + shift), ul); for (const p of ps.slice(0, 5)) { const li = nd('li'); li.append(nd('span', '', p.name + ' (' + p.role + ')'), nd('b', '', F0(p.value))); ul.append(li); } return box; }));
});

// التنقل بين الصفحات
const root = document.querySelector('.tl'), tabs = [...document.querySelectorAll('.tl .tabs button')], secs = [...document.querySelectorAll('.tl > section')];
let now = 'overview';
const go = (id, link = true) => {
  if (!secs.some((s) => s.id === id)) return;
  now = id;
  for (const s of secs) s.hidden = s.id !== id;
  for (const b of tabs) { const on = b.dataset.go === id; b.setAttribute('aria-selected', on); if (on && link) b.scrollIntoView({block: 'nearest', inline: 'nearest'}); }
  const i = secs.findIndex((s) => s.id === id);
  for (const b of document.querySelectorAll('.tl [data-step]')) b.disabled = !secs[i + +b.dataset.step];
  if (link) dash.setLink(id);
};
const step = (n) => { const s = secs[secs.findIndex((x) => x.id === now) + n]; if (s) { go(s.id); root?.scrollIntoView({block: 'start'}); if (document.fullscreenElement === root) root.scrollTop = 0; } };
for (const b of tabs) b.addEventListener('click', () => go(b.dataset.go));
for (const b of document.querySelectorAll('.tl [data-step]')) b.addEventListener('click', () => step(+b.dataset.step));
document.addEventListener('keydown', (e) => { if (!root?.isConnected || e.ctrlKey || e.altKey || e.metaKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || e.target.isContentEditable) return; if (e.key === 'ArrowLeft' || e.key === 'PageDown') step(1); else if (e.key === 'ArrowRight' || e.key === 'PageUp') step(-1); else return; e.preventDefault(); });
const big = (on) => { root?.classList.toggle('big', on); for (const b of document.querySelectorAll('#present')) { b.setAttribute('aria-pressed', on); for (const s of b.querySelectorAll('.on')) s.hidden = on; for (const s of b.querySelectorAll('.off')) s.hidden = !on; } for (const n of ['c-pick', 'c-mark']) dash.draw(n); };
for (const b of document.querySelectorAll('#present')) b.addEventListener('click', () => { const on = !root.classList.contains('big'); big(on); try { const p = on ? root.requestFullscreen?.() : document.fullscreenElement && document.exitFullscreen(); p?.catch?.(() => {}); } catch {} });
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && root?.classList.contains('big')) big(false); });
window.addEventListener('beforeprint', () => { for (const s of secs) s.hidden = false; });
window.addEventListener('afterprint', () => go(now, false));
const h = location.hash.slice(1); go(secs.some((s) => s.id === h) ? h : now, false);
}
