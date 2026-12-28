/* RallyPace Roadbook: abre sem internet depois da primeira visita */
const C = 'rallypace-roadbook-v13', FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-mask.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => Promise.all(FILES.map(f => c.add(f).catch(() => { })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('rallypace-roadbook-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(Promise.race([fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; }), new Promise((_, n) => setTimeout(n, 4000))]).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
});
