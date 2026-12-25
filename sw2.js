/* ڤيولينجو — service worker v3
   القواعد: شبكة-أولًا للملفات اللي بتتغيّر (index/app/css/curriculum) عشان أي نشر جديد يظهر فورًا،
   والكاش للطوارئ بس. أي طلب بيفشل وبمفيش كاش بيرجع رد 503 بدل ما يرمي استثناء.
   اسم الكاش = إصدار البيلد، وأي كاش قديم بيتمسح في activate. */
const V = 'violingo-1798200351';
const SHELL = '/index.html';
const KEEP = [V];
const CORE = ['/', SHELL, '/icon.png'];

self.addEventListener('install', function(e){
  e.waitUntil((async function(){
    try {
      const res = await fetch(SHELL, {cache: 'reload'});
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
          try { const r = await fetch(p, {cache: 'reload'}); if (r && r.ok) await c.put(p, r.clone()); } catch (err) {}
        }
      }
    } catch (err) {}
    try {
      const c = await caches.open(V);
      for (const p of CORE) {
        try { if (!(await c.match(p))) { const r = await fetch(p, {cache: 'reload'}); if (r && r.ok) await c.put(p, r.clone()); } } catch (err) {}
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

self.addEventListener('fetch', function(e){
  const req = e.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;
  if (/\.apk$/i.test(url.pathname)) return;
  if (req.headers.get('range')) return;

  const isNav = req.mode === 'navigate' || /\.html?$/i.test(url.pathname) || url.pathname === '/';

  if (isNav) {
    e.respondWith((async function(){
      try {
        const fresh = await fetch(req, {cache: 'no-store'});
        if (fresh && fresh.ok) {
          try { const c = await caches.open(V); await c.put(SHELL, fresh.clone()); } catch (err) {}
        }
        return fresh;
      } catch (err) {
        try {
          const hit = (await caches.match(SHELL)) || (await caches.match('/'));
          if (hit) return hit;
        } catch (err2) {}
        return new Response('<!DOCTYPE html><html lang="ar" dir="rtl"><meta charset="utf-8"><title>ڤيولينجو</title><body style="background:#141119;color:#fff;font-family:system-ui;text-align:center;padding:48px 20px"><h1 style="font-size:20px">مفيش نت دلوقتي</h1><p style="color:#b9b2c7">افتح ڤيولينجو مرة واحدة والنت شغال، وبعدها هيفتح من غير نت.</p></body></html>', {status: 200, headers: {'Content-Type': 'text/html; charset=utf-8'}});
      }
    })());
    return;
  }

  if (!isAsset(url.pathname)) return;

  e.respondWith((async function(){
    try {
      const fresh = await fetch(req, {cache: 'no-store'});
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
