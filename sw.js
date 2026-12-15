const CACHE_NAME = 'sseuk-v10';
const ASSETS = [
  './',
  './index.html',
  './css/sseuk.css?v=10',
  './js/fsrs.js?v=10',
  './js/curriculum.js?v=10',
  './js/onboarding.js?v=10',
  './js/scenes.js?v=10',
  './js/app.js?v=10',
  './manifest.webmanifest',
  './icons/icon-180.png?v=10',
  './icons/icon-192.png?v=10',
  './icons/icon-512.png?v=10'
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
