const CACHE_NAME = 'amadnasim-cache-v6';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './default_measures.json',
  './notes/markup_18293.jpg',
  './notes/measure_01.jpg',
  './notes/measure_02.jpg',
  './notes/measure_03.jpg',
  './notes/measure_04.jpg',
  './notes/measure_05.jpg',
  './notes/measure_06.jpg',
  './notes/measure_07.jpg',
  './notes/measure_08.jpg',
  './notes/measure_09.jpg',
  './notes/measure_10.jpg',
  './notes/measure_11.jpg',
  './notes/measure_12.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      // Cache each asset individually so one missing file never breaks
      // the whole service-worker install (notation images are optional).
      Promise.all(ASSETS.map((url) => cache.add(url).catch(() => {})))
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
