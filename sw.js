// Imagens e letras: responde logo com a cópia guardada e atualiza por trás. Página e código: rede primeiro, para as novidades aparecerem.
const CACHE = "ec-site-22";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k.startsWith("ec-site-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
const guarda = (r, x) => { if (x.ok) { const c = x.clone(); return caches.open(CACHE).then((k) => k.put(r, c)); } };
self.addEventListener("fetch", (e) => {
  const r = e.request; if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  const rede = () => fetch(r).then((x) => { e.waitUntil(Promise.resolve(guarda(r, x))); return x; });
  if (/\/(img|fonts)\//.test(r.url)) { e.respondWith(caches.match(r).then((x) => { const n = rede(); if (x) { e.waitUntil(n.catch(() => {})); return x; } return n; })); return; }
  e.respondWith(rede().catch(() => caches.match(r).then((x) => x || (r.mode === "navigate" ? caches.match("./") : undefined)).then((x) => x || Response.error())));
});
