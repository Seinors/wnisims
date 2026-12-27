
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





/* TEMP selftest sport: aktif hanya dengan ?selftest=1 */
(function() {
  if (!/[?&]selftest=1/.test(location.search)) return;
  const LOCK = 'wni_sport_sel_lock'; const SAVE_KEY = 'wni_sim_2027_complete_v2';
  const now = Date.now();
  try { if (now - (Number(localStorage.getItem(LOCK)) || 0) < 25000) return; localStorage.setItem(LOCK, String(now)); } catch (e) { return; }
  const out = []; let rawSave = null, st = null, backup = null, origRandom = Math.random;
  const ok = (name, cond, extra) => out.push((cond ? 'PASS ' : 'FAIL ') + name + (extra ? ' :: ' + extra : ''));
  try { rawSave = localStorage.getItem(SAVE_KEY); } catch (e) {}
  const pre = document.createElement('pre');
  pre.textContent = 'SELFTEST SPORT berjalan...';
  pre.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#000;color:#0f0;font:700 19px monospace;padding:14px;white-space:pre-wrap;overflow:auto;margin:0;';
  setTimeout(() => { (document.body || document.documentElement).appendChild(pre); }, 50);
  setTimeout(async () => {
    try {
      st = window.state; if (!st) throw new Error('state belum siap');
      backup = JSON.stringify(st);
      st.age = 25; st.month = 1; st.balance = 50000000;
      st.stats = { health: 80, happy: 70, smart: 75, look: 50 };
      st.healthSys = { bpjs: 'k2', burnout: 30, condition: 'Sehat', history: [] };
      st.job = null; st.company = null; delete st.sports;
      delete st.tetangga; delete st.rtrw;
      st.celeb = { path: 'Belum Memilih', fame: 0, sponsors: 0, trophies: 0, royaltyMonthly: 0, lastTourneyKey: '', lastSponsorAge: -1, sponsorCountYear: 0, scandal: null };
      if (st.seandainya) st.seandainya.fateCards = [];
      window.openApp('sport');
      window.openApp('tetangga'); window.openApp('sport');
      if (st.tetangga && Array.isArray(st.tetangga.neighbors)) st.tetangga.neighbors.forEach((n) => { n.trust = 50; n.lastVisitKey = ''; n.lastAskKey = ''; n.debt = 0; });
      if (!st.rtrw) st.rtrw = { rank: 'Warga Biasa', support: 25, domisiliYears: 0, rtYears: 0, arisanJoined: false, lastBaktiKey: '', lastArisanKey: '', lastMediasiKey: '', conflict: '-', resolvedCount: 0 };
      st.rtrw.support = 25;
      const vs = document.getElementById('view-sport');
      ok('ui-render', !!vs && /Olahraga &amp; Boxing|Olahraga & Boxing/.test(vs.innerHTML) && /Penampilan \(LK\)/.test(vs.innerHTML) && /Gym \/ Fitness/.test(vs.innerHTML) && /Sparring Boxing/.test(vs.innerHTML) && /Turnamen Warga RT/.test(vs.innerHTML));
      const sp = window.ensureSportState();
      // jogging
      window.sportAction('jogging');
      ok('jogging', st.stats.look === 51 && st.stats.health === 84 && st.stats.happy === 72 && st.healthSys.burnout === 27 && sp.stamina === 30, 'look=' + st.stats.look + ' hp=' + st.stats.health + ' burn=' + st.healthSys.burnout + ' sta=' + sp.stamina);
      window.sportAction('jogging');
      ok('jogging-cooldown', st.stats.look === 51 && sp.stamina === 30);
      // gym session
      const b0 = st.balance; window.sportAction('gym');
      ok('gym', st.balance === b0 - 25000 && st.stats.look === 55 && sp.fitness === 28 && sp.strength === 18 && st.stats.health === 86 && st.healthSys.burnout === 25, 'delta=' + (st.balance - b0) + ' look=' + st.stats.look + ' fit=' + sp.fitness + ' str=' + sp.strength);
      // pass gym + sesi gratis
      const b1 = st.balance; window.sportBuyPass('gym');
      ok('pass-gym', st.balance === b1 - 150000 && sp.gymPassKey === '25_1');
      sp.keys.gym = ''; const b2 = st.balance; window.sportAction('gym');
      ok('gym-paket-gratis', st.balance === b2 && sp.fitness === 34 && st.stats.look === 58 && sp.lookGain === 8, 'look=' + st.stats.look + ' gain=' + sp.lookGain + ' fit=' + sp.fitness);
      // boxing pass + class + look cap
      const b3 = st.balance; window.sportBuyPass('boxing');
      ok('pass-boxing', st.balance === b3 - 200000 && sp.boxingPassKey === '25_1');
      sp.keys.boxing = ''; const b4 = st.balance; window.sportAction('boxing');
      ok('boxing-class', st.balance === b4 && sp.boxing.xp === 28 && sp.boxing.level === 1 && sp.stamina === 37 && st.stats.look === 58, 'xp=' + sp.boxing.xp + ' sta=' + sp.stamina + ' look=' + st.stats.look);
      // next month: look room reset, muaythai, renang, body goals & serba bisa
      st.month = 2;
      window.sportAction('muaythai'); window.sportAction('renang');
      sp.fitness = 49; sp.keys.gym = ''; window.sportAction('gym');
      ok('look-room-reset', st.stats.look === 58 + 3 + 3 + 2, 'look=' + st.stats.look + ' gain=' + sp.lookGain);
      ok('fitness-50', sp.fitness >= 50, 'fit=' + sp.fitness);
      const codes = (st.seandainya && st.seandainya.fateCards || []).map((c) => c.code);
      ok('fate-body-goals', codes.includes('sport_body_goals'));
      ok('fate-serba-bisa', codes.includes('sport_serba_bisa'), codes.join(','));
      // boxing match win (forced)
      st.month = 3; sp.stamina = 90; sp.fitness = 70; sp.strength = 70; sp.boxing.level = 5;
      Math.random = () => 0.01;
      window.sportBoxingOpen();
      ok('sparring-open', !!sp.pendingMatch && /Sparring|Lv\./.test(vs.innerHTML), sp.pendingMatch && sp.pendingMatch.oppName);
      const b5 = st.balance; const lk5 = st.stats.look; window.sportBoxingFight();
      ok('sparring-win', sp.boxing.wins === 1 && sp.boxing.losses === 0 && st.balance > b5 && st.stats.look === lk5 + 2 && st.celeb.fame >= 6 && st.celeb.path === 'Atlet Pro', 'wins=' + sp.boxing.wins + ' delta=' + (st.balance - b5) + ' look=' + st.stats.look + ' fame=' + st.celeb.fame + ' path=' + st.celeb.path);
      // forced win again to reach 3 wins -> petarung milestone
      st.age = 26; st.month = 1; sp.stamina = 90; Math.random = () => 0.01;
      window.sportBoxingOpen(); window.sportBoxingFight();
      ok('fate-petarung', sp.boxing.wins === 2 && (st.seandainya.fateCards || []).some((c) => c.code === 'sport_petarung') === false, 'wins=' + sp.boxing.wins + ' (butuh 3)');
      // loss forced
      st.age = 26; st.month = 2; sp.stamina = 70; Math.random = () => 0.99;
      const hp0 = st.stats.health; const burn0 = st.healthSys.burnout;
      window.sportBoxingOpen(); window.sportBoxingFight();
      ok('sparring-loss', sp.boxing.losses === 1 && st.stats.health === Math.max(5, hp0 - 5) && st.healthSys.burnout === burn0 + 3, 'hp=' + st.stats.health + ' burn=' + st.healthSys.burnout);
      // low stamina injury
      st.age = 26; st.month = 3; sp.stamina = 10; sp.keys.match = ''; Math.random = () => 0.5;
      const hp1 = st.stats.health; const w1 = sp.boxing.wins, l1 = sp.boxing.losses;
      window.sportBoxingOpen(); window.sportBoxingFight();
      ok('sparring-cedera', st.stats.health === Math.max(5, hp1 - 8) && sp.boxing.wins === w1 && sp.boxing.losses === l1 && sp.stamina === 10);
      // RT cup win & loss
      st.age = 26; st.month = 4; sp.keys.cup = ''; st.stats.happy = 70;
      const sup0 = st.rtrw.support; const trustSum0 = st.tetangga.neighbors.reduce((s, n) => s + n.trust, 0);
      const b6 = st.balance; Math.random = () => 0.01;
      window.sportCup('futsal');
      const trustSum1 = st.tetangga.neighbors.reduce((s, n) => s + n.trust, 0);
      ok('cup-win', st.rtrw.support === sup0 + 3 && trustSum1 === trustSum0 + 16 && st.balance >= b6 + 250000 && st.stats.happy === 76 && (st.seandainya.fateCards || []).some((c) => c.code === 'sport_juara_rt'), 'support ' + sup0 + '->' + st.rtrw.support + ' trustDelta=' + (trustSum1 - trustSum0) + ' delta=' + (st.balance - b6));
      st.age = 26; st.month = 5; sp.keys.cup = ''; const sup1 = st.rtrw.support; const b7 = st.balance; Math.random = () => 0.99;
      window.sportCup('badminton');
      ok('cup-loss', st.rtrw.support === sup1 + 1 && st.balance === b7 - 50000, 'support=' + st.rtrw.support + ' delta=' + (st.balance - b7));
      Math.random = origRandom;
      window.openApp('sport');
      ok('ui-after', /Riwayat Latihan/.test(document.getElementById('view-sport').innerHTML) && /Boxing/.test(document.getElementById('view-sport').innerHTML));
    } catch (e) { out.push('ERROR ' + (e && (e.stack || e.message || e))); }
    try { Math.random = origRandom; } catch (e) {}
    try {
      if (st && backup) { const clean = JSON.parse(backup); Object.keys(st).forEach((k) => { if (!(k in clean)) delete st[k]; }); Object.assign(st, clean); }
      if (rawSave !== null) localStorage.setItem(SAVE_KEY, rawSave);
      if (typeof window.closeModal === 'function') window.closeModal();
    } catch (e) { out.push('restore-err ' + e); }
    try { localStorage.removeItem(LOCK); } catch (e) {}
    pre.id = 'wniSelfTestOut';
    pre.textContent = 'SELFTEST SPORT\n' + out.join('\n') + '\nSILENT_ERR=' + JSON.stringify(window.__wniSilentErrors || []).slice(0, 300);
  }, 2500);
})();
