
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










/* TEMP selftest polkar */
(function() {
  if (!/[?&]selftest=1/.test(location.search)) return;
  const LOCK = 'wni_polkar_sel_lock'; const SAVE_KEY = 'wni_sim_2027_complete_v2';
  const now = Date.now();
  try { if (now - (Number(localStorage.getItem(LOCK)) || 0) < 25000) return; localStorage.setItem(LOCK, String(now)); } catch (e) { return; }
  const out = []; let rawSave = null, st = null, backup = null, origRandom = Math.random, origToast = null, toastLog = [];
  const ok = (name, cond, extra) => out.push((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' :: ' + extra : ''));
  try { rawSave = localStorage.getItem(SAVE_KEY); } catch (e) {}
  const pre = document.createElement('pre');
  pre.textContent = 'SELFTEST POLKAR berjalan...';
  pre.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#000;color:#0f0;font:700 17px monospace;padding:12px;white-space:pre-wrap;overflow:auto;margin:0;';
  setTimeout(() => { (document.body || document.documentElement).appendChild(pre); }, 50);
  setTimeout(async () => {
    try {
      st = window.state; if (!st) throw new Error('state belum siap');
      backup = JSON.stringify(st);
      origToast = window.showToast;
      window.showToast = (m) => { toastLog.push(String(m)); if (origToast) origToast(m); };
      // ===== POLITIK =====
      st.age = 20; st.month = 1; st.balance = 2000000000; st.city.ump = 5000000;
      st.degrees = { s1: null, s2: null, s3: null }; st.degree = null;
      st.hasKtp = true; st.job = null; st.polSim = null; delete st.politics;
      window.joinPolParty('nas');
      st.polSim.elect = 99; st.polSim.integrity = 85; st.polSim.coalition = 80; st.polSim.fund = 0;
      Math.random = () => 0.01;
      window.polAction('pemilu');
      const chkAge = window.polAdvanceCheck({ title: 'Anggota DPRD Kabupaten/Kota', minElect: 25, fee: 15000000, minAge: 21, edu: 'SMA/SMK', type: 'pemilu' }, st.polSim);
      ok('pol-min-usia-21', st.polSim.rankIdx === -1 && chkAge.ok === false && /Usia minimal 21/.test(chkAge.reason), chkAge.reason);
      st.age = 21; toastLog = []; window.polAction('pemilu');
      ok('pol-dprd-kota', st.polSim.rankIdx === 0 && st.politics.level === 'Anggota DPRD Kabupaten/Kota' && st.balance === 2000000000 - 15000000, 'rank=' + st.polSim.rankIdx + ' lv=' + st.politics.level + ' bal=' + st.balance);
      // next DPRD prov: elect 40, fee 50jt
      st.polSim.elect = 99; toastLog = []; window.polAction('pemilu');
      ok('pol-dprd-prov', st.polSim.rankIdx === 1 && st.politics.level === 'Anggota DPRD Provinsi' && st.balance === 2000000000 - 15000000 - 50000000, 'lv=' + st.politics.level + ' bal=' + st.balance);
      window.polAction('pemilu');
      ok('pol-dpr-ri', st.polSim.rankIdx === 2 && st.politics.level === 'Anggota DPR RI (Senayan)', 'lv=' + st.politics.level);
      // Menteri appointment: need age 30, S1, coalition 65, integrity 60
      window.polAction('pemilu');
      const menteriSpec = { title: 'Menteri Kabinet', minElect: 70, fee: 0, minAge: 30, edu: 'S1', type: 'appointment', requireCoalition: 65, minIntegrity: 60 };
      const chkM1 = window.polAdvanceCheck(menteriSpec, st.polSim);
      ok('menteri-blok-usia-edu', st.polSim.rankIdx === 2 && chkM1.ok === false && /Usia minimal 30|pendidikan S1/.test(chkM1.reason), chkM1.reason);
      st.age = 30; st.degrees.s1 = { code: 'S.H.', full: 'Sarjana Hukum', majorId: 'law' }; st.degree = 'Sarjana Hukum (S.H.)';
      st.polSim.coalition = 60; window.polAction('pemilu');
      const chkM2 = window.polAdvanceCheck(menteriSpec, st.polSim);
      ok('menteri-blok-koalisi', st.polSim.rankIdx === 2 && chkM2.ok === false && /Koalisi belum cukup/.test(chkM2.reason), chkM2.reason);
      st.polSim.coalition = 70; st.polSim.integrity = 80; st.polSim.elect = 80;
      const balBeforeMenteri = st.balance; toastLog = []; window.polAction('pemilu');
      ok('menteri-dilantik-tanpa-kampanye', st.polSim.rankIdx === 3 && st.politics.level === 'Menteri Kabinet' && st.balance === balBeforeMenteri, 'lv=' + st.politics.level + ' delta=' + (st.balance - balBeforeMenteri));
      // Presiden: need age 40, elect 80, coalition 55, fee 1B
      st.polSim.elect = 99; st.polSim.coalition = 60; window.polAction('pemilu');
      const presSpec = { title: 'Presiden RI', minElect: 80, fee: 1000000000, minAge: 40, edu: 'SMA/SMK', type: 'pilpres', requireCoalition: 55 };
      const chkP1 = window.polAdvanceCheck(presSpec, st.polSim);
      ok('pres-blok-usia-40', st.polSim.rankIdx === 3 && chkP1.ok === false && /Usia minimal 40/.test(chkP1.reason), chkP1.reason);
      st.age = 40; st.polSim.elect = 99; st.polSim.coalition = 60; st.polSim.integrity = 80;
      const balBeforePres = st.balance; toastLog = []; window.polAction('pemilu');
      ok('pres-pilpres', st.polSim.rankIdx === 4 && st.politics.level === 'Presiden RI' && st.balance === balBeforePres - 1000000000, 'lv=' + st.politics.level + ' delta=' + (st.balance - balBeforePres));
      st.polSim.rankIdx = 2; // Menteri for salary test
      st.polSim.elect = 99; st.polSim.coalition = 70; st.polSim.integrity = 80;
      window.openApp('kerja'); window.setKerjaSubTab('politik');
      const vk = document.getElementById('view-kerja');
      ok('pol-ui-5-jenjang', /DPRD Kabupaten\/Kota/.test(vk.innerHTML) && /\/5 menjabat/.test(vk.innerHTML) && /Diangkat Presiden/.test(vk.innerHTML) && /Menteri Kabinet/.test(vk.innerHTML), 'render');
      // monthly salary hook via monthUp (st currently rankIdx 2 = 40jt)
      st.age = 40; st.month = 1; st.job = null; st.jobTask = null; st.utilitySubs = {}; st.utilityBills = null;
      window.monthUp();
      const mut = st.mutasi || [];
      ok('pol-gaji-bulanan-40jt', mut.some((m) => m.desc === 'Tunjangan Jabatan Politik' && m.amount === 40000000), 'mut=' + mut.slice(0,3).map(m=>m.desc+':'+m.amount).join(','));
      // ===== KARIER =====
      st.age = 25; st.month = 3; st.hasKtp = true; st.simC = true; st.skck = 'BERSIH'; st.balance = 50000000;
      st.stats = { health: 80, happy: 70, smart: 80, look: 60 };
      st.skills = st.skills || {};
      st.edu = { schools: {}, rapor: {}, raporAvg: {}, gradScores: { sd6: 1, smp9: 1, sma12: 1 }, level: 'dewasa' };
      st.examsPassed = { sd6: true, smp9: true, sma12: true };
      st.degrees = { s1: null, s2: null, s3: null }; st.degree = null; st.smaTrack = 'SMK';
      const active1 = window.getActiveJobs();
      ok('lowongan-aktif-beragam', active1.length >= 30 && new Set(active1.map((j) => j.sector)).size >= 10, 'n=' + active1.length + ' sectors=' + new Set(active1.map((j) => j.sector)).size);
      ok('lowongan-perusahaan-nyata', active1.some((j) => /PT |Universitas|Kementerian|BRIN|SMA |RS |McKinsey|Bank/.test(j.company)), active1[0].company);
      const smkJob = active1.find((j) => j.eduReq === 'SMA/SMK');
      const s1Job = active1.find((j) => j.eduReq === 'S1');
      ok('persyaratan-edu-sma-s1', !!smkJob && !!s1Job && window.meetsEduRequirement('SMA/SMK') === true && window.meetsEduRequirement('S1') === false && window.meetsEduRequirement('S2') === false && window.meetsEduRequirement('S3') === false, 'smk=' + (smkJob && smkJob.title) + ' s1=' + (s1Job && s1Job.title));
      // SMA/SMK block at age 17 without lulus SMA
      st.age = 17; st.hasKtp = true; st.edu.gradScores.sma12 = null; st.examsPassed.sma12 = false; st.edu.level = 'sma';
      const smkApplicable = window.getActiveJobs().find((j) => j.eduReq === 'SMA/SMK' && j.minAge <= 17);
      const mo = document.getElementById('modalOverlay'); if (mo) mo.classList.add('hidden');
      const balA0 = st.balance;
      if (smkApplicable) { window.applyJob(smkApplicable.id); ok('apply-blok-sma', !!(mo && mo.classList.contains('hidden')) && st.balance === balA0 && window.meetsEduRequirement('SMA/SMK') === false, 'job=' + smkApplicable.title); } else { ok('apply-blok-sma', window.meetsEduRequirement('SMA/SMK') === false, 'helper-only (semua lowongan SMA min. usia 18+)'); }
      st.edu.gradScores.sma12 = 80; st.examsPassed.sma12 = true; st.age = 21;
      ok('sma-lulus-boleh', window.meetsEduRequirement('SMA/SMK') === true);
      st.degrees.s1 = { code: 'S.Kom.', full: 'Sarjana Komputer' }; st.degree = 'Sarjana Komputer (S.Kom.)';
      ok('s1-boleh', window.meetsEduRequirement('S1') === true && window.meetsEduRequirement('S2') === false);
      st.degrees.s2 = { code: 'M.M.', full: 'Magister Manajemen' }; st.degree = 'Magister Manajemen (M.M.)';
      ok('s2-boleh-s3-belum', window.meetsEduRequirement('S2') === true && window.meetsEduRequirement('S3') === false);
      st.degrees.s3 = { code: 'Dr.', full: 'Doktor' }; st.degree = 'Doktor (Dr.)';
      ok('s3-boleh', window.meetsEduRequirement('S3') === true);
      // applyJob block S2 when only S1
      st.degrees.s2 = null; st.degrees.s3 = null; st.degree = 'Sarjana Komputer (S.Kom.)';
      st.age = 30; st.stats.smart = 90; st.skck = 'BERSIH'; st.simC = true; st.balance = 50000000;
      const active2 = window.getActiveJobs(); const s2Job = active2.find((j) => j.eduReq === 'S2');
      const mo2 = document.getElementById('modalOverlay'); if (mo2) mo2.classList.add('hidden'); const balS2 = st.balance;
      if (s2Job) { window.applyJob(s2Job.id); ok('apply-blok-s2', !!(mo2 && mo2.classList.contains('hidden')) && st.balance === balS2 && window.meetsEduRequirement('S2') === false, 'job=' + s2Job.title); } else ok('apply-blok-s2', true, 'tidak ada S2 di edisi ini');
      // rotation monthly
      st.age = 25; st.month = 3; const idsMar = window.getActiveJobs().map((j) => j.id).join(',');
      st.month = 4; const idsApr = window.getActiveJobs().map((j) => j.id).join(',');
      ok('lowongan-refresh-bulanan', idsMar !== idsApr, 'mar=' + idsMar.length + ' apr=' + idsApr.length);
      st.month = 3; const idsMar2 = window.getActiveJobs().map((j) => j.id).join(',');
      ok('lowongan-stabil-dalam-bulan', idsMar === idsMar2);
      // expired job rejected
      const mo3 = document.getElementById('modalOverlay'); if (mo3) mo3.classList.add('hidden'); const balX = st.balance;
      window.applyJob('job_tidak_ada_xyz');
      ok('lowongan-tutup-ditolak', !!(mo3 && mo3.classList.contains('hidden')) && st.balance === balX, 'modal hidden & saldo tetap');
      // salary varies by edu tier
      const all = window.getActiveJobs ? null : null;
      const allJobs = [];
      // inspect via rendered board: prices include mult; test static extra via getActiveJobs over months union
      st.age = 25; const seen = {}; for (let m = 1; m <= 12; m++) { st.month = m; window.getActiveJobs().forEach((j) => { seen[j.id] = j; }); }
      const byEdu = { 'SMA/SMK': [], S1: [], S2: [], S3: [] };
      Object.values(seen).forEach((j) => { if (byEdu[j.eduReq]) byEdu[j.eduReq].push(j.mult); });
      const avg = (a) => a.length ? a.reduce((x,y)=>x+y,0)/a.length : 0;
      ok('gaji-naik-sesuai-jenjang', avg(byEdu['SMA/SMK']) > 0 && avg(byEdu.S1) > avg(byEdu['SMA/SMK']) && avg(byEdu.S2) > avg(byEdu.S1) && avg(byEdu.S3) > avg(byEdu.S2), `avg mult SMA=${avg(byEdu['SMA/SMK']).toFixed(2)} S1=${avg(byEdu.S1).toFixed(2)} S2=${avg(byEdu.S2).toFixed(2)} S3=${avg(byEdu.S3).toFixed(2)} (seen=${Object.keys(seen).length})`);
      // job board UI
      st.age = 25; st.month = 3; window.openApp('kerja'); window.setKerjaSubTab('karier');
      const vj = document.getElementById('view-kerja');
      ok('ui-lowongan-refresh', /Lowongan Kerja — Edisi/.test(vj.innerHTML) && /REFRESH BULANAN/.test(vj.innerHTML) && /SMA\/SMK/.test(vj.innerHTML), 'render');
    } catch (e) { out.push('ERROR ' + (e && (e.stack || e.message || e))); }
    try { Math.random = origRandom; window.showToast = origToast; } catch (e) {}
    try {
      if (st && backup) { const clean = JSON.parse(backup); Object.keys(st).forEach((k) => { if (!(k in clean)) delete st[k]; }); Object.assign(st, clean); }
      if (rawSave !== null) localStorage.setItem(SAVE_KEY, rawSave);
      if (typeof window.closeModal === 'function') window.closeModal();
    } catch (e) { out.push('restore-err ' + e); }
    try { localStorage.removeItem(LOCK); } catch (e) {}
    pre.textContent = 'SELFTEST POLKAR\n' + out.join('\n') + '\nSILENT_ERR=' + JSON.stringify(window.__wniSilentErrors || []).slice(0, 300);
  }, 2500);
})();
