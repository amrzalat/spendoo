// Keeps the app itself on the phone so it opens instantly and offline. Your numbers never go through here.
const V = 'spendoo-19';
const FILES = ['./', 'index.html', 'app.css', 'app.js', 'config.js', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png',
  'fonts/outfit-latin-600-normal.woff2', 'fonts/inter-latin-400-normal.woff2', 'fonts/inter-latin-500-normal.woff2', 'fonts/inter-latin-600-normal.woff2',
  'fonts/inter-latin-700-normal.woff2', 'fonts/alexandria-arabic-400-normal.woff2', 'fonts/alexandria-arabic-600-normal.woff2'];
const LOGOS = 'spendoo-logos'; // shop logos stay between updates
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V && x !== LOGOS && x !== 'spendoo-open').map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method === 'GET' && u.origin === 'https://www.google.com' && u.pathname === '/s2/favicons') {
    e.respondWith(caches.open(LOGOS).then(async c => { const hit = await c.match(u.href); if (hit) return hit; const r = await fetch(e.request); c.put(u.href, r.clone()).catch(() => {}); return r; }));
    return;
  }
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(V).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (hit) { net.catch(() => {}); return hit; }
    return net;
  }));
});
// Notifications sent by your own Google script. The text arrives encrypted for this phone.
// iPhone shows these by itself and opens the address inside; the code below is for browsers that can't.
self.addEventListener('push', e => {
  let m = {}; try { m = e.data.json().notification || {}; } catch (x) {}
  e.waitUntil(self.registration.showNotification(m.title || 'Spendoo', { body: m.body || '', icon: 'icons/icon-192.png', data: { url: m.navigate || './' } }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close(); const u = new URL((e.notification.data || {}).url || './', self.registration.scope), id = u.searchParams.get('open');
  e.waitUntil((async () => {
    if (id) await (await caches.open('spendoo-open')).put('id', new Response(id)); // the app picks this up when it opens
    const l = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (!l.length) return self.clients.openWindow(u.href);
    l[0].postMessage({ open: id }); try { await l[0].focus(); } catch (x) { await self.clients.openWindow(u.href); }
  })());
});
