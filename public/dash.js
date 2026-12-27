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
  const ask = (t) => { $('login').hidden = false; $('app').hidden = true; $('login-err').textContent = t || ''; $('api').value = window.RCA_API ? '' : store.get(URL_); $('api').disabled = $('api-row').hidden = !!window.RCA_API; };
  async function load() {
    const url = window.RCA_API || store.get(URL_), key = store.get(KEY);
    if (!url || !key) return ask();
    if (busy) return;
    busy = true; $('login').hidden = true; $('app').hidden = false; all();
    const t0 = Date.now(), sec = () => Math.round((Date.now() - t0) / 1000);
    let step = 'بيقرا الشيت';
    const tick = setInterval(() => say(step + '... ' + sec() + ' ثانية'), 1000); say(step + '...');
    const ask_ = async (part) => {
      const stop = new AbortController(), limit = setTimeout(() => stop.abort(), 330000);
      let text, res;
      try { res = await fetch(url, { method: 'POST', body: JSON.stringify({ key, part }), signal: stop.signal }); text = await res.text(); }
      catch (e) { throw new Error(e.name === 'AbortError' ? 'السكريبت أخد أكتر من 5 دقايق' : 'الاتصال بالسكريبت فشل: ' + e.message); }
      finally { clearTimeout(limit); }
      try { return JSON.parse(text); } catch { const doc = new DOMParser().parseFromString(text, 'text/html'); throw new Error('السكريبت رجّع صفحة بدل الأرقام (' + res.status + '): ' + (doc.body?.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 160)); }
    };
    const need = (j) => { if (!j.ok) throw Object.assign(new Error(j.error || 'رد من غير سبب'), { key: j.error === 'key' }); return j.data; };
    let warn = '';
    try {
      const main = need(await ask_('main'));
      raw = { ...(raw || {}), ...main }; state = 'ok'; cache = {}; all();
      if (!main.cpo && !main.warn) { step = 'الأرقام الأساسية ظهرت، وبيقرا بيانات آخر يومين'; try { Object.assign(raw, need(await ask_('days'))); } catch (e) { warn = e.message; } }
      if (raw.warn) { warn = raw.warn[0]?.[0] || ''; delete raw.warn; }
      cache = {}; all();
      const bad = Object.keys(loaders).map((id) => [id, data(id)]).filter(([, r]) => r.status === 'error').map(([id, r]) => id + ': ' + r.message);
      clearInterval(tick);
      say('آخر قراية ' + new Date().toLocaleTimeString('ar-EG', { hour: 'numeric', minute: '2-digit' }) + (warn ? '. بيانات آخر يومين محمّلتش: ' + warn : '') + (bad.length ? '. مشكلة في: ' + bad.join('، ') : ''));
    } catch (e) {
      console.error(e); clearInterval(tick);
      if (e.key) { raw = null; state = 'loading'; cache = {}; store.set(KEY, ''); ask('المفتاح غلط. اتأكد إنه KEY مش WRITE_KEY، ومن غير مسافات'); return; }
      if (!raw) { state = 'error'; cache = {}; all(); }
      say((raw ? 'التحديث فشل، والأرقام دي من آخر قراية. ' : 'الأرقام محمّلتش. ') + e.message);
    } finally { clearInterval(tick); busy = false; }
  }
  addEventListener('DOMContentLoaded', () => {
    $('login').addEventListener('submit', (e) => { e.preventDefault(); const u = $('api').value.trim(); if (!window.RCA_API && !/^https:\/\/script\.google\.com\/.+\/exec$/.test(u)) { $('login-err').textContent = 'الرابط لازم يبدأ بـ https://script.google.com وينتهي بـ /exec'; return; } if (!window.RCA_API) store.set(URL_, u); store.set(KEY, $('key').value.trim()); $('key').value = ''; load(); });
    $('reload').addEventListener('click', load);
    $('logout').addEventListener('click', () => { store.set(KEY, ''); raw = null; state = 'loading'; cache = {}; all(); ask(); });
    new MutationObserver((l) => { if (l.some((m) => m.target.tagName === 'SECTION')) all(); }).observe($('app'), { subtree: true, attributes: true, attributeFilter: ['hidden'] });
    let w = innerWidth; addEventListener('resize', () => { if (innerWidth !== w) { w = innerWidth; all(); } });
    setInterval(() => { if (!document.hidden && raw) load(); }, 300000);
    load();
  });
  return { colors: ['var(--bar)'], loader: (i, o) => { loaders[i] = o; }, calc: (i, o) => { calcs[i] = o; }, data, draw: (n, f) => { if (f) draws[n] = f; run(n); }, setLink: (id) => history.replaceState(null, '', '#' + id), params: () => ({}) };
})();
