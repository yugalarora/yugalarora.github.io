const scope = self.registration.scope;
const gamePage = new URL("index.html", scope).href;
const assets = [
  "manifest.webmanifest",
  "icon-192.png",
  "icon-512.png"
].map((name) => new URL(name, scope).href);

const cachePrefix = "snack-trails:" + scope + ":";
const cacheName = cachePrefix + "v2";

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll([gamePage, ...assets].map((url) => new Request(url, { cache: "reload" })));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter((key) => key.startsWith(cachePrefix) && key !== cacheName)
      .map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

async function loadGame(request) {
  const cache = await caches.open(cacheName);
  try {
    const response = await fetch(request);
    if (response.ok && !response.redirected && response.headers.get("Content-Type")?.includes("text/html")) {
      await cache.put(gamePage, response.clone()).catch(() => {});
    }
    if (response.status < 500) return response;
  } catch {
    // Navigation can use the saved page when the connection is unavailable.
  }
  return (await cache.match(gamePage)) || Response.error();
}

async function loadAsset(request, url) {
  const cache = await caches.open(cacheName);
  return (await cache.match(url)) || fetch(request);
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  url.search = "";
  if (request.mode === "navigate" && (url.href === scope || url.href === gamePage)) {
    event.respondWith(loadGame(request));
  } else if (assets.includes(url.href)) {
    event.respondWith(loadAsset(request, url.href));
  }
});
