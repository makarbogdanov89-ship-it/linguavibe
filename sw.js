const CACHE_NAME = 'linguavibe-v1';
const ASSETS = [
  './',
  './index.html',
  './library.html',
  './style.css',
  './app.js',
  './sounds.js',
  './trainer.js',
  './modes.js',
  './reader.js',
  './grammar.js',
  './theme.js',
  './stats.js',
  './library.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
