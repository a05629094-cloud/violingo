/* ڤيولينجو — service worker v2: كاش بإصدار البيلد + precache للصفحة + أوفلاين */
const V = 'violingo-1798167154';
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



