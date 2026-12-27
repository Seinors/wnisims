/* WNI Simulator 2027 — service worker registration (offline shell) */
(function () {
  if (!('serviceWorker' in navigator)) return;
  window.addEventListener('load', function () {
    try {
      navigator.serviceWorker.register('sw.js', { scope: './', updateViaCache: 'none' }).then(function (reg) { if (reg && reg.update) reg.update().catch(function () {}); }).catch(function () {});
    } catch (e) {}
  });
})();
