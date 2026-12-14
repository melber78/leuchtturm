// Hoffest-Planer – installierbar (Tafel, Laptop, Handy).
// Daten (api.php), Karten und Suche kommen immer frisch aus dem Netz, nur die Hülle wird gemerkt.
// Neue Version: VERSION hochzählen.
const VERSION = "hoffest-2";
const DATEIEN = ["./manifest.php", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png", "./favicon.ico", "../marke/mewe.css"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(DATEIEN)).catch(() => {}).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("hoffest-") && n !== VERSION).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.endsWith("/api.php")) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok && r.type === "basic") { const kopie = r.clone(); caches.open(VERSION).then(c => c.put(e.request, kopie)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || new Response("<!DOCTYPE html><meta charset=utf-8><meta name=viewport content='width=device-width'><body style='font:18px system-ui;background:#2f4a1f;color:#fff;display:grid;place-items:center;height:100vh;margin:0;text-align:center'><div><b>Keine Internetverbindung</b><br>Der Hoffest-Planer braucht Internet, damit alle denselben Stand sehen.</div>", { headers: { "Content-Type": "text/html; charset=utf-8" } }))));
});
