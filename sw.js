// Sparar appens filer på telefonen så att den fungerar utan internet.
const CACHE = 'prayer-times-v2';
const CORE = ['./', 'index.html', 'config.js', 'i18n/sv.js', 'data/hijri.json', 'privacy.html', 'manifest.webmanifest',
  'adhan-kort.mp3', 'adhan.mp3',
  'fonts/vazirmatn-400.woff2', 'fonts/vazirmatn-600.woff2', 'fonts/vazirmatn-700.woff2',
  'fonts/noto-naskh-arabic-500.woff2', 'fonts/noto-naskh-arabic-700.woff2',
  'library/library.json', 'library/guide-en/book.json', 'library/guide-ar/book.json', 'library/guide-fa/book.json',
  'library/guide-hi/book.json', 'library/guide-zh/book.json',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-64.png'];
const OPTIONAL = ['library/nahj-al-balagha-fa/cover.jpg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(CORE);
    await Promise.all(OPTIONAL.map(u => c.add(u).catch(() => {})));
  }).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Senaste versionen hämtas när det finns internet, annars används den sparade kopian.
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  const isRange = req.headers.has('range');
  e.respondWith(
    fetch(req).then(res => {
      if (res.status === 200 && !isRange) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(url.pathname.endsWith('/') ? 'index.html' : req, { ignoreSearch: true })
      .then(hit => hit || (req.mode === 'navigate' ? caches.match('index.html') : Response.error())))
  );
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(l => l.length ? l[0].focus() : self.clients.openWindow('./')));
});
