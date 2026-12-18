/* Luna — service worker: cache do app para abrir offline.
   Dados do usuário (ideias, ajustes, chave) ficam no localStorage do aparelho. */
var CACHE = "luna-v25";
var FILES = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png"];
/* luna3d.min.js e luna.vrm (avatar clássico opcional) entram no cache só se forem escolhidos em Personalizar. */
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); })
    .then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.map(function (k) { return k === CACHE ? null : caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return; /* IA/pesquisa sempre na rede */
  e.respondWith(
    fetch(e.request).then(function (res) {
      var copy = res.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      return res;
    }).catch(function () {
      return caches.match(e.request, { ignoreSearch: true })
        .then(function (hit) { return hit || caches.match("index.html"); });
    })
  );
});
