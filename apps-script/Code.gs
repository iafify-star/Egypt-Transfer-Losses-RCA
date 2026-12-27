/**
 * نواقص التحويلات: بيدي الموقع الأعمدة دي بس، قراية بس، وبمفتاح سري.
 * script.google.com ← New project ← الزق الكود ← شغّل setup مرة واحدة ← Deploy ← Web app
 */
const LOSSES = '1HXpGBvFzrmBeP6Hm0e9_jccR5qdDQ4PNueEC1P-9JO4';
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

/** شغّلها مرة واحدة: بتعمل المفتاح السري وتكتبه في الـ Execution log. لو شغلتها تاني المفتاح القديم يقف. */
function setup() {
  const key = (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '');
  PropertiesService.getScriptProperties().setProperty('KEY', key);
  SpreadsheetApp.openById(LOSSES).getName();
  SpreadsheetApp.openById(ATTENDANCE).getName();
  Logger.log('KEY: ' + key);
}

function doPost(e) {
  try {
    const key = PropertiesService.getScriptProperties().getProperty('KEY');
    let sent = '';
    try { sent = String(JSON.parse(e.postData.contents).key || ''); } catch (err) {}
    if (!key || sent !== key) return out_({ ok: false, error: 'key' });
    const books = {}, data = {};
    for (const id in RANGES) {
      const [book, tab, row, col, last, width] = RANGES[id];
      const sheet = (books[book] = books[book] || SpreadsheetApp.openById(book)).getSheetByName(tab);
      if (!sheet) throw new Error('التاب مش موجود: ' + tab);
      const rows = Math.min(sheet.getLastRow(), last) - row + 1;
      const w = Math.min(width, sheet.getMaxColumns() - col + 1);
      const v = rows > 0 ? sheet.getRange(row, col, rows, w).getDisplayValues() : [];
      while (v.length && v[v.length - 1].every((x) => x === '')) v.pop();
      data[id] = v;
    }
    return out_({ ok: true, data });
  } catch (err) {
    return out_({ ok: false, error: String(err.message || err) });
  }
}

function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
