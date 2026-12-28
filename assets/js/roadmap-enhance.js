(function() {
  if (window.__wniRoadmapInit) return;
  window.__wniRoadmapInit = true;

  // --- A. Offline External Image Fallback (zero broken CDN icons) ---
  document.addEventListener('error', (e) => {
    const img = e.target;
    if (!img || img.tagName !== 'IMG' || img.dataset.wniFbApplied) return;
    if (img.closest && img.closest('#view-ytmusic')) return;
    const src = img.getAttribute('src') || '';
    if (!src.startsWith('http')) return;
    img.dataset.wniFbApplied = '1';
    const label = (img.getAttribute('alt') || 'Unit Resmi').replace(/[<>&"]/g, '').slice(0, 26);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="100%" stop-color="#1e293b"/></linearGradient></defs><rect width="320" height="180" fill="url(#g)"/><text x="160" y="88" fill="#cbd5e1" font-family="system-ui,sans-serif" font-size="15" font-weight="700" text-anchor="middle">${label}</text><text x="160" y="112" fill="#64748b" font-family="system-ui,sans-serif" font-size="11" text-anchor="middle">Mode Offline • Foto tidak termuat</text></svg>`;
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }, true);

  // --- B. Multi Save Slot Engine (Slot 1 / 2 / 3) ---
  const SLOT_META_KEY = 'wni_active_slot_v1';
  const BASE_SAVE = 'wni_sim_2027_complete_v2';
  const slotKey = (n) => `${BASE_SAVE}__slot_${n}`;

  window.getActiveSaveSlot = function() {
    try {
      const n = parseInt(localStorage.getItem(SLOT_META_KEY) || '1', 10);
      return (n >= 1 && n <= 3) ? n : 1;
    } catch (_) { return 1; }
  };

  function readSlotSummary(n) {
    try {
      const raw = (n === window.getActiveSaveSlot()) ? localStorage.getItem(BASE_SAVE) : localStorage.getItem(slotKey(n));
      if (!raw) return null;
      const obj = JSON.parse(raw);
      return {
        name: (obj.name || obj.fullName || 'Warga').toString().slice(0, 14),
        age: obj.age != null ? obj.age : '?',
        cash: typeof obj.cash === 'number' ? obj.cash : (typeof obj.balance === 'number' ? obj.balance : 0),
      };
    } catch (_) { return null; }
  }

  window.renderSaveSlotsHtml = function() {
    const active = window.getActiveSaveSlot();
    return [1, 2, 3].map((n) => {
      const info = readSlotSummary(n);
      const isOn = n === active;
      const cashShort = info
        ? (info.cash >= 1e9 ? `Rp${(info.cash / 1e9).toFixed(1)}M` : info.cash >= 1e6 ? `Rp${(info.cash / 1e6).toFixed(0)}jt` : `Rp${info.cash.toLocaleString('id-ID')}`)
        : 'Kosong';
      return `<button type="button" onclick="window.switchSaveSlot(${n})" class="wni-slot-btn rounded-lg p-1.5 text-left border cursor-pointer ${isOn ? 'bg-[#0b1220] text-amber-300 border-amber-400/70' : 'bg-slate-50 text-slate-700 border-slate-200'}">
        <div class="text-[8.5px] font-mono-id font-black opacity-75">SLOT ${n}${isOn ? ' • ON' : ''}</div>
        <div class="text-[10px] font-extrabold truncate mt-0.5">${info ? info.name : 'Kosong'}</div>
        <div class="text-[8.5px] opacity-75 truncate">${info ? `U${info.age} • ${cashShort}` : 'Tap buat'}</div>
      </button>`;
    }).join('');
  };

  window.switchSaveSlot = function(targetSlot) {
    if (targetSlot < 1 || targetSlot > 3) return;
    const curSlot = window.getActiveSaveSlot();
    if (targetSlot === curSlot) {
      if (typeof showToast === 'function') showToast(`Slot ${targetSlot} sudah aktif`);
      return;
    }
    try {
      if (typeof saveState === 'function') saveState();
      const liveRaw = localStorage.getItem(BASE_SAVE);
      if (liveRaw) localStorage.setItem(slotKey(curSlot), liveRaw);
      const nextRaw = localStorage.getItem(slotKey(targetSlot));
      if (nextRaw) localStorage.setItem(BASE_SAVE, nextRaw);
      else localStorage.removeItem(BASE_SAVE);
      localStorage.setItem(SLOT_META_KEY, String(targetSlot));
      if (typeof showToast === 'function') showToast(`Pindah ke Slot ${targetSlot}...`);
      setTimeout(() => { try { location.reload(); } catch (_) {} }, 250);
    } catch (err) {
      if (typeof showToast === 'function') showToast('Gagal pindah slot simpan');
    }
  };

  // --- C. Garage Real-Life Reminders (STNK Tahunan, Pajak Progresif & Servis EV vs Bensin) ---
  window.wniCheckGarageReminders = function() {
    try {
      if (typeof state === 'undefined' || !state) return;
      const list = Array.isArray(state.vehicles) ? state.vehicles
                 : (Array.isArray(state.garage) ? state.garage : []);
      if (!list.length) return;
      if (state.__garageRemindAge === state.age) return;
      state.__garageRemindAge = state.age;
      const count = list.length;
      const hasEv = list.some(v => /byd|denza|ev|atto|dolphin|seal|ioniq|sealion/i.test(JSON.stringify(v)));
      const msg = count > 1
        ? `Kamu punya ${count} kendaraan (kena pajak progresif STNK). ${hasEv ? 'Unit EV wajib cek baterai/rem berkala.' : 'Jangan lupa servis rutin & ganti oli.'}`
        : `Pengingat STNK tahunan kendaraan kamu. ${hasEv ? 'Unit EV bebas ganti oli, cukup cek tekanan ban & sistem baterai.' : 'Jadwalkan servis berkala di bengkel resmi.'}`;
      if (typeof pushWaSystemMsg === 'function') {
        pushWaSystemMsg('samsat_signal', msg, { type: 'open_app', app: 'garage', label: 'Cek Garasi' });
      }
    } catch (_) {}
  };

  const __prevAfterTime = window.__wniAfterTime;
  window.__wniAfterTime = function() {
    if (typeof __prevAfterTime === 'function') { try { __prevAfterTime(); } catch (_) {} }
    try {
      if (typeof state !== 'undefined' && state && !state.dead && state.month === 1) window.wniCheckGarageReminders();
    } catch (_) {}
  };
})();
