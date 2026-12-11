/* Tender Match — offline cache. Koi file badlo to VERSION badhao. */
const VERSION = "tm-v2";
const FILES = ["./", "index.html", "manifest.webmanifest", "tenders.json", "icons/icon-192.png", "icons/icon-512.png", "icons/favicon-32.png", "icons/logo-compact-dark.svg",
  "fonts/montserrat-medium.woff", "fonts/montserrat-semibold.woff", "fonts/montserrat-bold.woff", "fonts/montserrat-extrabold.woff"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== VERSION).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  // page + tender list: pehle internet (naya data), na mile to cache
  if (e.request.mode === "navigate" || u.pathname.endsWith("tenders.json")) {
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(VERSION).then(x => x.put(e.request, c)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("index.html"))));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
