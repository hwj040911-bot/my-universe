const CACHE_NAME = "my-universe-cache-v1-4-release";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(cacheCoreAssets());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(cleanOldCaches().then(() => self.clients.claim()));
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", (event) => {
  const requestUrl = new URL(event.request.url);

  // 只处理 HTTP 请求；file://、浏览器扩展地址等交给浏览器自己处理。
  if (!requestUrl.protocol.startsWith("http")) {
    return;
  }

  if (event.request.method !== "GET") {
    return;
  }

  event.respondWith(networkFirstWithFallback(event.request));
});

async function cacheCoreAssets() {
  const cache = await caches.open(CACHE_NAME);

  // 单个文件缓存失败时不让整个安装失败，方便以后增减非核心资源。
  await Promise.allSettled(CORE_ASSETS.map((asset) => cache.add(asset)));
}

async function cleanOldCaches() {
  const cacheNames = await caches.keys();
  return Promise.all(
    cacheNames
      .filter((cacheName) => cacheName !== CACHE_NAME)
      .map((cacheName) => caches.delete(cacheName))
  );
}

async function networkFirstWithFallback(request) {
  try {
    const networkResponse = await fetch(request);
    const requestUrl = new URL(request.url);

    if (networkResponse.ok && requestUrl.origin === self.location.origin) {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(request, networkResponse.clone());
    }

    return networkResponse;
  } catch (error) {
    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
      return cachedResponse;
    }

    if (request.mode === "navigate") {
      return caches.match("./index.html");
    }

    return new Response("离线状态下暂时无法加载该资源。", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" }
    });
  }
}
