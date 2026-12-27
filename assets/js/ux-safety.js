
(function() {
  // 1. Flush state to localStorage on tab close/reload/hide so rapid ticks (IDX, etc.) are never lost
  const flushSave = () => {
    try {
      if (typeof window.saveState === 'function' && window.state && !window.state.dead) {
        window.saveState();
      }
    } catch (e) {
      if (window.__wniRecordSilentErr) window.__wniRecordSilentErr(e);
    }
  };
  window.addEventListener('beforeunload', flushSave);
  window.addEventListener('pagehide', flushSave);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushSave();
  });

  // 2. Escape key closes active modal / lot popup / command console cleanly
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    try {
      const lot = document.getElementById('wniLotPopupBackdrop');
      if (lot && !lot.classList.contains('hidden')) {
        lot.classList.add('hidden');
        return;
      }
      const cmd = document.getElementById('ownerModal') || document.getElementById('ownerConsoleModal');
      if (cmd && !cmd.classList.contains('hidden')) {
        cmd.classList.add('hidden');
        return;
      }
      const mo = document.getElementById('modalOverlay');
      if (mo && !mo.classList.contains('hidden') && typeof window.closeModal === 'function') {
        window.closeModal();
      }
    } catch (err) {
      if (window.__wniRecordSilentErr) window.__wniRecordSilentErr(err);
    }
  });
})();
