/**
 * نواقص التحويلات: بيدي الموقع الأعمدة دي بس، قراية بس، وبمفتاح سري.
 * script.google.com ← New project ← الزق الكود ← شغّل setup مرة واحدة ← Deploy ← Web app
 */
const LOSSES = '1HXpGBvFzrmBeP6Hm0e9_jccR5qdDQ4PNueEC1P-9JO4';
const CPO = '1v7iTcS4nE9mxWheZB7Iv-G2zLSGuyfEvripv_oImV4A';
const STAGE = '1OAZl-lph-xRAThkBkgL6qBJsapEt_ou3yIGjegtIWsc';
const ATTENDANCE = '1oLGVefNw3iUSF05o7LJpwkW0LpRmBWCwLuSgEgkPYj8';

// اسم المصدر: [الشيت، التاب، أول صف، أول عمود، آخر صف، عدد الأعمدة]
const RANGES = {
  summary: [LOSSES, 'Summary', 1, 1, 60, 16],
  facility: [LOSSES, 'Summary', 30, 1, 75, 16],
  hours: [LOSSES, 'Hourly_Trend', 4, 1, 34, 20],
  barcodes: [LOSSES, 'Barcodes', 4, 1, 2000, 13],
  categories: [LOSSES, 'Categories', 4, 1, 300, 12],
  stores: [LOSSES, 'Stores', 4, 1, 300, 14],
  top20: [LOSSES, 'Top20_Barcodes', 4, 1, 600, 24],
  totes: [LOSSES, 'Full_Missing_Totes', 4, 1, 1000, 13],
  hcage: [LOSSES, 'H_Cage', 4, 1, 1000, 17],
  qcdone: [LOSSES, 'Losses and QC done', 7, 1, 1000, 21],
  swapsrc: [LOSSES, 'Swaps_Missing_vs_Excess', 4, 1, 1000, 8],
  pickers: [LOSSES, 'Pickers_Sorters', 4, 1, 600, 7],
  damage: [LOSSES, 'Damage', 4, 1, 1000, 7],
  logic: [LOSSES, 'QC Logic', 1, 1, 1000, 3],
  names: [ATTENDANCE, 'Daily Attendance', 5, 4, 1500, 2],
  roster: [ATTENDANCE, 'Daily Attendance', 5, 13, 1500, 3]
};

/**
 * شغّلها مرة واحدة: بتعمل مفتاحين وتكتبهم في الـ Execution log، وبتعمل شيت خاص بيك لبيانات البيك.
 * KEY للموقع (قراية بس)، و WRITE_KEY لسكريبت Minutes. لو شغلتها تاني المفاتيح القديمة تقف.
 */
function setup() {
  const p = PropertiesService.getScriptProperties(), make = () => (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '');
  [LOSSES, ATTENDANCE, CPO, STAGE].forEach((id) => SpreadsheetApp.openById(id).getName());
  if (!p.getProperty('STORE')) {
    const ss = SpreadsheetApp.create('Losses RCA - Minutes data');
    ss.getSheets()[0].setName('Pickers').appendRow(PICK_HEAD);
    ss.insertSheet('Full_Totes').appendRow(TOTE_HEAD);
    p.setProperty('STORE', ss.getId());
  }
  p.setProperty('KEY', make()); p.setProperty('WRITE_KEY', make());
  Logger.log('KEY: ' + p.getProperty('KEY'));
  Logger.log('WRITE_KEY: ' + p.getProperty('WRITE_KEY'));
}

const PICK_HEAD = ['date', 'user', 'picked', 'missing', 'received', 'skipped', 'jobs'];
const TOTE_HEAD = ['date', 'tote', 'version', 'warehouse', 'store', 'qty', 'skus', 'received', 'picked_at', 'job', 'pickers', 'sorters', 'pallet'];

function doPost(e) {
  try {
    const p = PropertiesService.getScriptProperties();
    let b = {};
    try { b = JSON.parse(e.postData.contents) || {}; } catch (err) {}
    if (b.action === 'save') {
      if (!p.getProperty('WRITE_KEY') || String(b.key || '') !== p.getProperty('WRITE_KEY')) return out_({ ok: false, error: 'key' });
      return out_({ ok: true, saved: save_(b) });
    }
    if (!p.getProperty('KEY') || String(b.key || '') !== p.getProperty('KEY')) return out_({ ok: false, error: 'key' });
    const books = {}, data = {}, open = (id) => (books[id] = books[id] || SpreadsheetApp.openById(id));
    // part: main = أرقام اليوم، days = بيانات آخر يومين، ومن غيرها الاتنين مع بعض
    if (b.part !== 'days') for (const id in RANGES) {
      const [book, tab, row, col, last, width] = RANGES[id];
      const sheet = open(book).getSheetByName(tab);
      if (!sheet) throw new Error('التاب مش موجود: ' + tab);
      const rows = Math.min(sheet.getLastRow(), last) - row + 1;
      const w = Math.min(width, sheet.getMaxColumns() - col + 1);
      const v = rows > 0 ? sheet.getRange(row, col, rows, w).getDisplayValues() : [];
      while (v.length && v[v.length - 1].every((x) => x === '')) v.pop();
      data[id] = v;
    }
    // الجزء بتاع آخر يومين لوحده: لو وقع، باقي الموقع يفضل شغال
    if (b.part !== 'main') try { Object.assign(data, days_(open, p.getProperty('STORE'))); } catch (err) { data.warn = [[String(err.message || err)]]; }
    return out_({ ok: true, data });
  } catch (err) {
    return out_({ ok: false, error: String(err.message || err) });
  }
}

