// ImmaniVerse offline support. scripts/build.mjs fills in VERSION and FILES.
// Every file of the site (hub and all games) is saved on the first visit, so the
// site keeps working with no internet. A new build gets a new VERSION, which makes
// the browser download the update in the background and drop the old copy.
const VERSION = '__VERSION__';
const FILES = __FILES__;
const CACHE = 'immaniverse-' + VERSION;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('immaniverse-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Saved copy first, so games open instantly and offline; anything not saved yet
// comes from the network and is saved for next time.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }))
  );
});
