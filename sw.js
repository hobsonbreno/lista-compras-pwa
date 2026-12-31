// Service worker: guarda o app no aparelho para funcionar offline depois de
// aberto. A busca de código de barras (Open Food Facts) precisa de rede;
// sem rede, o cadastro manual continua funcionando.
const CACHE = "lista-compras-v1";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon.svg"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))),
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  // Base pública e imagens de produto: sempre rede (com cache de imagem).
  if (url.origin !== self.location.origin) {
    if (event.request.destination === "image" || url.hostname === "cdn.jsdelivr.net") {
      event.respondWith(
        caches.open(CACHE).then(async (cache) => {
          const hit = await cache.match(event.request);
          if (hit) return hit;
          const res = await fetch(event.request);
          if (res.ok) cache.put(event.request, res.clone());
          return res;
        }),
      );
    }
    return;
  }
  // Arquivos do app: cache primeiro, atualiza em segundo plano.
  event.respondWith(
    caches.match(event.request).then((hit) => {
      const network = fetch(event.request)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(event.request, copy));
          }
          return res;
        })
        .catch(() => hit);
      return hit || network;
    }),
  );
});
