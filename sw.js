// Service worker Kartu Ucapan: jaringan dulu, cadangan saat offline. Naikkan CACHE dan ?v= di index.html setiap rilis.
const CACHE = 'kartu-natal-v3';
const ISI = ['./', 'gaya.css', 'motif.js', 'tata.js', 'acara.js', 'kartu.js', 'musik.js', 'ekspor.js', 'app.js', 'gif-worker.js', 'manifest.webmanifest', 'vendor/mediabunny.min.mjs', 'brand/logo.svg', 'brand/logo-gelap.svg', 'brand/ikon-192.png',
  'font/alegreya400.woff2', 'font/alegreya700.woff2', 'font/berkshire.woff2', 'font/lobster.woff2', 'font/yeseva.woff2', 'font/greatvibes.woff2', 'font/pacifico.woff2', 'font/limelight.woff2',
  'font/elmessiri.woff2', 'font/alfaslab.woff2', 'font/fredoka.woff2', 'font/abril.woff2', 'font/cinzel.woff2', 'font/kaushan.woff2', 'font/gochi.woff2', 'font/playball.woff2'];
// Musik (3,5 MB) disimpan saat pertama dipakai, supaya pemasangan tetap ringan.
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ISI)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => /^kartu-natal-v\d+$/.test(x) && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  const cadangan = () => caches.match(r, { cacheName: CACHE, ignoreSearch: true });
  if (/\/(font|vendor|brand|musik)\//.test(r.url)) return e.respondWith(cadangan().then(h => h || fetch(r).then(s => { if (s.status === 200) { const c = s.clone(); caches.open(CACHE).then(k => k.put(r.url.split('?')[0], c)); } return s; })));
  e.respondWith((r.mode === 'navigate' ? fetch(r) : fetch(r.url, { cache: 'no-cache' })).then(s => { if (s.ok) { const c = s.clone(); caches.open(CACHE).then(k => k.put(r.mode === 'navigate' ? './' : r.url.split('?')[0], c)); } return s; })
    .catch(() => r.mode === 'navigate' ? caches.match('./', { cacheName: CACHE }) : cadangan().then(h => h || Response.error())));
});
