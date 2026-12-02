// Femi9 Power service worker. Bump VERSION on any change to this file's caching rules.
// v2 replaces the old local-only v1 worker, which served cached pages first and could leave
// installed apps on stale content. Pages are now network-first, so new deploys show up on the
// next visit, and old caches are deleted on activation.
const VERSION = "femi9-v2";
const PRECACHE = ["/", "/learn", "/manifest.json", "/icon-192.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(VERSION)
      // One missing URL must not break install (v1 failed when a precached page was removed).
      .then((cache) => Promise.allSettled(PRECACHE.map((url) => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Never cache API responses, Next.js router payloads, or the worker itself.
  if (url.pathname.startsWith("/api/") || url.pathname === "/sw.js") return;
  if (req.headers.get("RSC") || url.searchParams.has("_rsc")) return;

  // Hashed build assets and icons never change at the same URL: cache-first.
  if (url.pathname.startsWith("/_next/static/") || /\.(png|svg|ico|woff2?)$/.test(url.pathname)) {
    event.respondWith(
      caches.match(req).then((cached) =>
        cached ||
        fetch(req).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(VERSION).then((c) => c.put(req, copy));
          }
          return res;
        })
      )
    );
    return;
  }

  // Pages: network-first so visitors always get the latest deploy; cached copy only when offline.
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(VERSION).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((cached) => cached || caches.match("/")))
    );
  }
});
