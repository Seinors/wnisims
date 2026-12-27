
(function() {
  const pill = (app, label, cls) =>
    `<button type="button" onclick="openApp('${app}')" class="px-2.5 py-1.5 rounded-xl font-bold text-[10px] shrink-0 cursor-pointer border ${cls}">${label}</button>`;

  function injectHomeQuickStrip() {
    try {
      const home = document.getElementById('view-home');
      if (!home || !window.state) return;
      let strip = document.getElementById('wniContextualStrip');
      if (!strip) {
        strip = document.createElement('div');
        strip.id = 'wniContextualStrip';
        strip.className = 'mx-3 mt-2 mb-1 flex gap-1.5 overflow-x-auto pb-1 no-scrollbar';
        home.appendChild(strip);
      }
      const st = window.state;
      const happy = (st.stats && typeof st.stats.happy === 'number') ? st.stats.happy : 70;
      const hasVeh = Array.isArray(st.vehicles) && st.vehicles.length > 0;
      const items = [];
      if (happy < 45) {
        items.push(pill('netflix', 'Stres? Nonton Netflix', 'bg-rose-50 border-rose-200 text-rose-700'));
        items.push(pill('spotify', 'Putar Spotify', 'bg-emerald-50 border-emerald-200 text-emerald-700'));
      }
      if (!hasVeh) {
        items.push(pill('gojek', 'Pesan Gojek', 'bg-emerald-50 border-emerald-300 text-emerald-800'));
      }
      items.push(pill('dokumen', 'Dokumen', 'bg-slate-50 border-slate-200 text-slate-800'));
      items.push(pill('wniplus', 'KPR & Waris', 'bg-amber-50 border-amber-200 text-amber-900'));
      items.push(pill('fbmarket', 'Marketplace', 'bg-blue-50 border-blue-200 text-blue-800'));
      items.push(pill('aset', 'Aset', 'bg-indigo-50 border-indigo-200 text-indigo-800'));
      items.push(pill('ekspansi', 'Ekspansi', 'bg-teal-50 border-teal-200 text-teal-800'));
      if (happy >= 45) {
        items.push(pill('netflix', 'Netflix', 'bg-white border-slate-200 text-slate-700'));
        items.push(pill('spotify', 'Spotify', 'bg-white border-slate-200 text-slate-700'));
      }
      strip.innerHTML = items.join('');
    } catch (e) {
      if (window.__wniRecordSilentErr) window.__wniRecordSilentErr(e);
    }
  }

  function injectProfilLinks() {
    try {
      const prof = document.getElementById('view-profil');
      if (!prof || document.getElementById('wniProfilQuickLinks')) return;
      const box = document.createElement('div');
      box.id = 'wniProfilQuickLinks';
      box.className = 'mx-3 my-2.5 p-2.5 rounded-2xl bg-white border border-slate-200 flex flex-wrap gap-1.5';
      box.innerHTML = [
        pill('dokumen', 'Dokumen Resmi', 'bg-slate-900 border-slate-900 text-amber-300'),
        pill('aset', 'Aset & Properti', 'bg-emerald-50 border-emerald-200 text-emerald-800'),
        pill('wniplus', 'KPR, Hukum & Waris', 'bg-amber-50 border-amber-200 text-amber-900'),
        pill('fbmarket', 'Jual di Marketplace', 'bg-blue-50 border-blue-200 text-blue-800'),
        pill('ekspansi', 'Ekspansi Kota', 'bg-teal-50 border-teal-200 text-teal-800')
      ].join('');
      prof.appendChild(box);
    } catch (e) {
      if (window.__wniRecordSilentErr) window.__wniRecordSilentErr(e);
    }
  }

  function injectGarageMarketLink() {
    try {
      const gar = document.getElementById('view-garage');
      if (!gar || document.getElementById('wniGarageMarketBar')) return;
      const bar = document.createElement('div');
      bar.id = 'wniGarageMarketBar';
      bar.className = 'mx-3 my-2 flex flex-wrap gap-1.5';
      bar.innerHTML = [
        pill('fbmarket', 'Jual Kendaraan di Marketplace', 'bg-blue-600 border-blue-600 text-white'),
        pill('aset', 'Kelola Garasi & Servis', 'bg-white border-slate-300 text-slate-800'),
        pill('gojek', 'Pesan Gojek', 'bg-emerald-50 border-emerald-200 text-emerald-800')
      ].join('');
      gar.appendChild(bar);
    } catch (e) {
      if (window.__wniRecordSilentErr) window.__wniRecordSilentErr(e);
    }
  }

  const origRenderHome = window.renderHome;
  if (typeof origRenderHome === 'function') {
    window.renderHome = function() {
      const res = origRenderHome.apply(this, arguments);
      injectHomeQuickStrip();
      return res;
    };
  }
  const origRenderActiveApp = window.renderActiveApp;
  if (typeof origRenderActiveApp === 'function') {
    window.renderActiveApp = function() {
      const res = origRenderActiveApp.apply(this, arguments);
      injectHomeQuickStrip();
      injectProfilLinks();
      injectGarageMarketLink();
      return res;
    };
  }
  document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => { injectHomeQuickStrip(); }, 250);
  });
})();




