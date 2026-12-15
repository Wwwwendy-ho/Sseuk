const CACHE_NAME = 'sseuk-v4';
const ASSETS = [
  './',
  './index.html',
  './css/sseuk.css?v=4',
  './js/fsrs.js?v=4',
  './js/curriculum.js?v=4',
  './js/onboarding.js?v=4',
  './js/scenes.js?v=4',
  './js/app.js?v=4',
  './manifest.webmanifest',
  './icons/icon-180.png?v=4',
  './icons/icon-192.png?v=4',
  './icons/icon-512.png?v=4'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(
        ASSETS.map((url) =>
          cache.add(new Request(url, { cache: 'reload' })).catch(() => {})
        )
      )
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network-first so GitHub Pages updates appear immediately when online, with offline cache fallback
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
