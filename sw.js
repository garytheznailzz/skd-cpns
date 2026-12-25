// Ambil versi terbaru dari jaringan; saat offline pakai salinan tersimpan.
const CACHE = 'skd2027-v10';
const FILES = ['./', './index.html', './css/app.css?v=10', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './js/gen.js?v=10', './js/gen2.js?v=10', './js/firebase-config.js?v=10', './js/app.js?v=10', ...['kisi', 'roadmap', 'twk', 'tkp', 'induktif', 'sumber', 'materi', 'teori-tiu', 'teori-tiu2', 'teori-twk', 'teori-twk2', 'teori-tkp', 'bacaan', 'ingat', 'strategi'].map(f => `./data/${f}.js?v=10`)];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('skd2027-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || !(u.origin === location.origin || /^(fonts\.googleapis\.com|fonts\.gstatic\.com|www\.gstatic\.com)$/.test(u.hostname))) return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
