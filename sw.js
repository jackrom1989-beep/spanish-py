const CACHE_NAME = 'asuncion-py-v3';
const ASSETS = [
  '/spanish-py/',
  '/spanish-py/index.html',
  '/spanish-py/manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(res => res || fetch(event.request))
  );
});
