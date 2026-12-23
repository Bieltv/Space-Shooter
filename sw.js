const CACHE_PREFIX = "neon-void-";
const CACHE_NAME = `${CACHE_PREFIX}v116`;
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/neon-void.svg",
  "./icons/neon-void-192.png",
  "./icons/neon-void-512.png",
  "./css/style.css?v=86",
  "./js/config.js",
  "./js/weekly-competition.js",
  "./js/neon-league.js",
  "./js/app.js?v=122",
  "./VIDEOS/FelizNavidad.mp4",
  "./MUSICAS/MusicaNatal.mpeg",
  "./MUSICAS/MusicaNatal2.mpeg",
  "./MUSICAS/MusicaNatal3.mpeg",
  "./MUSICAS/Neonloop.mpeg",
  "./SONS/sinonatal.mpeg",
  "./SONS/tirolaser.mpeg",
  "./SONS/BotaoClicar.mpeg",
  "./SONS/EntrarNaLoja.mpeg",
  "./SONS/EntrarModoRanqueado.mpeg",
  "./SONS/EntrarCofre.mpeg",
  "./SONS/EntrarRanking.mpeg",
  "./SONS/NaveEspacialExplosão.mpeg",
  "./SONS/NaveEspacialMotor.mpeg",
  "./SONS/entraremeventos.mpeg",
  "./SONS/entraremskins.mpeg",
  "./SITES/site.css",
  "./SITES/neon-sites.css",
  "./SITES/neon-sites.js",
  "./SITES/loja-neon.html",
  "./SITES/banco-neon.html",
  "./SITES/request-admin.html",
  "./SITES/request-admin.js",
  "./SITES/master.html",
  "./SITES/master.js",
  "./SITES/balanceamento-neon-01/index.html",
  "./SITES/balanceamento-neon-01/style.css",
  "./SITES/balanceamento-neon-01/balanceamento.js",
  "./data/missions.json",
  "./data/skins.json?v=121",
  "./data/betelgeuse_classic_01.json",
  "./data/betelgeuse_classic_01.svg",
  "./data/store.json?v=121",
  "./data/events.json?v=122",
  "./data/clan-crests.json",
  "./data/badges.json?v=1",
  "./data/promo-codes.json",
  "./data/battle-pass.json",
  "./data/battle-pass-2027.json",
  "./data/ranked-leagues.json",
  "./data/ranked-skins.json",
  "./data/profile-frames.json?v=2"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME)
    .then((cache) => cache.addAll(APP_SHELL.map((asset) =>
      new Request(new URL(asset, self.registration.scope)))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys
      .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
      .map((key) => caches.delete(key))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(fetch(request).then((response) => {
      if (!response.ok) return response;
      return caches.open(CACHE_NAME)
        .then((cache) => cache.put(request, response.clone()))
        .then(() => response, () => response);
    }, async () => (await caches.match(request)) ||
      (await caches.match(new URL("./index.html", self.registration.scope)))));
    return;
  }

  if (url.pathname.endsWith(".json")) {
    event.respondWith(fetch(request).then((response) => {
      if (!response.ok) return response;
      return caches.open(CACHE_NAME)
        .then((cache) => cache.put(request, response.clone()))
        .then(() => response, () => response);
    }, async () => (await caches.match(request))));
    return;
  }

  event.respondWith(caches.match(request)
    .then((cached) => cached || fetch(request)));
});
