const CACHE = "mehike-v0-5-2";
const SHELL = [
  "./", "./index.html", "./manifest.webmanifest", "./logo.svg", "./hero.svg",
  "./icon.svg", "./icon-192.png", "./icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  const apiHosts = [
    "api.open-meteo.com",
    "nominatim.openstreetmap.org",
    "overpass-api.de"
  ];
  // Live geographic and weather data is never silently served as fresh.
  if (apiHosts.includes(url.hostname)) return;

  if (event.request.mode === "navigate") {
    event.respondWith(fetch(event.request).catch(() => caches.match("./index.html")));
    return;
  }
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});
