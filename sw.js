/* Instant Invoice — service worker
   App ki files phone mein save karta hai, taaki app turant khule (net slow ho tab bhi).
   Koi file badlo to VERSION badha do, sabke phone mein naya version aa jayega. */
const VERSION = "ii-v10";
const FILES = [
  "./",
  "index.html",
  "i.html",
  "post.js",
  "manifest.webmanifest",
  "icons/icon.svg",
  "icons/logo-compact-dark.svg",
  "icons/logo-stacked-dark.svg",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-512.png",
  "icons/apple-touch-icon.png",
  "icons/favicon-32.png",
  "fonts/montserrat-regular.woff",
  "fonts/montserrat-medium.woff",
  "fonts/montserrat-semibold.woff",
  "fonts/montserrat-bold.woff",
  "fonts/montserrat-extrabold.woff",
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;

  // Page: pehle network (naya version), net na ho to saved copy
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return res; })
        .catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match("index.html")))
    );
    return;
  }
  // Baaki files: pehle saved copy, nahi to network
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
