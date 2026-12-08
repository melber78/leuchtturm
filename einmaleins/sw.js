// Einmaleins zuhause – installierbar und offline nutzbar.
// Neue Version: VERSION hochzählen.
const VERSION = "einmaleins-7";
const DATEIEN = ["./", "./index.html", "./manifest.php", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png", "../tafel-1x1.js", "../tafel-einmaleins.js", "../marke/silbenfarben.js"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== VERSION).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
// Erst online (Updates kommen sofort an), sonst aus dem Speicher.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok && new URL(e.request.url).origin === location.origin){ const kopie = r.clone(); caches.open(VERSION).then(c => c.put(e.request, kopie)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("./index.html"))));
});
