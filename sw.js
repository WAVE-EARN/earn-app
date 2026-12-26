/* Offline shell. Bump CACHE when you change any file below. */
const CACHE = "earn-v31";
const SHELL = ["./", "./index.html", "./app.js?v=31", "./config.js?v=31",
               "./help.html", "./help.json", "./help-192.png", "./manifest.json", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET") return;                 // never cache writes
  if (u.origin !== location.origin) return;               // Supabase + fonts go to network
  if (/\.mp4$/.test(u.pathname)) return;                  // the film streams; it is not stored
  e.respondWith(
    fetch(e.request.url, { cache: "no-cache" })            // always ask GitHub for the newest file
      .then(r => { if (r.ok) { const copy = r.clone();
                     caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === "navigate" ? caches.match("./index.html") : Response.error())))
  );
});
