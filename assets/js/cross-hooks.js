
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









/* TEMP selftest coretax */
(function() {
  if (!/[?&]selftest=1/.test(location.search)) return;
  const LOCK = 'wni_ct_sel_lock'; const SAVE_KEY = 'wni_sim_2027_complete_v2';
  const now = Date.now();
  try { if (now - (Number(localStorage.getItem(LOCK)) || 0) < 25000) return; localStorage.setItem(LOCK, String(now)); } catch (e) { return; }
  const out = []; let rawSave = null, st = null, backup = null;
  const ok = (name, cond, extra) => out.push((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' :: ' + extra : ''));
  try { rawSave = localStorage.getItem(SAVE_KEY); } catch (e) {}
  const pre = document.createElement('pre');
  pre.textContent = 'SELFTEST CORETAX berjalan...';
  pre.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#000;color:#0f0;font:700 19px monospace;padding:14px;white-space:pre-wrap;overflow:auto;margin:0;';
  setTimeout(() => { (document.body || document.documentElement).appendChild(pre); }, 50);
  setTimeout(async () => {
    try {
      st = window.state; if (!st) throw new Error('state belum siap');
      backup = JSON.stringify(st);
      st.name = 'Dj'; st.nik = '3174010101990001'; st.hasKtp = true; st.age = 25; st.month = 1; st.balance = 5000000; st.job = null;
      delete st.coretax;
      window.openApp('pajak');
      const ct = st.coretax;
      const vp = document.getElementById('view-pajak');
      ok('akun-default-dibuat', !!(ct && ct.account && ct.account.defaultLogin === true && ct.account.npwp === '3174010101990001'), ct && ct.account && ct.account.npwp);
      ok('auto-login', ct.loggedIn === true);
      ok('langsung-dashboard', /Dashboard/.test(vp.innerHTML) && /NPWP 16-Digit/.test(vp.innerHTML) && /3174010101990001/.test(vp.innerHTML) && /e-Filing/.test(vp.innerHTML) && /Billing/.test(vp.innerHTML));
      ok('tanpa-form-register-login', !/Daftar Akun Coretax/.test(vp.innerHTML) && !/Lanjutkan ke Login/.test(vp.innerHTML) && !/Saya bukan robot/.test(vp.innerHTML) && !/Reset Kata Sandi/.test(vp.innerHTML));
      window.ctSetTab('spt');
      ok('tab-spt', /e-Filing SPT Tahunan/.test(vp.innerHTML));
      window.ctSetTab('billing');
      ok('tab-billing', /Kode Billing|Billing/.test(vp.innerHTML));
      window.ctSetTab('dashboard');
      window.ctLogout();
      ok('keluar-ke-home', !document.getElementById('view-home').classList.contains('hidden') && document.getElementById('view-pajak').classList.contains('hidden'));
      window.openApp('pajak');
      ok('buka-lagi-langsung-masuk', st.coretax.loggedIn === true && /NPWP 16-Digit/.test(vp.innerHTML) && st.coretax.account.npwp === '3174010101990001');
      // existing custom account preserved
      st.coretax = { account: { userId: 'customwp', email: 'x@y.z', password: 'lama', secQ: 'q', secA: 'a', npwp: '9999000000000001' }, loggedIn: false, sptFiledAges: [], bpeReceipts: [], paidBills: [] };
      window.openApp('pajak');
      ok('akun-lama-dipertahankan', st.coretax.loggedIn === true && st.coretax.account.userId === 'customwp' && st.coretax.account.npwp === '9999000000000001' && /9999000000000001/.test(vp.innerHTML) && /Dashboard/.test(vp.innerHTML));
    } catch (e) { out.push('ERROR ' + (e && (e.stack || e.message || e))); }
    try {
      if (st && backup) { const clean = JSON.parse(backup); Object.keys(st).forEach((k) => { if (!(k in clean)) delete st[k]; }); Object.assign(st, clean); }
      if (rawSave !== null) localStorage.setItem(SAVE_KEY, rawSave);
    } catch (e) { out.push('restore-err ' + e); }
    try { localStorage.removeItem(LOCK); } catch (e) {}
    pre.textContent = 'SELFTEST CORETAX\n' + out.join('\n') + '\nSILENT_ERR=' + JSON.stringify(window.__wniSilentErrors || []).slice(0, 300);
  }, 2200);
})();
