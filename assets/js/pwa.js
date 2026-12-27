/* WNI Simulator 2027 — service worker registration (offline shell) */
(function () {
  if (!('serviceWorker' in navigator)) return;
  window.addEventListener('load', function () {
    try {
      navigator.serviceWorker.register('sw.js', { scope: './' }).catch(function () {});
    } catch (e) {}
  });
})();
