/* ڤيولينجو — service worker: تحديث مضمون + إشعارات */
const V = 'violingo-v' + '1798149000';
self.addEventListener('install', function(e){ self.skipWaiting(); });
self.addEventListener('activate', function(e){
  e.waitUntil((async function(){
    const keys = await caches.keys();
    await Promise.all(keys.map(function(k){ return caches.delete(k); }));
    await self.clients.claim();
  })());
});
/* الشبكة الأول للصفحة والملفات — مفيش نسخ قديمة تتخزّن وتعرض لمستخدم تاني */
self.addEventListener('fetch', function(e){
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('.apk')) return;
  e.respondWith((async function(){
    try {
      const fresh = await fetch(req, {cache: 'no-store'});
      if (fresh && fresh.ok && (req.mode === 'navigate' || /\.(js|css|html)$/.test(url.pathname))) {
        const c = await caches.open(V);
        c.put(req, fresh.clone());
      }
      return fresh;
    } catch (err) {
      const hit = await caches.match(req);
      if (hit) return hit;
      throw err;
    }
  })());
});
self.addEventListener('notificationclick', function(e){
  e.notification.close();
  e.waitUntil((async function(){
    const all = await clients.matchAll({type: 'window', includeUncontrolled: true});
    for (const c of all) { if (c.url.indexOf(self.location.origin) === 0) { return c.focus(); } }
    return clients.openWindow('/');
  })());
});
