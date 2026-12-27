// ==UserScript==
// @name         Losses RCA: بيانات Minutes للموقع
// @namespace    egypt-transfer-losses-rca
// @version      1.0
// @description  بيقرا البيك والتوتات الضايعة لآخر 4 أيام من Minutes ويبعتها للموقع. قراية بس من Minutes.
// @match        https://minutes-central-warehouse.noon.team/*
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @connect      script.google.com
// @connect      script.googleusercontent.com
// @noframes
// ==/UserScript==
(() => {
  const WH = ['CAIID01', 'CAIID02', 'CAIID03', 'CAIID04', 'CAIID05', 'CAIID06', 'CAIID07'], user = (x) => String(x || '').split('@')[0];
  const api = async (name, body) => { const r = await fetch('/_svc/mx-instant-api-cwm/web-tool/' + name, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }); if (!r.ok) throw new Error(name + ' ' + r.status); return (await r.json()).data || []; };
  const pages = async (name, body) => { const all = []; for (let offset = 0; offset < 30000; offset += 1000) { const a = await api(name, { ...body, warehouses: WH, offset, numberOfRows: 1000 }); all.push(...a); if (a.length < 1000) break; } return all; };
  const day = (n) => new Date(Date.now() - n * 864e5).toLocaleDateString('en-CA', { timeZone: 'Africa/Cairo' });

  async function collect() {
    const days = [4, 3, 2, 1].map(day), pickers = [], totes = [];
    for (const d of days) {
      const range = { dataDateFrom: d, dataDateTo: d };
      const jobs = await pages('picking-jobs-view', range), sorts = await pages('batch-sortation-view', { ...range, statusList: ['closed', 'in_progress'] }), final = await pages('final-totes-view', range);
      const by = {}, picker = {}, sorter = {}, viaSort = {};
      for (const j of jobs) {
        const u = user(j.picker), q = (s) => (j.reports || []).filter((r) => r.status === s).reduce((n, r) => n + r.qty, 0);
        if (!u) continue;
        picker[j.picking_job_nr] = u;
        for (const t of j.picking_type === 'multi_store_picking' ? j.totes || [] : []) (viaSort[t.tote_code] ??= new Set()).add(u);
        if (j.picking_type !== 'multi_store_picking') continue;
        const x = (by[u] ??= [d, u, 0, 0, 0, 0, 0]);
        x[2] += q('picked'); x[3] += q('missing_in_ds_putaway'); x[4] += q('putaway_in_ds_completed'); x[5] += q('skipped'); x[6]++;
      }
      pickers.push(...Object.values(by));
      for (const s of sorts) for (const c of s.destination_container_details || []) { (sorter[c.container_barcode] ??= new Set()).add(user(s.sorter)); if (picker[s.picking_job_nr]) (viaSort[c.container_barcode] ??= new Set()).add(picker[s.picking_job_nr]); }
      for (const t of final) if (t.picked_qty > 0 && t.putaway_missing === t.picked_qty && !t.putaway_completed) {
        const who = new Set([...(viaSort[t.tote_version] || []), ...(viaSort[t.tote_code] || [])]); if (!who.size && picker[t.job_nr]) who.add(picker[t.job_nr]);
        totes.push([d, t.tote_code, t.tote_version, t.source_warehouse, t.destination_store_code, t.picked_qty, t.sku_count, String(!!t.received_in_ds), t.picked_at || '', t.job_nr || '', [...who].join(' '), [...(sorter[t.tote_version] || [])].filter(Boolean).join(' '), t.pallet_barcode || '']);
      }
    }
    return { days, pickers, totes };
  }
  const send = (body) => new Promise((ok, no) => GM_xmlhttpRequest({ method: 'POST', url: GM_getValue('url', ''), data: JSON.stringify({ action: 'save', key: GM_getValue('key', ''), ...body }), headers: { 'content-type': 'text/plain' }, timeout: 120000, onload: (r) => { try { const j = JSON.parse(r.responseText); j.ok ? ok(j.saved) : no(new Error(j.error === 'key' ? 'المفتاح غلط' : j.error)); } catch { no(new Error('رد مش مفهوم')); } }, onerror: () => no(new Error('مفيش اتصال')), ontimeout: () => no(new Error('الوقت خلص')) }));

  let busy = false;
  async function run(show) {
    if (busy || !GM_getValue('url') || !GM_getValue('key')) { if (show && !busy) alert('اعمل الربط الأول من قايمة Tampermonkey'); return; }
    busy = true;
    try { const s = await send(await collect()); GM_setValue('last', Date.now()); if (show) alert(`اتبعت: ${s.Pickers} سطر بيك و${s.Full_Totes} توت ضايع`); }
    catch (e) { console.error('losses-rca', e); if (show) alert('محصلش: ' + e.message); }
    finally { busy = false; }
  }
  GM_registerMenuCommand('ابعت بيانات الـLosses دلوقتي', () => run(true));
  GM_registerMenuCommand('ربط بالموقع', () => { const u = prompt('رابط الـ Web app (بينتهي بـ /exec)', GM_getValue('url', '')); if (u && /^https:\/\/script\.google\.com\/.+\/exec$/.test(u.trim())) GM_setValue('url', u.trim()); else if (u) return alert('الرابط غلط'); const k = prompt('WRITE_KEY'); if (k) GM_setValue('key', k.trim()); });
  // مرة كل 3 ساعات طول ما الصفحة مفتوحة
  const auto = () => { if (Date.now() - GM_getValue('last', 0) > 108e5) run(false); };
  setTimeout(auto, 20000); setInterval(auto, 6e5);
})();
