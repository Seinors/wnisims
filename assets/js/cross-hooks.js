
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








/* TEMP selftest digital */
(function() {
  if (!/[?&]selftest=1/.test(location.search)) return;
  const LOCK = 'wni_dig_sel_lock'; const SAVE_KEY = 'wni_sim_2027_complete_v2';
  const now = Date.now();
  try { if (now - (Number(localStorage.getItem(LOCK)) || 0) < 25000) return; localStorage.setItem(LOCK, String(now)); } catch (e) { return; }
  const out = []; let rawSave = null, st = null, backup = null, origRandom = Math.random;
  const ok = (name, cond, extra) => out.push((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' :: ' + extra : ''));
  try { rawSave = localStorage.getItem(SAVE_KEY); } catch (e) {}
  const pre = document.createElement('pre');
  pre.textContent = 'SELFTEST DIGITAL berjalan...';
  pre.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#000;color:#0f0;font:700 18px monospace;padding:14px;white-space:pre-wrap;overflow:auto;margin:0;';
  setTimeout(() => { (document.body || document.documentElement).appendChild(pre); }, 50);
  setTimeout(async () => {
    try {
      st = window.state; if (!st) throw new Error('state belum siap');
      backup = JSON.stringify(st);
      st.age = 25; st.month = 1; st.balance = 50000000; st.job = null; st.jobTask = null;
      st.stats = { health: 80, happy: 70, smart: 75, look: 60 };
      st.healthSys = { bpjs: 'k2', burnout: 20, condition: 'Sehat', history: [] };
      st.celeb = { path: 'Belum Memilih', fame: 0, sponsors: 0, trophies: 0, royaltyMonthly: 0, lastTourneyKey: '', lastSponsorAge: -1, sponsorCountYear: 0, scandal: null };
      st.skills = { public: { level: 3 }, coding: { level: 2 }, design: { level: 2 }, nego: { level: 2 }, eng: { level: 2 } };
      st.celeb = st.celeb; if (st.seandainya) st.seandainya.fateCards = [];
      st.utilitySubs = {}; st.utilityBills = null;
      delete st.digital;
      ok('home-tile-digital', document.querySelectorAll('button[onclick*="openApp(\'digital\')"]').length === 1);
      window.openApp('digital');
      const vd = document.getElementById('view-digital');
      ok('ui-render', !!vd && /Digital &amp; Kreator|Digital & Kreator/.test(vd.innerHTML) && /Bikin Konten/.test(vd.innerHTML) && /Kuota &amp; HP/.test(vd.innerHTML));
      const dg = window.ensureDigitalState();
      // quota & first post
      const b0 = st.balance; window.digitalBuyQuota('harian');
      ok('beli-kuota', st.balance === b0 - 10000 && dg.quotaGB === 1, 'quota=' + dg.quotaGB + ' delta=' + (st.balance - b0));
      Math.random = () => 0.5;
      window.digitalPost('komedi', 'hemat', false);
      ok('post-pertama', dg.keys.post === '25_1' && dg.quotaGB === 0 && dg.viewsMonth > 0 && dg.followersTikTok > 0 && dg.contentHistory.length === 1, 'views=' + dg.viewsMonth + ' fol=' + dg.followersTikTok);
      const f0 = dg.followersTikTok; window.digitalPost('komedi', 'hemat', false);
      ok('post-cooldown', dg.followersTikTok === f0 && dg.contentHistory.length === 1);
      // no quota blocked
      st.month = 2; dg.keys.post = ''; const f1 = dg.followersTikTok; window.digitalPost('komedi', 'hemat', false);
      ok('kuota-habis-blokir', dg.followersTikTok === f1 && !dg.keys.post);
      // buy wifi + quota, viral post + offer
      const b1 = st.balance; window.digitalBuyQuota('bulanan');
      ok('beli-kuota-bulanan', st.balance === b1 - 80000 && dg.quotaGB === 15);
      const b2 = st.balance; window.digitalToggleWifi();
      ok('wifi-on', st.balance === b2 - 150000 && dg.wifiActive === true);
      st.month = 2; dg.keys.post = ''; dg.cancelRisk = 10; Math.random = () => 0.01;
      const b3 = st.balance; window.digitalPost('komedi', 'premium', false);
      ok('post-viral-tawaran', dg.viewsMonth > 200000 && dg.followersTikTok >= 1000 && dg.quotaGB === 15 && st.balance === b3 - 150000 && !!dg.offers && dg.cancelRisk === 9, 'views=' + dg.viewsMonth + ' fol=' + dg.followersTikTok + ' offer=' + (dg.offers && dg.offers.pq));
      const codes = (st.seandainya && st.seandainya.fateCards || []).map((c) => c.code);
      ok('fate-digital', codes.includes('digital_first_post') && codes.includes('digital_viral') && codes.includes('digital_first_endorse'), codes.join(','));
      const offer = dg.offers; const b4 = st.balance; const f4 = dg.followersTikTok;
      window.digitalAcceptOffer();
      ok('terima-endorse-bagus', dg.offers === null && st.balance === b4 + offer.amount && dg.followersTikTok > f4, 'pq=' + offer.pq + ' delta=' + (st.balance - b4));
      // jepek offer
      dg.offers = { brand: 'Produk Jepek', amount: 1000000, pq: 'Jepek' }; const f5 = dg.followersTikTok, cr5 = dg.cancelRisk;
      window.digitalAcceptOffer();
      ok('endorse-jepek-backlash', dg.offers === null && dg.cancelRisk === Math.min(100, cr5 + 35) && dg.followersTikTok === f5 - Math.round(f5 * 0.15), 'cr=' + dg.cancelRisk + ' fol=' + dg.followersTikTok);
      // bait cancel
      st.month = 3; dg.keys.post = ''; dg.cancelRisk = 70; dg.followersTikTok = 5000; Math.random = () => 0.99;
      window.digitalPost('komedi', 'hemat', true);
      ok('bait-cancel', dg.cancelRisk === 50 && dg.monetized === false && dg.followersTikTok < 5000 && (st.seandainya.fateCards || []).some((c) => c.code === 'digital_cancel'), 'cr=' + dg.cancelRisk + ' fol=' + dg.followersTikTok);
      // live
      dg.followersTikTok = 1500; dg.keys.live = ''; const b6 = st.balance, f6 = dg.followersTikTok, br6 = window.getBurnout(); Math.random = () => 0.5;
      window.digitalLive();
      ok('live-streaming', st.balance > b6 && dg.followersTikTok > f6 && window.getBurnout() === Math.min(100, br6 + 8) && dg.keys.live === '25_3', 'delta=' + (st.balance - b6) + ' burn=' + window.getBurnout());
      window.digitalLive();
      ok('live-sekali-bulan', dg.keys.live === '25_3');
      // collab
      st.month = 4; dg.keys.collab = ''; const b7 = st.balance, f7 = dg.followersTikTok, e7 = dg.engagement;
      window.digitalCollab();
      ok('kolab', st.balance === b7 - 150000 && dg.followersTikTok > f7 && dg.engagement > e7);
      // monetize
      window.digitalToggleMonetize();
      ok('monetisasi-aktif', dg.monetized === true && st.celeb.path === 'Selebritas / Kreator' && (st.seandainya.fateCards || []).some((c) => c.code === 'digital_monetized'));
      // monthly hook
      st.month = 5; const ad0 = dg.adIncomeTotal || 0; const vm0 = dg.viewsMonth || 0; const wi0 = dg.wifiActive;
      window.monthUp();
      const mut = st.mutasi || [];
      ok('hook-bulanan', dg.adIncomeTotal > ad0 && mut.some((m) => m.desc === 'Pendapatan Iklan Konten Digital') && mut.some((m) => m.desc === 'Tagihan WiFi Rumah (Digital)' && m.amount === 150000) && dg.viewsMonth < vm0, 'ad=' + (dg.adIncomeTotal - ad0) + ' views ' + vm0 + '->' + dg.viewsMonth + ' wifi=' + wi0);
      // security
      dg.keys.security = ''; dg.cancelRisk = 40; st.stats.happy = 70; window.digitalSecurity();
      ok('security', dg.cancelRisk === 30 && st.stats.happy === 72 && dg.keys.security === '25_6', 'cr=' + dg.cancelRisk + ' happy=' + st.stats.happy + ' key=' + dg.keys.security);
      window.digitalSecurity();
      ok('security-cooldown', dg.cancelRisk === 30);
      window.openApp('digital'); window.setDigitalTab('kuota');
      ok('ui-tab-kuota', /Koneksi Internet/.test(vd.innerHTML) && /Beli Paket Data/.test(vd.innerHTML) && /Keamanan Digital/.test(vd.innerHTML));
      window.setDigitalTab('kreator');
      ok('ui-tab-kreator', /Bikin Konten/.test(vd.innerHTML) && /Monetisasi Iklan/.test(vd.innerHTML) && /Komedi/.test(vd.innerHTML));
    } catch (e) { out.push('ERROR ' + (e && (e.stack || e.message || e))); }
    try { Math.random = origRandom; } catch (e) {}
    try {
      if (st && backup) { const clean = JSON.parse(backup); Object.keys(st).forEach((k) => { if (!(k in clean)) delete st[k]; }); Object.assign(st, clean); }
      if (rawSave !== null) localStorage.setItem(SAVE_KEY, rawSave);
      if (typeof window.closeModal === 'function') window.closeModal();
    } catch (e) { out.push('restore-err ' + e); }
    try { localStorage.removeItem(LOCK); } catch (e) {}
    pre.textContent = 'SELFTEST DIGITAL\n' + out.join('\n') + '\nSILENT_ERR=' + JSON.stringify(window.__wniSilentErrors || []).slice(0, 300);
  }, 2500);
})();
