// وسيط بين الموقع و Apps Script. بيبعت مسافة كل 5 ثواني علشان الموبايل ميقطعش الاتصال،
// والمسافات قبل الـ JSON مبتأثرش عليه. مبيخزنش ولا بيسجل المفتاح أو الأرقام.
const UPSTREAM = 'https://script.google.com/macros/s/AKfycbzsAE37mt2kpkg77ReJz5Z3VYPJfFJF6bhRPzNg93aPB9uCPat5nffjcqnwq9UnNoJ6YA/exec';
const HEAD = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' };
const fail = (error, status = 200) => new Response(JSON.stringify({ ok: false, error }), { status, headers: HEAD });

async function read(body) {
  const r = await fetch(UPSTREAM, { method: 'POST', headers: { 'content-type': 'text/plain;charset=utf-8' }, body, redirect: 'follow' });
  const text = await r.text();
  try { JSON.parse(text); return text; } catch {
    const plain = text.replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 200);
    return JSON.stringify({ ok: false, error: 'السكريبت رجّع صفحة بدل الأرقام (' + r.status + '): ' + plain });
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname !== '/api') return env.ASSETS.fetch(request);
    if (request.method !== 'POST') return fail('POST بس', 405);
    if (request.headers.get('origin') !== url.origin) return fail('origin', 403);
    const raw = await request.text();
    let q; try { q = JSON.parse(raw); } catch { return fail('طلب مش مفهوم', 400); }
    if (raw.length > 1000 || typeof q?.key !== 'string') return fail('طلب مش مفهوم', 400);
    // قراية بس: الحفظ بيحصل من سكريبت Minutes مباشرة
    const body = JSON.stringify({ key: q.key, part: q.part === 'days' ? 'days' : 'main' });

    const { readable, writable } = new TransformStream(), w = writable.getWriter(), enc = new TextEncoder();
    const beat = setInterval(() => w.write(enc.encode(' ')).catch(() => {}), 5000);
    ctx.waitUntil((async () => {
      let out;
      try { out = await read(body); } catch (e) { out = JSON.stringify({ ok: false, error: 'Cloudflare معرفش يوصل للسكريبت: ' + e.message }); }
      clearInterval(beat);
      try { await w.write(enc.encode(out)); await w.close(); } catch { /* الموبايل قفل الصفحة */ }
    })());
    w.write(enc.encode(' ')).catch(() => {});
    return new Response(readable, { headers: HEAD });
  },
};
