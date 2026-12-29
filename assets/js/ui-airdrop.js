(function() {
  const CAT_PRESETS = {
    airdrop:  { label: 'AirDrop',  bg: 'linear-gradient(135deg,#0ea5e9,#2563eb)', svg: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M5.6 16.4a9 9 0 1 1 12.8 0"/><path d="M8.5 13.5a5 5 0 1 1 7 0"/><circle cx="12" cy="10" r="1.4" fill="#fff"/></svg>' },
    hsbc:     { label: 'HSBC',     bg: '#ffffff', svg: '<svg width="30" height="18" viewBox="0 0 60 36" fill="none"><polygon points="0,18 15,3 15,33" fill="#db0011"/><polygon points="60,18 45,3 45,33" fill="#db0011"/><polygon points="15,3 45,3 30,18" fill="#db0011"/><polygon points="15,33 45,33 30,18" fill="#db0011"/></svg>' },
    bank:     { label: 'Bank',     bg: 'linear-gradient(135deg,#005eb8,#0ea5e9)', svg: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10l9-6 9 6"/><path d="M5 10v8M9 10v8M15 10v8M19 10v8M3 18h18"/></svg>' },
    diaspora: { label: 'Diaspora', bg: 'linear-gradient(135deg,#1e3a8a,#3b82f6)', svg: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>' },
    lpdp:     { label: 'LPDP',     bg: 'linear-gradient(135deg,#0f2942,#d97706)', svg: '<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>' },
    career:   { label: 'Karier',   bg: 'linear-gradient(135deg,#059669,#10b981)', svg: '<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>' },
    legal:    { label: 'Hukum',    bg: 'linear-gradient(135deg,#92400e,#f59e0b)', svg: '<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M12 3v18M5 7h14M6 7l-3 7h6l-3-7zm12 0l-3 7h6l-3-7z"/></svg>' },
    success:  { label: 'Berhasil', bg: 'linear-gradient(135deg,#059669,#22c55e)', svg: '<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>' },
    warning:  { label: 'Info',     bg: 'linear-gradient(135deg,#b45309,#f59e0b)', svg: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>' },
    system:   { label: 'WNI OS',   bg: 'linear-gradient(135deg,#1e293b,#475569)', svg: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>' }
  };

  function ensureDomNodes() {
    if (!document.body) return null;
    const ensure = (id) => {
      let el = document.getElementById(id);
      if (!el) {
        el = document.createElement('div');
        el.id = id;
        document.body.appendChild(el);
      }
      return el;
    };
    return {
      backdrop: ensure('iosAdBackdrop'),
      bloom: ensure('iosAdBloom'),
      sweep: ensure('iosAdLightSweep'),
      host: ensure('iosAdHost')
    };
  }

  function playGlassPing() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      if (ctx.state === 'suspended') { ctx.close(); return; }
      const now = ctx.currentTime;
      [[880, 0.045, 0.24], [1318.5, 0.032, 0.34]].forEach(([freq, vol, dur], i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.055);
        gain.gain.setValueAtTime(0.0001, now + i * 0.055);
        gain.gain.exponentialRampToValueAtTime(vol, now + i * 0.055 + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.055 + dur);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(now + i * 0.055);
        osc.stop(now + i * 0.055 + dur + 0.02);
      });
      setTimeout(() => { try { ctx.close(); } catch (_) {} }, 550);
    } catch (_) {}
  }

  function detectCategoryFromText(text) {
    const t = String(text || '').toLowerCase();
    if (/hsbc|cheque|global money|swift/.test(t)) return 'hsbc';
    if (/bca|mcb|saldo|transfer|rekening|auto-debit|mutasi|tagihan|coretax|spt|pajak/.test(t)) return 'bank';
    if (/lpdp|skripsi|tesis|disertasi|lulus|beasiswa|seleksi/.test(t)) return 'lpdp';
    if (/diaspora|visa|paspor|kbri|kjri|luar negeri|imigrasi|pr/.test(t)) return 'diaspora';
    if (/gaji|kerja|karir|promosi|usaha|bisnis|profit/.test(t)) return 'career';
    if (/hukum|skck|sidang|waris|pensiun/.test(t)) return 'legal';
    if (/gagal|kurang|terkunci|wajib|belum|eror|error|batal/.test(t)) return 'warning';
    if (/berhasil|selamat|selesai|aktif|cair|lolos|terverifikasi/.test(t)) return 'success';
    return 'airdrop';
  }

  const queue = [];
  let isPlaying = false;

  function playNext() {
    if (isPlaying || !queue.length) return;
    const item = queue.shift();
    const dom = ensureDomNodes();
    if (!dom) return;

    isPlaying = true;
    const preset = CAT_PRESETS[item.category] || CAT_PRESETS.airdrop;
    const duration = Math.max(2400, Number(item.duration) || 4600);
    const cinematic = item.cinematic !== false;
    const screenEl = document.getElementById('gameScreen');

    dom.host.innerHTML = '';
    const cap = document.createElement('div');
    cap.className = 'ios-ad-capsule';
    const timeLabel = (typeof window.getGameDateStr === 'function') ? window.getGameDateStr(true) : 'Sekarang';
    const safeTitle = String(item.title || preset.label).replace(/</g, '&lt;');
    const safeDesc = String(item.desc || '').replace(/</g, '&lt;');
    cap.innerHTML = `
      <div class="ios-ad-icon" style="background:${item.iconBg || preset.bg}">${item.icon || preset.svg}</div>
      <div class="ios-ad-body">
        <div class="ios-ad-top">
          <div class="ios-ad-title">${safeTitle}</div>
          <div class="ios-ad-time">${timeLabel}</div>
        </div>
        <div class="ios-ad-desc">${safeDesc}</div>
      </div>
    `;
    dom.host.appendChild(cap);

    let closed = false;
    const timers = [];
    const later = (fn, ms) => { const id = setTimeout(fn, ms); timers.push(id); };

    function finish() {
      if (closed) return;
      closed = true;
      timers.forEach(clearTimeout);
      if (!cinematic) {
        if (dom.host.contains(cap)) dom.host.removeChild(cap);
        isPlaying = false;
        if (queue.length) playNext();
        return;
      }
      cap.classList.remove('is-pill', 'is-expanded');
      cap.classList.add('is-exit');
      dom.backdrop.classList.remove('is-blur');
      dom.backdrop.classList.add('is-restore');
      setTimeout(() => {
        if (dom.host.contains(cap)) dom.host.removeChild(cap);
        dom.backdrop.classList.remove('is-restore');
        dom.bloom.classList.remove('is-pulsing');
        dom.sweep.classList.remove('is-sweeping');
        if (screenEl) screenEl.classList.remove('ios-ad-warp');
        isPlaying = false;
        if (queue.length) setTimeout(playNext, 130);
      }, 520);
    }

    cap.addEventListener('click', () => {
      if (typeof item.onClick === 'function') { try { item.onClick(); } catch (_) {} }
      finish();
    });

    // === CINEMATIC SEQUENCE ===
    if (cinematic) {
      playGlassPing();
      try { if (navigator && typeof navigator.vibrate === 'function') navigator.vibrate([18, 22, 34, 18, 14]); } catch (_) {}
      // Step 1: Elastic lens warp + iridescent top bloom + light sweep
      if (screenEl) {
        screenEl.classList.remove('ios-ad-warp');
        void screenEl.offsetWidth;
        screenEl.classList.add('ios-ad-warp');
      }
      dom.bloom.classList.remove('is-pulsing');
      void dom.bloom.offsetWidth;
      dom.bloom.classList.add('is-pulsing');

      dom.sweep.classList.remove('is-sweeping');
      void dom.sweep.offsetWidth;
      dom.sweep.classList.add('is-sweeping');

      // Step 2: Frosted glass Gaussian blur + depth dim
      later(() => {
        dom.backdrop.classList.remove('is-restore');
        dom.backdrop.classList.add('is-blur');
      }, 40);
    }

    if (!cinematic) {
      // Plain top banner: show instantly with zero fade/morph/blur
      cap.classList.add('is-plain', 'is-expanded');
    } else {
      // Step 3A: Emerge as compact Dynamic Island pill
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          cap.classList.add('is-pill');
        });
      });

      // Step 3B & 4: Overshoot spring morph into full rounded dark capsule + staggered blur-replace content
      later(() => {
        if (closed) return;
        cap.classList.remove('is-pill');
        cap.classList.add('is-expanded');
      }, 220);

      // Step 5: Smooth background restoration while keeping capsule sharp
      later(() => {
        dom.backdrop.classList.remove('is-blur');
        dom.backdrop.classList.add('is-restore');
        if (screenEl) screenEl.classList.remove('ios-ad-warp');
      }, 1950);
    }

    later(finish, duration);
  }

  window.showIosAirDropNotif = function(opts) {
    if (!opts) return;
    if (typeof opts === 'string') {
      opts = { title: 'WNI System', desc: opts, category: detectCategoryFromText(opts) };
    }
    queue.push({
      title: opts.title || (CAT_PRESETS[opts.category]?.label) || 'AirDrop',
      desc: opts.desc || opts.message || '',
      category: opts.category || detectCategoryFromText(`${opts.title || ''} ${opts.desc || ''}`),
      icon: opts.icon || null,
      iconBg: opts.iconBg || null,
      duration: opts.duration || 4600,
      cinematic: opts.cinematic !== false,
      onClick: opts.onClick || null
    });
    if (queue.length > 6) queue.shift();
    playNext();
  };

  window.demoIosAirDropNotif = function() {
    window.showIosAirDropNotif({
      title: 'AirDrop • WNI OS',
      desc: 'Morph Dynamic Island → kapsul gelap dengan optical warp, bloom & blur sinematik.',
      category: 'airdrop',
      duration: 5000,
      cinematic: true
    });
  };

  function staggerOpenedNotifCenter() {
    const body = document.getElementById('modalBody');
    if (!body) return;
    const listWrap = body.querySelector('.space-y-2, .space-y-1\.5') || body;
    listWrap.classList.remove('ios-nc-stagger');
    void listWrap.offsetWidth;
    listWrap.classList.add('ios-nc-stagger');
  }

  function playNotifCenterAirDropFx(onReady) {
    const dom = ensureDomNodes();
    if (!dom) { if (typeof onReady === 'function') onReady(); return; }

    let unreadCount = 0;
    let latestTitle = 'Pusat Notifikasi';
    let latestDesc = 'Membuka riwayat & pembaruan sistem terbaru.';
    let cat = 'airdrop';
    try {
      const list = (typeof state !== 'undefined' && state && Array.isArray(state.notifications)) ? state.notifications : [];
      unreadCount = list.filter((n) => n && !n.read).length;
      if (list[0]) {
        const txt = String(list[0].text || list[0].msg || latestDesc).replace(/<[^>]+>/g, '').trim();
        latestTitle = unreadCount > 0 ? `${unreadCount} Notifikasi Baru` : 'Pusat Notifikasi';
        latestDesc = txt.slice(0, 96);
        cat = detectCategoryFromText(txt);
      }
    } catch (_) {}

    // Launch FULL two-phase Apple AirDrop sequence!
    window.showIosAirDropNotif({
      title: latestTitle,
      desc: latestDesc,
      category: cat,
      duration: 4200,
      cinematic: true
    });

    // Open Notification Center seamlessly while optical blur peaks & cascade rows in
    setTimeout(() => {
      if (typeof onReady === 'function') onReady();
      setTimeout(staggerOpenedNotifCenter, 35);
    }, 520);
  }
  window.playNotifCenterAirDropFx = playNotifCenterAirDropFx;

  function hookNotifCenter() {
    if (typeof window.openNotifCenterModal !== 'function' || window.openNotifCenterModal.__airDropHooked) return;
    const origOpenNc = window.openNotifCenterModal;
    const wrappedNc = function(autoMarkRead = true) {
      const ctx = this;
      const args = arguments;
      playNotifCenterAirDropFx(() => {
        origOpenNc.apply(ctx, args);
      });
    };
    wrappedNc.__airDropHooked = true;
    window.openNotifCenterModal = wrappedNc;
  }

  function parseToastTitleDesc(rawText, cat) {
    const clean = String(rawText || '').replace(/<[^>]+>/g, '').trim();
    const label = (CAT_PRESETS[cat] && CAT_PRESETS[cat].label) || 'WNI OS';
    if (!clean) return { title: label, desc: '' };
    const parts = clean.split(/\n+|\s+[—•]\s+|:\s+/);
    if (parts.length >= 2 && parts[0].length <= 28) {
      return { title: parts[0].trim(), desc: parts.slice(1).join(' • ').trim() };
    }
    return { title: label, desc: clean };
  }

  let lastAirDropToastMsg = '';
  let lastAirDropToastTs = 0;

  function hookShowToast() {
    if (typeof window.showToast !== 'function' || window.showToast.__airDropToastHooked) return;
    const origShowToast = window.showToast;
    const wrappedToast = function(msg) {
      // Keep original call so Notification Center logger & badge count still work
      const res = origShowToast.apply(this, arguments);
      try {
        const text = String(msg || '').replace(/<[^>]+>/g, '').trim();
        const now = Date.now();
        if (text && !(text === lastAirDropToastMsg && (now - lastAirDropToastTs) < 1200)) {
          lastAirDropToastMsg = text;
          lastAirDropToastTs = now;
          const cat = detectCategoryFromText(text);
          const parsed = parseToastTitleDesc(text, cat);
          window.showIosAirDropNotif({
            title: parsed.title,
            desc: parsed.desc,
            category: cat,
            duration: 3000,
            cinematic: false
          });
        }
      } catch (_) {}
      return res;
    };
    wrappedToast.__airDropToastHooked = true;
    wrappedToast.__notifHooked = !!origShowToast.__notifHooked;
    window.showToast = wrappedToast;
  }

  function attachNcHookLoop() {
    ensureDomNodes();
    hookNotifCenter();
    hookShowToast();
    let tries = 0;
    const iv = setInterval(() => {
      tries++;
      hookNotifCenter();
      hookShowToast();
      if (tries >= 12) clearInterval(iv);
    }, 200);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', attachNcHookLoop);
  } else {
    setTimeout(attachNcHookLoop, 80);
  }
})();
