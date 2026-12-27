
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







/* TEMP map debug */
(function() {
  if (!/[?&]mapdebug=1/.test(location.search)) return;
  window.addEventListener('load', () => setTimeout(() => {
    try {
      if (typeof window.openWorld3D === 'function') window.openWorld3D();
      setTimeout(() => {
        const l = document.getElementById('realMapLayer');
        const c = document.getElementById('world3dCanvas');
        const r = l ? l.getBoundingClientRect() : null;
        const tiles = l ? Array.from(l.querySelectorAll('img.leaflet-tile')) : [];
        const loaded = tiles.filter((i) => i.complete && i.naturalWidth > 0).length;
        const d = document.createElement('pre');
        d.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:99999;background:#000;color:#0f0;font:11px monospace;padding:6px;max-width:92vw;white-space:pre-wrap;';
        d.textContent = 'L=' + (typeof window.L) + ' layerClass=' + (l ? l.className : 'null') + ' rect=' + (r ? Math.round(r.width) + 'x' + Math.round(r.height) : 'null') + ' display=' + (l ? getComputedStyle(l).display : '-') + ' z=' + (l ? getComputedStyle(l).zIndex : '-') + ' tiles=' + tiles.length + ' loaded=' + loaded + ' canvas=' + (c ? Math.round(c.getBoundingClientRect().width) + 'x' + Math.round(c.getBoundingClientRect().height) : 'null');
        document.body.appendChild(d);
      }, 2200);
    } catch (e) { document.title = 'ERR ' + e.message; }
  }, 1500));
})();
