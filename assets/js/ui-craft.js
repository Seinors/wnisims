(function() {
  const TARGET_VIEWS = [
    'view-karir', 'view-kerja', 'view-aset', 'view-politik', 'view-dokumen',
    'view-pajak', 'view-signal', 'view-medis', 'view-kehidupan', 'view-relasi',
    'view-arsip', 'view-diaspora', 'view-garage', 'view-profil', 'view-fbmarket', 'view-asisten',
    'view-ekspansi', 'view-wniplus', 'view-digital', 'view-sport', 'view-worklife', 'view-drama', 'view-tetangga', 'view-hsbc'
  ];

  let guillocheRaf = null;

  function drawSecurityGuilloche(cv, t) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = cv.clientWidth || 340;
    const h = cv.clientHeight || 96;
    if (cv.width !== Math.floor(w * dpr) || cv.height !== Math.floor(h * dpr)) {
      cv.width = Math.floor(w * dpr);
      cv.height = Math.floor(h * dpr);
    }
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    for (let k = 0; k < 5; k++) {
      ctx.beginPath();
      for (let x = 0; x <= w; x += 4) {
        const y = h * 0.52 + Math.sin(x * 0.024 + t * 0.75 + k * 0.85) * 18 + Math.cos(x * 0.052 - t * 0.45 + k) * 7;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = k % 2 === 0 ? 'rgba(212, 175, 55, 0.28)' : 'rgba(255, 255, 255, 0.12)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    const cx = w - 48, cy = h * 0.5, R = Math.min(28, Math.max(18, h * 0.3));
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.5)'; ctx.lineWidth = 1.2; ctx.stroke();
    for (let i = 0; i < 3; i++) {
      const rx = Math.abs(Math.cos(t * 0.45 + i * Math.PI / 3)) * R;
      ctx.beginPath(); ctx.ellipse(cx, cy, rx, R, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.26)'; ctx.lineWidth = 0.9; ctx.stroke();
    }
    ctx.beginPath(); ctx.ellipse(cx, cy, R, R * 0.34, 0, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)'; ctx.stroke();
  }

  function enhanceViewCards(viewId) {
    const view = document.getElementById(viewId);
    if (!view || view.classList.contains('hidden')) return;

    // Attach live security guilloche canvas to primary dark gradient hero cards inside ANY tab
    const candidates = view.querySelectorAll('div.bg-gradient-to-br.text-white, div.bg-gradient-to-r.text-white');
    candidates.forEach((card) => {
      if (card.closest('.wni-3d-hero') || card.classList.contains('wni-passport-hero')) return;
      if (card.offsetHeight < 58) return;
      if (viewId === 'view-diaspora' && card.getAttribute('onclick')?.includes('hajj')) return;
      card.classList.add('wni-passport-hero');
      const cv = document.createElement('canvas');
      cv.className = 'wni-passport-cv';
      card.insertBefore(cv, card.firstChild);
    });

    if (!guillocheRaf) {
      const tick = (ts) => {
        const t = ts * 0.001;
        for (const id of TARGET_VIEWS) {
          const v = document.getElementById(id);
          if (!v || v.classList.contains('hidden')) continue;
          const cvs = v.querySelectorAll('canvas.wni-passport-cv');
          cvs.forEach((cv) => drawSecurityGuilloche(cv, t));
        }
        guillocheRaf = requestAnimationFrame(tick);
      };
      guillocheRaf = requestAnimationFrame(tick);
    }
  }

  function triggerPaneAnim(viewId) {
    const view = document.getElementById(viewId);
    if (!view) return;
    const scrollArea = view.querySelector('div.flex-1.overflow-y-auto');
    if (scrollArea) {
      const inner = scrollArea.firstElementChild || scrollArea;
      inner.classList.remove('wni-mig-pane-anim');
      void inner.offsetWidth;
      inner.classList.add('wni-mig-pane-anim');
    }
  }

  function bindClickRipple() {
    if (window.__wniRippleBound) return;
    window.__wniRippleBound = true;
    document.addEventListener('pointerdown', (e) => {
      const target = e.target && e.target.closest ? e.target.closest('button, [role="button"], div[onclick]') : null;
      if (!target) return;
      if (target.closest && target.closest('#view-ytmusic')) return;
      const dot = document.createElement('span');
      dot.className = 'wni-click-ripple';
      dot.style.left = e.clientX + 'px';
      dot.style.top = e.clientY + 'px';
      document.body.appendChild(dot);
      setTimeout(() => { if (dot.parentNode) dot.parentNode.removeChild(dot); }, 580);
    }, { passive: true });
  }

  function hookTabSwitchers() {
    if (typeof window.migSetTab === 'function' && !window.migSetTab.__allCraftHooked) {
      const orig = window.migSetTab;
      const wrapped = function() {
        const r = orig.apply(this, arguments);
        setTimeout(() => { enhanceViewCards('view-diaspora'); triggerPaneAnim('view-diaspora'); }, 22);
        return r;
      };
      wrapped.__allCraftHooked = true;
      window.migSetTab = wrapped;
    }
    if (typeof window.openApp === 'function' && !window.openApp.__allCraftHooked) {
      const origOpen = window.openApp;
      const wrappedOpen = function(appId) {
        const r = origOpen.apply(this, arguments);
        setTimeout(() => { enhanceViewCards('view-' + appId); }, 60);
        return r;
      };
      wrappedOpen.__allCraftHooked = true;
      window.openApp = wrappedOpen;
    }
  }

  function boot() {
    bindClickRipple();
    hookTabSwitchers();
    TARGET_VIEWS.forEach((id) => {
      enhanceViewCards(id);
      const v = document.getElementById(id);
      if (v && !v.__allCraftObs) {
        v.__allCraftObs = new MutationObserver(() => {
          enhanceViewCards(id);
        });
        v.__allCraftObs.observe(v, { childList: true, subtree: true });
      }
    });
    let tries = 0;
    const iv = setInterval(() => {
      tries++;
      hookTabSwitchers();
      TARGET_VIEWS.forEach(enhanceViewCards);
      if (tries >= 12) clearInterval(iv);
    }, 280);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else setTimeout(boot, 100);
})();
