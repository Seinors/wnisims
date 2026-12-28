(function(){
  const ASISTEN_TIERS = [
    {
      id: 'junior',
      name: 'Asisten Pribadi Junior',
      role: 'Admin Freelance',
      fee6m: 3500000,
      maxVehicles: 5,
      discPct: 0,
      happyBonus: 2,
      repBonus: 0,
      badge: 'Dasar',
      color: '#475569',
      perks: ['Auto-servis hingga 5 kendaraan / 6 bln', 'Pengingat STNK & tagihan rutin', 'Laporan ringkas tanpa spam WA']
    },
    {
      id: 'exec',
      name: 'Asisten Eksekutif',
      role: 'PA Profesional',
      fee6m: 12000000,
      maxVehicles: 25,
      discPct: 8,
      happyBonus: 4,
      repBonus: 1,
      badge: 'Populer',
      color: '#0369a1',
      perks: ['Auto-servis hingga 25 kendaraan (diskon 8%)', 'Auto-bayar STNK & tagihan PayLater', 'Zero input PIN berulang']
    },
    {
      id: 'butler',
      name: 'Kepala Rumah Tangga',
      role: 'Head Butler',
      fee6m: 30000000,
      maxVehicles: 100,
      discPct: 15,
      happyBonus: 6,
      repBonus: 2,
      badge: 'Premium',
      color: '#831843',
      perks: ['Auto-servis hingga 100 kendaraan (diskon 15%)', 'Kelola STNK, Pajak, PayLater & KPR', 'Perawatan makam keluarga & pengingat medis']
    },
    {
      id: 'vvip',
      name: 'Estate Director & Concierge',
      role: 'VVIP Private Office',
      fee6m: 75000000,
      maxVehicles: 99999,
      discPct: 22,
      happyBonus: 10,
      repBonus: 3,
      badge: 'VVIP',
      color: '#a16207',
      perks: ['Unlimited kendaraan (diskon servis 22%)', 'Auto-kelola seluruh aset, pajak & dokumen RI', 'Bonus Happy +10 & Reputasi +3 tiap 6 bln']
    }
  ];

  function astPaylaterTotal() {
    if (typeof state === 'undefined' || !state) return 0;
    let d = 0;
    if (state.gopaylater && state.gopaylater.used > 0) d += state.gopaylater.used;
    if (state.spaylater && state.spaylater.used > 0) d += state.spaylater.used;
    if (state.bankPaylater && state.bankPaylater.used > 0) d += state.bankPaylater.used;
    if (state.spinjam && state.spinjam.active && state.spinjam.remaining > 0) d += state.spinjam.remaining;
    return Math.round(d);
  }
  function astPayPaylaterAll() {
    const total = astPaylaterTotal();
    if (total <= 0 || Number(state.balance || 0) < total) return 0;
    state.balance -= total;
    if (state.gopaylater) state.gopaylater.used = 0;
    if (state.spaylater) state.spaylater.used = 0;
    if (state.bankPaylater) state.bankPaylater.used = 0;
    if (state.spinjam && state.spinjam.active) state.spinjam = { limit: (state.spinjam.limit || 5000000) + 500000, active: false, remaining: 0, monthly: 0, monthsLeft: 0 };
    return total;
  }
  const getTier = (id) => ASISTEN_TIERS.find(t => t.id === id) || null;
  const fmt = (n) => (typeof formatRp === 'function') ? formatRp(n) : ('Rp' + Math.round(n || 0).toLocaleString('id-ID'));

  function ensureAsistenState() {
    if (typeof state === 'undefined' || !state) return null;
    if (!state.asisten || typeof state.asisten !== 'object') {
      state.asisten = {
        tierId: null,
        hiredAge: null,
        cyclesDone: 0,
        lastReport: null,
        history: [],
        prefs: {
          autoService: true,
          autoTax: true,
          autoBills: true,
          autoMemorial: true
        }
      };
    }
    if (!state.asisten.prefs) state.asisten.prefs = { autoService: true, autoTax: true, autoBills: true, autoMemorial: true };
    if (!Array.isArray(state.asisten.history)) state.asisten.history = [];
    return state.asisten;
  }

  window.calcVehicleServiceUnitCost = function(v) {
    if (!v) return 350000;
    const isEv = /byd|denza|ev|atto|dolphin|seal|ioniq|sealion|wuling air/i.test(`${v.name || ''} ${v.brand || ''} ${v.engine || ''}`);
    const basePrice = Number(v.price || v.value || 0);
    const base = isEv ? Math.max(250000, Math.round(basePrice * 0.0018)) : Math.max(320000, Math.round(basePrice * 0.0028));
    const wearFactor = Math.max(0.5, (100 - Math.min(100, Number(v.condition ?? 80))) / 45 + 0.55);
    return Math.min(12500000, Math.round(base * wearFactor));
  };

  window.calcBulkServiceCost = function(limitCount) {
    const list = (typeof state !== 'undefined' && state && Array.isArray(state.vehicles)) ? state.vehicles : [];
    const ast = ensureAsistenState();
    const tier = ast ? getTier(ast.tierId) : null;
    const discPct = tier ? tier.discPct : 0;
    const cap = limitCount || list.length;
    const target = list.slice(0, cap);
    const raw = target.reduce((sum, v) => sum + window.calcVehicleServiceUnitCost(v), 0);
    const total = Math.round(raw * (1 - discPct / 100));
    return { count: target.length, totalAll: list.length, raw, total, discPct, tierName: tier ? tier.name : '' };
  };

  window.serviceAllVehicles = function(silentMode, customCap) {
    if (typeof state === 'undefined' || !state) return { ok: false, count: 0, total: 0 };
    const list = Array.isArray(state.vehicles) ? state.vehicles : [];
    if (!list.length) {
      if (!silentMode && typeof showToast === 'function') showToast('Garasi masih kosong.');
      return { ok: false, count: 0, total: 0 };
    }
    const info = window.calcBulkServiceCost(customCap);
    const bal = Number(state.balance ?? state.cash ?? 0);
    if (bal < info.total) {
      if (!silentMode && typeof showToast === 'function') showToast(`Saldo tidak cukup! Butuh ${fmt(info.total)} untuk servis ${info.count} kendaraan.`);
      return { ok: false, count: 0, total: info.total, reason: 'saldo' };
    }
    if (typeof state.balance === 'number') state.balance -= info.total;
    else if (typeof state.cash === 'number') state.cash -= info.total;

    for (let i = 0; i < info.count; i++) {
      const v = list[i];
      if (!v) continue;
      v.condition = 100;
      if (v.parts && typeof v.parts === 'object') {
        Object.keys(v.parts).forEach(k => { v.parts[k] = 100; });
      }
      v.lastServiceAge = state.age;
    }
    const label = `Servis Massal ${info.count} Kendaraan${info.discPct ? ` (Diskon ${info.discPct}%)` : ''}`;
    if (typeof addMutasi === 'function') addMutasi(label, info.total, 'debit');
    if (typeof addLog === 'function') addLog('Garasi', `${label} selesai sekali klik. Total ${fmt(info.total)}.`);
    if (typeof saveState === 'function') saveState();
    if (!silentMode) {
      const __act = (typeof window.getActiveApp === 'function') ? window.getActiveApp() : '';
      if (typeof window.renderAset === 'function' && __act === 'aset') window.renderAset();
      if (typeof window.renderAsistenApp === 'function' && __act === 'asisten') window.renderAsistenApp();
      if (typeof showToast === 'function') showToast(`Berhasil servis ${info.count} kendaraan sekaligus (${fmt(info.total)})!`);
    }
    return { ok: true, count: info.count, total: info.total, discPct: info.discPct };
  };

  window.hireAsisten = function(tierId) {
    const ast = ensureAsistenState();
    const tier = getTier(tierId);
    if (!ast || !tier) return;
    const bal = Number(state.balance ?? state.cash ?? 0);
    if (bal < tier.fee6m) {
      if (typeof showToast === 'function') showToast(`Saldo tidak cukup! Kontrak 6 bulan ${tier.name} butuh ${fmt(tier.fee6m)}.`);
      return;
    }
    if (typeof state.balance === 'number') state.balance -= tier.fee6m;
    else if (typeof state.cash === 'number') state.cash -= tier.fee6m;
    ast.tierId = tier.id;
    ast.hiredAge = state.age;
    ast.lastCycleIdx = (state.age || 0) * 12 + (state.month || 1);
    if (typeof addMutasi === 'function') addMutasi(`Kontrak 6 Bln ${tier.name}`, tier.fee6m, 'debit');
    if (typeof addLog === 'function') addLog('Asisten', `Merekrut ${tier.name} (${tier.role}) seharga ${fmt(tier.fee6m)} / 6 bulan.`);
    if (typeof saveState === 'function') saveState();
    window.renderAsistenApp();
    if (typeof showToast === 'function') showToast(`${tier.name} resmi aktif mengelola seluruh urusanmu!`);
  };

  window.fireAsisten = function() {
    const ast = ensureAsistenState();
    if (!ast || !ast.tierId) return;
    const old = getTier(ast.tierId);
    ast.tierId = null;
    if (typeof addLog === 'function') addLog('Asisten', `Kontrak ${old ? old.name : 'Asisten'} dihentikan.`);
    if (typeof saveState === 'function') saveState();
    window.renderAsistenApp();
    if (typeof showToast === 'function') showToast('Layanan asisten dihentikan.');
  };

  window.toggleAsistenPref = function(key) {
    const ast = ensureAsistenState();
    if (!ast) return;
    ast.prefs[key] = !ast.prefs[key];
    if (typeof saveState === 'function') saveState();
    window.renderAsistenApp();
  };

  window.runAsisten6MonthCycle = function(silentMode) {
    const ast = ensureAsistenState();
    if (!ast || !ast.tierId) {
      if (!silentMode && typeof showToast === 'function') showToast('Rekrut asisten terlebih dahulu.');
      return null;
    }
    const tier = getTier(ast.tierId);
    if (!tier) return null;
    const lines = [];
    let totalSpent = 0;

    // 1. Retainer 6-month salary (always charged, baik siklus otomatis maupun tombol manual)
    {
      const bal = Number(state.balance ?? 0);
      if (bal < tier.fee6m) {
        lines.push(`Gaji 6 bln (${fmt(tier.fee6m)}) tertunda karena saldo kurang.`);
        if (typeof pushWaSystemMsg === 'function') pushWaSystemMsg('sistem', `[${tier.name}] Saldo kurang untuk gaji 6 bln (${fmt(tier.fee6m)}). Auto-service dijeda sementara.`);
        return { ok: false, lines };
      }
      if (typeof state.balance === 'number') state.balance -= tier.fee6m;
      else if (typeof state.cash === 'number') state.cash -= tier.fee6m;
      totalSpent += tier.fee6m;
      lines.push(`Gaji kontrak 6 bln: ${fmt(tier.fee6m)}`);
    }

    // 2. Bulk vehicle service (up to tier capacity, zero WA spam & zero PIN loop!)
    if (ast.prefs.autoService && Array.isArray(state.vehicles) && state.vehicles.length) {
      const res = window.serviceAllVehicles(true, tier.maxVehicles);
      if (res.ok) {
        totalSpent += res.total;
        lines.push(`Auto-servis ${res.count} kendaraan → 100% prima (${fmt(res.total)}, diskon ${tier.discPct}%)`);
      } else {
        lines.push(`Auto-servis dilewati (saldo belum cukup untuk ${fmt(res.total)})`);
      }
    }

    // 3. Auto-pay PayLater debt if enabled
    const __astDebt = astPaylaterTotal();
    if (ast.prefs.autoBills && __astDebt > 0) {
      const __paidDebt = astPayPaylaterAll();
      if (__paidDebt > 0) {
        totalSpent += __paidDebt;
        lines.push(`Auto-lunas PayLater / SPinjam: ${fmt(__paidDebt)}`);
      } else {
        lines.push(`Tagihan PayLater ${fmt(__astDebt)} menunggu saldo`);
      }
    }

    // 4. STNK / Progressive Tax + Coretax Auto-Settlement
    if (ast.prefs.autoTax) {
      if (Array.isArray(state.vehicles) && state.vehicles.length) {
        const n = state.vehicles.length;
        lines.push(n > 1 ? `STNK & Pajak Progresif ${n} unit terpantau aman.` : `STNK kendaraan terpantau aktif.`);
      }
      if (typeof window.calcCoretaxTaxBreakdown === 'function' && typeof window.ctMarkBillPaid === 'function') {
        const tbAst = window.calcCoretaxTaxBreakdown();
        if (tbAst.totalDue > 0) {
          if ((state.balance || 0) >= tbAst.totalDue) {
            state.balance -= tbAst.totalDue;
            totalSpent += tbAst.totalDue;
            const bc = `81027${String(Math.floor(1000000000 + Math.random() * 8999999999))}`;
            window.ctMarkBillPaid('all', tbAst.totalDue, 'Auto-Bayar Coretax (Asisten)', 'Auto-Debit Asisten', bc);
            if (typeof addMutasi === 'function') addMutasi('Auto-Bayar Coretax DJP (Asisten)', tbAst.totalDue, 'debit');
            lines.push(`Auto-lunas Coretax DJP: ${fmt(tbAst.totalDue)}`);
          } else {
            lines.push(`Tagihan Coretax ${fmt(tbAst.totalDue)} menunggu saldo`);
          }
        }
      }
    }

    // 5. Memorial / grave upkeep for Butler & VVIP
    const __famList = Array.isArray(state.familyMembers) ? state.familyMembers : (state.relations && Array.isArray(state.relations.family) ? state.relations.family : []);
    if (ast.prefs.autoMemorial && (tier.id === 'butler' || tier.id === 'vvip') && __famList.length) {
      const deadList = __famList.filter(m => m && (m.deceased || /mendiang|alm/i.test(`${m.job||''} ${m.role||''}`)));
      if (deadList.length) {
        lines.push(`Perawatan makam ${deadList.length} mendiang keluarga selesai.`);
      }
    }

    // 6. Happiness / reputation perks
    if (state.stats && typeof state.stats.happy === 'number') state.stats.happy = Math.min(100, state.stats.happy + tier.happyBonus);
    if (state.legal && typeof state.legal.reputation === 'number' && tier.repBonus) state.legal.reputation = Math.min(100, state.legal.reputation + tier.repBonus);

    ast.cyclesDone = (ast.cyclesDone || 0) + 1;
    const report = {
      age: state.age,
      cycle: ast.cyclesDone,
      tierName: tier.name,
      totalSpent,
      lines
    };
    ast.lastReport = report;
    ast.history.unshift(report);
    if (ast.history.length > 10) ast.history.length = 10;

    if (typeof addLog === 'function') addLog('Asisten', `Laporan 6 Bln ${tier.name}: ${lines.join(' | ')}`);
    if (typeof pushWaSystemMsg === 'function') pushWaSystemMsg('sistem', `📋 Laporan 6 Bln (${tier.name}): ${lines.slice(0, 3).join(' • ')}`);
    if (typeof saveState === 'function') saveState();
    if (!silentMode) {
      window.renderAsistenApp();
      if (typeof showToast === 'function') showToast(`Siklus 6 bulan selesai! ${lines.length} tugas dibereskan.`);
    }
    return report;
  };

  window.asistenPayDebtNow = function() {
    const debt = astPaylaterTotal();
    if (debt <= 0) return showToast && showToast('Tidak ada tagihan PayLater/SPinjam aktif.');
    const paid = astPayPaylaterAll();
    if (!paid) return showToast && showToast(`Saldo kurang! Butuh ${fmt(debt)}.`);
    if (typeof addMutasi === 'function') addMutasi('Pelunasan PayLater/SPinjam via Asisten', paid, 'debit');
    if (typeof saveState === 'function') saveState();
    window.renderAsistenApp();
    if (typeof showToast === 'function') showToast(`Tagihan PayLater/SPinjam ${fmt(paid)} lunas!`);
  };

  // Hook ke __wniAfterTime (dipanggil app-core tiap bulan/tahun) untuk siklus otomatis tiap 6 bulan
  (function () {
    if (window.__wniAsistenTimeHooked) return;
    window.__wniAsistenTimeHooked = true;
    const __prevAfter = window.__wniAfterTime;
    window.__wniAfterTime = function () {
      if (typeof __prevAfter === 'function') { try { __prevAfter(); } catch (_) {} }
      try {
        if (typeof state === 'undefined' || !state || state.dead) return;
        const ast = ensureAsistenState();
        if (!ast || !ast.tierId) return;
        const idx = (state.age || 0) * 12 + (state.month || 1);
        if (ast.lastCycleIdx == null) { ast.lastCycleIdx = idx; return; }
        if (idx >= ast.lastCycleIdx + 6) { ast.lastCycleIdx = idx; window.runAsisten6MonthCycle(true); }
      } catch (_) {}
    };
  })();

  window.renderAsistenApp = function() {
    const el = document.getElementById('view-asisten');
    if (!el || typeof state === 'undefined' || !state) return;
    const ast = ensureAsistenState();
    const curTier = getTier(ast.tierId);
    const vCount = Array.isArray(state.vehicles) ? state.vehicles.length : 0;
    const bulkInfo = window.calcBulkServiceCost(curTier ? curTier.maxVehicles : vCount);
    const hasPaspor = !!(state.diaspora && state.diaspora.documents && state.diaspora.documents.paspor && state.diaspora.documents.paspor.owned);
    const debt = astPaylaterTotal();

    const prefRow = (key, title, sub) => `<div class="flex items-center justify-between gap-3 py-2 border-b border-slate-100 last:border-b-0">
      <div class="min-w-0">
        <div class="text-[11.5px] font-extrabold text-slate-900">${title}</div>
        <div class="text-[9.5px] text-slate-500">${sub}</div>
      </div>
      <button type="button" onclick="window.toggleAsistenPref('${key}')" class="ast-toggle ${ast.prefs[key] ? 'is-on' : ''}" aria-label="${title}"></button>
    </div>`;

    el.innerHTML = `
      <div class="ast-hero">
        <div class="flex items-center justify-between gap-2">
          <button type="button" onclick="openApp('home')" class="px-3 py-1.5 rounded-full bg-white text-[#2d0618] text-[10.5px] font-extrabold shadow-sm cursor-pointer shrink-0">← Kembali</button>
          <div class="text-center min-w-0 flex-1">
            <div class="text-[14px] font-black leading-tight truncate">Asisten &amp; Butler</div>
            <div class="text-[9.5px] text-pink-100/90 truncate">Otomatisasi 6 bulanan terintegrasi penuh</div>
          </div>
          <span class="px-2.5 py-1 rounded-full bg-amber-300 text-slate-900 text-[9px] font-black shrink-0">${curTier ? curTier.badge : 'OFF'}</span>
        </div>
      </div>

      <div class="flex-1 overflow-y-auto custom-scroll p-3.5 space-y-3" style="background:#f7f4f6;">
        ${curTier ? `
          <div class="ast-card space-y-2.5" style="border-color:#831843;">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <div class="text-[9px] font-black uppercase tracking-wider text-[#831843]">Asisten Aktif • Siklus ke-${ast.cyclesDone}</div>
                <div class="text-[14px] font-black text-slate-900 leading-tight mt-0.5">${curTier.name}</div>
                <div class="text-[10.5px] text-slate-500">${curTier.role} • ${fmt(curTier.fee6m)} / 6 bulan • Diskon servis ${curTier.discPct}%</div>
              </div>
              <button type="button" onclick="window.fireAsisten()" class="px-2.5 py-1 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-[9.5px] font-extrabold cursor-pointer shrink-0">Berhenti</button>
            </div>
            <div class="grid grid-cols-3 gap-1.5 text-center">
              <div class="rounded-xl bg-slate-50 border border-slate-200 py-1.5 px-1">
                <div class="text-[8.5px] font-bold text-slate-400 uppercase">Garasi</div>
                <div class="text-[11.5px] font-black text-slate-900">${vCount} Unit</div>
              </div>
              <div class="rounded-xl bg-slate-50 border border-slate-200 py-1.5 px-1">
                <div class="text-[8.5px] font-bold text-slate-400 uppercase">Paspor RI</div>
                <div class="text-[11.5px] font-black ${hasPaspor ? 'text-emerald-700' : 'text-rose-600'}">${hasPaspor ? 'Aktif' : 'Belum'}</div>
              </div>
              <div class="rounded-xl bg-slate-50 border border-slate-200 py-1.5 px-1">
                <div class="text-[8.5px] font-bold text-slate-400 uppercase">PayLater</div>
                <div class="text-[10.5px] font-black ${debt ? 'text-amber-700' : 'text-emerald-700'} truncate">${debt ? fmt(debt) : 'Lunas'}</div>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-1.5">
              <button type="button" onclick="window.runAsisten6MonthCycle(false)" class="py-2 rounded-xl bg-[#831843] text-white text-[10.5px] font-black cursor-pointer">Jalankan Siklus 6 Bln</button>
              <button type="button" onclick="window.serviceAllVehicles(false, ${curTier.maxVehicles})" class="py-2 rounded-xl bg-amber-300 text-slate-900 text-[10.5px] font-black cursor-pointer">Servis Semua (${bulkInfo.count})</button>
            </div>
            ${debt > 0 ? `<button type="button" onclick="window.asistenPayDebtNow()" class="w-full py-2 rounded-xl bg-emerald-600 text-white text-[10.5px] font-extrabold cursor-pointer">Lunasi Tagihan PayLater (${fmt(debt)})</button>` : ''}
          </div>

          <div class="ast-card">
            <div class="text-[11.5px] font-black text-slate-900 mb-1">Pengaturan Otomatisasi</div>
            ${prefRow('autoService', 'Auto-Servis Kendaraan 6 Bulanan', 'Tanpa chat WA berulang & tanpa input PIN berulang')}
            ${prefRow('autoTax', 'Pantau STNK & Pajak Progresif', 'Cek kepatuhan pajak seluruh armada')}
            ${prefRow('autoBills', 'Auto-Bayar Tagihan / PayLater', 'Melunasi tagihan aktif otomatis bila saldo cukup')}
            ${prefRow('autoMemorial', 'Perawatan Makam Keluarga', 'Menjaga kebersihan makam mendiang (Butler / VVIP)')}
          </div>
        ` : `
          <div class="ast-card bg-gradient-to-br from-[#fff9fb] to-white space-y-1.5">
            <div class="text-[12.5px] font-black text-[#6d0d34]">Capek urus puluhan kendaraan satu-satu?</div>
            <div class="text-[10.5px] text-slate-600 leading-relaxed">Pilih kelas Asisten / Butler di bawah ini. Semua servis rutin 6 bulanan, pajak STNK, tagihan PayLater, hingga perawatan makam bisa dibereskan <strong>otomatis dalam satu laporan eksekutif</strong> — tanpa spam WhatsApp dan tanpa ketik PIN berulang.</div>
          </div>
        `}

        <div class="space-y-2">
          <div class="text-[11.5px] font-black text-slate-900 px-0.5">Klasifikasi &amp; Paket Asisten</div>
          ${ASISTEN_TIERS.map(t => {
            const active = curTier && curTier.id === t.id;
            return `<div class="ast-tier-card ${active ? 'is-hired' : ''} space-y-2">
              <div class="flex items-start justify-between gap-2">
                <div class="min-w-0">
                  <div class="flex items-center gap-1.5 flex-wrap">
                    <span class="text-[8.5px] font-black uppercase px-2 py-0.5 rounded-full text-white" style="background:${t.color}">${t.badge}</span>
                    <span class="text-[10px] font-bold text-slate-500">${t.role}</span>
                  </div>
                  <div class="text-[13px] font-black text-slate-900 mt-1">${t.name}</div>
                </div>
                <div class="text-right shrink-0">
                  <div class="text-[12px] font-black text-[#831843]">${fmt(t.fee6m)}</div>
                  <div class="text-[9px] text-slate-500">per 6 bulan</div>
                </div>
              </div>
              <div class="space-y-1">
                ${t.perks.map(p => `<div class="text-[10px] text-slate-600 flex items-start gap-1.5"><span class="text-[#831843] font-black">•</span><span>${p}</span></div>`).join('')}
              </div>
              <button type="button" onclick="window.hireAsisten('${t.id}')" class="w-full py-2 rounded-xl text-[11px] font-black cursor-pointer ${active ? 'bg-slate-200 text-slate-600' : 'bg-[#6d0d34] text-white'}">${active ? 'Sedang Aktif' : `Rekrut ${t.badge} (${fmt(t.fee6m)})`}</button>
            </div>`;
          }).join('')}
        </div>

        ${ast.history.length ? `
          <div class="ast-card space-y-2">
            <div class="text-[11.5px] font-black text-slate-900">Laporan Eksekutif Terakhir (${ast.history.length})</div>
            ${ast.history.slice(0, 5).map(r => `<div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[10px] space-y-1">
              <div class="flex justify-between font-extrabold text-slate-900"><span>Siklus #${r.cycle} • ${r.tierName}</span><span>Usia ${r.age}</span></div>
              ${r.lines.map(l => `<div class="text-slate-600">• ${l}</div>`).join('')}
            </div>`).join('')}
          </div>
        ` : ''}
      </div>
    `;
  };
})();
