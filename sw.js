/* Assistente Pessoal — service worker (GitHub Pages).
   Cache novo a cada versao: apaga caches antigos (luna-v25, assistente-pessoal-v26, assistente-pessoal-v27, assistente-pessoal-v28, assistente-pessoal-v29) na ativacao.
   Dados do usuario ficam no armazenamento local do aparelho. */
var CACHE = "assistente-pessoal-v30";
var CORE = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(CORE); })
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
      if (res.ok && !/\.zip$/i.test(url.pathname)) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(e.request, { ignoreSearch: true })
        .then(function (hit) { return hit || caches.match("index.html"); });
    })
  );
});
