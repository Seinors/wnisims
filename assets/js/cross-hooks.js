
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











/* TEMP selftest kpr */
(function() {
  if (!/[?&]selftest=1/.test(location.search)) return;
  const LOCK = 'wni_kpr_sel_lock'; const SAVE_KEY = 'wni_sim_2027_complete_v2';
  const now = Date.now();
  try { if (now - (Number(localStorage.getItem(LOCK)) || 0) < 25000) return; localStorage.setItem(LOCK, String(now)); } catch (e) { return; }
  const out = []; let rawSave = null, st = null, backup = null;
  const ok = (name, cond, extra) => out.push((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' :: ' + extra : ''));
  try { rawSave = localStorage.getItem(SAVE_KEY); } catch (e) {}
  const pre = document.createElement('pre');
  pre.textContent = 'SELFTEST KPR berjalan...';
  pre.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#000;color:#0f0;font:700 18px monospace;padding:14px;white-space:pre-wrap;overflow:auto;margin:0;';
  setTimeout(() => { (document.body || document.documentElement).appendChild(pre); }, 50);
  setTimeout(async () => {
    try {
      st = window.state; if (!st) throw new Error('state belum siap');
      backup = JSON.stringify(st);
      if (typeof window.getKprCatalog !== 'function') throw new Error('getKprCatalog belum ada');
      st.age = 25; st.month = 1; st.hasKtp = true; st.slikScore = 750; st.balance = 5000000000;
      st.job = { id: 'testjob', title: 'Karyawan', company: 'PT Test', sector: 'Swasta', mult: 1.2 };
      st.company = null; st.kpr = null; st.realEstate = []; st.generation = 1; st.startYear = 2026;
      // Bandung
      st.city = { name: 'Bandung', tier: 'Tier 2 • Jawa Barat', ump: 4482914, priv: 74 };
      st.domisili = { wilayah: 'Bandung Utara', kecamatan: 'Coblong' };
      const catB = window.getKprCatalog();
      const bWil = ['Bandung Tengah','Bandung Utara','Bandung Barat','Bandung Selatan','Bandung Timur'];
      const bTopo = ['Braga','Asia Afrika','Lengkong','Regol','Cikapundung','Dago','Coblong','Cidadap','Setiabudi','Ledeng','Pasteur','Sukajadi','Cicendo','Andir','Buahbatu','Kiaracondong','Batununggal','Bojongsoang','Manggahang','Antapani','Arcamanik','Ujungberung','Cibiru','Gedebage'];
      ok('bandung-jumlah-20', catB.length === 20, 'n=' + catB.length);
      ok('bandung-wilayah-semua-bandung', catB.every((p) => bWil.includes(p.wilayah)), catB.map((p) => p.wilayah).filter((v, i, a) => a.indexOf(v) === i).join(','));
      ok('bandung-nama-lokal', catB.every((p) => p.name && bTopo.some((t) => p.name.includes(t)) && !/Jakarta|Kemayoran|Sudirman|Senopati|Pluit/i.test(p.name)), catB[0].name + ' | ' + catB[5].name);
      ok('bandung-domisili-prioritas', catB[0].wilayah === 'Bandung Utara' && catB.filter((p) => p.wilayah === 'Bandung Utara').length >= 4, catB.slice(0, 6).map((p) => p.wilayah).join(','));
      ok('bandung-id-unik', new Set(catB.map((p) => p.id)).size === 20 && catB.every((p) => p.id.startsWith('kpr_bandung_')) && catB.every((p) => p.price >= 95000000 && p.fixedRate >= 4.5 && p.tenorYears >= 15));
      const catB2 = window.getKprCatalog();
      ok('katalog-stabil', catB === catB2 && catB.map((p) => p.id + p.name).join('|') === catB2.map((p) => p.id + p.name).join('|'));
      window.openApp('wniplus'); window.setWniPlusTab('kpr');
      const vp = document.getElementById('view-wniplus');
      ok('ui-bandung', vp.innerHTML.includes(catB[0].name) && /Kota Bandung/.test(vp.innerHTML) && /Bandung Utara/.test(vp.innerHTML) && /Lihat Semua 20/.test(vp.innerHTML) && !/Rusunami Kemayoran/.test(vp.innerHTML) && !/Jakarta Pusat/.test(vp.innerHTML));
      const first = catB[0];
      window.applyKpr(first.id);
      ok('apply-kpr-bandung', !!(st.kpr && st.kpr.name === first.name && (st.realEstate || []).some((re) => re.name === first.name && re.city === 'Bandung')), st.kpr && st.kpr.name);
      st.kpr = null; st.realEstate = [];
      // Surabaya
      st.city = { name: 'Surabaya', tier: 'Tier 2 • Jawa Timur', ump: 4961753, priv: 78 };
      st.domisili = { wilayah: 'Surabaya Timur', kecamatan: 'Rungkut' };
      const catS = window.getKprCatalog();
      const sTopo = ['Darmo','Tegalsari','Genteng','Embong Malang','Bubutan','Kenjeran','Semampir','Tanjung Perak','Bulak','Krembangan','Rungkut','Sukolilo','MERR','Gunung Anyar','Gubeng','Mulyorejo','Wonokromo','Wiyung','Karang Pilang','Gayungan','Sawahan','Tandes','Sambikerep','Lakarsantri','Benowo','Sukomanunggal'];
      ok('surabaya-katalog', catS.length === 20 && catS.every((p) => p.wilayah.startsWith('Surabaya ') && p.id.startsWith('kpr_surabaya_')) && catS.every((p) => sTopo.some((t) => p.name.includes(t))) && catS[0].id !== catB[0].id, catS[0].name + ' | ' + catS[0].wilayah);
      window.openApp('wniplus'); window.setWniPlusTab('kpr');
      ok('ui-surabaya', vp.innerHTML.includes(catS[0].name) && /Kota Surabaya/.test(vp.innerHTML) && /Surabaya Timur/.test(vp.innerHTML), 'render');
      // semua kota
      let allOk = true; const details = [];
      (window.CITIES || st.city ? [] : []);
      const cities = ['Jakarta','Bandung','Surabaya','Medan','Makassar','Balikpapan','Kupang'];
      for (const cname of cities) {
        const info = (window.state && typeof CITIES !== 'undefined') ? null : null;
        st.city = { name: cname, tier: 'Tier', ump: 4000000, priv: 60 };
        const cfg = window.getCityDomisiliConfig ? window.getCityDomisiliConfig(cname) : null;
        const rkeys = cfg && cfg.regions ? Object.keys(cfg.regions) : [];
        if (!rkeys.length) { allOk = false; details.push(cname + ':no-dom-config'); continue; }
        st.domisili = { wilayah: rkeys[0], kecamatan: (cfg.regions[rkeys[0]] || ['-'])[0] };
        const cat = window.getKprCatalog();
        const okCity = cat.length === 20 && cat.every((p) => rkeys.includes(p.wilayah)) && cat.every((p) => p.id.startsWith('kpr_' + cname.toLowerCase().replace(/[^a-z0-9]+/g, '_') + '_')) && new Set(cat.map((p) => p.name)).size === 20;
        if (!okCity) { allOk = false; details.push(cname + ':fail'); }
        else details.push(cname + ':' + cat[0].name);
      }
      ok('semua-kota-terdaftar', allOk, details.join(' | '));
      // fallback kota asing
      st.city = { name: 'Malang', tier: 'Tier 2', ump: 3000000, priv: 65 };
      st.domisili = { wilayah: 'Klojen', kecamatan: 'Klojen' };
      const catM = window.getKprCatalog();
      ok('kota-asing-fallback', catM.length === 20 && catM.every((p) => p.wilayah === 'Klojen') && catM.every((p) => p.id.startsWith('kpr_malang_')), catM[0].name + ' | ' + catM[0].wilayah);
    } catch (e) { out.push('ERROR ' + (e && (e.stack || e.message || e))); }
    try {
      if (st && backup) { const clean = JSON.parse(backup); Object.keys(st).forEach((k) => { if (!(k in clean)) delete st[k]; }); Object.assign(st, clean); }
      if (rawSave !== null) localStorage.setItem(SAVE_KEY, rawSave);
      if (typeof window.closeModal === 'function') window.closeModal();
    } catch (e) { out.push('restore-err ' + e); }
    try { localStorage.removeItem(LOCK); } catch (e) {}
    pre.textContent = 'SELFTEST KPR\n' + out.join('\n') + '\nSILENT_ERR=' + JSON.stringify(window.__wniSilentErrors || []).slice(0, 300);
  }, 2500);
})();
