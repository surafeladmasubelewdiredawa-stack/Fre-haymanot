/* ============================================================
   Fre Haymanot PWA — service worker
   Precaches the app shell + local ID images + CDN libraries,
   so the app installs and runs fully OFFLINE.
   Strategies:
     - navigations (index.html) : network-first, offline fallback (fresh HTML when online)
     - local images (1/2/3.png, icons) : cache-first
     - CDN libs (Tailwind, QR, jsQR, html2canvas, FontAwesome, Google Fonts, Firebase SDK) : cache-first
     - everything else (Firebase database calls) : untouched (always live network)
   ============================================================ */
const CACHE = 'fh-pwa-v29-1';

const CORE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png'
];

// The ID template images are supplied by the user next to index.html — if one is
// missing we still must NOT fail the whole install, so they load individually.
const LOCAL_IMGS = ['./1.png', './2.png', './3.png'];

// Cross-origin hosts whose static files are cached for offline use.
// (www.gstatic.com/firebasejs = the Firebase SDK loaded by dynamic import; the
// realtime database itself lives on firebaseio.com and is NOT cached.)
const CDN_HOSTS = new Set([
  'cdn.tailwindcss.com',
  'unpkg.com',
  'cdn.jsdelivr.net',
  'cdnjs.cloudflare.com',
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  'www.gstatic.com'
]);

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(CORE);
    await Promise.all(LOCAL_IMGS.map(u => c.add(u).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

async function cacheFirst(req) {
  const c = await caches.open(CACHE);
  const hit = await c.match(req, { ignoreVary: true });
  if (hit) return hit;
  try {
    const res = await fetch(req);
    if (res && (res.status === 200 || res.type === 'opaque')) c.put(req, res.clone());
    return res;
  } catch (err) {
    const fb = await c.match(req, { ignoreVary: true });
    if (fb) return fb;
    throw err;
  }
}

async function networkFirst(req) {
  const c = await caches.open(CACHE);
  try {
    const res = await fetch(req);
    if (res && res.status === 200) c.put(req, res.clone());
    return res;
  } catch (err) {
    return (await c.match(req, { ignoreVary: true }))
        || (await c.match('./index.html'))
        || (await c.match('./'))
        || new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain' } });
  }
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (err) { return; }

  if (url.origin === location.origin) {
    if (req.mode === 'navigate') {
      e.respondWith(networkFirst(req));
    } else if (url.pathname.endsWith('.png')) {
      e.respondWith(cacheFirst(req));
    }
    // other same-origin GETs: default browser handling
    return;
  }
  if (CDN_HOSTS.has(url.hostname)) {
    e.respondWith(cacheFirst(req));
  }
  // anything else (Firebase database, analytics…): default network, never cached
});
