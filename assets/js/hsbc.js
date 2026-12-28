(function() {
  const HSBC_LOGO_SVG = `<svg width="28" height="16" viewBox="0 0 60 36" fill="none" xmlns="http://www.w3.org/2000/svg"><polygon points="0,18 15,3 15,33" fill="#db0011"/><polygon points="60,18 45,3 45,33" fill="#db0011"/><polygon points="15,3 45,3 30,18" fill="#db0011"/><polygon points="15,33 45,33 30,18" fill="#db0011"/></svg>`;
  const HSBC_LOGO_WHITE_SVG = `<svg width="28" height="16" viewBox="0 0 60 36" fill="none" xmlns="http://www.w3.org/2000/svg"><polygon points="0,18 15,3 15,33" fill="#ffffff"/><polygon points="60,18 45,3 45,33" fill="#ffffff"/><polygon points="15,3 45,3 30,18" fill="#ffffff"/><polygon points="15,33 45,33 30,18" fill="#ffffff"/></svg>`;

  const CUR_SYM_MAP = {
    IDR:'Rp', USD:'$', EUR:'€', GBP:'£', AUD:'A$', CAD:'C$', NZD:'NZ$',
    SGD:'S$', JPY:'¥', CHF:'CHF ', KRW:'₩', NOK:'kr ', SEK:'kr ', DKK:'kr ',
    AED:'AED ', SAR:'SAR ', MYR:'RM', QAR:'QAR ', THB:'฿', VND:'₫', TWD:'NT$', HKD:'HK$', TRY:'₺'
  };

  const GLOBAL_WALLET_FX = {
    GBP: 20500, USD: 16200, EUR: 17200, AUD: 10500, SGD: 12000, JPY: 106, CHF: 18500, CAD: 11600, MYR: 3650, NOK: 1450, SEK: 1520, DKK: 2300
  };

  window.__hsbcRt = window.__hsbcRt || { tab: 'home', range: '6M', showCardNo: false };

  function ensureHsbcState() {
    if (!state) return null;
    if (!state.hsbc || typeof state.hsbc !== 'object') {
      state.hsbc = {
        opened: false,
        accountNo: '40-' + Math.floor(10 + Math.random() * 89) + '-' + Math.floor(10 + Math.random() * 89) + ' • ' + Math.floor(10000000 + Math.random() * 89999999),
        cardLast4: String(Math.floor(1000 + Math.random() * 8999)),
        cardFrozen: false,
        wallets: { GBP: 0, USD: 0, EUR: 0, AUD: 0, SGD: 0, JPY: 0 },
        tx: []
      };
    }
    if (!state.hsbc.wallets) state.hsbc.wallets = { GBP: 0, USD: 0, EUR: 0, AUD: 0, SGD: 0, JPY: 0 };
    if (!Array.isArray(state.hsbc.tx)) state.hsbc.tx = [];
    return state.hsbc;
  }

  function getActiveHsbcCountry() {
    if (state && state.diaspora && state.diaspora.active && state.diaspora.countryId) {
      const c = (typeof window.getMigCountry === 'function') ? window.getMigCountry(state.diaspora.countryId) : null;
      if (c) return c;
    }
    const usdFx = (state && state.macro && Number(state.macro.usdIdr) > 5000) ? Number(state.macro.usdIdr) : 16200;
    return { id: 'id_global', code: 'ID', name: 'Indonesia (Global USD)', city: 'Jakarta', cur: 'USD', fx: usdFx, isPreview: false };
  }

  function fmtCur(amount, cur) {
    const n = Number(amount) || 0;
    const sym = CUR_SYM_MAP[cur] || (cur + ' ');
    const abs = Math.abs(n);
    const dec = (cur === 'JPY' || cur === 'KRW' || cur === 'VND' || cur === 'IDR') ? 0 : 2;
    const body = abs.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
    return `${n < 0 ? '-' : ''}${sym}${body}`;
  }

  function getMergedTx(c) {
    const hs = ensureHsbcState();
    const list = [];
    (hs.tx || []).forEach((t) => list.push(t));
    (state.mutasi || []).slice(0, 12).forEach((m, i) => {
      const amtIdr = Number(m.amount) || 0;
      const isIn = (m.type === 'in' || m.type === 'credit');
      list.push({
        id: 'mt_' + i,
        title: (m.label || m.desc || 'Transaksi').slice(0, 28),
        sub: isIn ? 'Money In' : 'Spending',
        amountLocal: amtIdr / (c.fx || 16200),
        cur: c.cur,
        isIn,
        date: m.date || (`Usia ${state.age || 0}`),
        color: isIn ? '#059669' : (i % 3 === 0 ? '#db0011' : (i % 3 === 1 ? '#f59e0b' : '#0f172a'))
      });
    });
    return list.slice(0, 18);
  }

  function getFirstName() {
    const raw = (state && state.name) ? String(state.name).trim() : 'WNI';
    return raw.split(/\s+/)[0] || 'WNI';
  }

  function getContacts() {
    const rel = [];
    if (state) {
      const ro = state.relations || {};
      (ro.partners || []).forEach(p => { if (p && p.name) rel.push({ name: p.name, role: 'Pasangan' }); });
      (ro.family || []).forEach(f => { if (f && (f.name || f.role)) rel.push({ name: f.name || f.role, role: f.role || 'Keluarga' }); });
      (ro.friends || []).forEach(f => { if (f && f.name) rel.push({ name: f.name, role: 'Teman' }); });
      if (state.spouse && state.spouse.name && !rel.some(r => r.name === state.spouse.name)) rel.unshift({ name: state.spouse.name, role: 'Pasangan' });
      if (Array.isArray(state.familyMembers)) state.familyMembers.forEach(f => { if (f && f.name && !rel.some(r => r.name === f.name)) rel.push({ name: f.name, role: f.role || 'Keluarga' }); });
    }
    const mapped = rel.slice(0, 6).map((r, i) => ({
      name: (r.name || 'Kontak').split(' ')[0],
      full: r.name || 'Kontak',
      role: r.role || r.rel || 'Keluarga',
      bg: ['#fde68a', '#bfdbfe', '#fecaca', '#bbf7d0', '#e9d5ff', '#fed7aa'][i % 6]
    }));
    if (!mapped.length) {
      return [
        { name: 'Ibu', full: 'Ibu (Indonesia)', role: 'Orang Tua', bg: '#fecaca' },
        { name: 'Ayah', full: 'Ayah (Indonesia)', role: 'Orang Tua', bg: '#bfdbfe' },
        { name: 'Adik', full: 'Adik (Indonesia)', role: 'Keluarga', bg: '#bbf7d0' },
        { name: 'Rekan', full: 'Rekan Kerja', role: 'Teman', bg: '#fde68a' }
      ];
    }
    return mapped;
  }

  function buildBottomNav(activeTab) {
    const items = [
      { id: 'home',      label: 'Home',      ico: `<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1z"/>` },
      { id: 'transfer',  label: 'Transfer',  ico: `<path d="M17 3l4 4-4 4"/><path d="M3 7h18"/><path d="M7 21l-4-4 4-4"/><path d="M21 17H3"/>` },
      { id: 'analytics', label: 'Analytics', ico: `<path d="M4 19V5"/><path d="M4 19h16"/><path d="M8 15l3-4 3 2 4-5"/>` },
      { id: 'services',  label: 'Services',  ico: `<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 12l10 5 10-5"/><path d="M2 17l10 5 10-5"/>` }
    ];
    return `
      <div class="shrink-0 bg-white border-t border-slate-200 px-2 pt-1.5 pb-2 grid grid-cols-4 gap-1">
        ${items.map((it) => {
          const on = activeTab === it.id;
          return `<button type="button" onclick="window.hsbcSetTab('${it.id}')" class="flex flex-col items-center gap-0.5 cursor-pointer py-1">
            <span class="w-9 h-7 rounded-xl flex items-center justify-center transition ${on ? 'bg-[#db0011] text-white shadow-sm' : 'text-slate-500'}">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${it.ico}</svg>
            </span>
            <span class="text-[9.5px] font-bold ${on ? 'text-[#db0011]' : 'text-slate-500'}">${it.label}</span>
          </button>`;
        }).join('')}
      </div>
    `;
  }

  window.hsbcSetTab = (t) => { window.__hsbcRt.tab = t; window.renderHsbcApp(); };
  window.hsbcSetRange = (r) => { window.__hsbcRt.range = r; window.renderHsbcApp(); };
  window.hsbcToggleFreeze = () => {
    const hs = ensureHsbcState();
    hs.cardFrozen = !hs.cardFrozen;
    saveState();
    showToast(hs.cardFrozen ? 'HSBC Card dibekukan (Frozen).' : 'HSBC Card aktif kembali!');
    window.renderHsbcApp();
  };
  window.hsbcToggleCardNo = () => { window.__hsbcRt.showCardNo = !window.__hsbcRt.showCardNo; window.renderHsbcApp(); };

  window.hsbcShowDetailsModal = () => {
    const c = getActiveHsbcCountry();
    const hs = ensureHsbcState();
    const ibanPrefix = (c.code || 'GB').toUpperCase();
    openModal('HSBC Account Details', `
      <div class="space-y-2.5 text-xs">
        <div class="flex items-center gap-2 pb-2 border-b border-slate-200">${HSBC_LOGO_SVG}<strong class="text-sm tracking-tight">HSBC ${c.name}</strong></div>
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 font-mono-id text-[10.5px]">
          <div class="flex justify-between"><span class="text-slate-500">Account Name</span><strong>${(state && state.name) || 'WNI'}</strong></div>
          <div class="flex justify-between"><span class="text-slate-500">Sort Code / Acc</span><strong>${hs.accountNo}</strong></div>
          <div class="flex justify-between"><span class="text-slate-500">IBAN</span><strong>${ibanPrefix}29 HSBC 4012 3456 7890</strong></div>
          <div class="flex justify-between"><span class="text-slate-500">SWIFT / BIC</span><strong>HBUK${ibanPrefix}4BXXX</strong></div>
          <div class="flex justify-between"><span class="text-slate-500">Primary Currency</span><strong>${c.cur}</strong></div>
          <div class="flex justify-between"><span class="text-slate-500">Tier</span><strong class="text-[#db0011]">HSBC Premier Global</strong></div>
        </div>
        <div class="text-[10px] text-slate-500">Saldo terintegrasi otomatis dengan rekening utama dan Diaspora (${c.city}, ${c.name}).</div>
      </div>
    `);
  };

  window.hsbcOpenTransferModal = (kind, targetName) => {
    const c = getActiveHsbcCountry();
    const isCheque = kind === 'cheque';
    const isIntl = kind === 'intl';
    const isCard = kind === 'card';
    const isBank = kind === 'bank';
    const riName = (typeof state !== 'undefined' && state && state.name) ? state.name : 'WNI';
    const riAcc = '8840' + String(100000 + Math.abs(((riName.length * 7919) % 899999)));
    const titleMap = {
      bank: 'Bank Recipient Transfer',
      card: 'Card Recipient Transfer',
      intl: 'Global Transfer ke myBCA (IDR)',
      cheque: 'Deposit a Cheque',
      quick: `Quick Send to ${targetName || 'Contact'}`
    };

    openModal(titleMap[kind] || 'HSBC Transfer', `
      <div class="space-y-2.5 text-xs">
        <div class="flex items-center gap-2 pb-1.5 border-b border-slate-200">${HSBC_LOGO_SVG}<span class="font-bold text-slate-700 text-[10.5px]">Kurs Aktif: 1 ${c.cur} = ${formatRp(c.fx)}</span></div>

        ${isIntl ? `
          <div class="p-2.5 rounded-xl bg-sky-50 border border-sky-200 text-[10px] text-sky-950 space-y-0.5">
            <div class="font-extrabold">Transfer Resmi ke Rekening Indonesia (myBCA)</div>
            <div>Penerima: <strong>${riName}</strong> &bull; No. Rek: <span class="font-mono-id font-bold">${riAcc}</span></div>
          </div>
          <div class="space-y-1">
            <label class="text-[10px] font-bold text-slate-500">Metode Pengiriman</label>
            <select id="hsbcTxMethod" class="w-full p-2 rounded-xl border border-slate-300 bg-white text-[11px] font-bold">
              <option value="global">HSBC Global Transfer (Instan • Gratis Rp0)</option>
              <option value="swift">SWIFT / Telegraphic Transfer (1–2 hr • Fee Rp25.000)</option>
            </select>
          </div>
          <div class="space-y-1">
            <label class="text-[10px] font-bold text-slate-500">Nomor Rekening myBCA Tujuan</label>
            <input id="hsbcTxAcc" value="${riAcc}" class="w-full p-2 rounded-xl border border-slate-300 font-mono-id text-xs font-bold" />
          </div>
        ` : isBank ? `
          <div class="space-y-1">
            <label class="text-[10px] font-bold text-slate-500">Bank Tujuan</label>
            <select id="hsbcTxBank" class="w-full p-2 rounded-xl border border-slate-300 bg-white text-[11px] font-bold">
              <option value="myBCA">myBCA (Indonesia • BI-FAST)</option>
              <option value="HSBC">HSBC (Same-Bank Instant)</option>
              <option value="Mandiri">Bank Mandiri</option>
              <option value="BNI">Bank BNI</option>
              <option value="BRI">Bank BRI</option>
              <option value="Local">Local Overseas Bank (ACH/FPS/SEPA)</option>
            </select>
          </div>
          <div class="grid grid-cols-2 gap-1.5">
            <input id="hsbcTxAcc" placeholder="No. Rekening / IBAN" value="${riAcc}" class="p-2 rounded-xl border border-slate-300 font-mono-id text-[11px]" />
            <input id="hsbcTxRecipient" placeholder="Nama Penerima" value="${riName}" class="p-2 rounded-xl border border-slate-300 text-[11px]" />
          </div>
        ` : isCard ? `
          <div class="space-y-1">
            <label class="text-[10px] font-bold text-slate-500">16-Digit Nomor Kartu (Visa / Mastercard)</label>
            <input id="hsbcTxAcc" maxlength="19" placeholder="4539 1234 5678 9010" value="4539 1234 5678 9010" class="w-full p-2 rounded-xl border border-slate-300 font-mono-id text-xs font-bold" />
          </div>
          <input id="hsbcTxRecipient" placeholder="Nama Pemegang Kartu" value="${riName}" class="w-full p-2 rounded-xl border border-slate-300 text-xs" />
        ` : isCheque ? `
          <div class="grid grid-cols-2 gap-1.5">
            <input id="hsbcTxAcc" placeholder="No. Cek" value="CHQ-${Math.floor(100000+Math.random()*899999)}" class="p-2 rounded-xl border border-slate-300 font-mono-id text-[11px]" />
            <input id="hsbcTxBank" placeholder="Bank Penerbit" value="HSBC Bank plc" class="p-2 rounded-xl border border-slate-300 text-[11px]" />
          </div>
        ` : `
          <div class="p-2 rounded-xl bg-slate-50 border border-slate-200 text-[10.5px]">Penerima: <strong>${targetName || 'Contact'}</strong> (${c.cur})</div>
        `}

        <div class="space-y-1">
          <label class="text-[10px] font-bold text-slate-500">Nominal (${c.cur})</label>
          <input id="hsbcTxAmt" type="number" min="1" value="${isIntl ? 100 : 50}" class="w-full p-2.5 rounded-xl border border-slate-300 font-mono-id font-bold text-sm" />
        </div>
        ${!isCheque ? `
          <div class="grid grid-cols-2 gap-1.5">
            <input id="hsbcTxNote" placeholder="Referensi / Catatan" class="p-2 rounded-xl border border-slate-300 text-[11px]" />
            <input id="hsbcTxPin" type="password" maxlength="6" value="123456" placeholder="PIN 6-digit" class="p-2 rounded-xl border border-slate-300 font-mono-id text-[11px] text-center" />
          </div>
        ` : ''}
        <button type="button" onclick="window.hsbcExecTx('${kind}','${(targetName || '').replace(/'/g, '')}')" class="w-full py-2.5 rounded-xl bg-[#db0011] text-white font-extrabold text-xs cursor-pointer">${isCheque ? 'Deposit Cheque Now' : 'Verify & Confirm Transfer'}</button>
      </div>
    `);
  };

  window.hsbcExecTx = (kind, targetName) => {
    const c = getActiveHsbcCountry();
    const hs = ensureHsbcState();
    const amt = Math.max(0, Number(document.getElementById('hsbcTxAmt')?.value) || 0);
    if (amt <= 0) return showToast('Nominal harus lebih dari 0.');
    const idrEq = Math.round(amt * (c.fx || 16200));
    const note = (document.getElementById('hsbcTxNote')?.value || '').trim();
    const accNo = (document.getElementById('hsbcTxAcc')?.value || '').trim() || '-';
    const bankName = (document.getElementById('hsbcTxBank')?.value || (kind === 'intl' ? 'myBCA' : 'HSBC')).trim();
    const recName = (document.getElementById('hsbcTxRecipient')?.value || targetName || state.name || 'Penerima').trim();
    const method = document.getElementById('hsbcTxMethod')?.value || 'global';
    const pin = (document.getElementById('hsbcTxPin')?.value || '').trim();
    if (kind !== 'cheque' && pin.length < 4) return showToast('Masukkan PIN / Secure Key minimal 4-6 digit.');
    const feeIdr = (kind === 'intl' && method === 'swift') ? 25000 : 0;
    const totalDebit = idrEq + feeIdr;
    const refNo = `HSBC-${c.code}-${Math.floor(100000 + Math.random() * 899999)}`;
    const gDate = (typeof window.getGameDateStr === 'function') ? window.getGameDateStr(true) : (`Usia ${state.age || 0}`);

    if (kind === 'cheque') {
      state.balance = (Number(state.balance) || 0) + idrEq;
      hs.tx.unshift({ id: refNo, title: `Cheque Deposit (${bankName})`, sub: `No. ${accNo} • Cleared`, amountLocal: amt, cur: c.cur, isIn: true, date: gDate, color: '#059669' });
      if (typeof addMutasi === 'function') addMutasi(`HSBC Cheque Deposit (${fmtCur(amt, c.cur)})`, idrEq, 'in');
      saveState(); window.renderHsbcApp();
      return openModal('Bukti Setoran Cek HSBC', `<div class="space-y-2 text-xs font-mono-id"><div class="text-emerald-700 font-extrabold text-sm">BERHASIL CAIR</div><div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1 text-[10.5px]"><div class="flex justify-between"><span>Ref</span><strong>${refNo}</strong></div><div class="flex justify-between"><span>Tanggal</span><strong>${gDate}</strong></div><div class="flex justify-between"><span>Nominal</span><strong>+${fmtCur(amt, c.cur)}</strong></div><div class="flex justify-between"><span>Setara IDR</span><strong>${formatRp(idrEq)}</strong></div></div></div>`);
    }

    if ((Number(state.balance) || 0) < totalDebit) return showToast(`Saldo HSBC kurang (butuh ${fmtCur(amt, c.cur)}${feeIdr ? ' + fee Rp25.000' : ''})!`);

    // Authentic Transfer Accounting:
    // If transferring to own myBCA/RI account (Global Transfer), balance stays synced while fee (if SWIFT) is deducted & BOTH HSBC + myBCA mutasi record it!
    const isSelfRi = (kind === 'intl' || (kind === 'bank' && bankName === 'myBCA'));
    if (isSelfRi) {
      state.balance -= feeIdr;
      const mLabel = kind === 'intl'
        ? (method === 'swift' ? `SWIFT ${fmtCur(amt, c.cur)} → myBCA` : `HSBC Global Transfer ${fmtCur(amt, c.cur)} → myBCA`)
        : `HSBC → myBCA (${fmtCur(amt, c.cur)})`;
      hs.tx.unshift({ id: refNo, title: mLabel, sub: `${recName} • ${accNo}${feeIdr ? ' • Fee Rp25rb' : ' • Free'}`, amountLocal: amt, cur: c.cur, isIn: false, date: gDate, color: '#db0011' });
      if (typeof addMutasi === 'function') addMutasi(`Masuk dari HSBC (${fmtCur(amt, c.cur)}) ke myBCA`, idrEq, 'in');
      addLog('HSBC → myBCA', `${mLabel} (${refNo}) tiba instan sebesar ${formatRp(idrEq)}${feeIdr ? ' (fee Rp25.000)' : ' (gratis)'}.`);
    } else {
      state.balance -= totalDebit;
      const label = targetName ? `Sent to ${targetName}` : (kind === 'card' ? `Card Transfer (${accNo.slice(-4)})` : `Transfer to ${bankName}`);
      hs.tx.unshift({ id: refNo, title: label, sub: note || `${recName} • ${accNo}`, amountLocal: amt, cur: c.cur, isIn: false, date: gDate, color: '#0f172a' });
      if (typeof addMutasi === 'function') addMutasi(`HSBC ${label}`, totalDebit, 'debit');
      addLog('HSBC', `${label} (${refNo}): ${fmtCur(amt, c.cur)} (≈ ${formatRp(idrEq)}).`);
    }

    saveState();
    window.renderHsbcApp();
    openModal('Resi Transfer HSBC', `
      <div class="space-y-2.5 text-xs">
        <div class="flex items-center justify-between pb-1.5 border-b border-slate-200">${HSBC_LOGO_SVG}<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px]">BERHASIL</span></div>
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 font-mono-id text-[10.5px]">
          <div class="flex justify-between"><span class="text-slate-500">No. Referensi</span><strong>${refNo}</strong></div>
          <div class="flex justify-between"><span class="text-slate-500">Tanggal</span><strong>${gDate}</strong></div>
          <div class="flex justify-between"><span class="text-slate-500">Metode</span><strong>${isSelfRi ? (method==='swift'?'SWIFT TT':'HSBC Global (Instan)') : (kind==='card'?'Visa/MC Direct':'Bank Transfer')}</strong></div>
          <div class="flex justify-between"><span class="text-slate-500">Tujuan</span><strong>${bankName} • ${accNo}</strong></div>
          <div class="flex justify-between"><span class="text-slate-500">Penerima</span><strong>${recName}</strong></div>
          <div class="flex justify-between"><span class="text-slate-500">Nominal Asli</span><strong>${fmtCur(amt, c.cur)}</strong></div>
          <div class="flex justify-between"><span class="text-slate-500">Setara IDR</span><strong>${formatRp(idrEq)}</strong></div>
          <div class="flex justify-between"><span class="text-slate-500">Biaya Transfer</span><strong>${feeIdr ? formatRp(feeIdr) : 'Rp0 (Gratis)'}</strong></div>
        </div>
        <button type="button" onclick="closeModal()" class="w-full py-2 rounded-xl bg-[#0f172a] text-white font-bold cursor-pointer">Selesai</button>
      </div>
    `);
  };

  window.hsbcConvertWallet = (targetCur) => {
    const hs = ensureHsbcState();
    const fx = GLOBAL_WALLET_FX[targetCur] || 16200;
    const addLocal = targetCur === 'JPY' ? 10000 : 100;
    const idrCost = Math.round(addLocal * fx);
    if ((Number(state.balance) || 0) < idrCost) return showToast(`Saldo kurang untuk konversi ${fmtCur(addLocal, targetCur)} (butuh ${formatRp(idrCost)})!`);
    state.balance -= idrCost;
    hs.wallets[targetCur] = (Number(hs.wallets[targetCur]) || 0) + addLocal;
    const gDate = (typeof window.getGameDateStr === 'function') ? window.getGameDateStr(true) : (`Usia ${state.age || 0}`);
    hs.tx.unshift({ id: 'hx_' + Date.now(), title: `FX Global Money (${targetCur})`, sub: 'Fee-free conversion', amountLocal: addLocal, cur: targetCur, isIn: false, date: gDate, color: '#db0011' });
    if (typeof addMutasi === 'function') addMutasi(`HSBC FX Convert → ${fmtCur(addLocal, targetCur)}`, idrCost, 'debit');
    saveState();
    showToast(`Terkonversi +${fmtCur(addLocal, targetCur)} ke Global Money Wallet!`);
    window.renderHsbcApp();
  };

  window.hsbcShowStatement = () => {
    const c = getActiveHsbcCountry();
    const txs = getMergedTx(c).slice(0, 8);
    const gDate = (typeof window.getGameDateStr === 'function') ? window.getGameDateStr(false) : (`Usia ${state.age || 0}`);
    openModal('HSBC e-Statement', `
      <div class="space-y-2.5 text-xs">
        <div class="flex justify-between items-center pb-2 border-b border-slate-200">${HSBC_LOGO_SVG}<span class="font-mono-id text-[10px] text-slate-500">${gDate}</span></div>
        <div class="space-y-1.5 max-h-60 overflow-y-auto">
          ${txs.length ? txs.map((t) => `<div class="flex justify-between p-2 rounded-lg bg-slate-50 border border-slate-200 text-[10px]"><div><div class="font-bold">${t.title}</div><div class="text-slate-500">${t.date}</div></div><strong class="${t.isIn ? 'text-emerald-700' : 'text-slate-900'}">${t.isIn ? '+' : '-'}${fmtCur(t.amountLocal, t.cur)}</strong></div>`).join('') : '<div class="text-slate-500 text-center py-4">Belum ada mutasi.</div>'}
        </div>
      </div>
    `);
  };

  window.renderHsbcApp = function() {
    const el = document.getElementById('view-hsbc');
    if (!el) return;
    el.classList.remove('hidden');
    if (typeof state === 'undefined' || !state) return;
    const hs = ensureHsbcState();
    const c = getActiveHsbcCountry();
    const tab = window.__hsbcRt.tab || 'home';
    const localBal = (Number(state.balance) || 0) / (c.fx || 20500);
    const contacts = getContacts();
    const txs = getMergedTx(c);

    // Non-diaspora friendly notice banner (still lets player explore HSBC Global Money!)
    const abroadBanner = c.isPreview ? `
      <div class="mx-3.5 mt-3 p-2.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 text-[10px] flex items-center justify-between gap-2">
        <span><strong>Mode Preview RI:</strong> Kamu masih di Indonesia. Pindah/kuliah LN untuk mengaktifkan kurs &amp; akun negara tujuan.</span>
        <button type="button" onclick="openApp('diaspora')" class="shrink-0 px-2 py-1 rounded-lg bg-[#db0011] text-white font-bold cursor-pointer">Diaspora</button>
      </div>` : '';

    let content = '';

    if (tab === 'home') {
      content = `
        <div class="shrink-0 bg-[#db0011] text-white px-4 pt-3 pb-6 rounded-b-[26px] shadow-md">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2.5 min-w-0">
              <div class="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-sm shrink-0">${HSBC_LOGO_SVG}</div>
              <div class="min-w-0">
                <div class="text-[10px] text-white/80 leading-none">Good morning,</div>
                <div class="font-extrabold text-sm leading-tight truncate">${getFirstName()}</div>
              </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button type="button" onclick="openNotifCenterModal()" class="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></button>
              <button type="button" onclick="openApp('home')" class="px-2.5 py-1 rounded-full bg-white/20 hover:bg-white/30 text-[10px] font-bold cursor-pointer">Tutup</button>
            </div>
          </div>
          <div class="text-center mt-5 space-y-1">
            <div class="text-[11px] font-medium text-white/85">Account Balance &bull; ${c.cur} (${c.name})</div>
            <div class="font-display font-extrabold text-[30px] tracking-tight leading-none">${fmtCur(localBal, c.cur)}</div>
            <div class="text-[10px] font-mono-id text-white/80">≈ ${formatRp(state.balance)}</div>
            <button type="button" onclick="window.hsbcShowDetailsModal()" class="mt-1 inline-block text-[10.5px] font-bold underline underline-offset-2 text-white/95 hover:text-white cursor-pointer">View details</button>
          </div>
        </div>
        <div class="flex-1 overflow-y-auto custom-scroll pb-4">
          ${abroadBanner}
          <div class="px-3.5 pt-4">
            <div class="flex items-center justify-between mb-2">
              <span class="font-extrabold text-[13px] text-slate-900">Quick Send</span>
              <button type="button" onclick="window.hsbcSetTab('transfer')" class="text-[11px] font-bold text-[#db0011] cursor-pointer">See all</button>
            </div>
            <div class="flex items-center gap-3 overflow-x-auto no-scrollbar pb-1">
              <button type="button" onclick="window.hsbcOpenTransferModal('bank','')" class="flex flex-col items-center gap-1 shrink-0 cursor-pointer">
                <span class="w-12 h-12 rounded-full bg-rose-50 border border-rose-200 text-[#db0011] flex items-center justify-center text-xl font-bold">+</span>
                <span class="text-[10px] font-semibold text-slate-600">New</span>
              </button>
              ${contacts.map((ct) => `
                <button type="button" onclick="window.hsbcOpenTransferModal('quick','${ct.full.replace(/'/g, '')}')" class="flex flex-col items-center gap-1 shrink-0 cursor-pointer">
                  <span class="w-12 h-12 rounded-full flex items-center justify-center font-extrabold text-sm text-slate-800 border border-white shadow-sm" style="background:${ct.bg}">${ct.name[0]}</span>
                  <span class="text-[10px] font-semibold text-slate-700 max-w-[52px] truncate">${ct.name}</span>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="px-3.5 pt-4">
            <div class="flex items-center justify-between mb-2">
              <span class="font-extrabold text-[13px] text-slate-900">Recent Transactions</span>
              <button type="button" onclick="window.hsbcShowStatement()" class="text-[11px] font-bold text-[#db0011] cursor-pointer">See all</button>
            </div>
            <div class="space-y-2">
              ${txs.length ? txs.slice(0, 7).map((t) => `
                <div class="bg-white rounded-2xl px-3 py-2.5 border border-slate-200/80 shadow-[0_1px_6px_rgba(15,23,42,0.03)] flex items-center justify-between gap-2.5">
                  <div class="flex items-center gap-2.5 min-w-0">
                    <span class="w-9 h-9 rounded-xl text-white font-black text-xs flex items-center justify-center shrink-0" style="background:${t.color}">${(t.title || 'T')[0].toUpperCase()}</span>
                    <div class="min-w-0">
                      <div class="font-bold text-[12px] text-slate-900 truncate">${t.title}</div>
                      <div class="text-[10px] text-slate-500 truncate">${t.sub}</div>
                    </div>
                  </div>
                  <div class="text-right shrink-0">
                    <div class="font-mono-id font-extrabold text-[12px] ${t.isIn ? 'text-emerald-600' : 'text-slate-900'}">${t.isIn ? '+' : '-'}${fmtCur(t.amountLocal, t.cur)}</div>
                    <div class="text-[9.5px] text-slate-400">${t.date}</div>
                  </div>
                </div>
              `).join('') : `<div class="bg-white rounded-2xl p-4 text-center text-xs text-slate-500 border border-slate-200">Belum ada transaksi HSBC.</div>`}
            </div>
          </div>
        </div>
      `;
    } else if (tab === 'transfer') {
      content = `
        <div class="shrink-0 bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
          <div class="flex items-center gap-2">${HSBC_LOGO_SVG}<span class="font-extrabold text-[15px] text-slate-900">Transfer</span></div>
          <button type="button" onclick="openApp('home')" class="px-2.5 py-1 rounded-full bg-slate-100 text-[10px] font-bold text-slate-700 cursor-pointer">Tutup</button>
        </div>
        <div class="flex-1 overflow-y-auto custom-scroll p-3.5 space-y-4">
          <div>
            <div class="font-extrabold text-[12px] text-slate-900 mb-2">Quick transfer</div>
            <div class="flex items-center gap-3 overflow-x-auto no-scrollbar pb-1">
              ${contacts.map((ct) => `
                <button type="button" onclick="window.hsbcOpenTransferModal('quick','${ct.full.replace(/'/g, '')}')" class="flex flex-col items-center gap-1 shrink-0 cursor-pointer">
                  <span class="w-12 h-12 rounded-full flex items-center justify-center font-extrabold text-sm text-slate-800 border border-slate-200" style="background:${ct.bg}">${ct.name[0]}</span>
                  <span class="text-[10px] font-semibold text-slate-700 max-w-[52px] truncate">${ct.name}</span>
                </button>
              `).join('')}
            </div>
          </div>
          <div class="space-y-2">
            <div class="font-extrabold text-[12px] text-slate-900">Send to</div>
            ${[
              ['bank', 'Bank recipient', 'Transfer money to any local bank account'],
              ['card', 'Card recipient', 'Transfer money to any card account'],
              ['intl', 'Transfer ke myBCA (Indonesia / IDR)', 'HSBC Global Transfer instan (Gratis) & SWIFT'],
              ['cheque', 'Deposit a cheque', 'Cairkan cek ke saldo HSBC ' + c.cur]
            ].map(([id, t, sub]) => `
              <button type="button" onclick="window.hsbcOpenTransferModal('${id}','')" class="w-full bg-white rounded-2xl p-3 border border-slate-200/80 flex items-center justify-between gap-3 text-left cursor-pointer hover:border-[#db0011]/40">
                <div class="flex items-center gap-3 min-w-0">
                  <span class="w-9 h-9 rounded-xl bg-rose-50 text-[#db0011] flex items-center justify-center shrink-0 font-black text-xs">${id==='intl'?'FX':id==='cheque'?'CQ':id==='card'?'CR':'BK'}</span>
                  <div class="min-w-0"><div class="font-bold text-[12px] text-slate-900 truncate">${t}</div><div class="text-[10px] text-slate-500 truncate">${sub}</div></div>
                </div>
                <span class="text-slate-400 font-bold text-sm">&rsaquo;</span>
              </button>
            `).join('')}
          </div>
        </div>
      `;
    } else if (tab === 'analytics') {
      const range = window.__hsbcRt.range || '6M';
      const totalIn = txs.filter((t) => t.isIn).reduce((a, b) => a + b.amountLocal, 0);
      const totalOut = txs.filter((t) => !t.isIn).reduce((a, b) => a + b.amountLocal, 0);
      const bars = [
        ['Jan', 42], ['Feb', 30], ['Mar', 55], ['Apr', 72], ['May', 90], ['Jun', 48]
      ];
      content = `
        <div class="shrink-0 bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
          <div class="flex items-center gap-2">${HSBC_LOGO_SVG}<span class="font-extrabold text-[15px] text-slate-900">Analytics</span></div>
          <button type="button" onclick="openApp('home')" class="px-2.5 py-1 rounded-full bg-slate-100 text-[10px] font-bold text-slate-700 cursor-pointer">Tutup</button>
        </div>
        <div class="flex-1 overflow-y-auto custom-scroll p-3.5 space-y-3">
          <div class="flex items-center justify-between gap-1 bg-white p-1 rounded-full border border-slate-200">
            ${['1W', '1M', '3M', '6M', 'All'].map((r) => `
              <button type="button" onclick="window.hsbcSetRange('${r}')" class="flex-1 py-1.5 rounded-full text-[10.5px] font-extrabold cursor-pointer ${range===r?'bg-[#db0011] text-white':'text-slate-600'}">${r}</button>
            `).join('')}
          </div>
          <div class="bg-white rounded-2xl p-4 border border-slate-200 space-y-3">
            <div>
              <div class="text-[10.5px] text-slate-500">Total spend &bull; ${range}</div>
              <div class="font-display font-extrabold text-2xl text-slate-900">${fmtCur(totalOut || 250, c.cur)}</div>
            </div>
            <div class="h-32 flex items-end justify-between gap-2.5 pt-2">
              ${bars.map(([m, h], idx) => `
                <div class="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                  <div class="w-full rounded-t-lg transition-all ${idx===3?'bg-[#db0011]':'bg-slate-200'}" style="height:${h}%"></div>
                  <span class="text-[9.5px] font-semibold ${idx===3?'text-[#db0011]':'text-slate-400'}">${m}</span>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="grid grid-cols-2 gap-2.5">
            <div class="bg-white rounded-2xl p-3 border border-slate-200">
              <div class="text-[10px] text-slate-500 font-semibold">Money in</div>
              <div class="font-mono-id font-extrabold text-sm text-emerald-600 mt-0.5">${fmtCur(totalIn, c.cur)}</div>
            </div>
            <div class="bg-white rounded-2xl p-3 border border-slate-200">
              <div class="text-[10px] text-slate-500 font-semibold">Money out</div>
              <div class="font-mono-id font-extrabold text-sm text-[#db0011] mt-0.5">${fmtCur(totalOut, c.cur)}</div>
            </div>
          </div>
        </div>
      `;
    } else {
      const cardNo = window.__hsbcRt.showCardNo ? `4539  8102  4419  ${hs.cardLast4}` : `••••  ••••  ••••  ${hs.cardLast4}`;
      content = `
        <div class="shrink-0 bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
          <div class="flex items-center gap-2">${HSBC_LOGO_SVG}<span class="font-extrabold text-[15px] text-slate-900">Services</span></div>
          <button type="button" onclick="openApp('home')" class="px-2.5 py-1 rounded-full bg-slate-100 text-[10px] font-bold text-slate-700 cursor-pointer">Tutup</button>
        </div>
        <div class="flex-1 overflow-y-auto custom-scroll p-3.5 space-y-3">
          <div class="rounded-2xl p-4 text-white shadow-md space-y-3" style="background:${hs.cardFrozen?'linear-gradient(135deg,#475569,#1e293b)':'linear-gradient(135deg,#111827 0%,#7f1d1d 55%,#db0011 100%)'}">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-1.5">${HSBC_LOGO_WHITE_SVG}<span class="text-[10px] font-extrabold tracking-widest uppercase">Global Money Debit</span></div>
              <span class="px-2 py-0.5 rounded-full text-[8.5px] font-extrabold ${hs.cardFrozen?'bg-sky-200 text-slate-900':'bg-white/20 text-white'}">${hs.cardFrozen?'FROZEN':'ACTIVE'}</span>
            </div>
            <div class="font-mono-id font-bold text-base tracking-widest">${cardNo}</div>
            <div class="flex items-center justify-between text-[10px]">
              <span class="uppercase font-semibold">${(state && state.name) || 'WNI'}</span>
              <div class="flex gap-1.5">
                <button type="button" onclick="window.hsbcToggleCardNo()" class="px-2 py-1 rounded-lg bg-white/20 font-bold cursor-pointer">${window.__hsbcRt.showCardNo?'Hide':'Show'}</button>
                <button type="button" onclick="window.hsbcToggleFreeze()" class="px-2 py-1 rounded-lg bg-white text-[#db0011] font-extrabold cursor-pointer">${hs.cardFrozen?'Unfreeze':'Freeze'}</button>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-2xl p-3 border border-slate-200 space-y-2">
            <div class="flex items-center justify-between">
              <span class="font-extrabold text-[12px] text-slate-900">Global Money Wallets (Fee-Free)</span>
              <span class="text-[9.5px] font-mono-id text-slate-500">Multi-Currency</span>
            </div>
            <div class="grid grid-cols-2 gap-2">
              ${['GBP', 'USD', 'EUR', 'AUD', 'SGD', 'JPY'].map((wc) => `
                <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <div class="flex items-center justify-between text-[10px] font-bold"><span>${wc}</span><span class="text-slate-400">1=${formatRp(GLOBAL_WALLET_FX[wc])}</span></div>
                  <div class="font-mono-id font-extrabold text-[12px] text-slate-900">${fmtCur(hs.wallets[wc] || 0, wc)}</div>
                  <button type="button" onclick="window.hsbcConvertWallet('${wc}')" class="w-full py-1 rounded-lg bg-[#db0011] text-white font-bold text-[9.5px] cursor-pointer">+${wc==='JPY'?'10.000':'100'} ${wc}</button>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="grid grid-cols-2 gap-2">
            <button type="button" onclick="window.hsbcShowStatement()" class="bg-white rounded-2xl p-3 border border-slate-200 text-left cursor-pointer">
              <div class="font-extrabold text-[11px] text-slate-900">e-Statement</div>
              <div class="text-[9.5px] text-slate-500">Riwayat &amp; mutasi resmi</div>
            </button>
            <button type="button" onclick="openApp('bank')" class="bg-white rounded-2xl p-3 border border-slate-200 text-left cursor-pointer">
              <div class="font-extrabold text-[11px] text-slate-900">Global View (myBCA)</div>
              <div class="text-[9.5px] text-slate-500">Lihat rekening myBCA</div>
            </button>
          </div>
        </div>
      `;
    }

    el.innerHTML = `${content}${buildBottomNav(tab)}`;
  };
})();
