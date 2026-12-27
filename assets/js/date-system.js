
(function() {
  const MONTHS_ID = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
  const MONTHS_SHORT = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agt','Sep','Okt','Nov','Des'];

  function daysInMonth(year, month1) {
    return new Date(year, month1, 0).getDate();
  }

  function ensureGameDateState() {
    if (typeof state === 'undefined' || !state) return;
    if (typeof state.startYear !== 'number' || isNaN(state.startYear)) {
      const birthYr = (state.birthDate && /^\d{4}/.test(state.birthDate)) ? Number(state.birthDate.slice(0, 4)) : null;
      state.startYear = (birthYr && birthYr >= 1920) ? Math.max(1990, Math.min(2026, birthYr + (state.startAge || state.age || 0))) : 2026;
    }
    if (typeof state.startAge !== 'number' || isNaN(state.startAge)) state.startAge = state.age || 0;
    if (typeof state.currentYear !== 'number' || isNaN(state.currentYear)) {
      state.currentYear = state.startYear + Math.max(0, (state.age || 0) - state.startAge);
    }
    if (typeof state.month !== 'number' || state.month < 1 || state.month > 12) state.month = 1;
    const maxD = daysInMonth(state.currentYear, state.month);
    if (typeof state.day !== 'number' || state.day < 1) state.day = state.startDay || 1;
    if (state.day > maxD) state.day = maxD;
  }
  window.ensureGameDateState = ensureGameDateState;

  function getGameYear() {
    if (typeof state === 'undefined' || !state) return 2026;
    ensureGameDateState();
    return state.currentYear;
  }
  window.getGameYear = getGameYear;

  function getGameDateParts() {
    ensureGameDateState();
    if (typeof state === 'undefined' || !state) {
      return { day: 1, month: 1, monthName: 'Januari', monthShort: 'Jan', year: 2026 };
    }
    const m = Math.max(1, Math.min(12, state.month || 1));
    const y = state.currentYear || 2026;
    const d = Math.max(1, Math.min(daysInMonth(y, m), state.day || 1));
    return { day: d, month: m, monthName: MONTHS_ID[m - 1], monthShort: MONTHS_SHORT[m - 1], year: y };
  }
  window.getGameDateParts = getGameDateParts;

  function getGameDateStr(shortFmt = false) {
    const p = getGameDateParts();
    return `${p.day} ${shortFmt ? p.monthShort : p.monthName} ${p.year}`;
  }
  window.getGameDateStr = getGameDateStr;

  function initStartDatePicker() {
    const daySel = document.getElementById('inputStartDay');
    const monSel = document.getElementById('inputStartMonth');
    const yrSel = document.getElementById('inputStartYear');
    const ageSel = document.getElementById('inputStartAge');
    const birthInput = document.getElementById('inputBirthDate');
    const preview = document.getElementById('startDatePreview');
    if (!daySel || !monSel || !yrSel) return;

    // Years 1990..2026 (default 2026)
    if (!yrSel.options.length) {
      let yOpts = '';
      for (let y = 2026; y >= 1990; y--) {
        yOpts += `<option value="${y}"${y === 2026 ? ' selected' : ''}>${y}</option>`;
      }
      yrSel.innerHTML = yOpts;
    }

    // Months 1..12 (default 1 = Januari)
    if (!monSel.options.length) {
      monSel.innerHTML = MONTHS_ID.map((mn, i) => `<option value="${i + 1}"${i === 0 ? ' selected' : ''}>${mn}</option>`).join('');
    }

    const syncDaysAndPreview = (syncBirth = true) => {
      const y = Math.max(1990, Math.min(2026, Number(yrSel.value) || 2026));
      const m = Math.max(1, Math.min(12, Number(monSel.value) || 1));
      const maxD = daysInMonth(y, m);
      const prevD = Number(daySel.value) || 1;
      const curD = Math.max(1, Math.min(maxD, prevD));
      let dOpts = '';
      for (let d = 1; d <= maxD; d++) {
        dOpts += `<option value="${d}"${d === curD ? ' selected' : ''}>${d}</option>`;
      }
      daySel.innerHTML = dOpts;

      const startAge = Number(ageSel?.value) || 0;
      const birthYr = Math.max(1920, y - startAge);
      const pad2 = (n) => String(n).padStart(2, '0');
      if (syncBirth && birthInput) {
        birthInput.value = `${birthYr}-${pad2(m)}-${pad2(curD)}`;
      }
      if (preview) {
        preview.textContent = `Mulai: ${curD} ${MONTHS_ID[m - 1]} ${y} • Lahir otomatis: ${curD} ${MONTHS_ID[m - 1]} ${birthYr} (${startAge} thn)`;
      }
    };

    daySel.addEventListener('change', () => syncDaysAndPreview(true));
    monSel.addEventListener('change', () => syncDaysAndPreview(true));
    yrSel.addEventListener('change', () => syncDaysAndPreview(true));
    if (ageSel) ageSel.addEventListener('change', () => syncDaysAndPreview(true));

    syncDaysAndPreview(true);
  }

  // Patch notification center badge stamp to show live in-game Month/Year
  const oldNotifFn = window.openNotifCenterModal;
  if (typeof oldNotifFn === 'function') {
    window.openNotifCenterModal = function(autoMarkRead = true) {
      ensureGameDateState();
      return oldNotifFn.apply(this, arguments);
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initStartDatePicker);
  } else {
    setTimeout(initStartDatePicker, 40);
  }
})();

(function(){
  const _bind = () => {
    const c = document.getElementById('world3dCanvas');
    if (!c || c.__applePoiBound) return;
    c.__applePoiBound = true;
    let dx = 0, dy = 0;
    c.addEventListener('pointerdown', (e) => { dx = e.clientX; dy = e.clientY; }, { passive: true });
    c.addEventListener('click', (e) => {
      if (Math.hypot(e.clientX - dx, e.clientY - dy) > 10) return;
      if (!Array.isArray(__w2d.applePoiHits)) return;
      const r = c.getBoundingClientRect();
      const tx = e.clientX - r.left, ty = e.clientY - r.top;
      for (const hit of __w2d.applePoiHits) {
        if (Math.hypot(tx - hit.x, ty - hit.y) <= hit.r) {
          if (hit.app === 'biz' && typeof openBizSimulator === 'function') { closeWorld3D(); setTimeout(openBizSimulator, 60); return; }
          if (hit.app && typeof openApp === 'function') { closeWorld3D(); setTimeout(() => openApp(hit.app), 60); return; }
        }
      }
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(_bind, 100));
  else setTimeout(_bind, 100);
})();
