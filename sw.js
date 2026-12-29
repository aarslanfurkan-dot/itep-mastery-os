const CACHE_NAME = "itep-mastery-os-v4";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./manifest.json",
  "./js/qr.js",
  "./js/state.js",
  "./js/speech.js",
  "./js/ui-helpers.js",
  "./js/ladder.js",
  "./js/dashboard.js",
  "./js/lesson.js",
  "./js/app.js",
  "./data/week1.js",
  "./data/week2.js",
  "./data/week3.js",
  "./data/week4.js",
  "./data/week5.js",
  "./data/week6.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
