// Rede primeiro, para as novidades aparecerem logo; sem rede, usa a última cópia guardada.
const CACHE = "ec-site-1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k.startsWith("ec-site-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const r = e.request; if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then((x) => { if (x.ok) { const c = x.clone(); e.waitUntil(caches.open(CACHE).then((k) => k.put(r, c))); } return x; }).catch(() => caches.match(r).then((x) => x || (r.mode === "navigate" ? caches.match("./") : undefined)).then((x) => x || Response.error())));
});
