
(function() {
  const THREADS_HANDLE = 'indonesianoutlaw';
  const THREADS_URL = 'https://www.threads.net/@' + THREADS_HANDLE;
  let bugScreenshots = []; // [{ name, dataUrl, width, height }]

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }


  function detectDeviceCompat() {
    const ua = (typeof navigator !== 'undefined' && navigator.userAgent) ? navigator.userAgent : '';
    let os = 'Tidak dikenal';
    let m;
    if (/iPhone|iPad|iPod/i.test(ua)) {
      m = ua.match(/OS (\d+[_\d]*)/i);
      os = (/iPad/i.test(ua) ? 'iPadOS ' : 'iOS ') + (m ? m[1].replace(/_/g, '.') : '');
    } else if (/Android/i.test(ua)) {
      m = ua.match(/Android\s([\d.]+)/i);
      os = 'Android ' + (m ? m[1] : '');
    } else if (/Mac OS X/i.test(ua)) {
      m = ua.match(/Mac OS X (\d+[_\d]*)/i);
      os = 'macOS ' + (m ? m[1].replace(/_/g, '.') : '');
    } else if (/Windows NT/i.test(ua)) {
      m = ua.match(/Windows NT ([\d.]+)/i);
      const winMap = { '10.0': '10/11', '6.3': '8.1', '6.2': '8', '6.1': '7' };
      os = 'Windows ' + (m ? (winMap[m[1]] || m[1]) : '');
    } else if (/Linux/i.test(ua)) {
      os = 'Linux';
    }

    let browser = 'Browser lain';
    if (/Threads/i.test(ua)) browser = 'Threads In-App';
    else if (/Instagram/i.test(ua)) browser = 'Instagram In-App';
    else if (/FBAN|FBAV/i.test(ua)) browser = 'Facebook In-App';
    else if (/EdgA?|EdgiOS/i.test(ua)) {
      m = ua.match(/(?:EdgA?|EdgiOS)\/([\d.]+)/i);
      browser = 'Edge ' + (m ? m[1].split('.')[0] : '');
    } else if (/SamsungBrowser/i.test(ua)) {
      m = ua.match(/SamsungBrowser\/([\d.]+)/i);
      browser = 'Samsung Internet ' + (m ? m[1].split('.')[0] : '');
    } else if (/CriOS|Chrome/i.test(ua)) {
      m = ua.match(/(?:CriOS|Chrome)\/([\d.]+)/i);
      browser = 'Chrome ' + (m ? m[1].split('.')[0] : '');
    } else if (/FxiOS|Firefox/i.test(ua)) {
      m = ua.match(/(?:FxiOS|Firefox)\/([\d.]+)/i);
      browser = 'Firefox ' + (m ? m[1].split('.')[0] : '');
    } else if (/Safari/i.test(ua) && /Version\//i.test(ua)) {
      m = ua.match(/Version\/([\d.]+)/i);
      browser = 'Safari ' + (m ? m[1] : '');
    }

    const isInApp = /Threads|Instagram|FBAN|FBAV|Line\/|TikTok|wv\)/i.test(ua);
    const isTablet = /iPad|Tablet/i.test(ua) || (typeof window !== 'undefined' && Math.min(window.innerWidth || 0, window.innerHeight || 0) >= 600 && /Android/i.test(ua));
    const isMobile = /iPhone|iPod|Android.*Mobile|Mobile/i.test(ua) && !isTablet;
    const deviceType = isTablet ? 'Tablet' : (isMobile ? 'HP' : 'Desktop');

    const w = (typeof window !== 'undefined' && window.innerWidth) ? window.innerWidth : 0;
    const h = (typeof window !== 'undefined' && window.innerHeight) ? window.innerHeight : 0;
    const dpr = (typeof window !== 'undefined' && window.devicePixelRatio) ? Number(window.devicePixelRatio.toFixed(1)) : 1;
    const orient = w >= h ? 'Landscape' : 'Portrait';
    const screenInfo = w && h ? `${w}×${h} @${dpr}x (${orient})` : '-';

    const cpu = (typeof navigator !== 'undefined' && navigator.hardwareConcurrency) ? `${navigator.hardwareConcurrency} core` : '';
    const ram = (typeof navigator !== 'undefined' && navigator.deviceMemory) ? `${navigator.deviceMemory}GB RAM` : '';
    const conn = (typeof navigator !== 'undefined' && navigator.connection && navigator.connection.effectiveType) ? navigator.connection.effectiveType.toUpperCase() : '';
    const hwInfo = [cpu, ram, conn].filter(Boolean).join(' • ') || 'Tidak dilaporkan browser';

    let okStorage = false;
    try { localStorage.setItem('__wni_chk', '1'); localStorage.removeItem('__wni_chk'); okStorage = true; } catch (_) { if (window.__wniRecordSilentErr) window.__wniRecordSilentErr(_); }
    const okCanvas = (typeof document !== 'undefined' && typeof document.createElement === 'function' && !!document.createElement('canvas').getContext);
    const okPdf = okCanvas && typeof TextEncoder !== 'undefined' && typeof Blob !== 'undefined';
    const okUpload = (typeof FileReader !== 'undefined');
    const okClip = (typeof navigator !== 'undefined' && !!(navigator.clipboard || (typeof document !== 'undefined' && document.execCommand)));
    const okAudio = (typeof AudioContext !== 'undefined' || typeof window !== 'undefined' && !!window.webkitAudioContext);

    return {
      os, browser, deviceType, isInApp, screenInfo, hwInfo, ua: ua.slice(0, 140),
      summary: `${deviceType} • ${os} • ${browser} • ${screenInfo}${isInApp ? ' [IN-APP WEBVIEW]' : ''}`,
      checks: { storage: okStorage, pdf: okPdf, upload: okUpload, clipboard: okClip, audio: okAudio }
    };
  }
  window.detectDeviceCompat = detectDeviceCompat;

  window.openSettingsModal = function() {
    const dev = detectDeviceCompat();
    const mode = (typeof window.getBrandMode === 'function') ? window.getBrandMode() : 'parody';
    const badge = (ok) => ok
      ? '<span class="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[8.5px]">OK</span>'
      : '<span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-bold text-[8.5px]">TERBATAS</span>';

    const bodyHtml = `
      <div class="space-y-3 text-xs text-slate-800">
        <!-- Gaya Antarmuka (Orisinal WNI Simulator) -->
        <div class="rounded-xl bg-white border border-slate-200 p-2.5 space-y-2 shadow-xs">
          <div class="flex items-center justify-between">
            <div class="font-mono-id text-[9px] font-black uppercase tracking-wider text-slate-500">Gaya Antarmuka</div>
            <span class="text-[9px] font-mono-id font-bold px-1.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200/80">${(typeof getWniUiTheme!=='function'||getWniUiTheme()!=='basic')?'KACA CAIR':'KLASIK'}</span>
          </div>
          <div class="wni-style-switch">
            <button type="button" onclick="if(typeof setWniUiTheme==='function'){setWniUiTheme('basic');openSettingsModal();}" class="wni-style-opt ${(typeof getWniUiTheme==='function'&&getWniUiTheme()==='basic')?'is-on':''}">
              <span class="wni-style-ico is-classic">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h6"/></svg>
              </span>
              <span class="text-left min-w-0">
                <span class="block text-[10.5px] font-extrabold leading-tight">Klasik Arsip</span>
                <span class="block text-[9px] opacity-70 leading-tight mt-0.5">Bersih &amp; tajam</span>
              </span>
            </button>
            <button type="button" onclick="if(typeof setWniUiTheme==='function'){setWniUiTheme('liquid');openSettingsModal();}" class="wni-style-opt ${(typeof getWniUiTheme!=='function'||getWniUiTheme()!=='basic')?'is-on':''}">
              <span class="wni-style-ico is-glass">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>
              </span>
              <span class="text-left min-w-0">
                <span class="block text-[10.5px] font-extrabold leading-tight">Kaca Cair</span>
                <span class="block text-[9px] opacity-70 leading-tight mt-0.5">Transparan &amp; membal</span>
              </span>
            </button>
          </div>
          ${(typeof getWniUiTheme!=='function'||getWniUiTheme()!=='basic') ? `
          <div class="flex items-center justify-between gap-2 pt-1 border-t border-slate-100">
            <span class="text-[9.5px] font-bold text-slate-600">Gerak Animasi</span>
            <div class="inline-flex rounded-full bg-slate-100 p-0.5 border border-slate-200/80 gap-0.5">
              <button type="button" onclick="if(typeof setWniGlassMotion==='function'){setWniGlassMotion('soft');openSettingsModal();}" class="px-2.5 py-0.5 rounded-full text-[9.5px] font-bold cursor-pointer transition ${(typeof getWniGlassMotion==='function'&&getWniGlassMotion()==='soft')?'bg-[#0b1220] text-amber-300 shadow-sm':'text-slate-600'}">Halus</button>
              <button type="button" onclick="if(typeof setWniGlassMotion==='function'){setWniGlassMotion('bouncy');openSettingsModal();}" class="px-2.5 py-0.5 rounded-full text-[9.5px] font-bold cursor-pointer transition ${(typeof getWniGlassMotion!=='function'||getWniGlassMotion()!=='soft')?'bg-[#0b1220] text-amber-300 shadow-sm':'text-slate-600'}">Lincah</button>
            </div>
          </div>` : ''}
        </div>
        <!-- Multi Save Slot (3 Karakter Sekaligus) -->
        <div class="rounded-xl bg-white border border-slate-200 p-2.5 space-y-2 shadow-xs">
          <div class="flex items-center justify-between">
            <div class="font-mono-id text-[9px] font-black uppercase tracking-wider text-slate-500">Slot Karakter</div>
            <span class="text-[9px] font-mono-id font-bold text-slate-500">Aktif: Slot ${typeof window.getActiveSaveSlot==='function'?window.getActiveSaveSlot():1}</span>
          </div>
          <div class="grid grid-cols-3 gap-1.5">
            ${(typeof window.renderSaveSlotsHtml==='function') ? window.renderSaveSlotsHtml() : ''}
          </div>
        </div>
        <!-- Mode & Quick Controls -->
        <div class="rounded-xl bg-slate-50 border border-slate-200 p-2.5 space-y-2">
          <div class="font-mono-id text-[9px] font-black uppercase tracking-wider text-slate-600">Preferensi Game</div>
          <div class="grid grid-cols-2 gap-1.5">
            <button type="button" onclick="if(typeof setBrandMode==='function'){setBrandMode('parody');openSettingsModal();}" class="btn-ui py-2 px-2 rounded-lg text-[10.5px] font-bold cursor-pointer ${mode!=='realism'?'bg-[#0b1220] text-amber-300':'bg-white border border-slate-300 text-slate-700'}">Mode Parodi</button>
            <button type="button" onclick="if(typeof setBrandMode==='function'){setBrandMode('realism');openSettingsModal();}" class="btn-ui py-2 px-2 rounded-lg text-[10.5px] font-bold cursor-pointer ${mode==='realism'?'bg-[#0b1220] text-amber-300':'bg-white border border-slate-300 text-slate-700'}">Mode Realism</button>
          </div>
          <div class="grid grid-cols-2 gap-1.5">
            <button type="button" onclick="if(typeof window.openBgmPickerModal==='function'){window.openBgmPickerModal();}else if(typeof toggleBgm==='function'){toggleBgm();}" class="btn-ui py-2 px-2 rounded-lg text-[10.5px] font-bold bg-white border border-slate-300 text-slate-800 cursor-pointer">Toggle BGM</button>
            <button type="button" onclick="if(typeof openJsonModal==='function')openJsonModal();" class="btn-ui py-2 px-2 rounded-lg text-[10.5px] font-bold bg-amber-50 border border-amber-300 text-amber-900 cursor-pointer">Save / Load JSON</button>
          </div>
          <div class="grid grid-cols-1">
            <button type="button" onclick="if(typeof confirmResetGame==='function')confirmResetGame();" class="btn-ui py-2 px-2 rounded-lg text-[10.5px] font-bold bg-red-50 border border-red-200 text-red-700 cursor-pointer">Mulai Hidup Baru (Reset Game)</button>
          </div>
        </div>

        <!-- Perangkat & Kompatibilitas -->
        <div class="rounded-xl bg-slate-900 text-white p-3 space-y-2">
          <div class="flex items-center justify-between">
            <span class="font-mono-id text-[9px] font-black uppercase tracking-wider text-amber-300">Perangkat &amp; Kompatibilitas</span>
            <span class="font-mono-id text-[8.5px] px-1.5 py-0.5 rounded-full bg-white/10 text-slate-200">${escapeHtml(dev.deviceType)}</span>
          </div>
          <div class="grid grid-cols-2 gap-x-2 gap-y-1 text-[10px] leading-snug">
            <div class="text-slate-400">OS</div><div class="font-mono-id font-bold text-right truncate">${escapeHtml(dev.os)}</div>
            <div class="text-slate-400">Browser</div><div class="font-mono-id font-bold text-right truncate">${escapeHtml(dev.browser)}</div>
            <div class="text-slate-400">Layar</div><div class="font-mono-id font-bold text-right truncate">${escapeHtml(dev.screenInfo)}</div>
            <div class="text-slate-400">HW / Net</div><div class="font-mono-id font-bold text-right truncate">${escapeHtml(dev.hwInfo)}</div>
          </div>
          ${dev.isInApp ? '<div class="rounded-lg bg-amber-500/20 border border-amber-400/50 px-2 py-1.5 text-[9.5px] text-amber-200 leading-snug">Terdeteksi <strong>In-App Browser</strong> (Threads/IG/WebView). Jika unduhan PDF terblokir, gunakan tombol <strong>Salin Teks</strong> atau buka di Safari/Chrome.</div>' : ''}
          <div class="flex flex-wrap gap-1 pt-1 border-t border-white/10">
            <span class="text-[9px] text-slate-300 inline-flex items-center gap-1">Storage ${badge(dev.checks.storage)}</span>
            <span class="text-[9px] text-slate-300 inline-flex items-center gap-1">PDF ${badge(dev.checks.pdf)}</span>
            <span class="text-[9px] text-slate-300 inline-flex items-center gap-1">Upload SS ${badge(dev.checks.upload)}</span>
            <span class="text-[9px] text-slate-300 inline-flex items-center gap-1">Clipboard ${badge(dev.checks.clipboard)}</span>
            <span class="text-[9px] text-slate-300 inline-flex items-center gap-1">Audio ${badge(dev.checks.audio)}</span>
          </div>
        </div>

        <!-- Lapor Bug -->
        <div class="rounded-xl bg-rose-50 border-2 border-rose-300 p-3 space-y-2">
          <div>
            <div class="font-mono-id text-[9px] font-black uppercase tracking-wider text-rose-700">Lapor Bug &rarr; @${THREADS_HANDLE}</div>
            <p class="text-[10.5px] text-slate-700 leading-snug mt-0.5">Tulis kronologi + lampirkan screenshot. Info perangkat di atas otomatis dimasukkan ke PDF supaya gampang dicek kompatibilitasnya.</p>
          </div>
          <button type="button" onclick="openBugReportModal()" class="btn-ui w-full bg-rose-600 hover:bg-rose-500 text-white font-display font-bold text-xs py-2.5 rounded-xl cursor-pointer">
            Buka Form Lapor Bug (Ekspor PDF)
          </button>
        </div>
      </div>
    `;
    if (typeof openModal === 'function') openModal('Settings & Kompatibilitas', bodyHtml);
  };

  function getBugDiagnostics() {
    const mode = (typeof window.getBrandMode === 'function') ? window.getBrandMode() : 'parody';
    const nowStr = new Date().toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
    const hasState = (typeof state !== 'undefined' && state && typeof state === 'object');
    if (!hasState) {
      return {
        waktu: nowStr,
        status: 'Layar Awal (Belum mulai game)',
        mode: mode === 'realism' ? 'Realism' : 'Parodi',
        karakter: '-',
        domisili: '-',
        karier: '-',
        aset: '-',
        diaspora: '-',
        ua: detectDeviceCompat().summary
      };
    }
    const cityName = state.city?.name || '-';
    const domStr = (state.domisili && state.domisili.wilayah)
      ? `${state.domisili.kecamatan ? 'Kec. ' + state.domisili.kecamatan + ', ' : ''}${state.domisili.wilayah} (${cityName})`
      : cityName;
    const jobStr = state.job ? `${state.job.title || 'Bekerja'}` : 'Belum bekerja';
    const bizStr = (state.company && state.company.name) ? ` • Usaha: ${state.company.name}` : '';
    const vehCount = Array.isArray(state.vehicles) ? state.vehicles.length : 0;
    const propCount = Array.isArray(state.properties) ? state.properties.length : (state.kpr && state.kpr.active ? 1 : 0);
    const dp = state.diaspora || {};
    const dpStr = dp.active ? `${dp.countryName || dp.countryId || 'LN'} (${dp.status || 'Aktif'})` : 'Indonesia';
    const partner = (state.relations && state.relations.partners && state.relations.partners[0]) || state.spouse || null;
    const relStr = partner ? `${partner.status || 'Pasangan'} (umur ${partner.age ?? '-'})` : 'Lajang';
    return {
      waktu: nowStr,
      status: `Dalam Game • Umur ${state.age ?? 0} thn (Bln ${state.month ?? 1})`,
      mode: mode === 'realism' ? 'Realism' : 'Parodi',
      karakter: `${state.name || '-'} (${state.gender || '-'}) • ${relStr}`,
      domisili: domStr,
      karier: jobStr + bizStr,
      aset: `Kendaraan: ${vehCount} • Properti/KPR: ${propCount} • Anak: ${(state.children || []).length}`,
      diaspora: dpStr,
      ua: detectDeviceCompat().summary
    };
  }

  function buildPlainReportText(cat, title, desc, steps, reporter) {
    const d = getBugDiagnostics();
    return [
      `=== LAPORAN BUG WNI SIMULATOR 2027 ===`,
      `Tujuan: DM Threads @${THREADS_HANDLE}`,
      `Waktu: ${d.waktu}`,
      `Pelapor: ${reporter || 'Pemain WNI'}`,
      `Kategori: ${cat}`,
      `Judul: ${title || '-'}`,
      ``,
      `--- Kronologi / Apa yang terjadi ---`,
      desc || '-',
      ``,
      `--- Langkah memicu bug ---`,
      steps || '-',
      ``,
      `--- Info Otomatis Game ---`,
      `Status: ${d.status}`,
      `Mode: ${d.mode}`,
      `Karakter: ${d.karakter}`,
      `Domisili: ${d.domisili}`,
      `Karier/Usaha: ${d.karier}`,
      `Aset: ${d.aset}`,
      `Diaspora: ${d.diaspora}`,
      `Screenshot terlampir: ${bugScreenshots.length} file`,
      `Perangkat: ${d.ua}`
    ].join('\n');
  }

  function wrapCanvasText(ctx, text, maxWidth) {
    const rawLines = String(text || '-').replace(/\r/g, '').split('\n');
    const out = [];
    rawLines.forEach((raw) => {
      const words = raw.split(/\s+/);
      let line = '';
      words.forEach((w) => {
        const test = line ? line + ' ' + w : w;
        if (ctx.measureText(test).width > maxWidth && line) {
          out.push(line);
          line = w;
        } else {
          line = test;
        }
      });
      out.push(line);
    });
    return out;
  }

  function dataUrlToUint8Array(dataUrl) {
    const b64 = dataUrl.split(',')[1] || '';
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  function concatUint8(arrays) {
    let total = 0;
    for (let i = 0; i < arrays.length; i++) total += arrays[i].length;
    const out = new Uint8Array(total);
    let offset = 0;
    for (let i = 0; i < arrays.length; i++) {
      out.set(arrays[i], offset);
      offset += arrays[i].length;
    }
    return out;
  }

  // Pure-JS PDF 1.4 writer (zero external libs): embeds JPEG canvas pages as exact A4 pages
  function buildPdfFromJpegPages(pages) {
    const enc = new TextEncoder();
    const parts = [];
    const offsets = [0];
    let pos = 0;

    const pushBytes = (u8) => { parts.push(u8); pos += u8.length; };
    const pushStr = (s) => pushBytes(enc.encode(s));

    pushStr('%PDF-1.4\n%\xFF\xFF\xFF\xFF\n');

    const pageW = 595.28;
    const pageH = 841.89;
    const n = pages.length;
    // Object numbering:
    // 1: Catalog, 2: Pages
    // For each page i (0..n-1): img = 3 + i*3, content = 4 + i*3, page = 5 + i*3
    const kids = [];
    for (let i = 0; i < n; i++) kids.push(`${5 + i * 3} 0 R`);

    offsets[1] = pos;
    pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

    offsets[2] = pos;
    pushStr(`2 0 obj\n<< /Type /Pages /Kids [ ${kids.join(' ')} ] /Count ${n} >>\nendobj\n`);

    for (let i = 0; i < n; i++) {
      const p = pages[i];
      const imgObj = 3 + i * 3;
      const cntObj = 4 + i * 3;
      const pgObj = 5 + i * 3;

      offsets[imgObj] = pos;
      pushStr(
        `${imgObj} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${p.width} /Height ${p.height} ` +
        `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpeg.length} >>\nstream\n`
      );
      pushBytes(p.jpeg);
      pushStr('\nendstream\nendobj\n');

      const streamBody = `q\n${pageW.toFixed(2)} 0 0 ${pageH.toFixed(2)} 0 0 cm\n/Im${i} Do\nQ\n`;
      offsets[cntObj] = pos;
      pushStr(`${cntObj} 0 obj\n<< /Length ${streamBody.length} >>\nstream\n${streamBody}endstream\nendobj\n`);

      offsets[pgObj] = pos;
      pushStr(
        `${pgObj} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW.toFixed(2)} ${pageH.toFixed(2)}] ` +
        `/Resources << /XObject << /Im${i} ${imgObj} 0 R >> >> /Contents ${cntObj} 0 R >>\nendobj\n`
      );
    }

    const totalObjs = 2 + n * 3;
    const xrefPos = pos;
    pushStr(`xref\n0 ${totalObjs + 1}\n`);
    pushStr('0000000000 65535 f \n');
    for (let i = 1; i <= totalObjs; i++) {
      pushStr(String(offsets[i]).padStart(10, '0') + ' 00000 n \n');
    }
    pushStr(`trailer\n<< /Size ${totalObjs + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`);
    return new Blob([concatUint8(parts)], { type: 'application/pdf' });
  }

  function loadImage(dataUrl) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = dataUrl;
    });
  }

  function romanMonth(m) {
    return ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'][Math.max(0, Math.min(11, m))];
  }

  function drawSkakEmblem(ctx, cx, cy) {
    ctx.save();
    ctx.translate(cx, cy);

    // 3 gold stars on top
    const drawStar = (sx, sy, r) => {
      ctx.save();
      ctx.translate(sx, sy);
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const a = (i * 4 * Math.PI) / 5 - Math.PI / 2;
        const x = Math.cos(a) * r;
        const y = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
      const sg = ctx.createLinearGradient(-r, -r, r, r);
      sg.addColorStop(0, '#f6d365');
      sg.addColorStop(0.5, '#c69320');
      sg.addColorStop(1, '#8c6210');
      ctx.fillStyle = sg;
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = '#5a3e08';
      ctx.stroke();
      ctx.restore();
    };
    drawStar(0, -68, 12);
    drawStar(-26, -54, 10);
    drawStar(26, -54, 10);

    // Laurel wings
    const drawWing = (dir) => {
      ctx.save();
      ctx.scale(dir, 1);
      ctx.fillStyle = '#c89b2b';
      ctx.strokeStyle = '#5e430b';
      ctx.lineWidth = 2;
      for (let i = 0; i < 5; i++) {
        ctx.save();
        ctx.rotate((-0.65 + i * 0.28));
        ctx.beginPath();
        ctx.ellipse(58 - i * 2, -6 + i * 5, 22, 7.5, -0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    };
    drawWing(1);
    drawWing(-1);

    // Outer shield (gold metallic gradient)
    const g = ctx.createLinearGradient(-52, -45, 52, 58);
    g.addColorStop(0, '#f7dd7b');
    g.addColorStop(0.35, '#d4a028');
    g.addColorStop(0.7, '#9f7114');
    g.addColorStop(1, '#e6be4c');

    ctx.beginPath();
    ctx.moveTo(0, -44);
    ctx.quadraticCurveTo(48, -38, 48, -12);
    ctx.quadraticCurveTo(48, 32, 0, 56);
    ctx.quadraticCurveTo(-48, 32, -48, -12);
    ctx.quadraticCurveTo(-48, -38, 0, -44);
    ctx.closePath();
    ctx.fillStyle = g;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#4a3307';
    ctx.stroke();

    // Inner dark-gold crest shield
    ctx.beginPath();
    ctx.moveTo(0, -32);
    ctx.quadraticCurveTo(35, -27, 35, -9);
    ctx.quadraticCurveTo(35, 24, 0, 43);
    ctx.quadraticCurveTo(-35, 24, -35, -9);
    ctx.quadraticCurveTo(-35, -27, 0, -32);
    ctx.closePath();
    ctx.fillStyle = '#3b2906';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#f5d26a';
    ctx.stroke();

    // Original game-bug/stability emblem icon inside crest (stylized bug + warning bar)
    ctx.strokeStyle = '#fbe18c';
    ctx.fillStyle = '#fbe18c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, 6, 13, 17, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -11); ctx.lineTo(0, 23);
    ctx.moveTo(-13, 2); ctx.lineTo(-22, -2);
    ctx.moveTo(13, 2); ctx.lineTo(22, -2);
    ctx.moveTo(-13, 10); ctx.lineTo(-22, 13);
    ctx.moveTo(13, 10); ctx.lineTo(22, 13);
    ctx.moveTo(-6, -12); ctx.lineTo(-12, -20);
    ctx.moveTo(6, -12); ctx.lineTo(12, -20);
    ctx.stroke();

    ctx.fillStyle = '#4a3307';
    ctx.font = 'bold 11px Georgia, "Times New Roman", serif';
    ctx.textAlign = 'center';
    ctx.fillText('SKAK', 0, 74);

    ctx.restore();
  }

  async function renderBugReportPdfPages(cat, title, desc, steps, reporter) {
    const W = 1240, H = 1754;
    const d = getBugDiagnostics();
    const dev = detectDeviceCompat();
    const now = new Date();
    const hari = now.toLocaleDateString('id-ID', { weekday: 'long' });
    const tgl = now.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    const jam = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }).replace(':', '.');
    const noUrut = String(Math.floor(10 + Math.random() * 89));
    const regNo = String(Math.floor(100 + Math.random() * 899));
    const romBln = romanMonth(now.getMonth());
    const thn = now.getFullYear();
    const noSurat = `STPL-BUG/${noUrut}/B/${romBln}/${thn} SKAK`;
    const noReg = `SKAK/${regNo}/${romBln}/${thn}`;
    const displayName = (reporter || (typeof state !== 'undefined' && state?.name) || 'PEMAIN WNI').toUpperCase();
    const serif = 'Georgia, "Times New Roman", Times, serif';

    const pages = [];

    // ===== HALAMAN 1: SURAT PENERIMAAN LAPORAN (MODEL "BUG-1") =====
    const c1 = document.createElement('canvas');
    c1.width = W; c1.height = H;
    const ctx = c1.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#111111';

    // Top-left Kop Surat (mirip STPL)
    ctx.textAlign = 'center';
    ctx.font = `bold 20px ${serif}`;
    const kopX = 370;
    ctx.fillText('SATUAN KEPENGAWASAN ANCAMAN KESTABILAN GAME', kopX, 82);
    ctx.font = `bold 19px ${serif}`;
    ctx.fillText('RESOR WNI SIMULATOR 2027', kopX, 110);
    ctx.fillText('SEKTOR PENGEMBANGAN & PEMELIHARAAN', kopX, 138);
    ctx.font = `18px ${serif}`;
    ctx.fillText('Jl. Server Utama No. 2027, wnisims.web.id', kopX, 166);
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#111111';
    ctx.beginPath();
    ctx.moveTo(86, 180);
    ctx.lineTo(654, 180);
    ctx.stroke();

    // Top-right MODEL "BUG-1"
    ctx.textAlign = 'right';
    ctx.font = `bold 21px ${serif}`;
    ctx.fillText('MODEL "BUG-1"', W - 96, 86);

    // Center Emblem
    drawSkakEmblem(ctx, W / 2, 295);

    // Centered Underlined Title
    ctx.textAlign = 'center';
    const judulSurat = 'SURAT PENERIMAAN LAPORAN ANCAMAN KESTABILAN GAME';
    ctx.font = `bold 23px ${serif}`;
    ctx.fillText(judulSurat, W / 2, 412);
    const titleW = ctx.measureText(judulSurat).width;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(W / 2 - titleW / 2, 419);
    ctx.lineTo(W / 2 + titleW / 2, 419);
    ctx.stroke();

    ctx.font = `bold 21px ${serif}`;
    ctx.fillText(`NOMOR LAPORAN : ${noSurat}`, W / 2, 448);

    // Opening italic paragraph
    ctx.textAlign = 'left';
    const leftM = 128;
    const contentW = W - 256;
    let y = 510;
    ctx.font = `italic 21px ${serif}`;
    const intro = `        Yang bertanda tangan di bawah ini menerangkan bahwa pada hari ${hari} tanggal ${tgl} sekitar Jam ${jam} telah masuk ke Sentra Pelayanan Kepengawasan Terpadu seorang pemain WNI Simulator 2027 mengaku :`;
    wrapCanvasText(ctx, intro, contentW).forEach((ln) => {
      ctx.fillText(ln, leftM, y);
      y += 30;
    });

    // Identity block with aligned colons
    y += 22;
    const labelX = leftM;
    const colonX = leftM + 265;
    const valueX = leftM + 290;
    const idRows = [
      ['Nama / Handle', reporter || (typeof state !== 'undefined' && state?.name) || 'Pemain WNI'],
      ['Status / Umur Game', d.status],
      ['Mode Aplikasi', d.mode],
      ['Karier / Usaha', d.karier],
      ['Perangkat & OS', `${dev.deviceType} • ${dev.os} • ${dev.browser}`],
      ['Layar & Kompat.', `${dev.screenInfo}${dev.isInApp ? ' [In-App WebView]' : ''}`],
      ['Domisili Game', d.domisili]
    ];
    idRows.forEach(([k, v]) => {
      ctx.font = `21px ${serif}`;
      ctx.fillText(k, labelX, y);
      ctx.fillText(':', colonX, y);
      const vLines = wrapCanvasText(ctx, String(v || '-'), W - 110 - valueX);
      vLines.slice(0, 2).forEach((vl, vi) => {
        ctx.fillText(vl, valueX, y + vi * 27);
      });
      y += Math.max(30, vLines.slice(0, 2).length * 28);
    });

    // Complaint details section
    y += 26;
    ctx.font = `21px ${serif}`;
    ctx.fillText('Melaporkan tentang ancaman/gangguan kestabilan game berupa :', labelX, y);
    y += 32;

    const bulletLines = [];
    bulletLines.push(`-  [${cat}] ${title || 'Gangguan / Bug Fitur'}`);
    wrapCanvasText(ctx, desc || '-', contentW - 44).slice(0, 8).forEach((ln, idx) => {
      bulletLines.push((idx === 0 ? '-  ' : '   ') + ln);
    });
    bulletLines.forEach((bl) => {
      ctx.fillText(bl, labelX + 20, y);
      y += 29;
    });

    y += 14;
    const detailRows = [
      ['Terjadi pada waktu', `${hari}, ${tgl} pukul ${jam} WIB`],
      ['Diperkirakan di', steps || 'Sesuai keterangan kronologi di atas'],
      ['Status / Dampak', `${d.aset} • ${d.diaspora}`],
      ['Lampiran Bukti', bugScreenshots.length > 0 ? `${bugScreenshots.length} lembar screenshot (halaman berikutnya)` : 'Tidak ada lampiran gambar'],
      ['Cek Sistem', `Storage:${dev.checks.storage ? 'OK' : 'LIMIT'} • PDF:${dev.checks.pdf ? 'OK' : 'LIMIT'} • SS:${dev.checks.upload ? 'OK' : 'LIMIT'} • Clip:${dev.checks.clipboard ? 'OK' : 'LIMIT'}`]
    ];
    detailRows.forEach(([k, v]) => {
      ctx.font = `20.5px ${serif}`;
      ctx.fillText(k, labelX, y);
      ctx.fillText(':', colonX, y);
      const vLines = wrapCanvasText(ctx, String(v || '-'), W - 110 - valueX);
      vLines.slice(0, 3).forEach((vl, vi) => {
        ctx.fillText(vl, valueX, y + vi * 26);
      });
      y += Math.max(29, vLines.slice(0, 3).length * 27);
    });

    // Official closing paragraphs
    y += 28;
    ctx.font = `21px ${serif}`;
    const pClose1 = `        Sesuai dengan laporan/pengaduan ini dengan No. REG ${noReg} tanggal ${tgl} untuk segera ditindaklanjuti oleh Tim Pemeliharaan.`;
    wrapCanvasText(ctx, pClose1, contentW).forEach((ln) => {
      ctx.fillText(ln, leftM, y);
      y += 29;
    });

    y += 18;
    const pClose2 = `        Dengan demikian surat tanda penerimaan laporan/pengaduan tentang ancaman kestabilan game ini dibuat. Agar dipergunakan seperlunya dan dikirimkan melalui DM Threads @${THREADS_HANDLE}.`;
    wrapCanvasText(ctx, pClose2, contentW).forEach((ln) => {
      ctx.fillText(ln, leftM, y);
      y += 29;
    });

    // Signature block (bottom-left: PELAPOR, bottom-right: PENERIMA + stamp)
    const sigY = Math.max(y + 72, 1390);
    ctx.textAlign = 'center';
    ctx.font = `bold 21px ${serif}`;
    ctx.fillText('PELAPOR', leftM + 145, sigY);

    ctx.fillText(displayName, leftM + 145, sigY + 135);
    const sigNameW = Math.max(150, ctx.measureText(displayName).width);
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(leftM + 145 - sigNameW / 2, sigY + 142);
    ctx.lineTo(leftM + 145 + sigNameW / 2, sigY + 142);
    ctx.stroke();

    // Right signature / receiver
    const rx = W - 290;
    ctx.font = `bold 20px ${serif}`;
    ctx.fillText('PENERIMA LAPORAN', rx, sigY);
    ctx.font = `18px ${serif}`;
    ctx.fillText(`Threads @${THREADS_HANDLE}`, rx, sigY + 135);
    ctx.beginPath();
    ctx.moveTo(rx - 120, sigY + 142);
    ctx.lineTo(rx + 120, sigY + 142);
    ctx.stroke();

    // Subtle circular official stamp
    ctx.save();
    ctx.translate(rx - 85, sigY + 70);
    ctx.rotate(-0.18);
    ctx.strokeStyle = 'rgba(29, 78, 216, 0.45)';
    ctx.fillStyle = 'rgba(29, 78, 216, 0.5)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 52, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, 44, 0, Math.PI * 2);
    ctx.stroke();
    ctx.font = `bold 11px ${serif}`;
    ctx.fillText('SKAK • WNI 2027', 0, -8);
    ctx.font = `bold 13px ${serif}`;
    ctx.fillText('DITERIMA', 0, 10);
    ctx.font = `9px ${serif}`;
    ctx.fillText('MODEL BUG-1', 0, 26);
    ctx.restore();

    // Subtle bottom footer
    ctx.textAlign = 'center';
    ctx.fillStyle = '#555555';
    ctx.font = `italic 15px ${serif}`;
    ctx.fillText(`Dokumen Resmi In-Game • Satuan Kepengawasan Ancaman Kestabilan Game (WNI Simulator 2027) • Hal. 1`, W / 2, H - 46);

    pages.push({ width: W, height: H, jpeg: dataUrlToUint8Array(c1.toDataURL('image/jpeg', 0.87)) });

    // ===== HALAMAN 2+: LAMPIRAN BARANG BUKTI SCREENSHOT =====
    if (bugScreenshots.length > 0) {
      for (let i = 0; i < bugScreenshots.length; i += 2) {
        const chunk = bugScreenshots.slice(i, i + 2);
        const cs = document.createElement('canvas');
        cs.width = W; cs.height = H;
        const sctx = cs.getContext('2d');
        sctx.fillStyle = '#ffffff';
        sctx.fillRect(0, 0, W, H);
        sctx.fillStyle = '#111111';

        const pageNo = 2 + Math.floor(i / 2);
        sctx.textAlign = 'left';
        sctx.font = `bold 18px ${serif}`;
        sctx.fillText('SATUAN KEPENGAWASAN ANCAMAN KESTABILAN GAME', 86, 72);
        sctx.textAlign = 'right';
        sctx.fillText(`MODEL "BUG-1" • HAL. ${pageNo}`, W - 86, 72);
        sctx.lineWidth = 2;
        sctx.strokeStyle = '#111111';
        sctx.beginPath();
        sctx.moveTo(86, 86);
        sctx.lineTo(W - 86, 86);
        sctx.stroke();

        sctx.textAlign = 'center';
        sctx.font = `bold 22px ${serif}`;
        sctx.fillText(`LAMPIRAN BARANG BUKTI SCREENSHOT (${i + 1}–${i + chunk.length} dari ${bugScreenshots.length})`, W / 2, 130);
        sctx.font = `italic 17px ${serif}`;
        sctx.fillText(`Ref. Laporan: ${noSurat}`, W / 2, 158);

        for (let j = 0; j < chunk.length; j++) {
          const item = chunk[j];
          const boxTop = j === 0 ? 195 : 940;
          const boxH = 695;
          const boxW = W - 172;
          sctx.strokeStyle = '#111111';
          sctx.lineWidth = 2;
          sctx.strokeRect(86, boxTop, boxW, boxH);

          sctx.textAlign = 'left';
          sctx.fillStyle = '#111111';
          sctx.font = `bold 18px ${serif}`;
          sctx.fillText(`Bukti #${i + j + 1}: ${String(item.name || 'screenshot.png').slice(0, 58)}`, 108, boxTop + 32);
          sctx.beginPath();
          sctx.moveTo(86, boxTop + 44);
          sctx.lineTo(86 + boxW, boxTop + 44);
          sctx.stroke();

          try {
            const img = await loadImage(item.dataUrl);
            const maxW = boxW - 40;
            const maxH = boxH - 68;
            const scale = Math.min(maxW / img.width, maxH / img.height, 1.5);
            const dw = img.width * scale;
            const dh = img.height * scale;
            const dx = 86 + (boxW - dw) / 2;
            const dy = boxTop + 56 + (maxH - dh) / 2;
            sctx.drawImage(img, dx, dy, dw, dh);
          } catch (_) {
            sctx.fillStyle = '#991b1b';
            sctx.fillText('Gagal memuat pratinjau gambar bukti.', 108, boxTop + 100);
          }
        }

        sctx.textAlign = 'center';
        sctx.fillStyle = '#555555';
        sctx.font = `italic 15px ${serif}`;
        sctx.fillText(`Dokumen Resmi In-Game • Ref. ${noSurat} • Kirim ke DM Threads @${THREADS_HANDLE} • Hal. ${pageNo}`, W / 2, H - 46);

        pages.push({ width: W, height: H, jpeg: dataUrlToUint8Array(cs.toDataURL('image/jpeg', 0.86)) });
      }
    }

    return pages;
  }

  function renderScreenshotThumbs() {
    const box = document.getElementById('bugSsThumbs');
    if (!box) return;
    if (!bugScreenshots.length) {
      box.innerHTML = '<div class="text-[10px] text-slate-400 italic py-1">Belum ada screenshot dilampirkan (maks. 4 gambar).</div>';
      return;
    }
    box.innerHTML = bugScreenshots.map((ss, idx) => `
      <div class="relative rounded-xl overflow-hidden border border-slate-300 bg-slate-100 h-20">
        <img src="${ss.dataUrl}" alt="${escapeHtml(ss.name)}" class="w-full h-full object-cover" loading="lazy" decoding="async" referrerpolicy="no-referrer"/>
        <button type="button" onclick="removeBugScreenshot(${idx})" class="absolute top-1 right-1 w-5 h-5 rounded-full bg-rose-600 text-white text-[10px] font-black leading-none cursor-pointer">&times;</button>
      </div>
    `).join('');
  }

  window.handleBugScreenshotUpload = function(input) {
    const files = Array.from((input && input.files) || []);
    if (!files.length) return;
    const room = 4 - bugScreenshots.length;
    if (room <= 0) {
      if (typeof showToast === 'function') showToast('Maksimal 4 screenshot per laporan PDF.');
      return;
    }
    files.slice(0, room).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        bugScreenshots.push({ name: file.name || 'screenshot.png', dataUrl: e.target.result });
        renderScreenshotThumbs();
      };
      reader.readAsDataURL(file);
    });
    input.value = '';
  };

  window.removeBugScreenshot = function(idx) {
    bugScreenshots.splice(idx, 1);
    renderScreenshotThumbs();
  };

  window.copyBugReportText = async function() {
    const cat = document.getElementById('bugCatInput')?.value || 'Bug / Error';
    const title = document.getElementById('bugTitleInput')?.value.trim() || '';
    const desc = document.getElementById('bugDescInput')?.value.trim() || '';
    const steps = document.getElementById('bugStepsInput')?.value.trim() || '';
    const reporter = document.getElementById('bugReporterInput')?.value.trim() || '';
    const text = buildPlainReportText(cat, title, desc, steps, reporter);
    try {
      await navigator.clipboard.writeText(text);
      if (typeof showToast === 'function') showToast('Format laporan disalin! Paste ke DM @' + THREADS_HANDLE);
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
      if (typeof showToast === 'function') showToast('Format laporan disalin! Paste ke DM @' + THREADS_HANDLE);
    }
  };

  window.exportBugReportPdf = async function() {
    const btn = document.getElementById('btnExportBugPdf');
    const cat = document.getElementById('bugCatInput')?.value || 'Bug / Error';
    const title = document.getElementById('bugTitleInput')?.value.trim() || '';
    const desc = document.getElementById('bugDescInput')?.value.trim() || '';
    const steps = document.getElementById('bugStepsInput')?.value.trim() || '';
    const reporter = document.getElementById('bugReporterInput')?.value.trim() || '';

    if (!desc && bugScreenshots.length === 0) {
      if (typeof showToast === 'function') showToast('Isi deskripsi bug atau lampirkan minimal 1 screenshot dulu.');
      return;
    }

    if (btn) { btn.disabled = true; btn.textContent = 'Membuat PDF...'; }
    try {
      const pages = await renderBugReportPdfPages(cat, title, desc, steps, reporter);
      const blob = buildPdfFromJpegPages(pages);
      const url = URL.createObjectURL(blob);
      const stamp = new Date().toISOString().slice(0, 10);
      const a = document.createElement('a');
      a.href = url;
      a.download = `STPL-BUG-SKAK-WNI2027-${stamp}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      if (typeof showToast === 'function') showToast('PDF berhasil diunduh! Kirim lewat DM Threads @' + THREADS_HANDLE);
    } catch (err) {
      console.error('Export PDF error:', err);
      if (typeof showToast === 'function') showToast('Gagal membuat PDF di browser ini. Gunakan Salin Laporan.');
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = 'Unduh Laporan PDF'; }
    }
  };

  window.openBugReportModal = function() {
    const d = getBugDiagnostics();
    const bodyHtml = `
      <div class="space-y-3 text-xs text-slate-800">
        <div class="rounded-xl bg-rose-50 border border-rose-200 p-2.5 text-[10.5px] leading-relaxed text-rose-950">
          Tulis masalahnya, lampirkan screenshot (opsional maks. 4), lalu klik <strong>Unduh Laporan PDF</strong>. Setelah itu kirim file PDF-nya ke DM Threads <strong>@${THREADS_HANDLE}</strong>.
        </div>

        <div class="grid grid-cols-2 gap-2">
          <div>
            <label for="bugCatInput" class="block font-mono-id text-[9px] font-bold uppercase text-slate-600 mb-0.5">Kategori</label>
            <select id="bugCatInput" class="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-[11px] font-bold bg-white">
              <option value="Bug / Error">Bug / Error</option>
              <option value="Angka / Logika Salah">Angka / Logika Salah</option>
              <option value="Tampilan / UI">Tampilan / UI</option>
              <option value="Fitur Tidak Nyambung">Fitur Tidak Nyambung</option>
              <option value="Saran Fitur">Saran Fitur</option>
            </select>
          </div>
          <div>
            <label for="bugReporterInput" class="block font-mono-id text-[9px] font-bold uppercase text-slate-600 mb-0.5">Username Threads (Opsional)</label>
            <input id="bugReporterInput" type="text" placeholder="@namamu" class="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-[11px] bg-white"/>
          </div>
        </div>

        <div>
          <label for="bugTitleInput" class="block font-mono-id text-[9px] font-bold uppercase text-slate-600 mb-0.5">Judul Singkat</label>
          <input id="bugTitleInput" type="text" placeholder="Contoh: Umur istri tidak bertambah" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 text-[11px] bg-white"/>
        </div>

        <div>
          <label for="bugDescInput" class="block font-mono-id text-[9px] font-bold uppercase text-slate-600 mb-0.5">Apa yang terjadi?</label>
          <textarea id="bugDescInput" rows="3" placeholder="Ceritakan bug yang kamu temui..." class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 text-[11px] bg-white"></textarea>
        </div>

        <div>
          <label for="bugStepsInput" class="block font-mono-id text-[9px] font-bold uppercase text-slate-600 mb-0.5">Cara memicu bug (Opsional)</label>
          <textarea id="bugStepsInput" rows="2" placeholder="Contoh: Buka Relasi → klik +1 Tahun..." class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 text-[11px] bg-white"></textarea>
        </div>

        <div class="space-y-1.5">
          <div class="flex items-center justify-between">
            <span class="font-mono-id text-[9px] font-bold uppercase text-slate-600">Lampiran Screenshot (Maks. 4)</span>
            <label class="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-[10px] font-bold cursor-pointer hover:bg-slate-700">
              + Pilih Gambar
              <input type="file" accept="image/*" multiple onchange="handleBugScreenshotUpload(this)" class="hidden"/>
            </label>
          </div>
          <div id="bugSsThumbs" class="grid grid-cols-4 gap-1.5"></div>
        </div>

        <div class="rounded-xl bg-slate-100 border border-slate-200 p-2 text-[9.5px] font-mono-id text-slate-600 leading-snug">
          <strong>Auto-Lampiran Info Game:</strong> ${escapeHtml(d.status)} • ${escapeHtml(d.mode)} • ${escapeHtml(d.domisili)} • ${escapeHtml(d.diaspora)}
        </div>

        <div class="grid grid-cols-2 gap-2 pt-1">
          <button type="button" id="btnExportBugPdf" onclick="exportBugReportPdf()" class="btn-ui bg-rose-600 hover:bg-rose-500 text-white font-display font-bold text-xs py-2.5 rounded-xl cursor-pointer">Unduh Laporan PDF</button>
          <button type="button" onclick="copyBugReportText()" class="btn-ui bg-slate-900 hover:bg-slate-800 text-white font-display font-bold text-xs py-2.5 rounded-xl cursor-pointer">Salin Teks</button>
        </div>

        <a href="${THREADS_URL}" target="_blank" rel="noopener noreferrer" class="btn-ui w-full bg-white hover:bg-slate-50 border-2 border-[#0b1220] text-[#0b1220] font-display font-extrabold text-xs py-2.5 rounded-xl inline-flex items-center justify-center gap-1.5">
          <span>Buka DM Threads @${THREADS_HANDLE} &rarr;</span>
        </a>
        <button type="button" onclick="openSettingsModal()" class="w-full text-center text-[10px] font-bold text-slate-500 hover:text-slate-800 py-1 cursor-pointer">&larr; Kembali ke Settings</button>
      </div>
    `;
    if (typeof openModal === 'function') {
      openModal('Lapor Bug → @' + THREADS_HANDLE, bodyHtml);
      setTimeout(renderScreenshotThumbs, 30);
    }
  };
})();
