
(function() {
  const WNI_BRAND_KEY = 'wni_brand_mode_v1';
  const PARODY_LOGOS = {
    gojek: 'assets/icons/brand/parody-gojek.webp',
    shopee: 'assets/icons/brand/parody-shopee.webp',
    spotify: 'assets/icons/brand/parody-spotify.webp',
    netflix: 'assets/icons/brand/parody-netflix.webp',
    wa: 'assets/icons/brand/parody-wa.webp',
    bank: 'assets/icons/brand/parody-bank.webp'
  };
  const BRAND_META = {
    parody: {
      gojek: 'NGOjek',
      shopee: 'Chopee',
      spotify: 'Postify',
      netflix: 'Notflex',
      wa: 'WassUp',
      bank: 'myMCB',
      idx: 'Stonkbeat'
    },
    realism: {
      gojek: 'Gojek',
      shopee: 'Shopee',
      spotify: 'Spotify',
      netflix: 'Netflix',
      wa: 'WhatsApp',
      bank: 'myBCA',
      idx: 'IDX'
    }
  };

  // Ordered longest/most-specific first so no real brand name slips through
  const TEXT_RULES = [
    [/Virtual Account BCA/gi, 'Virtual Account MCB'],
    [/Bank Central Asia/gi, 'Bank Multi Centra'],
    [/\bMYBCA\b/g, 'MYMCB'],
    [/\bmyBCA\b/g, 'myMCB'],
    [/\bmybca\b/gi, 'myMCB'],
    [/\bm-BCA\b/gi, 'm-MCB'],
    [/\bKlikBCA\b/gi, 'KlikMCB'],
    [/\bFlazz\b/gi, 'Fluzz'],
    [/\bBCAMobile\b/gi, 'MCBMobile'],
    [/\bBCA\b/g, 'MCB'],
    [/\bbca\b/g, 'mcb'],

    [/\bGOPAYLATER\b/g, 'NGOPAYLATER'],
    [/\bGoPayLater\b/g, 'NGOPayLater'],
    [/\bGopaylater\b/g, 'NGOPayLater'],
    [/\bGoPay Later\b/gi, 'NGOPay Later'],
    [/\bgopaylater\b/gi, 'ngopaylater'],
    [/\bGOPAY\b/g, 'NGOPAY'],
    [/\bGoPay\b/g, 'NGOPay'],
    [/\bGopay\b/g, 'NGOPay'],
    [/\bgopay\b/g, 'ngopay'],

    [/\bGojek PLUS\b/gi, 'NGOjek PLUS'],
    [/\bGOFOOD\b/g, 'NGOFOOD'],
    [/\bGoFood\b/g, 'NGOFood'],
    [/\bgofood\b/g, 'ngofood'],
    [/\bGORIDE\b/g, 'NGORIDE'],
    [/\bGoRide\b/g, 'NGORide'],
    [/\bgoride\b/g, 'ngoride'],
    [/\bGOCAR\b/g, 'NGOCAR'],
    [/\bGoCar\b/g, 'NGOCar'],
    [/\bgocar\b/g, 'ngocar'],
    [/\bGOSEND\b/g, 'NGOSEND'],
    [/\bGoSend\b/g, 'NGOSend'],
    [/\bgosend\b/g, 'ngosend'],
    [/\bGOMART\b/g, 'NGOMART'],
    [/\bGoMart\b/g, 'NGOMart'],
    [/\bgomart\b/g, 'ngomart'],
    [/\bGOSTAR\b/g, 'NGOSTAR'],
    [/\bGoStar\b/g, 'NGOStar'],
    [/\bgostar\b/g, 'ngostar'],
    [/\bGOTAGIHAN\b/g, 'NGOTAGIHAN'],
    [/\bGoTagihan\b/g, 'NGOTagihan'],
    [/\bgotagihan\b/g, 'ngotagihan'],
    [/\bGOJEK\b/g, 'NGOJEK'],
    [/\bGoJek\b/g, 'NGOjek'],
    [/\bGojek\b/g, 'NGOjek'],
    [/\bgojek\b/g, 'ngojek'],

    [/\bShopeePayLater\b/gi, 'CPayLater'],
    [/\bSPAYLATER\b/g, 'CPAYLATER'],
    [/\bSPayLater\b/g, 'CPayLater'],
    [/\bSPaylater\b/g, 'CPayLater'],
    [/\bspaylater\b/g, 'cpaylater'],
    [/\bSHOPEEFOOD\b/g, 'CHOPEEFOOD'],
    [/\bShopeeFood\b/g, 'ChopeeFood'],
    [/\bshopeefood\b/g, 'chopeefood'],
    [/\bSHOPEEPAY\b/g, 'CHOPEEPAY'],
    [/\bShopeePay\b/g, 'ChopeePay'],
    [/\bshopeepay\b/g, 'chopeepay'],
    [/\bSPAY\b/g, 'CPAY'],
    [/\bSPay\b/g, 'CPay'],
    [/\bspay\b/g, 'cpay'],
    [/\bSPX\b/g, 'CPX'],
    [/\bspx\b/g, 'cpx'],
    [/\bSHOPEE\b/g, 'CHOPEE'],
    [/\bShopee\b/g, 'Chopee'],
    [/\bshopee\b/g, 'chopee'],

    [/\bNETFLIX\b/g, 'NOTFLEX'],
    [/\bNetflix\b/g, 'Notflex'],
    [/\bnetflix\b/g, 'notflex'],

    [/\bSPOTIFY\b/g, 'POSTIFY'],
    [/\bSpotify\b/g, 'Postify'],
    [/\bspotify\b/g, 'postify'],

    [/\bWHATSAPP\b/g, 'WASSUP'],
    [/\bWhatsApp\b/g, 'WassUp'],
    [/\bwhatsapp\b/g, 'wassup'],

    [/\bSTOCKBIT\b/g, 'STONKBEAT'],
    [/\bStockbit\b/g, 'Stonkbeat'],
    [/\bstockbit\b/g, 'stonkbeat']
  ];

  const REAL_TILE_CACHE = {};
  let _realGojekSrc = null;
  let _realBankSrc = null;
  let _isApplying = false;
  let _rafScheduled = false;

  window.getBrandMode = function() {
    try {
      if (typeof state !== 'undefined' && state && (state.brandMode === 'parody' || state.brandMode === 'realism')) {
        return state.brandMode;
      }
      const saved = localStorage.getItem(WNI_BRAND_KEY);
      if (saved === 'parody' || saved === 'realism') return saved;
    } catch (e) { if (window.__wniRecordSilentErr) window.__wniRecordSilentErr(e); }
    return 'parody';
  };

  function isExcludedEl(el) {
    if (!el) return true;
    if (el.closest && el.closest('#brandModeSelector')) return true;
    return false;
  }

  function captureOriginalTiles() {
    const home = document.getElementById('view-home');
    if (!home) return;
    ['gojek', 'shopee', 'spotify', 'netflix', 'wa', 'bank', 'idx'].forEach((app) => {
      if (REAL_TILE_CACHE[app]) return;
      const btn = home.querySelector(`button[onclick="openApp('${app}')"]`);
      if (!btn) return;
      const iconWrap = btn.querySelector('span.w-11.h-11');
      const labelEl = btn.querySelector('span.leading-tight');
      REAL_TILE_CACHE[app] = {
        iconHtml: iconWrap ? iconWrap.innerHTML : '',
        labelText: labelEl ? labelEl.textContent : ''
      };
      if (app === 'gojek' && iconWrap) {
        const img = iconWrap.querySelector('img');
        if (img && img.src) _realGojekSrc = img.src;
      }
      if (app === 'bank' && iconWrap) {
        const img = iconWrap.querySelector('img');
        if (img && img.src) _realBankSrc = img.src;
      }
    });
    const realLogoUrl = (p) => {
      try { return new URL(p, location.href).href; } catch (e) { return p; }
    };
    if (!_realGojekSrc) _realGojekSrc = realLogoUrl('assets/icons/brand/gojek.webp');
    if (!_realBankSrc) _realBankSrc = realLogoUrl('assets/icons/brand/mybca.webp');
  }

  function updateSelectorUI(mode) {
    const pBtn = document.getElementById('btnBrandParody');
    const rBtn = document.getElementById('btnBrandRealism');
    const badge = document.getElementById('brandModeBadge');
    if (pBtn && rBtn) {
      if (mode === 'parody') {
        pBtn.className = 'text-left rounded-xl p-2.5 border-2 transition-all cursor-pointer border-emerald-600 bg-emerald-50';
        rBtn.className = 'text-left rounded-xl p-2.5 border-2 transition-all cursor-pointer border-slate-200 bg-slate-50 hover:border-slate-400';
        const pd = pBtn.querySelector('.rounded-full');
        const rd = rBtn.querySelector('.rounded-full');
        if (pd) pd.className = 'w-2.5 h-2.5 rounded-full bg-emerald-500';
        if (rd) rd.className = 'w-2.5 h-2.5 rounded-full bg-slate-300';
      } else {
        rBtn.className = 'text-left rounded-xl p-2.5 border-2 transition-all cursor-pointer border-slate-900 bg-slate-100';
        pBtn.className = 'text-left rounded-xl p-2.5 border-2 transition-all cursor-pointer border-slate-200 bg-slate-50 hover:border-slate-400';
        const pd = pBtn.querySelector('.rounded-full');
        const rd = rBtn.querySelector('.rounded-full');
        if (pd) pd.className = 'w-2.5 h-2.5 rounded-full bg-slate-300';
        if (rd) rd.className = 'w-2.5 h-2.5 rounded-full bg-slate-900';
      }
    }
    if (badge) {
      badge.textContent = mode === 'parody' ? 'PARODI' : 'REALISM';
      badge.className = mode === 'parody'
        ? 'font-mono-id text-[9px] font-bold uppercase px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300'
        : 'font-mono-id text-[9px] font-bold uppercase px-2 py-0.5 rounded-full bg-slate-200 text-slate-800 border border-slate-400';
    }
  }

  function applyHomeTiles(mode) {
    captureOriginalTiles();
    const home = document.getElementById('view-home');
    if (!home) return;
    const labels = BRAND_META[mode] || BRAND_META.parody;
    ['gojek', 'shopee', 'spotify', 'netflix', 'wa', 'bank', 'idx'].forEach((app) => {
      const btn = home.querySelector(`button[onclick="openApp('${app}')"]`);
      if (!btn || !REAL_TILE_CACHE[app]) return;
      const iconWrap = btn.querySelector('span.w-11.h-11');
      const labelEl = btn.querySelector('span.leading-tight');
      if (mode === 'parody') {
        if (iconWrap && PARODY_LOGOS[app]) {
          const cls = 'w-11 h-11 rounded-2xl overflow-hidden flex items-center justify-center shrink-0 shadow-[0_1px_4px_rgba(15,23,42,0.10)] border border-slate-200/70 ' + (app === 'netflix' || app === 'spotify' || app === 'wa' ? 'bg-black' : app === 'gojek' ? 'bg-[#1ea80f]' : 'bg-white');
          const curImg = iconWrap.querySelector('img');
          const same = curImg && iconWrap.children.length === 1 && curImg.getAttribute('src') === PARODY_LOGOS[app] && curImg.getAttribute('alt') === labels[app] && iconWrap.className === cls;
          if (!same) {
            iconWrap.className = cls;
            iconWrap.innerHTML = `<img src="${PARODY_LOGOS[app]}" alt="${labels[app]}" class="w-full h-full object-contain block" loading="lazy" decoding="async" referrerpolicy="no-referrer">`;
          }
        } else if (iconWrap && iconWrap.innerHTML !== REAL_TILE_CACHE[app].iconHtml) {
          iconWrap.innerHTML = REAL_TILE_CACHE[app].iconHtml;
        }
        if (labelEl && labelEl.textContent !== labels[app]) labelEl.textContent = labels[app];
      } else {
        if (iconWrap) {
          const cls = 'w-11 h-11 rounded-2xl overflow-hidden flex items-center justify-center bg-white';
          if (iconWrap.className !== cls) iconWrap.className = cls;
          if (iconWrap.innerHTML !== REAL_TILE_CACHE[app].iconHtml) iconWrap.innerHTML = REAL_TILE_CACHE[app].iconHtml;
        }
        const wantLabel = REAL_TILE_CACHE[app].labelText || labels[app];
        if (labelEl && labelEl.textContent !== wantLabel) labelEl.textContent = wantLabel;
      }
    });
  }

  const REWRITE_CACHE = new Map();
  function rewriteTextString(str) {
    const hit = REWRITE_CACHE.get(str);
    if (hit !== undefined) return hit;
    let out = str;
    for (let i = 0; i < TEXT_RULES.length; i++) {
      out = out.replace(TEXT_RULES[i][0], TEXT_RULES[i][1]);
    }
    if (REWRITE_CACHE.size > 4000) REWRITE_CACHE.clear();
    REWRITE_CACHE.set(str, out);
    return out;
  }

  function rewriteTextNode(node) {
    if (!node || node.nodeType !== 3) return;
    const p = node.parentElement;
    if (!p || isExcludedEl(p)) return;
    const tag = p.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA') return;
    const val = node.nodeValue;
    if (!val || val.trim().length < 2) return;
    const next = rewriteTextString(val);
    if (next !== val) node.nodeValue = next;
  }

  function rewriteSubtreeToParody(root) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const p = node.parentElement;
        if (!p || isExcludedEl(p)) return NodeFilter.FILTER_REJECT;
        const tag = p.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'TEXTAREA') {
          return NodeFilter.FILTER_REJECT;
        }
        const val = node.nodeValue;
        if (!val || val.trim().length < 2) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let n;
    while ((n = walker.nextNode())) {
      const next = rewriteTextString(n.nodeValue);
      if (next !== n.nodeValue) n.nodeValue = next;
    }

    // Rewrite placeholders, titles, aria-labels, and alt attributes
    root.querySelectorAll('[placeholder],[title],[aria-label],[alt]').forEach((el) => {
      if (isExcludedEl(el)) return;
      ['placeholder', 'title', 'aria-label', 'alt'].forEach((attr) => {
        const v = el.getAttribute(attr);
        if (v) {
          const nv = rewriteTextString(v);
          if (nv !== v) el.setAttribute(attr, nv);
        }
      });
    });

    // Also swap embedded Gojek & myBCA logos inside ALL app views & modals
    root.querySelectorAll('img').forEach((img) => {
      if (isExcludedEl(img)) return;
      if (_realGojekSrc && img.src === _realGojekSrc) {
        img.src = PARODY_LOGOS.gojek;
        img.style.objectFit = 'contain';
      } else if (_realBankSrc && img.src === _realBankSrc) {
        img.src = PARODY_LOGOS.bank;
        img.style.objectFit = 'contain';
      }
    });
  }

  window.applyBrandMode = function(modeArg) {
    if (_isApplying) return;
    _isApplying = true;
    try {
      const mode = (modeArg === 'realism' || modeArg === 'parody') ? modeArg : window.getBrandMode();
      updateSelectorUI(mode);
      applyHomeTiles(mode);
      if (mode === 'parody') {
        const targets = ['gameScreen', 'modalOverlay', 'toast', 'wniIntroSplash', 'wniGameStartSplash'];
        targets.forEach((id) => {
          const el = document.getElementById(id);
          if (el) rewriteSubtreeToParody(el);
        });
      }
    } finally {
      _isApplying = false;
    }
  };

  window.setBrandMode = function(mode) {
    const next = mode === 'realism' ? 'realism' : 'parody';
    try { localStorage.setItem(WNI_BRAND_KEY, next); } catch (e) { if (window.__wniRecordSilentErr) window.__wniRecordSilentErr(e); }
    if (typeof state !== 'undefined' && state) {
      state.brandMode = next;
      if (typeof saveState === 'function') saveState();
    }
    window.applyBrandMode(next);
    try {
      if (typeof activeApp !== 'undefined' && activeApp && typeof state !== 'undefined' && state) {
        if (activeApp === 'home' && typeof renderHome === 'function') renderHome();
        else if (typeof window.openApp === 'function') window.openApp(activeApp);
      }
    } catch (e) { if (window.__wniRecordSilentErr) window.__wniRecordSilentErr(e); }
    window.applyBrandMode(next);
  };

  let _pendingBrandNodes = new Set();

  function flushBrandMutations() {
    _rafScheduled = false;
    if (window.getBrandMode() !== 'parody' || _isApplying) { _pendingBrandNodes.clear(); return; }
    _isApplying = true;
    try {
      const nodes = Array.from(_pendingBrandNodes);
      _pendingBrandNodes.clear();
      for (const n of nodes) {
        if (!n || !n.isConnected) continue;
        if (n.nodeType === 3) rewriteTextNode(n);
        else if (n.nodeType === 1) rewriteSubtreeToParody(n);
      }
      applyHomeTiles('parody');
    } finally {
      _isApplying = false;
    }
  }

  function scheduleBrandMutations() {
    if (_rafScheduled) return;
    _rafScheduled = true;
    requestAnimationFrame(flushBrandMutations);
  }

  function initBrandModeObserver() {
    captureOriginalTiles();
    window.applyBrandMode(window.getBrandMode());
    if (typeof MutationObserver !== 'undefined') {
      const obs = new MutationObserver((mutations) => {
        if (window.getBrandMode() !== 'parody') return;
        let queued = false;
        for (const m of mutations) {
          if (m.type === 'childList') {
            for (const n of m.addedNodes) { _pendingBrandNodes.add(n); queued = true; }
          } else if (m.type === 'characterData') {
            _pendingBrandNodes.add(m.target); queued = true;
          }
        }
        if (queued) scheduleBrandMutations();
      });
      ['gameScreen', 'modalOverlay', 'toast'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) obs.observe(el, { childList: true, subtree: true, characterData: true });
      });
    }
    const startBtn = document.getElementById('btnStartGame');
    if (startBtn) {
      startBtn.addEventListener('click', () => {
        setTimeout(() => {
          if (typeof state !== 'undefined' && state) {
            state.brandMode = window.getBrandMode();
            if (typeof saveState === 'function') saveState();
          }
          window.applyBrandMode(window.getBrandMode());
        }, 120);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBrandModeObserver);
  } else {
    setTimeout(initBrandModeObserver, 40);
  }
})();
