{
  // جداول آخر يومين: بتيجي جاهزة من Apps Script، أول صف أسامي الأعمدة
  for (const id of ['window', 'cpo', 'sort3', 'pick3', 'fulltotes']) dash.loader(id, { fn: ({ answer }) => { const v = answer.values || [], h = v[0] || []; return { rows: v.slice(1).map((r) => Object.fromEntries(h.map((k, i) => [k, r[i]]))) }; } });
  const rate = (pick, sort, people) => {
    const m = new Map();
    for (const [role, rows, qty] of [['بيكر', pick, 'picked'], ['سورتر', sort, 'handled']]) for (const r of rows) {
      const id = role + '|' + r.user, k = String(r.user).match(/^([a-z]+)0*(\d+)([a-z]*)/i), w = k && people.find((x) => x.key === k[1].toLowerCase() + k[2] && (!x.letter || k[3] === 'tmp' || x.letter === (k[3][0] || '').toLowerCase()));
      const p = m.get(id) || { role, user: r.user, name: w ? w.name : r.user, shift: w?.shift || 'مش معروف', handled: 0, missing: 0, list: [] };
      if (+r[qty] > 0) { p.handled += +r[qty]; p.missing += +r.missing; p.list.push([r.date, +r.missing, +r[qty]]); }
      m.set(id, p);
    }
    const all = [...m.values()].filter((p) => p.handled > 0), avg = (role) => { const a = all.filter((p) => p.role === role); return d3.sum(a, (p) => p.missing) / (d3.sum(a, (p) => p.handled) || 1); }, base = { 'بيكر': avg('بيكر'), 'سورتر': avg('سورتر') };
    return all.map(({ list, ...p }) => { const rate = p.missing / p.handled, x = base[p.role] ? rate / base[p.role] : 0; return { ...p, rate, average: base[p.role], days: new Set(list.map((l) => l[0])).size, grade: p.handled < 300 ? 'شغل قليل' : x <= .5 ? 'ممتاز' : x <= 1 ? 'كويس' : x <= 2 ? 'محتاج متابعة' : 'ضعيف', trend: list.sort((a, b) => a[0] < b[0] ? -1 : 1).map((l) => `${+l[0].slice(8)}/${+l[0].slice(5, 7)}: ${l[1]} من ${d3.format(',')(l[2])}`).join('، ') }; }).sort((a, b) => (a.handled < 300) - (b.handled < 300) || b.rate - a.rate);
  };
  dash.calc('cpodays', { inputs: ['cpo'], fn: (cpo) => d3.groups(cpo, (r) => r.date).sort((a, b) => a[0] < b[0] ? 1 : -1).map(([date, rows]) => { const top = (k) => d3.rollups(rows, (a) => d3.sum(a, (r) => r.value), (r) => r[k] || 'من غير قسم').sort((a, b) => b[1] - a[1])[0]?.[0]; return { date, units: d3.sum(rows, (r) => r.units), value: d3.sum(rows, (r) => r.value), totes: new Set(rows.map((r) => r.tote)).size, store: top('store'), category: top('category') }; }) });
  dash.calc('whotote', { inputs: ['totes', 'fulltotes', 'people'], fn: (totes, full, people) => totes.map((t) => {
    const f = full.filter((x) => x.tote === t['Tote (container)']).sort((a, b) => a.date < b.date ? 1 : -1)[0];
    const names = (s) => String(s || '').split(' ').filter(Boolean).map((u) => { const k = u.match(/^([a-z]+)0*(\d+)([a-z]*)/i), w = k && people.find((x) => x.key === k[1].toLowerCase() + k[2]); return w ? w.name : u; }).join('، ');
    return { tote: t['Tote (container)'], pickers: f ? names(f.pickers) || 'مش متسجل في Minutes' : 'مش في بيانات Minutes', sorters: f ? names(f.sorters) || 'من غير سورتيشن' : null, qty: f ? +f.qty : t['Units in tote'], missing: t['Units missing'], other: (f ? +f.qty : t['Units in tote']) - t['Units missing'], received: f ? (String(f.received) === 'true' ? 'أيوه' : 'لأ') : null, picked_at: f ? String(f.picked_at).replace('T', ' ').slice(0, 16) : null, job: f?.job };
  }) });

  const N0 = d3.format(',.0f'), PC = d3.format('.2%'), WAIT = 'لسه مفيش بيانات. شغّل سكريبت Minutes مرة علشان تتبعت', C = { 'ضعيف': 'bad', 'محتاج متابعة': 'warn', 'ممتاز': 'ok' };
  let day = '';
  const get = (id) => {
    if (id === 'rating') { const a = ['pick3', 'sort3', 'people'].map(get); return a.every(Boolean) ? rate(...a.slice(0, 2).map((r) => day ? r.filter((x) => x.date === day) : r), a[2]) : null; }
    if (id === 'cpodays' && day) { const g = dash.data(id), next = new Date(Date.parse(day + 'T00:00:00Z') + 864e5).toISOString().slice(0, 10); return g.status === 'ok' ? g.data.filter((r) => r.date === next) : null; }
    const g = dash.data(id); return g.status === 'ok' ? g.data : null; };
  const put = (n, fn) => dash.draw(n, (el) => { el.textContent = fn() ?? '—'; });
  const rated = () => get('rating')?.filter((p) => p.grade !== 'شغل قليل');
  const days = (k) => { const w = get('window')?.find((r) => r.kind === k); return w?.days ? w.days.split(' ').map((d) => +d.slice(8) + '/' + +d.slice(5, 7)).join('، ') : null; };
  put('g-bad', () => rated()?.filter((p) => /ضعيف|متابعة/.test(p.grade)).length); put('g-all', () => rated()?.length);
  put('g-pd', () => days('pickers')); put('g-sd', () => days('sorters'));
  for (const [n, role] of [['g-pavg', 'بيكر'], ['g-savg', 'سورتر']]) put(n, () => { const p = get('rating')?.find((x) => x.role === role); return p && PC(p.average); });
  for (const [n, role] of [['g-pick', 'بيكر'], ['g-sort', 'سورتر']]) dash.draw(n, (el) => {
    const rows = (rated() || []).filter((p) => p.role === role).slice(0, 10), max = d3.max(rows, (p) => p.rate) || 1;
    if (!rows.length) { el.textContent = get('rating') ? WAIT : ''; return; }
    el.replaceChildren(...rows.map((p) => { const mk = (c, t) => { const e = document.createElement('div'); e.className = c; if (t != null) e.textContent = t; return e; }, sm = (t) => { const e = document.createElement('small'); e.textContent = t; return e; }, row = mk('bar'), lab = mk('lab', p.name), trk = mk('trk'), i = document.createElement('i'), val = mk('val', PC(p.rate)); lab.append(sm(p.user)); val.append(sm(N0(p.missing) + ' من ' + N0(p.handled))); i.style.width = 100 * p.rate / max + '%'; i.style.background = p.grade === 'ضعيف' ? 'var(--color-bad)' : dash.colors[0]; trk.append(i); row.append(lab, trk, val); return row; }));
  });
  const fill = (tb, rows, none) => { const ths = [...tb.closest('table').querySelectorAll('th')]; if (!rows?.length) { const tr = tb.insertRow ? document.createElement('tr') : null, td = document.createElement('td'); td.colSpan = ths.length; td.textContent = rows ? none : ''; tr.append(td); tb.replaceChildren(tr); return; } tb.replaceChildren(...rows.map((r) => { const tr = document.createElement('tr'); for (const th of ths) { const td = document.createElement('td'), x = r[th.dataset.field], f = th.dataset.f; if (typeof x === 'number') { td.className = 'n'; td.textContent = f === 'p' ? PC(x) : N0(x); } else { td.className = f === 'c' ? 'c' : f === 'w' ? 'w' : f === 'g' ? C[x] || '' : ''; td.textContent = x ?? ''; } tr.append(td); } return tr; })); };
  const f = { role: '', grade: '', shift: '', name: '' };
  dash.draw('t-rate', (tb) => fill(tb, get('rating')?.filter((p) => (!f.role || p.role === f.role) && (!f.grade || p.grade === f.grade) && (!f.shift || p.shift === f.shift) && (!f.name || (p.name + ' ' + p.user).toLowerCase().includes(f.name))), 'مفيش حد بالاختيار ده'));
  dash.draw('t-cpo', (tb) => fill(tb, get('cpodays'), 'معرفش يقرا شيت Daily CPO'));
  dash.draw('t-who', (tb) => fill(tb, get('whotote'), 'مفيش توتات ضايعة بالكامل'));
  const DR = ['g-bad', 'g-all', 'g-pavg', 'g-savg', 'g-pick', 'g-sort', 'r-shift', 't-rate', 't-cpo'];
  dash.draw('r-day', (s) => { const w = get('window')?.find((r) => r.kind === 'sorters')?.days?.split(' ') || []; s.replaceChildren(new Option('اليومين مع بعض', ''), ...w.slice().reverse().map((d) => new Option('شغل يوم ' + +d.slice(8) + '/' + +d.slice(5, 7), d))); s.value = w.includes(day) ? day : (day = ''); s.onchange = () => { day = s.value; DR.forEach((n) => dash.draw(n)); }; });
  dash.draw('r-shift', (s) => { const v = [...new Set((get('rating') || []).map((p) => p.shift))]; s.replaceChildren(new Option('كل الشيفتات', ''), ...v.map((x) => new Option(x))); s.value = v.includes(f.shift) ? f.shift : (f.shift = ''); s.onchange = () => { f.shift = s.value; dash.draw('t-rate'); }; });
  for (const [id, k] of [['r-role', 'role'], ['r-grade', 'grade'], ['r-name', 'name']]) document.getElementById(id).addEventListener('input', (e) => { f[k] = e.target.value.trim().toLowerCase(); dash.draw('t-rate'); });
}
