// طبقة البيانات: بتجيب الشيت من Apps Script وتوزعه على الرسومات
const dash = (() => {
  const loaders = {}, calcs = {}, draws = {}, KEY = 'rca-key', URL_ = 'rca-url';
  let raw = null, state = 'loading', cache = {}, busy = false;
  const store = { get: (k) => { try { return localStorage.getItem(k) || ''; } catch { return ''; } }, set: (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch {} } };
  const $ = (id) => document.getElementById(id);
  const data = (id) => {
    if (cache[id]) return cache[id];
    let r;
    if (calcs[id]) {
      const g = calcs[id].inputs.map(data), bad = g.find((x) => x.status !== 'ok');
      if (bad) r = { status: bad.status, data: null };
      else try { r = { status: 'ok', data: calcs[id].fn(...g.map((x) => x.data)) }; } catch (e) { console.error(id, e); r = { status: 'error', data: null }; }
    } else if (state !== 'ok') r = { status: state, data: [] };
    else try { r = { status: 'ok', data: loaders[id].fn({ answer: { values: raw[id] || [] } }).rows }; } catch (e) { console.error(id, e); r = { status: 'error', data: [], message: e.message }; }
    return (cache[id] = r);
  };
  const run = (n) => { for (const el of document.querySelectorAll('[data-draw="' + n + '"]')) if (!el.closest('[hidden]')) try { draws[n](el); } catch (e) { console.error(n, e); } };
  const all = () => Object.keys(draws).forEach(run);
  const say = (t) => { $('note').textContent = t; };
  const ask = (t) => { $('login').hidden = false; $('app').hidden = true; $('login-err').textContent = t || ''; $('api').value = store.get(URL_) || window.RCA_API || ''; $('api-row').hidden = !!window.RCA_API; };
  async function load() {
    const url = window.RCA_API || store.get(URL_), key = store.get(KEY);
    if (!url || !key) return ask();
    if (busy) return;
    busy = true; $('login').hidden = true; $('app').hidden = false; say('بيقرا الشيت...'); all();
    try {
      const res = await fetch(url, { method: 'POST', body: JSON.stringify({ key }) }), j = await res.json();
      if (!j.ok) { if (j.error === 'key') { raw = null; state = 'loading'; cache = {}; store.set(KEY, ''); ask('المفتاح غلط'); return; } throw new Error(j.error); }
      raw = j.data; state = 'ok'; cache = {}; all(); say('آخر قراية ' + new Date().toLocaleTimeString('ar-EG', { hour: 'numeric', minute: '2-digit' }));
    } catch (e) {
      console.error(e);
      if (!raw) { state = 'error'; cache = {}; all(); }
      say(raw ? 'التحديث فشل، والأرقام دي من آخر قراية' : 'معرفش يقرا الشيت. راجع رابط الـ Web app وجرب تاني');
    } finally { busy = false; }
  }
  addEventListener('DOMContentLoaded', () => {
    $('login').addEventListener('submit', (e) => { e.preventDefault(); const u = $('api').value.trim(); if (!window.RCA_API && !/^https:\/\/script\.google\.com\/.+\/exec$/.test(u)) { $('login-err').textContent = 'الرابط لازم يبدأ بـ https://script.google.com وينتهي بـ /exec'; return; } store.set(URL_, u); store.set(KEY, $('key').value.trim()); $('key').value = ''; load(); });
    $('reload').addEventListener('click', load);
    $('logout').addEventListener('click', () => { store.set(KEY, ''); raw = null; state = 'loading'; cache = {}; all(); ask(); });
    new MutationObserver((l) => { if (l.some((m) => m.target.tagName === 'SECTION')) all(); }).observe($('app'), { subtree: true, attributes: true, attributeFilter: ['hidden'] });
    let w = innerWidth; addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; all(); } });
    setInterval(() => { if (!document.hidden && raw) load(); }, 300000);
    load();
  });
  return { colors: ['var(--bar)'], loader: (i, o) => { loaders[i] = o; }, calc: (i, o) => { calcs[i] = o; }, data, draw: (n, f) => { if (f) draws[n] = f; run(n); }, setLink: (id) => history.replaceState(null, '', '#' + id), params: () => ({}) };
})();
