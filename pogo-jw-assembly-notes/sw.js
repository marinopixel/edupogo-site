/* The build injects a version and a list of local files. */
const VERSION = '94efd4a02fd58964';
const FILES = ["assets/index-C2-auFq_.css","assets/index-TESEaYie.js","assets/locales-D8lZudcl.js","assets/web-DgSYqDwu.js","edupogo-family.png","favicon.svg","icon-192.png","icon-512.png","index.html","manifest.webmanifest","notebook.svg"];
const CACHE_PREFIX = `jw-assembly-notes-${self.registration.scope}-`;
const cacheName = CACHE_PREFIX + VERSION;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(FILES.map(file => new URL(file, self.registration.scope).href))));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith(CACHE_PREFIX) && key !== cacheName)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || !event.request.url.startsWith(self.registration.scope)) return;
  if (event.request.mode === 'navigate') {
    event.respondWith(caches.open(cacheName).then(async cache => (await cache.match(new URL('index.html', self.registration.scope).href)) ?? fetch(event.request)));
  } else {
    event.respondWith(caches.open(cacheName).then(async cache => (await cache.match(event.request, { ignoreVary: true })) ?? fetch(event.request)));
  }
});
