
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












/* TEMP selftest lpdp sync */
(function() {
  if (!/[?&]selftest=1/.test(location.search)) return;
  const LOCK = 'wni_lpdp_sel_lock'; const SAVE_KEY = 'wni_sim_2027_complete_v2';
  const now = Date.now();
  try { if (now - (Number(localStorage.getItem(LOCK)) || 0) < 25000) return; localStorage.setItem(LOCK, String(now)); } catch (e) { return; }
  const out = []; let rawSave = null, st = null, backup = null;
  const ok = (name, cond, extra) => out.push((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' :: ' + extra : ''));
  try { rawSave = localStorage.getItem(SAVE_KEY); } catch (e) {}
  const pre = document.createElement('pre');
  pre.textContent = 'SELFTEST LPDP SYNC berjalan...';
  pre.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#000;color:#0f0;font:700 18px monospace;padding:14px;white-space:pre-wrap;overflow:auto;margin:0;';
  setTimeout(() => { (document.body || document.documentElement).appendChild(pre); }, 50);
  setTimeout(async () => {
    try {
      st = window.state; if (!st) throw new Error('state belum siap');
      backup = JSON.stringify(st);
      st.name = 'Dj'; st.age = 24; st.month = 1; st.stats = { health: 80, happy: 70, smart: 92, look: 60 }; st.balance = 50000000;
      st.hasKtp = true; st.city = { name: 'Jakarta', tier: 'Tier 1', ump: 5729876, priv: 100 };
      st.degrees = { s1: { code: 'S.Kom.', full: 'Sarjana Komputer', majorId: 'if', majorName: 'Teknik Informatika', uni: 'Universitas Indonesia', title: 'Skripsi' }, s2: null, s3: null };
      st.degree = 'Sarjana Komputer (S.Kom.)';
      st.college = { level: 'S1', uniName: 'Universitas Indonesia', majorId: 'if', majorName: 'Teknik Informatika', semester: 8, graduated: true, ipk: 3.55, ukt: 0, uktDebt: 0, skripsi: 100, thesisTitle: 'Skripsi', transcript: [] };
      if (!st.seandainya) st.seandainya = { generation: 1, ancestors: [], branches: [], fateCards: [], abroad: null, lifeSummary: '' };
      st.seandainya.abroad = null; st.seandainya.fateCards = [];
      // LPDP S2 flow
      window.setLpdpUni('oxford'); window.setLpdpMajor('fm_mba');
      window.startLpdpInterview();
      window.answerLpdpInterview(0); window.answerLpdpInterview(0); window.answerLpdpInterview(2);
      const s2 = st.degrees.s2;
      ok('lpdp-s2-tercatat', !!(s2 && s2.code === 'M.B.A.' && s2.majorId === 'mnj' && s2.uni && /Oxford/.test(s2.uni)), s2 && s2.code + ' / ' + s2.uni + ' / ' + s2.majorId);
      ok('state-degree-s2', st.degree === `${s2.full} (${s2.code})`, st.degree);
      ok('college-s2-lulus', !!(st.college && st.college.graduated === true && st.college.level === 'S2' && st.college.graduatedVia === 'LPDP' && st.college.majorId === 'mnj' && /Oxford/.test(st.college.uniName) && st.college.uktDebt === 0), 'col=' + (st.college && st.college.level + ' ' + st.college.uniName + ' grad=' + st.college.graduated));
      ok('abroad-lpdp', !!(st.seandainya.abroad && st.seandainya.abroad.mode === 'Beasiswa LPDP S2' && /Oxford/.test(st.seandainya.abroad.uniName)));
      ok('fate-lpdp', (st.seandainya.fateCards || []).some((c) => c.code === 'lpdp_s2_oxford'));
      // Pendidikan view sync
      window.setKarirTab('kampus');
      const vk = document.getElementById('view-karir');
      ok('pendidikan-sinkron', /Pendidikan Pascasarjana/.test(vk.innerHTML) && vk.innerHTML.includes('M.B.A.') && /Master of Business Administration/.test(vk.innerHTML) && /Daftar Program Doktor S3/.test(vk.innerHTML) && !/Skripsi \(Wajib\)/.test(vk.innerHTML) && !/Bayar \/ Cicil Utang UKT/.test(vk.innerHTML), 'render');
      // LPDP view status sync
      window.openApp('arsip'); window.setArsipTab('paspor');
      const va = document.getElementById('view-arsip');
      ok('lpdp-ui-sinkron', /\[OK\] M\.B\.A\./.test(va.innerHTML) && /Sinkron Pendidikan/.test(va.innerHTML) && /Sudah Lulus S2 \(M\.B\.A\.\)/.test(va.innerHTML) && /disabled/.test(va.innerHTML.slice(Math.max(0, va.innerHTML.indexOf('startLpdpInterview') - 80), va.innerHTML.indexOf('startLpdpInterview') + 60)), 'render');
      // already S2 -> cannot re-interview
      const smartBefore = st.stats.smart; window.startLpdpInterview();
      ok('lpdp-tidak-bisa-daftar-lagi', st.stats.smart === smartBefore && (st.degrees.s2.code === 'M.B.A.'));
      // Legacy degree migration
      st.degrees = { s1: null, s2: null, s3: null };
      st.degree = 'Magister Manajemen (M.M.)';
      st.college = { level: 'S2', uniName: 'Universitas Indonesia', majorId: 'mnj', majorName: 'Manajemen & Bisnis', semester: 4, graduated: true, ipk: 3.7, ukt: 0, uktDebt: 0, skripsi: 100, thesisTitle: 'Tesis', transcript: [] };
      st.seandainya.abroad = null;
      window.openApp('profil');
      ok('migrasi-legacy-s2', !!(st.degrees.s2 && st.degrees.s2.code === 'M.M.' && /Magister Manajemen/.test(st.degrees.s2.full) && st.degree === 'Magister Manajemen (M.M.)'), st.degrees.s2 && st.degrees.s2.code + ' | deg=' + st.degree);
      window.openApp('arsip'); window.setArsipTab('paspor');
      ok('lpdp-ui-legacy-s2', /\[OK\] M\.M\./.test(va.innerHTML) && /Sudah Lulus S2 \(M\.M\.\)/.test(va.innerHTML) && /Sinkron Pendidikan/.test(va.innerHTML));
    } catch (e) { out.push('ERROR ' + (e && (e.stack || e.message || e))); }
    try {
      if (st && backup) { const clean = JSON.parse(backup); Object.keys(st).forEach((k) => { if (!(k in clean)) delete st[k]; }); Object.assign(st, clean); }
      if (rawSave !== null) localStorage.setItem(SAVE_KEY, rawSave);
      if (typeof window.closeModal === 'function') window.closeModal();
    } catch (e) { out.push('restore-err ' + e); }
    try { localStorage.removeItem(LOCK); } catch (e) {}
    pre.textContent = 'SELFTEST LPDP SYNC\n' + out.join('\n') + '\nSILENT_ERR=' + JSON.stringify(window.__wniSilentErrors || []).slice(0, 300);
  }, 2500);
})();
