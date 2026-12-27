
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


/* TEMP selftest newlife: aktif hanya dengan ?selftest=1 */
(function() {
  if (!/[?&]selftest=1/.test(location.search)) return;
  const LOCK = 'wni_nl_selftest_lock';
  const SAVE_KEY = 'wni_sim_2027_complete_v2';
  const now = Date.now();
  try { if (now - (Number(localStorage.getItem(LOCK)) || 0) < 25000) return; localStorage.setItem(LOCK, String(now)); } catch (e) { return; }
  const out = []; const dbg = [];
  const ok = (name, cond, extra) => out.push((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' :: ' + extra : ''));
  let rawSave = null; let st = null; let backup = null;
  try { rawSave = localStorage.getItem(SAVE_KEY); } catch (e) {}
  const pre = document.createElement('pre');
  pre.textContent = 'SELFTEST NEWLIFE berjalan...';
  pre.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#000;color:#0f0;font:700 19px monospace;padding:14px;white-space:pre-wrap;overflow:auto;margin:0;';
  setTimeout(() => { (document.body || document.documentElement).appendChild(pre); }, 50);
  setTimeout(async () => {
    try {
      st = window.state; if (!st) throw new Error('window.state belum siap');
      backup = JSON.stringify(st);
      const orig = JSON.parse(backup);
      dbg.push('awal: age=' + st.age + ' job=' + JSON.stringify(orig.job || null) + ' hasWL=' + Boolean(orig.worklife) + ' hasDR=' + Boolean(orig.drama) + ' hasTG=' + Boolean(orig.tetangga));
      // ===== synthetic baseline =====
      st.age = Math.max(25, st.age || 17); st.month = st.month || 6; st.balance = 50000000;
      if (!st.city) st.city = { name: 'Jakarta Pusat', ump: 5000000 };
      if (!st.city.ump) st.city.ump = 5000000;
      st.city.ump = 5000000;
      st.degree = true; st.workExp = 1; st.workMonths = 0; st.bpjsJhtBalance = 2500000;
      st.stats = st.stats || { health: 80, happy: 70, smart: 80 };
      st.stats.health = 80; st.stats.happy = 70; st.stats.smart = 80;
      st.healthSys = Object.assign({ bpjs: 'k2', burnout: 20, condition: 'Sehat', history: [] }, st.healthSys || {}); st.healthSys.burnout = 20;
      st.hasKtp = true;
      st.skills = st.skills || {}; st.skills.coding = Object.assign({ level: 3, xp: 0, certified: false }, st.skills.coding || {});
      st.degrees = Object.assign({}, st.degrees || {}, { s1: true });
      st.job = { id: 'selftest_job', title: 'Backend Engineer', company: 'GoTo', sector: 'Tech', mult: 2.1 };
      st.jobTask = null;
      delete st.worklife; delete st.drama; delete st.tetangga;
      // ===== DUNIA KERJA =====
      window.openApp('worklife');
      const vw = document.getElementById('view-worklife');
      ok('worklife-render', !!vw && /Dunia Kerja/.test(vw.innerHTML) && /Backend Engineer/.test(vw.innerHTML) && /Rincian Gaji/.test(vw.innerHTML));
      const wl = st.worklife;
      ok('worklife-init-pkwt', !!(wl && wl.active && wl.status === 'pkwt' && wl.monthsLeft === 12), 'status=' + (wl && wl.status) + ' left=' + (wl && wl.monthsLeft));
      const b0 = st.balance; const p0 = wl.performance;
      window.worklifeOvertime();
      ok('worklife-lembur', st.balance > b0 && wl.overtimeKey && wl.performance === Math.min(100, p0 + 4), 'delta=' + (st.balance - b0) + ' perf=' + wl.performance);
      const b1 = st.balance; window.worklifeOvertime();
      ok('worklife-lembur-sekali', st.balance === b1);
      const p1 = wl.performance; window.worklifeReport();
      ok('worklife-presentasi', wl.performance === Math.min(100, p1 + 7) && wl.lastPerfKey, 'perf=' + wl.performance);
      const b2 = st.balance; window.worklifeBossCoffee();
      ok('worklife-ngopi-bos', st.balance === b2 - 50000 && wl.lastCoffeeKey && wl.performance > p1, 'mood=' + wl.bossMood);
      const b3 = st.balance; window.worklifeSideGig();
      ok('worklife-sidegig', st.balance > b3 && wl.sideKey && wl.sideCount === 1, 'delta=' + (st.balance - b3));
      const brn = wl.burnout; window.worklifeTakeLeave();
      ok('worklife-cuti', wl.burnout < brn && wl.lastLeaveAge === st.age, 'burnout ' + brn + ' -> ' + wl.burnout);
      wl.pendingEvent = 'revisi'; const p2 = wl.performance; const b4 = st.balance;
      window.worklifeResolveEvent(0);
      ok('worklife-event', wl.pendingEvent === null && wl.performance > p2, 'perf=' + wl.performance + ' (delta uang=' + (st.balance - b4) + ')');
      wl.performance = 90; wl.monthsLeft = 0; wl.pendingEvent = 'kontrak_habis';
      window.worklifeResolveEvent(1);
      ok('worklife-tetap', wl.status === 'tetap' && wl.monthsLeft === 0 && wl.pendingEvent === null, 'status=' + wl.status);
      st.bpjsJhtBalance = 2500000; wl.monthsWorked = 12; wl.status = 'tetap';
      const b5 = st.balance; window.worklifeConfirmResign();
      ok('worklife-resign-pesangon', st.job === null && wl.active === false && st.bpjsJhtBalance === 0 && st.balance > b5 + 2500000, 'delta=' + (st.balance - b5));
      if (typeof window.closeModal === 'function') window.closeModal();
      // ===== DRAMA WNI =====
      window.openApp('drama');
      const vd = document.getElementById('view-drama');
      ok('drama-render', !!vd && /Drama WNI/.test(vd.innerHTML) && /Cari Drama Bulan Ini/.test(vd.innerHTML));
      window.dramaStart('viral');
      ok('drama-start', !!(st.drama && st.drama.active && st.drama.active.id === 'viral'));
      const bd = st.balance;
      window.dramaResolve(0);
      ok('drama-resolve', st.drama.active === null && st.drama.resolved === 1 && st.drama.history.length >= 1 && st.balance === bd + 750000, 'delta=' + (st.balance - bd) + ' resolved=' + st.drama.resolved);
      window.openApp('drama');
      ok('drama-history-render', /Viral di TikTok/.test(document.getElementById('view-drama').innerHTML));
      // ===== TETANGGA =====
      window.openApp('tetangga');
      const vt = document.getElementById('view-tetangga');
      ok('tetangga-render', !!vt && /Sosial Tetangga/.test(vt.innerHTML) && /Pak Suryadi/.test(vt.innerHTML));
      const tg = st.tetangga;
      ok('tetangga-seed', tg.neighbors.length === 8 && typeof tg.harmony === 'number', 'n=' + tg.neighbors.length + ' harmony=' + tg.harmony);
      const n0 = tg.neighbors.find((n) => n.id === 'suryadi'); const t0 = n0.trust;
      window.tetanggaVisit('suryadi');
      ok('tetangga-sambang', n0.trust > t0 && n0.lastVisitKey, 'trust ' + t0 + ' -> ' + n0.trust);
      const b6 = st.balance; n0.trust = 70; delete n0.lastAskKey;
      window.tetanggaAsk('suryadi');
      ok('tetangga-pinjam', st.balance === b6 + 500000 && n0.debt === 500000, 'debt=' + n0.debt);
      window.tetanggaPayDebt('suryadi');
      ok('tetangga-bayar-utang', st.balance === b6 && n0.debt === 0 && n0.trust === 72, 'trust=' + n0.trust);
      const sup0 = (st.rtrw && st.rtrw.support) || 0;
      window.tetanggaAction('bakti');
      const supAfter = (st.rtrw && st.rtrw.support) || 0;
      ok('tetangga-kerja-bakti', tg.lastBaktiKey && supAfter === Math.min(100, sup0 + 4), 'support ' + sup0 + ' -> ' + supAfter);
      const baktiKey = tg.lastBaktiKey; window.tetanggaAction('bakti');
      ok('tetangga-bakti-sekali', tg.lastBaktiKey === baktiKey && (st.rtrw && st.rtrw.support) === supAfter, 'support=' + (st.rtrw && st.rtrw.support));
      const joko = tg.neighbors.find((n) => n.id === 'joko'); const jt0 = joko.trust; tg.pendingEvent = 'sakit';
      window.tetanggaEventResolve(0);
      ok('tetangga-event', tg.pendingEvent === null && joko.trust > jt0, 'joko ' + jt0 + ' -> ' + joko.trust);
      const b7 = st.balance; window.tetanggaAction('arisan');
      ok('tetangga-arisan', st.balance === b7 - 250000 || st.balance === b7 - 250000 + 2000000, 'delta=' + (st.balance - b7));
      // monthly hook sanity (guarded)
      try {
        st.job = { id: 'selftest_job2', title: 'Backend Engineer', company: 'GoTo', sector: 'Tech', mult: 2.1 };
        delete st.worklife; const mw0 = (st.workMonths || 0);
        st.jobTask = { cycleKey: st.age + '-' + (st.month || 1), jobId: 'selftest_job2', done: true, title: 'Tugas', options: ['a', 'b'] };
        window.monthUp();
        ok('monthly-hook', !!(st.worklife && st.worklife.active && st.worklife.monthsWorked >= 1 && st.workMonths === mw0 + 1), 'mw=' + (st.worklife && st.worklife.monthsWorked) + ' status=' + (st.worklife && st.worklife.status));
      } catch (e) { ok('monthly-hook', false, 'ERR ' + (e && (e.message || e))); }
    } catch (e) { out.push('ERROR ' + (e && (e.stack || e.message || e))); }
    try {
      if (st && backup) { const clean = JSON.parse(backup); Object.keys(st).forEach((k) => { if (!(k in clean)) delete st[k]; }); Object.assign(st, clean); }
      if (rawSave !== null) localStorage.setItem(SAVE_KEY, rawSave);
      if (typeof window.closeModal === 'function') window.closeModal();
    } catch (e) { dbg.push('restore-err=' + e); }
    try { localStorage.removeItem(LOCK); } catch (e) {}
    pre.id = 'wniSelfTestOut';
    pre.textContent = 'SELFTEST NEWLIFE\n' + out.join('\n') + '\n-- DBG --\n' + dbg.join('\n') + '\nSILENT_ERR=' + JSON.stringify(window.__wniSilentErrors || []).slice(0, 400);
  }, 2500);
})();
