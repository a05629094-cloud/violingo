/* ڤيولينجو — service worker v4
   شبكة-أولًا مع كاش للطوارئ، ومن غير أي حاجة تعلّق التنقّل:
   - طلب التنقّل بيتعمل بعنوان URL جديد (مش نفس كائن الطلب) لأن fetch(request) لطلب navigate
     ممكن يعلّق لما النت يقطع، فالصفحة كانت بتطلع شاشة خطأ بدل الكاش.
   - كل fetch ليه مهلة، ولو عدت المهلة أو فشل بنرجّع من الكاش.
   - اسم الكاش = إصدار البيلد، وأي كاش قديم بيتمسح في activate. */
const V = 'violingo-1798200713';
const SHELL = '/index.html';
const KEEP = [V];
const CORE = ['/', SHELL, '/icon.png'];
const NAV_MS = 4000;
const ASSET_MS = 8000;

function withTimeout(promise, ms, label){
  return Promise.race([
    promise,
    new Promise(function(_, rej){ setTimeout(function(){ rej(new Error(label || 'timeout')); }, ms); })
  ]);
}

self.addEventListener('install', function(e){
  e.waitUntil((async function(){
    try {
      const res = await withTimeout(fetch(SHELL, {cache: 'reload'}), 15000, 'install-shell');
      if (res && res.ok) {
        const html = await res.clone().text();
        const c = await caches.open(V);
        await c.put(SHELL, res.clone());
        await c.put('/', res.clone());
        const extra = [];
        const re = /(?:src|href)\s*=\s*"([^"]+)"/g;
        let m;
        while ((m = re.exec(html))) {
          const p = m[1];
          if (!p || p.charAt(0) === '#') continue;
          if (/^(https?:)?\/\//.test(p)) continue;
          if (/\.(js|css|woff2?|json)$/.test(p)) extra.push(p.charAt(0) === '/' ? p : '/' + p);
        }
        const cm = html.match(/__CURR_SRC__\s*=\s*"([^"]+)"/);
        if (cm && cm[1]) extra.push(cm[1].charAt(0) === '/' ? cm[1] : '/' + cm[1]);
        for (const p of extra) {
          try { const r = await withTimeout(fetch(p, {cache: 'reload'}), 15000, 'install-asset'); if (r && r.ok) await c.put(p, r.clone()); } catch (err) {}
        }
      }
    } catch (err) {}
    try {
      const c = await caches.open(V);
      for (const p of CORE) {
        try {
          if (!(await c.match(p))) { const r = await withTimeout(fetch(p, {cache: 'reload'}), 15000, 'install-core'); if (r && r.ok) await c.put(p, r.clone()); }
        } catch (err) {}
      }
    } catch (err) {}
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', function(e){
  e.waitUntil((async function(){
    try {
      const keys = await caches.keys();
      await Promise.all(keys.filter(function(k){ return KEEP.indexOf(k) < 0; }).map(function(k){ return caches.delete(k); }));
    } catch (err) {}
    try { await self.clients.claim(); } catch (err) {}
  })());
});

function isAsset(p){ return /\.(js|css|woff2?|png|webp|jpg|jpeg|svg|json|ico|txt|xml)$/i.test(p); }

const OFFLINE_HTML = '<!DOCTYPE html><html lang="ar" dir="rtl"><meta charset="utf-8">'
  + '<meta name="viewport" content="width=device-width,initial-scale=1"><title>ڤيولينجو</title>'
  + '<body style="margin:0;background:#141119;color:#fff;font-family:system-ui;text-align:center;padding:56px 22px">'
  + '<div style="font-size:44px">🦉</div><h1 style="font-size:20px;margin:14px 0 8px">مفيش نت دلوقتي</h1>'
  + '<p style="color:#b9b2c7;line-height:1.7">افتح ڤيولينجو مرة واحدة والنت شغال، وبعدها هيفتح من غير نت.</p></body></html>';

self.addEventListener('fetch', function(e){
  const req = e.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;
  if (/\.apk$/i.test(url.pathname)) return;

  const isNav = req.mode === 'navigate' || /\.html?$/i.test(url.pathname) || url.pathname === '/';

  if (isNav) {
    e.respondWith((async function(){
      try {
        /* طلب جديد بعنوان URL: تمرير كائن طلب التنقّل لـfetch ممكن يعلّق وقت انقطاع النت */
        const fresh = await withTimeout(
          fetch(url.href, {cache: 'no-store', credentials: 'same-origin', redirect: 'follow'}),
          NAV_MS, 'nav'
        );
        if (fresh && fresh.ok) {
          try { const c = await caches.open(V); await c.put(SHELL, fresh.clone()); } catch (err) {}
        }
        return fresh;
      } catch (err) {
        try {
          const hit = (await caches.match(SHELL)) || (await caches.match('/'));
          if (hit) return hit;
        } catch (err2) {}
        return new Response(OFFLINE_HTML, {status: 200, headers: {'Content-Type': 'text/html; charset=utf-8'}});
      }
    })());
    return;
  }

  if (!isAsset(url.pathname)) return;

  e.respondWith((async function(){
    try {
      const fresh = await withTimeout(fetch(req), ASSET_MS, 'asset');
      if (fresh && fresh.ok) {
        try { const c = await caches.open(V); await c.put(req, fresh.clone()); } catch (err) {}
      }
      return fresh;
    } catch (err) {
      try { const hit = await caches.match(req); if (hit) return hit; } catch (err2) {}
      return new Response('', {status: 503, statusText: 'offline'});
    }
  })());
});

self.addEventListener('message', function(e){ if (e.data === 'skip-waiting' || (e.data && e.data.type === 'skip-waiting')) self.skipWaiting(); });

self.addEventListener('notificationclick', function(e){
  e.notification.close();
  e.waitUntil((async function(){
    try {
      const all = await clients.matchAll({type: 'window', includeUncontrolled: true});
      for (const c of all) { if (c.url.indexOf(self.location.origin) === 0) return c.focus(); }
      return clients.openWindow('/');
    } catch (err) { return null; }
  })());
});
