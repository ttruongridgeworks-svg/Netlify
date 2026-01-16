const CACHE_NAME = 'camera-app-cache-v1';
const urlsToCache = [
  './',              
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];


self.addEventListener('install', event => {
  console.log('Service Worker: Installing...');
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('Service Worker: Caching files');
      return cache.addAll(urlsToCache);
    })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
