
(function() {
  let notifTab = 'semua'; // 'semua' | 'resmi' | 'riwayat'
  let lastToastMsg = '';
  let lastToastTs = 0;

  const CHANNEL_LABEL = {
    bank_bca: 'myBCA Notifikasi',
    djp_coretax: 'Coretax DJP',
    kpr_wni: 'KPR WNISims+',
    samsat_signal: 'SIGNAL Samsat',
    imigrasi_kjri: 'KJRI & Imigrasi RI'
  };

  function stripTags(s) {
    return String(s || '').replace(/<br\s*\/?>/gi, ' • ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  }

  function escHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function ensureNotifStore() {
    if (typeof state === 'undefined' || !state) return [];
    if (!Array.isArray(state.notifications)) state.notifications = [];
    return state.notifications;
  }

  function updateNotifBadge() {
    const badge = document.getElementById('homeNotifBadge');
    if (!badge) return;
    const list = ensureNotifStore();
    const unread = list.filter((n) => n && !n.read).length;
    if (unread > 0) {
      badge.textContent = unread > 99 ? '99+' : String(unread);
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  }
  window.updateNotifBadge = updateNotifBadge;

  function pushUnifiedNotif(source, title, body, action = null) {
    if (typeof state === 'undefined' || !state) return;
    const list = ensureNotifStore();
    const cleanBody = stripTags(body);
    if (!cleanBody) return;
    // Deduplicate identical consecutive message within 2s
    const top = list[0];
    if (top && top.body === cleanBody && (Date.now() - (top.ts || 0)) < 2500) return;
    list.unshift({
      id: 'ntf_' + Date.now() + '_' + Math.floor(Math.random() * 999),
      source: source || 'sistem',
      title: String(title || 'Pemberitahuan'),
      body: cleanBody.slice(0, 320),
      age: state.age ?? 0,
      month: state.month ?? 1,
      ts: Date.now(),
      read: false,
      action: action && action.app ? { app: action.app, label: action.label || 'Buka Aplikasi' } : null
    });
    if (list.length > 60) list.length = 60;
    updateNotifBadge();
  }
  window.pushUnifiedNotif = pushUnifiedNotif;

  window.setNotifTab = function(t) {
    notifTab = t || 'semua';
    openNotifCenterModal(false);
  };

  window.markAllNotifsRead = function() {
    const list = ensureNotifStore();
    list.forEach((n) => { if (n) n.read = true; });
    updateNotifBadge();
    if (typeof saveState === 'function') saveState();
    openNotifCenterModal(false);
  };

  window.clearAllNotifs = function() {
    if (typeof state !== 'undefined' && state) state.notifications = [];
    updateNotifBadge();
    if (typeof saveState === 'function') saveState();
    openNotifCenterModal(false);
  };

  window.openNotifAction = function(app) {
    if (typeof closeModal === 'function') closeModal();
    if (app && typeof openApp === 'function') openApp(app);
  };

  window.openNotifCenterModal = function(autoMarkRead = true) {
    const list = ensureNotifStore();
    const logs = (typeof state !== 'undefined' && state && Array.isArray(state.logs)) ? state.logs.slice(0, 25) : [];

    if (autoMarkRead && notifTab === 'semua' && list.some((n) => !n.read)) {
      // Keep unread dot styling during this open, then clear badge on next render
      setTimeout(() => {
        list.forEach((n) => { if (n) n.read = true; });
        updateNotifBadge();
        if (typeof saveState === 'function') saveState();
      }, 600);
    }

    const tabBtn = (id, label, count) => `
      <button type="button" onclick="setNotifTab('${id}')" class="py-1.5 px-2.5 rounded-xl text-[10px] font-mono-id font-bold cursor-pointer ${notifTab === id ? 'bg-[#0b1220] text-amber-300' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}">${label} (${count})</button>
    `;

    const resmiList = list.filter((n) => n && n.source === 'resmi');
    let bodyListHtml = '';

    if (notifTab === 'riwayat') {
      if (!logs.length) {
        bodyListHtml = '<div class="text-center text-[11px] text-slate-400 py-8">Belum ada riwayat kejadian.</div>';
      } else {
        bodyListHtml = logs.map((lg) => `
          <div class="rounded-xl border border-slate-200 bg-white p-2.5 space-y-0.5">
            <div class="flex items-center justify-between gap-2">
              <span class="font-mono-id text-[9px] font-black uppercase text-slate-700">${escHtml(lg.tag || lg.cat || 'INFO')}</span>
              <span class="font-mono-id text-[8.5px] text-slate-400">${escHtml(lg.age != null ? `Umur ${lg.age}` : '')}</span>
            </div>
            <div class="text-[11px] text-slate-700 leading-snug">${escHtml(stripTags(lg.text || lg.msg || ''))}</div>
          </div>
        `).join('');
      }
    } else {
      const target = notifTab === 'resmi' ? resmiList : list;
      if (!target.length) {
        bodyListHtml = '<div class="text-center text-[11px] text-slate-400 py-8">Belum ada notifikasi masuk. Notifikasi dari myBCA, Coretax, SIGNAL, KPR, KJRI, dan aktivitas game otomatis muncul di sini.</div>';
      } else {
        bodyListHtml = target.map((n) => `
          <div class="rounded-xl border ${n.read ? 'border-slate-200 bg-white' : 'border-amber-300 bg-amber-50/70'} p-2.5 space-y-1">
            <div class="flex items-center justify-between gap-2">
              <div class="inline-flex items-center gap-1.5 min-w-0">
                ${!n.read ? '<span class="w-2 h-2 rounded-full bg-red-500 shrink-0"></span>' : ''}
                <span class="font-mono-id text-[9px] font-black uppercase ${n.source === 'resmi' ? 'text-sky-800' : 'text-slate-700'} truncate">${escHtml(n.title)}</span>
              </div>
              <span class="font-mono-id text-[8.5px] text-slate-400 shrink-0">U${n.age ?? 0}•${(typeof getGameDateParts === 'function' ? getGameDateParts().monthShort + ' ' + getGameDateParts().year : 'B' + (n.month ?? 1))}</span>
            </div>
            <div class="text-[11px] text-slate-700 leading-snug">${escHtml(n.body)}</div>
            ${n.action ? `<button type="button" onclick="openNotifAction('${escHtml(n.action.app)}')" class="mt-1 px-2.5 py-1 rounded-lg bg-[#0b1220] text-amber-300 text-[9.5px] font-bold cursor-pointer">${escHtml(n.action.label)} &rarr;</button>` : ''}
          </div>
        `).join('');
      }
    }

    const htmlBody = `
      <div class="space-y-2.5 text-xs text-slate-800">
        <div class="flex items-center justify-between gap-2 flex-wrap">
          <div class="flex items-center gap-1">
            ${tabBtn('semua', 'Semua', list.length)}
            ${tabBtn('resmi', 'Resmi/WA', resmiList.length)}
            ${tabBtn('riwayat', 'Riwayat', logs.length)}
          </div>
        </div>
        <div class="max-h-[52vh] overflow-y-auto custom-scroll space-y-1.5 pr-0.5">
          ${bodyListHtml}
        </div>
        <div class="grid grid-cols-2 gap-2 pt-1 border-t border-slate-200">
          <button type="button" onclick="markAllNotifsRead()" class="btn-ui bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-[10.5px] py-2 rounded-xl cursor-pointer">Tandai Dibaca</button>
          <button type="button" onclick="clearAllNotifs()" class="btn-ui bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-[10.5px] py-2 rounded-xl cursor-pointer">Bersihkan</button>
        </div>
      </div>
    `;
    if (typeof openModal === 'function') openModal('Pusat Notifikasi', htmlBody);
  };

  // Auto-hook pushWaSystemMsg and showToast after main scripts load
  function installHooks() {
    if (typeof window.pushWaSystemMsg === 'function' && !window.pushWaSystemMsg.__notifHooked) {
      const origWa = window.pushWaSystemMsg;
      const wrappedWa = function(contactId, htmlMsg, action) {
        const res = origWa.apply(this, arguments);
        try {
          const title = CHANNEL_LABEL[contactId] || (String(contactId || '').startsWith('cs_') ? 'CS Bengkel Resmi' : 'WhatsApp Resmi');
          pushUnifiedNotif('resmi', title, htmlMsg, action);
        } catch (_) { if (window.__wniRecordSilentErr) window.__wniRecordSilentErr(_); }
        return res;
      };
      wrappedWa.__notifHooked = true;
      window.pushWaSystemMsg = wrappedWa;
    }

    if (typeof window.showToast === 'function' && !window.showToast.__notifHooked) {
      const origToast = window.showToast;
      const wrappedToast = function(msg) {
        const res = origToast.apply(this, arguments);
        try {
          const m = String(msg || '').trim();
          const now = Date.now();
          if (m && m.length >= 6 && !(m === lastToastMsg && (now - lastToastTs) < 2000)) {
            lastToastMsg = m;
            lastToastTs = now;
            pushUnifiedNotif('sistem', 'Pemberitahuan', m, null);
          }
        } catch (_) { if (window.__wniRecordSilentErr) window.__wniRecordSilentErr(_); }
        return res;
      };
      wrappedToast.__notifHooked = true;
      window.showToast = wrappedToast;
    }

    updateNotifBadge();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(installHooks, 80));
  } else {
    setTimeout(installHooks, 80);
  }
})();
