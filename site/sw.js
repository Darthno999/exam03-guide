const CACHE_NAME = 'exam03-coach-v1';
const ASSETS = [
  './',
  './index.html',
  './css/style.css',
  './js/app.js',
  './js/state.js',
  './js/components.js',
  './js/search.js',
  './js/pages/dashboard.js',
  './js/pages/overview.js',
  './js/pages/strategy.js',
  './js/pages/gnl.js',
  './js/pages/filter.js',
  './js/pages/permutations.js',
  './js/pages/rip.js',
  './js/pages/nqueens.js',
  './js/pages/powerset.js',
  './js/pages/tests.js',
  './js/pages/review.js',
  './js/pages/simulator.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './manifest.webmanifest'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
