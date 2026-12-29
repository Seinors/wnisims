/* WNI Simulator 2027 — service worker (offline app shell, cache-first same-origin) */
const CACHE = 'wnisims-v59-2026-12-29';
const PRECACHE = [
  "./",
  "./index.html",
  "./privacy.html",
  "./manifest.webmanifest",
  "./favicon.svg",
  "./favicon.ico",
  "./assets/css/app.min.css",
  "./assets/css/tailwind.css",
  "./assets/fonts/fonts.css",
  "./assets/vendor/leaflet.min.js",
  "./assets/vendor/leaflet.min.css",
  "assets/fonts/fira-code-latin.woff2",
  "assets/fonts/jetbrains-mono-latin.woff2",
  "assets/fonts/plus-jakarta-sans-latin.woff2",
  "assets/fonts/sora-latin.woff2",
  "assets/fonts/space-grotesk-latin.woff2",
  "assets/icons/icon-192.png",
  "assets/icons/icon-512.png",
  "assets/icons/icon-maskable-512.png",
  "assets/icons/apple-touch-icon.png",
  "assets/icons/brand/gojek.webp",
  "assets/icons/brand/mybca.webp",
  "assets/icons/brand/parody-gojek.webp",
  "assets/icons/brand/parody-shopee.webp",
  "assets/icons/brand/parody-spotify.webp",
  "assets/icons/brand/parody-netflix.webp",
  "assets/icons/brand/parody-wa.webp",
  "assets/icons/brand/parody-bank.webp",
  "assets/js/app-core.min.js",
  "assets/js/asisten.min.js",
  "assets/js/celeb-social.min.js",
  "assets/js/hsbc.min.js",
  "assets/js/roadmap-enhance.min.js",
  "assets/js/studyabroad.min.js",
  "assets/js/travel.min.js",
  "assets/js/ui-theme.min.js",
  "assets/js/ui-airdrop.min.js",
  "assets/js/ui-craft.min.js",
  "assets/js/ui-hero3d.min.js",
  "assets/js/viktor-motorhaus.min.js",
  "assets/js/gen-transition.min.js",
  "assets/img/logo_viktor_motorhaus.webp",
  "assets/js/bgm-data.min.js",
  "assets/js/bgm-genres.min.js",
  "assets/js/brand-mode.min.js",
  "assets/js/bug-report.min.js",
  "assets/js/cross-hooks.min.js",
  "assets/js/date-system.min.js",
  "assets/js/discography.min.js",
  "assets/js/fbm.min.js",
  "assets/js/leaflet-map.min.js",
  "assets/js/notif-center.min.js",
  "assets/js/pwa.min.js",
  "assets/js/tutorial.min.js",
  "assets/js/ux-safety.min.js",
  "assets/js/yt-music.min.js",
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
    const isAppShell = url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
    event.respondWith(
      fetch(req).then((res) => {
        if (isAppShell && res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('./index.html', copy)).catch(() => {});
        }
        return res;
      }).catch(() => (isAppShell ? caches.match('./index.html').then((r) => r || caches.match('./')) : caches.match(req).then((r) => r || caches.match('./index.html'))))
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
