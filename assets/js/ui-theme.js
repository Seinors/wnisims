(function() {
  if (window.__wniLiquidGlassInit) return;
  window.__wniLiquidGlassInit = true;

  const THEME_KEY = 'wni_ui_theme_v1';

  window.getWniUiTheme = function() {
    try {
      const v = localStorage.getItem(THEME_KEY);
      return (v === 'basic' || v === 'liquid') ? v : 'liquid';
    } catch (_) {
      return 'liquid';
    }
  };

  window.setWniUiTheme = function(mode) {
    const m = (mode === 'basic') ? 'basic' : 'liquid';
    try { localStorage.setItem(THEME_KEY, m); } catch (_) {}
    document.documentElement.setAttribute('data-wni-theme', m);
    if (typeof showToast === 'function') {
      showToast(m === 'liquid' ? 'Gaya Kaca Cair aktif' : 'Gaya Klasik Arsip aktif');
    }
  };

  // Apply saved theme immediately on load
  document.documentElement.setAttribute('data-wni-theme', window.getWniUiTheme());

  const MOTION_KEY = 'wni_glass_motion_v1';
  window.getWniGlassMotion = function() {
    try {
      const v = localStorage.getItem(MOTION_KEY);
      return (v === 'soft' || v === 'bouncy') ? v : 'bouncy';
    } catch (_) {
      return 'bouncy';
    }
  };
  window.setWniGlassMotion = function(mode) {
    const m = (mode === 'soft') ? 'soft' : 'bouncy';
    try { localStorage.setItem(MOTION_KEY, m); } catch (_) {}
    document.documentElement.setAttribute('data-wni-motion', m);
    if (typeof showToast === 'function') {
      showToast(m === 'soft' ? 'Animasi Kaca Cair: Halus' : 'Animasi Kaca Cair: Lincah');
    }
  };
  document.documentElement.setAttribute('data-wni-motion', window.getWniGlassMotion());


  const TAB_SEL = [
    '[role="tab"]', '.tab-btn', '.wni-tab-btn',
    'nav button',
    'button[onclick*="setDealerHubCat"]',
    'button[onclick*="setMultiTab"]',
    'button[onclick*="setMultiVar"]',
    'button[onclick*="setAhmCat"]',
    'button[onclick*="setAhmVar"]',
    'button[onclick*="setHdCat"]',
    'button[onclick*="setHyVar"]',
    'button[onclick*="setBydVar"]',
    'button[onclick*="switchTab"]',
    'button[onclick*="openTab"]',
    'button[data-lg-tab="1"]'
  ].join(',');

  function tagDynamicTabs(root) {
    try {
      const scope = root && root.querySelectorAll ? root : document;
      scope.querySelectorAll('.overflow-x-auto button, .flex.gap-1 button, .flex.gap-1\.5 button').forEach(btn => {
        if (btn.dataset.lgTab || btn.closest('#view-ytmusic') || btn.closest('#subAppDock') || (btn.closest('#modalOverlay') && btn.classList.contains('w-full'))) return;
        const txt = (btn.textContent || '').trim();
        if (txt.length > 0 && txt.length <= 28 && !btn.classList.contains('w-full')) {
          btn.dataset.lgTab = '1';
        }
      });
    } catch (_) {}
  }

  // Elastic sliding droplet lens on pointer hover/tap inside #subAppDock
  function ensureDockSlider() {
    const dock = document.getElementById('subAppDock');
    if (!dock || dock.classList.contains('hidden')) return;
    let slider = dock.querySelector(':scope > .wni-lg-slider');
    if (!slider) {
      slider = document.createElement('div');
      slider.className = 'wni-lg-slider';
      slider.style.opacity = '0';
      dock.classList.add('wni-lg-track');
      dock.prepend(slider);
    }
    const moveTo = (btn, stretch) => {
      if (!btn || document.documentElement.getAttribute('data-wni-theme') !== 'liquid') {
        slider.style.opacity = '0';
        return;
      }
      const dRect = dock.getBoundingClientRect();
      const bRect = btn.getBoundingClientRect();
      if (dRect.width === 0 || bRect.width === 0) return;
      const dx = bRect.left - dRect.left;
      slider.style.setProperty('--dx', dx + 'px');
      slider.style.width = bRect.width + 'px';
      slider.style.transform = `translate3d(${dx}px, 0, 0)`;
      slider.style.opacity = '1';
      if (stretch) {
        slider.classList.remove('is-moving');
        void slider.offsetWidth;
        slider.classList.add('is-moving');
      }
    };
    const firstBtn = dock.querySelector('button');
    if (firstBtn && !dock.dataset.lgBound) {
      dock.dataset.lgBound = '1';
      dock.addEventListener('pointerdown', (e) => {
        const b = e.target && e.target.closest ? e.target.closest('button') : null;
        if (b && dock.contains(b)) moveTo(b, true);
      }, { passive: true });
      dock.addEventListener('pointerover', (e) => {
        const b = e.target && e.target.closest ? e.target.closest('button') : null;
        if (b && dock.contains(b)) moveTo(b, false);
      }, { passive: true });
      // Initialize slider on the first button immediately so liquid capsule is always visible
      requestAnimationFrame(() => moveTo(firstBtn, false));
    }
  }

  // Fluid droplet ripple on tap/click (strictly skips #view-ytmusic)
  document.addEventListener('pointerdown', (e) => {
    if (document.documentElement.getAttribute('data-wni-theme') !== 'liquid') return;
    const btn = e.target && e.target.closest ? e.target.closest(TAB_SEL) : null;
    if (!btn || btn.closest('#view-ytmusic')) return;
    try {
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height, 44) * 0.9;
      const drop = document.createElement('span');
      drop.className = 'wni-lg-droplet';
      drop.style.width = size + 'px';
      drop.style.height = size + 'px';
      drop.style.left = (e.clientX - rect.left) + 'px';
      drop.style.top = (e.clientY - rect.top) + 'px';
      btn.appendChild(drop);
      const sheen = document.createElement('span');
      sheen.className = 'wni-lg-sheen';
      btn.appendChild(sheen);
      btn.classList.remove('lg-tab-pop');
      void btn.offsetWidth;
      btn.classList.add('lg-tab-pop');
      setTimeout(() => {
        try { drop.remove(); } catch (_) {}
        try { sheen.remove(); } catch (_) {}
      }, 650);
    } catch (_) {}
  }, { passive: true });

  
  // Real Physical Liquid Glass Controller for Home Bottom Nav (#homeBottomNav)
  function initHomeLiquidNav() {
    const nav = document.getElementById('homeBottomNav');
    if (!nav || nav.dataset.hnavLgInit === '1') return;
    nav.dataset.hnavLgInit = '1';

    const btns = Array.from(nav.querySelectorAll('button'));
    if (!btns.length) return;

    const lens = document.createElement('div');
    lens.className = 'hnav-liquid-lens';
    nav.prepend(lens);

    let activeIdx = 0;
    let dragging = false;
    let startX = 0;
    let moved = false;

    const setLensToIdx = (idx, glide) => {
      activeIdx = Math.max(0, Math.min(btns.length - 1, idx));
      btns.forEach((b, i) => b.classList.toggle('is-hnav-active', i === activeIdx));
      const nr = nav.getBoundingClientRect();
      const br = btns[activeIdx].getBoundingClientRect();
      if (!nr.width || !br.width) return;
      const dx = br.left - nr.left;
      lens.style.width = br.width + 'px';
      lens.style.transform = `translate3d(${dx}px, 0, 0) scale(1, 1)`;
      if (glide) {
        lens.classList.remove('is-gliding');
        void lens.offsetWidth;
        lens.classList.add('is-gliding');
      }
    };

    const setLensToClientX = (clientX) => {
      const nr = nav.getBoundingClientRect();
      const bw = nr.width / btns.length;
      const clamped = Math.max(4, Math.min(nr.width - bw - 4, clientX - nr.left - bw / 2));
      lens.style.width = bw + 'px';
      // Optical magnification while dragging the water droplet across icons
      lens.style.transform = `translate3d(${clamped}px, 0, 0) scale(1.16, 1.12)`;
      const hoverIdx = Math.max(0, Math.min(btns.length - 1, Math.floor((clientX - nr.left) / bw)));
      btns.forEach((b, i) => b.classList.toggle('is-hnav-active', i === hoverIdx));
      return hoverIdx;
    };

    nav.addEventListener('pointerdown', (e) => {
      if (document.documentElement.getAttribute('data-wni-theme') !== 'liquid') return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      try { nav.setPointerCapture(e.pointerId); } catch (_) {}
      lens.classList.add('is-dragging');
      setLensToClientX(e.clientX);
    });

    nav.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      if (Math.abs(e.clientX - startX) > 6) moved = true;
      setLensToClientX(e.clientX);
    });

    const endDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      lens.classList.remove('is-dragging');
      try { nav.releasePointerCapture(e.pointerId); } catch (_) {}
      const targetIdx = setLensToClientX(e.clientX);
      setLensToIdx(targetIdx, true);
      if (moved && btns[targetIdx]) {
        btns[targetIdx].click();
      }
    };
    nav.addEventListener('pointerup', endDrag);
    nav.addEventListener('pointercancel', endDrag);

    btns.forEach((b, idx) => {
      b.addEventListener('click', () => {
        // Keep lens snapped to clicked tab (Profil opens sub-app, snap back softly after)
        setLensToIdx(idx, true);
        if (idx === 3) {
          setTimeout(() => setLensToIdx(0, false), 420);
        }
      });
    });

    requestAnimationFrame(() => setLensToIdx(0, false));
    window.addEventListener('resize', () => setLensToIdx(activeIdx, false), { passive: true });
    window.__wniSyncHomeLens = (idx) => setLensToIdx(typeof idx === 'number' ? idx : activeIdx, false);

    // Dynamic scroll-reactive floating & compacting physics
    const scroller = document.querySelector('#view-home > div.overflow-y-auto');
    if (scroller && !scroller.dataset.hnavScrollBound) {
      scroller.dataset.hnavScrollBound = '1';
      let lastY = scroller.scrollTop || 0;
      let idleTimer = null;
      let raf = 0;

      const onScroll = () => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = 0;
          if (document.documentElement.getAttribute('data-wni-theme') !== 'liquid') {
            nav.classList.remove('is-scroll-compact');
            nav.style.transform = '';
            return;
          }
          const y = scroller.scrollTop || 0;
          const dy = y - lastY;
          const atTop = y <= 24;
          const atBottom = (y + scroller.clientHeight) >= (scroller.scrollHeight - 28);

          if (atTop || atBottom) {
            nav.classList.remove('is-scroll-compact');
            nav.style.transform = '';
          } else if (dy > 5) {
            nav.classList.add('is-scroll-compact');
            // Subtle downward momentum float
            const push = Math.min(8, dy * 0.25);
            nav.style.transform = `translateY(${10 + push}px) scale(0.90)`;
          } else if (dy < -5) {
            nav.classList.remove('is-scroll-compact');
            // Subtle upward elastic buoyancy
            const lift = Math.max(-7, dy * 0.22);
            nav.style.transform = `translateY(${lift}px) scale(1.015)`;
          }

          clearTimeout(idleTimer);
          idleTimer = setTimeout(() => {
            nav.style.transform = '';
            // Re-align active lens bubble after compact/expand transition finishes
            setTimeout(() => setLensToIdx(activeIdx, false), 140);
          }, 180);

          // Re-align lens during compact width change
          setLensToIdx(activeIdx, false);
          lastY = y;
        });
      };

      scroller.addEventListener('scroll', onScroll, { passive: true });
    }
  }

  let _t = null;
  const obs = new MutationObserver(() => {
    if (_t) return;
    _t = setTimeout(() => {
      _t = null;
      tagDynamicTabs(document);
      ensureDockSlider();
      initHomeLiquidNav();
    }, 160);
  });
  if (document.body) {
    tagDynamicTabs(document);
    ensureDockSlider();
    initHomeLiquidNav();
    obs.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  } else {
    document.addEventListener('DOMContentLoaded', () => {
      tagDynamicTabs(document);
      ensureDockSlider();
      obs.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    });
  }

  // Universal capturing scroll listener — drives BOTH #homeBottomNav & #subAppDock
  // on ANY scrollable feed (Beranda, myMCB/myBCA, BYD, NGOjek, Chopee, etc.), skipping YT Music.
  (function bindUniversalGlassScroll() {
    if (window.__wniUniversalGlassScrollBound) return;
    window.__wniUniversalGlassScrollBound = true;

    const lastTopMap = new WeakMap();
    let idleTimer = null;
    let raf = 0;
    let pendingTarget = null;

    const processScroll = (el) => {
      if (!el || el.nodeType !== 1) return;
      if (document.documentElement.getAttribute('data-wni-theme') !== 'liquid') return;
      if (el.closest && (el.closest('#view-ytmusic') || el.closest('#ios26NotifOverlay'))) return;

      const curTop = el.scrollTop || 0;
      const prevTop = lastTopMap.has(el) ? lastTopMap.get(el) : curTop;
      lastTopMap.set(el, curTop);
      const dy = curTop - prevTop;
      if (Math.abs(dy) < 1.5) return;

      const homeView = document.getElementById('view-home');
      const inHome = homeView && !homeView.classList.contains('hidden') && homeView.contains(el);
      const homeNav = document.getElementById('homeBottomNav');
      const subDock = document.getElementById('subAppDock');
      const activeBar = inHome ? homeNav : (subDock && !subDock.classList.contains('hidden') ? subDock : null);
      if (!activeBar) return;

      const atTop = curTop <= 20;
      const atBottom = (el.clientHeight > 0 && el.scrollHeight > el.clientHeight) &&
                       (curTop + el.clientHeight >= el.scrollHeight - 24);

      if (atTop || atBottom) {
        activeBar.classList.remove('is-scroll-compact', 'is-scroll-lift');
        activeBar.style.transform = '';
      } else if (dy > 2) {
        activeBar.classList.remove('is-scroll-lift');
        activeBar.classList.add('is-scroll-compact');
        const drift = Math.min(10, dy * 0.35);
        activeBar.style.transform = inHome
          ? `translateY(${8 + drift}px) scale(0.90)`
          : `translateY(${6 + drift * 0.6}px) scale(0.89)`;
      } else if (dy < -2) {
        activeBar.classList.remove('is-scroll-compact');
        activeBar.classList.add('is-scroll-lift');
        const lift = Math.max(-9, dy * 0.30);
        activeBar.style.transform = `translateY(${lift}px) scale(1.02)`;
      }

      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        [homeNav, subDock].forEach((bar) => {
          if (!bar) return;
          bar.classList.remove('is-scroll-lift');
          bar.style.transform = '';
        });
        if (typeof window.__wniSyncHomeLens === 'function') {
          try { window.__wniSyncHomeLens(); } catch (_) {}
        }
      }, 220);
    };

    document.addEventListener('scroll', (e) => {
      pendingTarget = e.target === document ? (document.scrollingElement || document.documentElement) : e.target;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        processScroll(pendingTarget);
      });
    }, { capture: true, passive: true });
  })();

})();
