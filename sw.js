/* ڤيولينجو — service worker بسيط لعرض الإشعارات */
self.addEventListener('install', function(e){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('notificationclick', function(e){
  e.notification.close();
  e.waitUntil((async function(){
    const all = await clients.matchAll({type: 'window', includeUncontrolled: true});
    for (const c of all) { if (c.url.indexOf(self.location.origin) === 0) { return c.focus(); } }
    return clients.openWindow('/');
  })());
});
