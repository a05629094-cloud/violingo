/* ڤيولينجو — service worker v2: كاش بإصدار البيلد + precache للصفحة + أوفلاين */
const V = 'violingo-1798165195';
const SHELL = 'violingo-shell';
const KEEP = [V, SHELL];
self.addEventListener('install', function(e){
  e.waitUntil((async function(){
    try {
      const c = await caches.open(SHELL);
      await c.add(new Request('/index.html', {cache: 'reload'}));
    } catch (err) {}
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', function(e){
  e.waitUntil((async function(){
    const keys = await caches.keys();
    await Promise.all(keys.filter(function(k){ return KEEP.indexOf(k) < 0; }).map(function(k){ return caches.delete(k); }));
    /* تقليم داخل كاش البيلد: سيب نسخة واحدة من كل ملف app-* */
    try {
      const c = await caches.open(V);
      const reqs = await c.keys();
      const seen = {};
      await Promise.all(reqs.map(async function(r){
        const n = new URL(r.url).pathname.split('/').pop();
        if (!/^app-/.test(n)) return;
        const kind = n.replace(/^app-\d+/, '');
        if (seen[kind]) { await c.delete(r); } else { seen[kind] = 1; }
      }));
    } catch (err) {}
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', function(e){
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (/\.apk$/.test(url.pathname) || /\/sw\d*\.js$/.test(url.pathname)) return;
  if (req.mode === 'navigate' || /\.html$/.test(url.pathname)) {
    e.respondWith((async function(){
      try {
        const fresh = await fetch(req, {cache: 'no-store'});
        if (fresh && fresh.ok) { const c = await caches.open(SHELL); c.put('/index.html', fresh.clone()); }
        return fresh;
      } catch (err) {
        const hit = (await caches.match('/index.html')) || (await caches.match('/index.html', {ignoreSearch: true}));
        if (hit) return hit;
        throw err;
      }
    })());
    return;
  }
  e.respondWith((async function(){
    const hit = await caches.match(req);
    if (hit) return hit;
    const fresh = await fetch(req, {cache: 'no-store'});
    if (fresh && fresh.ok && /\.(js|css|png|webp|woff2?|json|svg)$/.test(url.pathname)) {
      const c = await caches.open(V);
      c.put(req, fresh.clone());
    }
    return fresh;
  })());
});
self.addEventListener('message', function(e){ if (e.data === 'skip-waiting') self.skipWaiting(); });
self.addEventListener('notificationclick', function(e){
  e.notification.close();
  e.waitUntil((async function(){
    const all = await clients.matchAll({type: 'window', includeUncontrolled: true});
    for (const c of all) { if (c.url.indexOf(self.location.origin) === 0) { return c.focus(); } }
    return clients.openWindow('/');
  })());
});
