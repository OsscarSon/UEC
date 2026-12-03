/* UEC 2027 Offline Service Worker (HTTPS only, never intercepts external API calls) */
const CACHE_NAME = 'uec-science-os-v2';
const CORE_ASSETS = [
  './',
  './index.html',
  './ui/dashboard.css',
  './ui/note-v2.css',
  './ui/editorial.css',
  './ui/note-v2.js',
  './ui/study-tools.js',
  './ui/fsrs.js',
  './ui/interactive-blocks.js',
  './ui/dashboard.js',
  './vendor/katex/katex.min.css',
  './vendor/katex/katex.min.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS).catch(() => {}))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;
  event.respondWith(
    caches.match(event.request).then(cached => {
      const networkFetch = fetch(event.request).then(resp => {
        if (resp && resp.ok) {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return resp;
      }).catch(() => cached);
      return cached || networkFetch;
    })
  );
});
