/* WNI Simulator 2027 — service worker (offline app shell, cache-first same-origin) */
const CACHE = 'wnisims-v14-2026-12-27';
const PRECACHE = [
  "./",
  "./index.html",
  "./privacy.html",
  "./manifest.webmanifest",
  "./favicon.svg",
  "./favicon.ico",
  "./assets/css/app.css",
  "./assets/css/tailwind.css",
  "./assets/fonts/fonts.css",
  "./assets/vendor/leaflet.min.js",
  "./assets/vendor/leaflet.min.css",
  "assets/fonts/fira-code-latin-ext.woff2",
  "assets/fonts/fira-code-latin.woff2",
  "assets/fonts/jetbrains-mono-latin-ext.woff2",
  "assets/fonts/jetbrains-mono-latin.woff2",
  "assets/fonts/plus-jakarta-sans-latin-ext.woff2",
  "assets/fonts/plus-jakarta-sans-latin.woff2",
  "assets/fonts/sora-latin-ext.woff2",
  "assets/fonts/sora-latin.woff2",
  "assets/fonts/space-grotesk-latin-ext.woff2",
  "assets/fonts/space-grotesk-latin.woff2",
  "assets/icons/icon-192.png",
  "assets/icons/icon-512.png",
  "assets/icons/icon-maskable-512.png",
  "assets/icons/apple-touch-icon.png",
  "assets/js/app-core.js",
  "assets/js/bgm-data.js",
  "assets/js/bgm-genres.js",
  "assets/js/brand-mode.js",
  "assets/js/bug-report.js",
  "assets/js/cross-hooks.js",
  "assets/js/date-system.js",
  "assets/js/discography.js",
  "assets/js/fbm.js",
  "assets/js/leaflet-map.js",
  "assets/js/notif-center.js",
  "assets/js/pwa.js",
  "assets/js/tutorial.js",
  "assets/js/ux-safety.js",
  "assets/js/yt-music.js",
  "./assets/sfx/gojek.mp3",
  "./assets/sfx/shopee.mp3"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(PRECACHE.map((u) => new Request(new URL(u, self.location.href).href, { cache: 'reload' })))).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // let hotlinked images / APIs / tiles go straight to network

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put('./index.html', copy)).catch(() => {});
        return res;
      }).catch(() => caches.match('./index.html').then((r) => r || caches.match('./')))
    );
    return;
  }

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.ok && (res.type === 'basic' || res.type === 'default')) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      });
    })
  );
});
