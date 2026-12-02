/* sw.js - Service Worker for the Fre Haymanot attendance PWA.
 *
 * Strategy:
 *   - On install: pre-cache the app shell and the CDN libraries the app
 *     needs (Tailwind CDN, qr-code-styling, jsQR, html2canvas, Font Awesome,
 *     Google Fonts CSS). Each URL is cached independently with
 *     Promise.allSettled so a single missing local file (1.png/2.png if the
 *     user has not supplied them) does NOT fail the whole install.
 *   - On activate: delete any cache from a previous CACHE_VERSION, then
 *     claim all open clients so the new SW takes over immediately.
 *   - On fetch: cache-first for same-origin GET and the CDN assets, with
 *     stale-while-revalidate refresh in the background; fall back to the
 *     cached "./" app shell on network failure so the app opens offline.
 *
 * Firebase / Google traffic is NEVER intercepted - it must always hit the
 * network so auth and realtime sync work correctly.
 *
 * Bump CACHE_VERSION when you ship a new build of index.html.
 */
const CACHE_VERSION = "FreHaymanot_v1";

const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable.png",
  "./1.png",
  "./2.png",
  "./3.png"
];

const CDN_ASSETS = [
  "https://cdn.tailwindcss.com",
  "https://unpkg.com/qr-code-styling@1.5.0/lib/qr-code-styling.js",
  "https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css",
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
];

const PRECACHE = [...APP_SHELL, ...CDN_ASSETS];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_VERSION);
      // Cache each URL independently so one missing file does not abort
      // the whole install (e.g. 1.png/2.png if not yet supplied).
      await Promise.allSettled(
        PRECACHE.map(async (url) => {
          try {
            const res = await fetch(url, { mode: "no-cors" });
            if (res.ok || res.type === "opaque") {
              await cache.put(url, res.clone ? res.clone() : res);
            }
          } catch (e) {
            /* ignore individual failures */
          }
        })
      );
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  // Only handle GET; let POST/PUT/etc. (Firebase writes) pass through.
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // NEVER intercept Firebase / Google API traffic - auth + realtime DB
  // must always hit the network.
  const isGoogle =
    url.hostname.endsWith("firebaseio.com") ||
    url.hostname.endsWith("firebase.com") ||
    url.hostname.endsWith("googleapis.com") ||
    url.hostname.endsWith("gstatic.com") ||
    url.hostname.endsWith("firebaseapp.com") ||
    url.hostname.endsWith("google-analytics.com") ||
    url.hostname.endsWith("googletagmanager.com");
  if (isGoogle) return;

  // Only handle http/https; let chrome-extension:, blob:, data: pass.
  if (url.protocol !== "http:" && url.protocol !== "https:") return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_VERSION);
      const cached = await cache.match(req);
      if (cached) {
        // Refresh in background (stale-while-revalidate) for non-opaque
        // responses, so the next visit has fresh content.
        if (req.mode !== "no-cors") {
          fetch(req)
            .then((fresh) => {
              if (fresh && fresh.ok) cache.put(req, fresh.clone());
            })
            .catch(() => {});
        }
        return cached;
      }
      try {
        const fresh = await fetch(req);
        // Cache successful same-origin and CDN responses (including opaque).
        if (fresh.ok || fresh.type === "opaque") {
          cache.put(req, fresh.clone()).catch(() => {});
        }
        return fresh;
      } catch (err) {
        // Network failed -> fall back to the cached app shell for
        // navigations so the app still loads offline.
        if (req.mode === "navigate") {
          const shell = await cache.match("./") || await cache.match("./index.html");
          if (shell) return shell;
        }
        throw err;
      }
    })()
  );
});
