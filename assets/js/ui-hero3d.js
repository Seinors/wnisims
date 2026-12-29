(function() {
  const TAB_META = {
    'view-karir': {
      code: 'DIKTI • RI',
      title: 'Pendidikan & Riset',
      sub: 'Kurikulum Nasional • S1/S2/S3 • LPDP',
      bg: 'linear-gradient(135deg, #0b192c 0%, #132c4d 58%, #0f2036 100%)',
      accent: '#f59e0b',
      mode: 'prism',
      svg: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2.5 9 2.5 12 0v-5"/></svg>'
    },
    'view-kerja': {
      code: 'KEMNAKER • RI',
      title: 'Karier & Bisnis',
      sub: 'Korporasi • Usaha • Ekonomi Riil',
      bg: 'linear-gradient(135deg, #0c171e 0%, #143039 58%, #0d1f26 100%)',
      accent: '#10b981',
      mode: 'skyline',
      svg: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>'
    },
    'view-aset': {
      code: 'PORTOFOLIO • RI',
      title: 'Aset & Properti',
      sub: 'Real Estate • Tanah • Valuasi Bersih',
      bg: 'linear-gradient(135deg, #171412 0%, #2a241d 58%, #181410 100%)',
      accent: '#eab308',
      mode: 'blocks',
      svg: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>'
    },
    'view-politik': {
      code: 'DPR/MPR • RI',
      title: 'Politik & Negara',
      sub: 'Legislasi • Kabinet • Berita Nasional',
      bg: 'linear-gradient(135deg, #250b0e 0%, #4b141a 58%, #1f090c 100%)',
      accent: '#fbbf24',
      mode: 'hemicycle',
      svg: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M3 21h18M4 18h16M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2l9 5H3z"/></svg>'
    },
    'view-dokumen': {
      code: 'DUKCAPIL • RI',
      title: 'Identitas & Legal',
      sub: 'e-KTP • SIM • Paspor • Arsip Sipil',
      bg: 'linear-gradient(135deg, #0b1a2e 0%, #163358 58%, #0a1829 100%)',
      accent: '#60a5fa',
      mode: 'guilloche',
      svg: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="11" r="2"/><path d="M14 10h4M14 14h4"/></svg>'
    },
    'view-pajak': {
      code: 'DJP • CORETAX',
      title: 'Perpajakan Nasional',
      sub: 'SPT Tahunan • NPWP • Bukti Lapor BPE',
      bg: 'linear-gradient(135deg, #0b1d22 0%, #11363f 58%, #09171b 100%)',
      accent: '#2dd4bf',
      mode: 'cube',
      svg: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>'
    },
    'view-signal': {
      code: 'KORLANTAS • RI',
      title: 'SIGNAL & Kendaraan',
      sub: 'STNK • Pajak PKB • Samsat Digital',
      bg: 'linear-gradient(135deg, #0a1828 0%, #132d4c 58%, #091421 100%)',
      accent: '#38bdf8',
      mode: 'radar',
      svg: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><path d="M12 12l5-5M12 7v5"/></svg>'
    },
    'view-medis': {
      code: 'KEMENKES • RI',
      title: 'Layanan Medis',
      sub: 'Rekam Medis • BPJS • Kebugaran',
      bg: 'linear-gradient(135deg, #082022 0%, #0e3a3d 58%, #07191a 100%)',
      accent: '#34d399',
      mode: 'ecg',
      svg: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M3 12h4l2.5-6 4 12 2.5-6H21"/></svg>'
    },
    'view-kehidupan': {
      code: 'KEHIDUPAN • WNI',
      title: 'Kehidupan & Hukum',
      sub: 'Gaya Hidup • Waris • Pensiun',
      bg: 'linear-gradient(135deg, #1f1713 0%, #3a271f 58%, #1a120e 100%)',
      accent: '#fb923c',
      mode: 'compass',
      svg: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><polygon points="16 8 14 14 8 16 10 10 16 8"/></svg>'
    },
    'view-relasi': {
      code: 'RELASI • KELUARGA',
      title: 'Relasi & Silsilah',
      sub: 'Pasangan • Keluarga • Jaringan Sosial',
      bg: 'linear-gradient(135deg, #211019 0%, #3d1c2e 58%, #1a0c14 100%)',
      accent: '#f472b6',
      mode: 'network',
      svg: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="9" cy="8" r="3"/><circle cx="16" cy="9" r="2.5"/><path d="M3 19c0-3 2.5-5 6-5s6 2 6 5M14.5 14.5c2.8 0 5 1.7 5 4.5"/></svg>'
    },
    'view-diaspora': {
      code: 'KEMLU • PWNI',
      title: 'Diaspora Global',
      sub: '28 Negara • Lapor Diri • PR & Paspor',
      bg: 'linear-gradient(135deg, #071628 0%, #0d2b4e 58%, #061322 100%)',
      accent: '#22d3ee',
      mode: 'globe',
      svg: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>'
    },
    'view-arsip': {
      code: 'ANRI • ARSIP',
      title: 'Arsip & Kronik',
      sub: 'Riwayat Hidup • Generasi • Dokumentasi',
      bg: 'linear-gradient(135deg, #1b1815 0%, #322c24 58%, #171411 100%)',
      accent: '#d6c198',
      mode: 'timeline',
      svg: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4"/></svg>'
    },
    'view-garage': {
      code: 'DEALERSHIP • RI',
      title: 'Garasi & Koleksi',
      sub: 'Katalog Resmi • Showroom • Perawatan',
      bg: 'linear-gradient(135deg, #101318 0%, #1e2530 58%, #0c0e12 100%)',
      accent: '#94a3b8',
      mode: 'grid3d',
      svg: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M3 14l2-5h14l2 5v4h-2v-2H5v2H3v-4z"/><circle cx="7.5" cy="15.5" r="1"/><circle cx="16.5" cy="15.5" r="1"/></svg>'
    },
    'view-profil': {
      code: 'BIOMETRIK • WNI',
      title: 'Profil Warga',
      sub: 'Identitas Inti • Statistik • Status',
      bg: 'linear-gradient(135deg, #0d121a 0%, #1c2738 58%, #0b0f16 100%)',
      accent: '#a5b4fc',
      mode: 'guilloche',
      svg: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 4-6 8-6s8 2 8 6"/></svg>'
    },
    'view-fbmarket': {
      code: 'PASAR • WNI',
      title: 'Marketplace',
      sub: 'Jual Beli Langsung • Verifikasi Aset',
      bg: 'linear-gradient(135deg, #0d1b2a 0%, #1b3650 58%, #0b1622 100%)',
      accent: '#38bdf8',
      mode: 'blocks',
      svg: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>'
    },
    'view-asisten': {
      code: 'ASISTEN • WNI',
      title: 'Asisten & Butler',
      sub: 'Penjadwalan • Automasi • Ringkasan',
      bg: 'linear-gradient(135deg, #16141d 0%, #2b2538 58%, #121017 100%)',
      accent: '#c084fc',
      mode: 'waves',
      svg: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M4 12h2M8 7v10M12 4v16M16 7v10M20 12h-2"/></svg>'
    }
  };

  function getDateStamp() {
    if (typeof window.getGameDateStr === 'function') return window.getGameDateStr(true);
    return 'TA 2026/2027';
  }

  function ensureHeroInView(viewId) {
    const meta = TAB_META[viewId];
    if (!meta) return null;
    const view = document.getElementById(viewId);
    if (!view) return null;
    let hero = view.querySelector(':scope > .wni-3d-hero');
    if (!hero) {
      hero = document.createElement('div');
      hero.className = 'wni-3d-hero';
      hero.dataset.mode = meta.mode;
      hero.dataset.accent = meta.accent;
      hero.style.background = meta.bg;
      hero.style.setProperty('--wni-hero-accent', meta.accent);
      hero.innerHTML = `
        <canvas></canvas>
        <div class="wni-3d-hero-grain"></div>
        <div class="wni-3d-hero-content">
          <div class="wni-3d-hero-top">
            <span class="wni-3d-code-badge"><span class="wni-3d-live-dot"></span>${meta.code}</span>
            <span class="wni-3d-date-chip">${getDateStamp()}</span>
          </div>
          <div class="wni-3d-title-wrap">
            <div>
              <div class="wni-3d-title">${meta.title}</div>
              <div class="wni-3d-sub">${meta.sub}</div>
            </div>
            <div class="wni-3d-emblem">${meta.svg}</div>
          </div>
        </div>
        <div class="wni-3d-rail"></div>
      `;
      // Subtle 3D perspective tilt interaction
      hero.addEventListener('pointermove', (e) => {
        const r = hero.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / (r.width || 1) - 0.5) * 2;
        const ny = ((e.clientY - r.top) / (r.height || 1) - 0.5) * 2;
        hero.style.transform = `perspective(900px) rotateX(${(-ny * 3.5).toFixed(2)}deg) rotateY(${(nx * 4).toFixed(2)}deg)`;
      });
      hero.addEventListener('pointerleave', () => { hero.style.transform = ''; });
      view.insertBefore(hero, view.firstChild);
    } else {
      const dc = hero.querySelector('.wni-3d-date-chip');
      if (dc) dc.textContent = getDateStamp();
    }
    return hero;
  }

  function hexAlpha(hex, a) {
    const h = hex.replace('#', '');
    const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
    return `rgba(${r},${g},${b},${a})`;
  }

  function drawScene(ctx, w, h, t, mode, accent) {
    ctx.clearRect(0, 0, w, h);
    const cx = w * 0.78;
    const cy = h * 0.52;

    if (mode === 'globe') {
      const R = Math.min(w, h) * 0.62;
      ctx.save();
      ctx.strokeStyle = hexAlpha(accent, 0.24);
      ctx.lineWidth = 1;
      for (let lat = -60; lat <= 60; lat += 20) {
        const ry = Math.sin(lat * Math.PI / 180) * R;
        const rx = Math.cos(lat * Math.PI / 180) * R;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, rx * 0.28, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (let lon = 0; lon < 6; lon++) {
        const ang = (t * 0.35 + lon * Math.PI / 6);
        const rx = Math.cos(ang) * R;
        ctx.beginPath();
        ctx.ellipse(cx, cy, Math.abs(rx), R, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = hexAlpha(accent, 0.55); ctx.lineWidth = 1.3; ctx.stroke();
      // Flight arcs radiating from Jakarta node
      const jx = cx - R * 0.12, jy = cy + R * 0.18;
      for (let i = 0; i < 4; i++) {
        const a = t * 0.5 + i * 1.4;
        const tx = cx + Math.cos(a) * R * 0.72, ty = cy + Math.sin(a * 0.8) * R * 0.58;
        ctx.beginPath(); ctx.moveTo(jx, jy);
        ctx.quadraticCurveTo(cx, cy - R * 0.55, tx, ty);
        ctx.strokeStyle = hexAlpha('#ffffff', 0.38); ctx.stroke();
        ctx.beginPath(); ctx.arc(tx, ty, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = accent; ctx.fill();
      }
      ctx.restore();
    } else if (mode === 'prism') {
      ctx.save();
      for (let i = 0; i < 3; i++) {
        const a = t * (0.4 + i * 0.18) + i * 1.05;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 48 + i * 16, 16 + i * 5, a * 0.5, 0, Math.PI * 2);
        ctx.strokeStyle = hexAlpha(accent, 0.36 - i * 0.08);
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
      // Rotating 3D octahedron wireframe
      const r = 28;
      const pts = [
        [0, -1, 0], [0, 1, 0],
        [Math.cos(t), 0, Math.sin(t)],
        [Math.cos(t + Math.PI / 2), 0, Math.sin(t + Math.PI / 2)],
        [Math.cos(t + Math.PI), 0, Math.sin(t + Math.PI)],
        [Math.cos(t + 3 * Math.PI / 2), 0, Math.sin(t + 3 * Math.PI / 2)]
      ].map(([x, y, z]) => [cx + x * r * (1 + z * 0.15), cy + y * r * 0.92 + z * 6]);
      const edges = [[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,3],[3,4],[4,5],[5,2]];
      ctx.strokeStyle = hexAlpha('#ffffff', 0.5); ctx.lineWidth = 1.1;
      edges.forEach(([i, j]) => { ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[j][0], pts[j][1]); ctx.stroke(); });
      ctx.restore();
    } else if (mode === 'cube') {
      const sz = 24;
      const verts = [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
      const rx = t * 0.55, ry = t * 0.85;
      const proj = verts.map(([x, y, z]) => {
        const y1 = y * Math.cos(rx) - z * Math.sin(rx), z1 = y * Math.sin(rx) + z * Math.cos(rx);
        const x2 = x * Math.cos(ry) + z1 * Math.sin(ry), z2 = -x * Math.sin(ry) + z1 * Math.cos(ry);
        const s = sz / (1 + z2 * 0.18);
        return [cx + x2 * s, cy + y1 * s];
      });
      ctx.strokeStyle = hexAlpha(accent, 0.55); ctx.lineWidth = 1.25;
      [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]].forEach(([a, b]) => {
        ctx.beginPath(); ctx.moveTo(proj[a][0], proj[a][1]); ctx.lineTo(proj[b][0], proj[b][1]); ctx.stroke();
      });
      // Ledger grid background
      ctx.strokeStyle = hexAlpha('#ffffff', 0.08); ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 28) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let y = 0; y < h; y += 22) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    } else if (mode === 'ecg') {
      ctx.strokeStyle = hexAlpha(accent, 0.12); ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 24) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let y = 0; y < h; y += 24) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
      ctx.beginPath();
      for (let x = 0; x <= w; x += 3) {
        const p = ((x + t * 88) % 130) / 130;
        let y = 0;
        if (p > 0.36 && p < 0.42) y = -6;
        else if (p >= 0.42 && p < 0.46) y = 9;
        else if (p >= 0.46 && p < 0.51) y = -30;
        else if (p >= 0.51 && p < 0.55) y = 14;
        else if (p >= 0.62 && p < 0.72) y = -7 * Math.sin((p - 0.62) / 0.1 * Math.PI);
        if (x === 0) ctx.moveTo(x, cy + y); else ctx.lineTo(x, cy + y);
      }
      ctx.strokeStyle = hexAlpha(accent, 0.85); ctx.lineWidth = 1.8; ctx.stroke();
    } else if (mode === 'guilloche') {
      ctx.save();
      for (let k = 0; k < 5; k++) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 4) {
          const y = cy + Math.sin(x * 0.025 + t * 0.8 + k * 0.7) * 20 + Math.cos(x * 0.055 - t * 0.5 + k) * 9;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = hexAlpha(k % 2 ? accent : '#ffffff', 0.18 + (k === 2 ? 0.16 : 0));
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
      ctx.restore();
    } else if (mode === 'hemicycle') {
      ctx.save();
      for (let r = 24; r <= 96; r += 16) {
        ctx.beginPath();
        ctx.arc(cx, h + 12, r, Math.PI * 1.05, Math.PI * 1.95);
        ctx.strokeStyle = hexAlpha(accent, 0.28 + Math.sin(t + r * 0.1) * 0.1);
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
      for (let i = 0; i < 18; i++) {
        const a = Math.PI * 1.08 + i * (Math.PI * 0.84 / 17);
        const px = cx + Math.cos(a) * 60, py = h + 12 + Math.sin(a) * 60;
        ctx.beginPath(); ctx.arc(px, py, 2, 0, Math.PI * 2);
        ctx.fillStyle = hexAlpha('#ffffff', 0.35 + 0.35 * Math.sin(t * 2 + i * 0.5));
        ctx.fill();
      }
      ctx.restore();
    } else if (mode === 'radar') {
      for (let r = 18; r <= 82; r += 20) {
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = hexAlpha(accent, 0.24); ctx.lineWidth = 1; ctx.stroke();
      }
      const ang = t * 1.4;
      ctx.beginPath(); ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, 82, ang - 0.55, ang);
      ctx.closePath();
      ctx.fillStyle = hexAlpha(accent, 0.22); ctx.fill();
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ang) * 82, cy + Math.sin(ang) * 82);
      ctx.strokeStyle = accent; ctx.lineWidth = 1.5; ctx.stroke();
    } else if (mode === 'skyline' || mode === 'blocks') {
      const bars = 9;
      for (let i = 0; i < bars; i++) {
        const bw = 14, gap = 6;
        const x = w - 190 + i * (bw + gap);
        const bh = 22 + ((i * 23 + 17) % 52) + Math.sin(t * 1.2 + i * 0.7) * 8;
        ctx.fillStyle = hexAlpha(accent, 0.14 + (i % 3) * 0.08);
        ctx.fillRect(x, h - bh, bw, bh);
        ctx.strokeStyle = hexAlpha(accent, 0.48);
        ctx.lineWidth = 1;
        ctx.strokeRect(x, h - bh, bw, bh);
      }
    } else if (mode === 'network') {
      const pts = Array.from({ length: 10 }, (_, i) => [
        w * 0.45 + Math.sin(t * 0.4 + i * 1.9) * (w * 0.24) + (i % 3) * 32,
        cy + Math.cos(t * 0.5 + i * 1.3) * 36
      ]);
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]);
          if (d < 92) {
            ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[j][0], pts[j][1]);
            ctx.strokeStyle = hexAlpha(accent, (1 - d / 92) * 0.45); ctx.lineWidth = 1; ctx.stroke();
          }
        }
        ctx.beginPath(); ctx.arc(pts[i][0], pts[i][1], 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff'; ctx.fill();
      }
    } else if (mode === 'compass') {
      const R = 42;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = hexAlpha(accent, 0.35); ctx.lineWidth = 1.2; ctx.stroke();
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(Math.sin(t * 0.6) * 0.25 + t * 0.15);
      ctx.beginPath(); ctx.moveTo(0, -R + 6); ctx.lineTo(7, 0); ctx.lineTo(0, R - 6); ctx.lineTo(-7, 0); ctx.closePath();
      ctx.strokeStyle = hexAlpha('#ffffff', 0.65); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -R + 6); ctx.lineTo(5, 0); ctx.lineTo(-5, 0); ctx.closePath();
      ctx.fillStyle = hexAlpha(accent, 0.65); ctx.fill();
      ctx.restore();
    } else if (mode === 'grid3d') {
      ctx.strokeStyle = hexAlpha(accent, 0.22); ctx.lineWidth = 1;
      for (let i = -8; i <= 8; i++) {
        ctx.beginPath(); ctx.moveTo(w * 0.5 + i * 16, h * 0.42); ctx.lineTo(w * 0.5 + i * 64, h); ctx.stroke();
      }
      for (let j = 0; j < 6; j++) {
        const y = h * 0.42 + Math.pow(((j + (t * 0.5) % 1) / 6), 1.55) * (h * 0.58);
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }
    } else {
      // timeline / waves
      for (let k = 0; k < 4; k++) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 6) {
          const y = cy + Math.sin(x * 0.018 + t * 1.1 + k * 0.9) * (10 + k * 5);
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = hexAlpha(k === 0 ? accent : '#ffffff', 0.28 - k * 0.04);
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
    }
  }

  let rafId = null;
  let lastActiveHero = null;
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function renderFrame(ts) {
    const t = ts * 0.001;
    let activeHero = null;
    for (const viewId of Object.keys(TAB_META)) {
      const v = document.getElementById(viewId);
      if (v && !v.classList.contains('hidden')) {
        activeHero = ensureHeroInView(viewId);
        break;
      }
    }
    if (activeHero) {
      lastActiveHero = activeHero;
      const cv = activeHero.querySelector('canvas');
      if (cv) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = activeHero.clientWidth || 360;
        const h = activeHero.clientHeight || 118;
        if (cv.width !== Math.floor(w * dpr) || cv.height !== Math.floor(h * dpr)) {
          cv.width = Math.floor(w * dpr);
          cv.height = Math.floor(h * dpr);
        }
        const ctx = cv.getContext('2d');
        if (ctx) {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          drawScene(ctx, w, h, reduceMotion ? 0 : t, activeHero.dataset.mode, activeHero.dataset.accent || '#38bdf8');
        }
      }
    }
    if (!reduceMotion) rafId = requestAnimationFrame(renderFrame);
  }

  function startLoop() {
    Object.keys(TAB_META).forEach(ensureHeroInView);
    if (!rafId) rafId = requestAnimationFrame(renderFrame);
  }

  // Re-attach hero automatically whenever openApp switches tabs or re-renders content
  function hookOpenApp() {
    if (typeof window.openApp !== 'function' || window.openApp.__hero3dHooked) return;
    const orig = window.openApp;
    const wrapped = function(appId) {
      const r = orig.apply(this, arguments);
      setTimeout(() => { ensureHeroInView('view-' + appId); }, 40);
      return r;
    };
    wrapped.__hero3dHooked = true;
    window.openApp = wrapped;
  }

  function boot() {
    startLoop();
    hookOpenApp();
    let tries = 0;
    const iv = setInterval(() => {
      tries++;
      hookOpenApp();
      Object.keys(TAB_META).forEach((id) => {
        const v = document.getElementById(id);
        if (v && !v.classList.contains('hidden')) ensureHeroInView(id);
      });
      if (tries >= 10) clearInterval(iv);
    }, 300);
    // Keep hero pinned if any tab calls innerHTML = ...
    Object.keys(TAB_META).forEach((id) => {
      const v = document.getElementById(id);
      if (!v || v.__heroObs) return;
      v.__heroObs = new MutationObserver(() => {
        if (!v.querySelector(':scope > .wni-3d-hero')) ensureHeroInView(id);
      });
      v.__heroObs.observe(v, { childList: true });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else setTimeout(boot, 100);
})();
