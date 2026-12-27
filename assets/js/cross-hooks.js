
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

/* TEMP selftest: aktif hanya dengan ?selftest=1 */
(function() {
  if (!/[?&]selftest=1/.test(location.search)) return;
  const __dbgPre = document.createElement('pre');
  __dbgPre.textContent = 'SELFTEST SCRIPT LOADED (menunggu 2.5 dtk)';
  __dbgPre.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#000;color:#0f0;font:700 20px monospace;padding:16px;white-space:pre-wrap;overflow:auto;margin:0;';
  setTimeout(() => { (document.body || document.documentElement).appendChild(__dbgPre); }, 50);
  setTimeout(async () => {
    const out = [];
    const ok = (name, cond, extra) => out.push((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' :: ' + extra : ''));
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    try {
      const st = window.state;
      if (!st) throw new Error('window.state belum siap');
      const backup = JSON.stringify(st);
      // ===== POLITIK =====
      window.openApp('kerja'); window.setKerjaSubTab('politik');
      const vk = document.getElementById('view-kerja');
      ok('politik-tab-render', /Gabung Partai Politik|Partai Politik Aktif/.test(vk ? vk.innerHTML : ''));
      window.joinPolParty('nas');
      ok('join-pol-party', !!(st.polSim && st.polSim.party && st.polSim.party.id === 'nas'));
      window.polAction('debat');
      ok('pol-debat-kuota', st.polSim.actions.debat === 1, 'elect=' + st.polSim.elect);
      st.balance = 600000000; st.polSim.elect = 95; st.polSim.fund = 3000000000; st.polSim.integrity = 100; st.polSim.coalition = 100;
      window.polAction('pemilu');
      ok('pol-pemilu-dprd', st.polSim.rankIdx === 0 && st.politics && st.politics.level === 'Anggota DPRD', 'rank=' + st.polSim.rankIdx + ' level=' + (st.politics && st.politics.level));
      const balBefore = st.balance;
      window.monthUp();
      ok('pol-gaji-bulanan', st.balance - balBefore === 12000000 || st.balance > balBefore, 'delta=' + (st.balance - balBefore));
      window.polLeaveParty();
      window.setKerjaSubTab('politik');
      const inp = document.getElementById('polCustomName'); if (inp) inp.value = 'Partai <b>Uji</b>';
      if (!st.polSim || !st.polSim.party) window.polCreateCustomParty();
      ok('pol-partai-kustom', !!(st.polSim.party && /Uji/.test(st.polSim.party.name) && !/<b>/.test(st.polSim.party.name)), st.polSim.party && st.polSim.party.name);
      // ===== DIASPORA / KERJA LN =====
      window.openApp('diaspora');
      const vd = document.getElementById('view-diaspora');
      ok('diaspora-open', !!vd && vd.innerHTML.length > 100);
      ok('tab-kerja-ln-ada', !!vd && /Kerja LN/.test(vd.innerHTML));
      window.migSetTab('work');
      ok('kerja-ln-terkunci', /Aktifkan visa/.test(vd.innerHTML));
      const dp = st.diaspora;
      dp.active = true; dp.countryId = 'sg'; dp.countryCode = 'SG'; dp.country = 'Singapura'; dp.city = 'Singapura'; dp.visaName = 'Employment Pass (EP) / S Pass';
      dp.permit = { active: true, type: 'EP', countryId: 'sg', expiryAge: st.age + 4, workRights: 'true', familyRights: 'true' };
      dp.documents.paspor.owned = true; dp.documents.mcu.owned = true; dp.documents.skck.owned = true; dp.documents.bahasa.owned = true;
      st.degrees = st.degrees || {}; st.degrees.s1 = true;
      st.balance = 600000000;
      window.migSetTab('work');
      ok('lowongan-render', /Operator Pabrik/.test(vd.innerHTML) && /Software Engineer/.test(vd.innerHTML));
      window.migApplyOverseasJob('operator');
      await wait(150);
      ok('modal-bayar-terbuka', /Operator Pabrik/.test(document.body.innerHTML) && !!document.getElementById('payPinInput_alt'));
      const pin = document.getElementById('payPinInput_alt'); if (pin) pin.value = '123456';
      if (window.confirmVerifiedPayment) await window.confirmVerifiedPayment();
      await wait(600);
      const emp = dp.employment || {};
      ok('kontrak-aktif', emp.active === true && emp.role === 'Operator Pabrik / Manufaktur' && emp.monthsLeft === 24, 'role=' + emp.role + ' left=' + emp.monthsLeft + ' net=' + emp.netLocal);
      if (typeof closeModal === 'function') closeModal();
      const lb0 = dp.finance.localBankBalance || 0;
      window.monthUp();
      ok('gaji-ln-bulanan', (dp.finance.localBankBalance || 0) > lb0 && (emp.monthsLeft === 23), 'localBank=' + dp.finance.localBankBalance + ' left=' + emp.monthsLeft);
      const lb1 = dp.finance.localBankBalance || 0;
      window.migWorkOvertime();
      const lb2 = dp.finance.localBankBalance || 0;
      window.migWorkOvertime();
      ok('lembur-sekali-sebulan', (lb2 - lb1) > 0 && (dp.finance.localBankBalance || 0) === lb2, 'delta=' + (lb2 - lb1));
      window.migSetTab('work');
      ok('kartu-kontrak-render', /Kontrak Kerja Aktif/.test(vd.innerHTML));
      window.migResignJob();
      ok('resign-kontrak', dp.employment.active === false && dp.employment.monthsLeft === 0);
      // restore
      const bk = JSON.parse(backup);
      Object.keys(bk).forEach((k) => { st[k] = bk[k]; });
      if (typeof window.saveState === 'function') window.saveState();
      if (typeof closeModal === 'function') closeModal();
    } catch (e) {
      out.push('ERROR ' + (e && (e.stack || e.message || e)));
    }
    const pre = __dbgPre;
    pre.id = 'wniSelfTestOut';
    pre.textContent = 'SELFTEST\n' + out.join('\n') + (window.__wniSilentErrors ? '\nSILENT_ERR=' + JSON.stringify(window.__wniSilentErrors).slice(0, 500) : '');
    pre.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#000;color:#0f0;font:700 20px monospace;padding:16px;white-space:pre-wrap;overflow:auto;margin:0;';
  }, 2500);
})();