/* TEMP selftest fixes: aktif hanya dengan ?selftest=1 */
(function() {
  if (!/[?&]selftest=1/.test(location.search)) return;
  const LOCK = 'wni_fix_sel_lock'; const SAVE_KEY = 'wni_sim_2027_complete_v2';
  const now = Date.now();
  try { if (now - (Number(localStorage.getItem(LOCK)) || 0) < 25000) return; localStorage.setItem(LOCK, String(now)); } catch (e) { return; }
  const out = []; let rawSave = null, st = null, backup = null;
  const ok = (name, cond, extra) => out.push((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' :: ' + extra : ''));
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  try { rawSave = localStorage.getItem(SAVE_KEY); } catch (e) {}
  const pre = document.createElement('pre');
  pre.textContent = 'SELFTEST FIXES berjalan...';
  pre.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#000;color:#0f0;font:700 19px monospace;padding:14px;white-space:pre-wrap;overflow:auto;margin:0;';
  setTimeout(() => { (document.body || document.documentElement).appendChild(pre); }, 50);
  setTimeout(async () => {
    try {
      st = window.state; if (!st) throw new Error('state belum siap');
      backup = JSON.stringify(st);
      st.age = 25; st.month = 6; st.balance = 50000000;
      st.stats = st.stats || { health: 80, happy: 70, smart: 80 }; st.stats.health = 80; st.stats.happy = 70; st.stats.smart = 80;
      st.healthSys = { bpjs: 'k2', burnout: 0, condition: 'Sehat', history: [] };
      st.skills = { coding: { level: 3, xp: 0, certified: false } };
      st.job = null; st.jobTask = null;
      delete st.worklife; delete st.worktask;
      if (typeof window.ensureWorklifeState !== 'function') throw new Error('ensureWorklifeState belum ada');
      // ===== FREELANCE =====
      ok('helpers-ada', typeof window.getBurnout === 'function' && typeof window.setBurnout === 'function');
      const wl = window.ensureWorklifeState();
      wl.burnout = 95; st.healthSys.burnout = 0; wl.sideKey = ''; wl.sideCount = 0; wl.sideTotal = 0;
      const b0 = st.balance;
      window.worklifeSideGig();
      ok('freelance-boleh-saat-burnout-0', st.balance > b0 && wl.sideCount === 1 && st.healthSys.burnout === 5 && wl.burnout === 5, 'delta=' + (st.balance - b0) + ' hb=' + st.healthSys.burnout + ' wlb=' + wl.burnout);
      const b1 = st.balance; window.worklifeSideGig();
      ok('freelance-sekali-sebulan', st.balance === b1 && wl.sideCount === 1);
      wl.burnout = 90; wl.sideKey = ''; st.healthSys.burnout = 0;
      const b2 = st.balance; window.worklifeSideGig();
      ok('freelance-stale-wl-diabaikan', st.balance > b2 && wl.sideCount === 2 && st.healthSys.burnout === 5, 'delta=' + (st.balance - b2));
      // block at high burnout
      wl.sideKey = ''; st.healthSys.burnout = 90; const b3 = st.balance; window.worklifeSideGig();
      ok('freelance-blok-burnout-tinggi', st.balance === b3 && wl.sideCount === 2, 'burn=' + window.getBurnout());
      // ===== RECOVERY =====
      st.healthSys = { bpjs: 'k2', burnout: 60, condition: 'Stres Kerja', history: [], recoveryKeys: {} };
      window.setBurnout(60); st.stats.happy = 70; st.stats.health = 80; st.balance = 5000000;
      window.doRecovery('tidur');
      ok('recovery-tidur', st.healthSys.burnout === 52 && st.stats.happy === 72 && st.worklife.burnout === 52, 'burn=' + st.healthSys.burnout + ' happy=' + st.stats.happy);
      window.doRecovery('tidur');
      ok('recovery-cooldown', st.healthSys.burnout === 52);
      const b4 = st.balance; window.doRecovery('trip');
      ok('recovery-trip', st.healthSys.burnout === 32 && st.balance === b4 - 1500000 && st.stats.health === 86 && st.stats.happy === 80, 'burn=' + st.healthSys.burnout + ' delta=' + (st.balance - b4));
      window.doRecovery('olahraga');
      ok('recovery-olahraga', st.healthSys.burnout === 26 && st.stats.health === 90, 'burn=' + st.healthSys.burnout);
      window.setBurnout(90); st.healthSys.recoveryKeys.olahraga = ''; const burnT = st.healthSys.burnout; window.doRecovery('olahraga');
      ok('recovery-olahraga-blok-80', st.healthSys.burnout === burnT && burnT === 90);
      st.healthSys.burnout = 50; st.balance = 5000000; window.doStressTherapy();
      ok('terapi-sync-worklife', st.healthSys.burnout === 25 && st.worklife.burnout === 25, 'hb=' + st.healthSys.burnout + ' wl=' + st.worklife.burnout);
      window.openApp('kehidupan'); window.setKehidupanTab('kesehatan');
      const vk = document.getElementById('view-kehidupan');
      ok('ui-recovery-render', /Istirahat &amp; Healing|Istirahat & Healing/.test(vk.innerHTML) && /Tidur Cukup/.test(vk.innerHTML) && /Healing \/ Weekend Trip/.test(vk.innerHTML));
      // ===== PAYMENT GUARD =====
      st.balance = 1000000; st.gopay = 0;
      let cbCount = 0;
      window.openPaymentModal({ title: 'Selftest Bayar', merchant: 'Test Merchant', amount: 1000000, defaultMethod: 'mybca', targetAccount: '1234567890', targetName: 'Test', onSuccess: () => { cbCount++; } });
      await wait(80);
      const pin = document.getElementById('payPinInput_alt');
      ok('payment-modal-terbuka', !!pin, 'pin=' + !!pin);
      if (pin) pin.value = '123456';
      const pr1 = window.confirmVerifiedPayment();
      const pr2 = window.confirmVerifiedPayment();
      await Promise.all([pr1, pr2]); await wait(150);
      ok('payment-sekali-potong', st.balance === 0 && cbCount === 1, 'balance=' + st.balance + ' cb=' + cbCount);
      ok('payment-guard-selesai', true);
      if (typeof window.closeModal === 'function') window.closeModal();
      // insufficient after await / second flow: saldo kurang dari awal
      st.balance = 500000; cbCount = 0; let toastMsg = ''; const origToast = window.showToast; window.showToast = (m) => { toastMsg += '|' + m; };
      window.openPaymentModal({ title: 'Selftest Kurang', merchant: 'Test Merchant 2', amount: 1000000, defaultMethod: 'mybca', targetAccount: '1234567890', targetName: 'Test', onSuccess: () => { cbCount++; } });
      await wait(80);
      const pin2 = document.getElementById('payPinInput_alt'); if (pin2) pin2.value = '123456';
      await window.confirmVerifiedPayment(); await wait(100);
      window.showToast = origToast;
      ok('payment-kurang-tidak-potong', st.balance === 500000 && cbCount === 0, 'balance=' + st.balance + ' cb=' + cbCount);
      if (typeof window.closeModal === 'function') window.closeModal();
    } catch (e) { out.push('ERROR ' + (e && (e.stack || e.message || e))); }
    try {
      if (st && backup) { const clean = JSON.parse(backup); Object.keys(st).forEach((k) => { if (!(k in clean)) delete st[k]; }); Object.assign(st, clean); }
      if (rawSave !== null) localStorage.setItem(SAVE_KEY, rawSave);
      if (typeof window.closeModal === 'function') window.closeModal();
    } catch (e) { out.push('restore-err ' + e); }
    try { localStorage.removeItem(LOCK); } catch (e) {}
    pre.id = 'wniSelfTestOut';
    pre.textContent = 'SELFTEST FIXES\n' + out.join('\n') + '\nSILENT_ERR=' + JSON.stringify(window.__wniSilentErrors || []).slice(0, 300);
  }, 2500);
})();