const iso_ = (d) => d instanceof Date ? Utilities.formatDate(d, 'Africa/Cairo', 'yyyy-MM-dd') : String(d).replace(/^(\d+)\/(\d+)\/(\d{4}).*$/, (_, m, day, y) => y + '-' + m.padStart(2, '0') + '-' + day.padStart(2, '0'));
const before_ = (day) => new Date(Date.parse(day + 'T00:00:00Z') - 864e5).toISOString().slice(0, 10);

const DAYS = 2; // عدد الأيام اللي بتتقري من Daily CPO والتقييم

/** آخر سطر مليان في تاب Missing، من غير ما نقرا الـ 139 ألف سطر: كل خطوة بتقسم المسافة نصين. */
function lastRow_(sheet) {
  let lo = 1, hi = sheet.getLastRow();
  while (lo < hi) { const mid = Math.ceil((lo + hi) / 2); if (sheet.getRange(mid, 3).getValue() !== '') lo = mid; else hi = mid - 1; }
  return lo;
}

/** آخر يومين في تاب Missing، وسورتيشن اليوم اللي قبل كل يوم فيهم، والبيك اللي جه من Minutes. */
function days_(open, store) {
  const ms = open(CPO).getSheetByName('Missing'), end = lastRow_(ms), from = Math.max(2, end - 1500 * DAYS);
  const raw = ms.getRange(from, 1, end - from + 1, 12).getValues().map((r) => { r[2] = iso_(r[2]); return r; });
  const last = [...new Set(raw.map((r) => r[2]))].filter((d) => /^\d{4}-/.test(d)).sort().slice(-DAYS), work = last.map(before_);
  const lines = raw.filter((r) => last.includes(r[2]) && +r[11] > 0), miss = {};
  for (const r of lines) { const m = (miss[r[1]] = miss[r[1]] || [0, 0]); m[0] += +r[11]; m[1] += +r[8] || 0; }

  const sj = open(STAGE).getSheetByName('Sort_Jobs'), S = sj.getRange(2, 1, Math.max(1, sj.getLastRow() - 1), 16).getValues().map((r) => { r[0] = iso_(r[0]); return r; }).filter((r) => work.includes(r[0]) && r[2]);
  const owner = {}, by = {};
  for (const r of S) {
    const k = r[0] + '|' + r[2], x = (by[k] = by[k] || [r[0], r[2], 0, 0, 0, 0]);
    x[2] += +r[8] || 0;
    for (const t of String(r[15]).split(/\s+/)) if (t) (owner[t] = owner[t] || {})[k] = 1;
  }
  for (const t in owner) if (miss[t]) { const ks = Object.keys(owner[t]), one = new Set(ks.map((k) => k.split('|')[1])).size === 1; if (one) { by[ks[0]][3] += miss[t][0]; by[ks[0]][4] += miss[t][1]; } else for (const k of ks) by[k][5] += miss[t][0]; }

  const st = store ? open(store) : null, all = (n, w) => { const s = st && st.getSheetByName(n); return s && s.getLastRow() > 1 ? s.getRange(2, 1, s.getLastRow() - 1, w).getValues().map((r) => { r[0] = iso_(r[0]); return r; }) : []; };
  const P = all('Pickers', PICK_HEAD.length), pd = [...new Set(P.map((r) => r[0]))].filter((d) => d <= work[work.length - 1]).sort().slice(-DAYS);
  return {
    window: [['kind', 'days'], ['missing', last.join(' ')], ['sorters', work.join(' ')], ['pickers', pd.join(' ')]],
    cpo: [['date', 'tote', 'warehouse', 'store', 'category', 'barcode', 'units', 'value']].concat(lines.map((r) => [r[2], r[1], r[4], r[5], r[6], r[7], +r[11], Math.round((+r[8] || 0) * 100) / 100])),
    sort3: [['date', 'user', 'handled', 'missing', 'value', 'shared']].concat(Object.values(by)),
    pick3: [PICK_HEAD].concat(P.filter((r) => pd.includes(r[0]))),
    fulltotes: [TOTE_HEAD].concat(all('Full_Totes', TOTE_HEAD.length)),
  };
}

/** بيبدّل أيام البيانات اللي جاية من Minutes، وبيحتفظ بآخر 40 يوم. */
function save_(b) {
  const lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    const ss = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('STORE')), days = (b.days || []).filter((d) => /^\d{4}-\d\d-\d\d$/.test(d)), n = {};
    if (!days.length || days.length > 7) throw new Error('days');
    for (const [name, head, rows] of [['Pickers', PICK_HEAD, b.pickers], ['Full_Totes', TOTE_HEAD, b.totes]]) {
      if (!Array.isArray(rows) || rows.length > 5000) throw new Error(name);
      const s = ss.getSheetByName(name), w = head.length, old = s.getLastRow() > 1 ? s.getRange(2, 1, s.getLastRow() - 1, w).getValues() : [];
      const clean = rows.filter((r) => Array.isArray(r) && r.length === w && days.includes(r[0])).map((r) => r.map((x) => typeof x === 'number' ? x : String(x == null ? '' : x).replace(/^[=+@-]/, "'$&").slice(0, 600)));
      const keep = [...old.map((r) => { r[0] = iso_(r[0]); return r; }).filter((r) => !days.includes(r[0])), ...clean], from = [...new Set(keep.map((r) => r[0]))].sort().slice(-40)[0], next = keep.filter((r) => r[0] >= from).sort((x, y) => x[0] < y[0] ? -1 : 1);
      if (old.length) s.getRange(2, 1, old.length, w).clearContent();
      if (next.length) { s.getRange(2, 1, next.length, 1).setNumberFormat('@'); s.getRange(2, 1, next.length, w).setValues(next); }
      n[name] = clean.length;
    }
    return n;
  } finally { lock.releaseLock(); }
}

function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
