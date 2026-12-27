const CACHE_NAME = 'fh-pwa-v6';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-512-maskable.png',
  './1.png',
  './2.png',
  './3.png',
];

const OFFLINE_CDN_ASSETS = [
  'https://cdn.tailwindcss.com',
  'https://unpkg.com/qr-code-styling@1.5.0/lib/qr-code-styling.js',
  'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css',
  'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap',
];

const STATIC_CDN_HOSTS = new Set([
  'cdn.tailwindcss.com',
  'unpkg.com',
  'cdn.jsdelivr.net',
  'cdnjs.cloudflare.com',
  'fonts.googleapis.com',
  'fonts.gstatic.com',
]);

function isCacheableStaticCdn(url) {
  return STATIC_CDN_HOSTS.has(url.hostname);
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled([
        ...CORE_ASSETS.map((url) =>
          fetch(new Request(url, { cache: 'reload' }))
            .then((res) => {
              if (res && res.ok && !res.redirected) {
                return cache.put(url, res);
              }
            })
            .catch(() => undefined)
        ),
        ...OFFLINE_CDN_ASSETS.map((url) =>
          fetch(new Request(url, { mode: 'no-cors' }))
            .then((res) => {
              if (res && (res.ok || res.type === 'opaque')) {
                return cache.put(url, res);
              }
            })
            .catch(() => undefined)
        ),
      ])
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try {
    url = new URL(req.url);
  } catch {
    return;
  }

  if (url.protocol !== 'https:' && url.protocol !== 'http:') return;

  // Bypass Firebase, Auth, and dynamic external APIs; cache static UI/QR/font CDNs.
  if (url.origin !== self.location.origin) {
    if (!isCacheableStaticCdn(url)) return;
    event.respondWith(
      (async () => {
        const cached = await caches.match(req, { ignoreSearch: false });
        const fetchPromise = fetch(req)
          .then(async (response) => {
            if (response && (response.ok || response.type === 'opaque')) {
              const copy = response.clone();
              const cache = await caches.open(CACHE_NAME);
              cache.put(req, copy).catch(() => {});
            }
            return response;
          })
          .catch(() => cached);
        return cached || fetchPromise;
      })()
    );
    return;
  }

  const isNavigation =
    req.mode === 'navigate' ||
    (req.headers.get('accept') || '').includes('text/html') ||
    url.pathname.endsWith('.html');

  if (isNavigation) {
    event.respondWith(
      (async () => {
        try {
          const response = await fetch(req);
          if (response && response.ok && !response.redirected) {
            const copy = response.clone();
            const cache = await caches.open(CACHE_NAME);
            cache.put(req, copy).catch(() => {});
          }
          return response;
        } catch {
          return (
            (await caches.match(req)) ||
            (await caches.match(req, { ignoreSearch: true })) ||
            (await caches.match('./index.html')) ||
            (await caches.match('./')) ||
            (await caches.match('./Fre.html')) ||
            (await caches.match('./Mezmur.html')) ||
            (await caches.match('./Education.html')) ||
            new Response('Offline', {
              status: 503,
              headers: { 'Content-Type': 'text/plain; charset=utf-8' },
            })
          );
        }
      })()
    );
    return;
  }

  event.respondWith(
    (async () => {
      const cached = await caches.match(req);
      const fetchPromise = fetch(req)
        .then(async (response) => {
          if (response && response.ok && !response.redirected) {
            const copy = response.clone();
            const cache = await caches.open(CACHE_NAME);
            cache.put(req, copy).catch(() => {});
          }
          return response;
        })
        .catch(() => cached);

      return cached || fetchPromise;
    })()
  );
});
