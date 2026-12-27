
(function() {
  const LS_KEY = 'wni_bgm_genre_v1';
  const GENRES = {
    lofi: {
      label: 'Lo-Fi',
      tempoMs: 520,
      filterHz: 1100,
      chordWave: 'sine',
      leadWave: 'triangle',
      bassWave: 'sine',
      gain: 0.24,
      perc: 'soft',
      mp3: 'audio/study_and_relax.mp3',
      trackTitle: 'Study And Relax',
      trackDesc: '3:43 • Calming • Sax, piano, bass',
      trackUrl: 'https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1900030&Search=Search',
      chords: [
        [220.00, 261.63, 329.63, 392.00], // Am7
        [174.61, 220.00, 261.63, 329.63], // Fmaj7
        [196.00, 246.94, 293.66, 349.23], // G7
        [164.81, 196.00, 246.94, 293.66]  // Em7
      ],
      melody: [440, 0, 392, 329.63, 349.23, 0, 392, 0, 440, 523.25, 0, 392, 329.63, 0, 293.66, 0],
      bass: [110.00, 0, 0, 110.00, 87.31, 0, 0, 87.31, 98.00, 0, 0, 98.00, 82.41, 0, 0, 82.41]
    },
    rock: {
      label: 'Rock',
      tempoMs: 185,
      filterHz: 3200,
      chordWave: 'sawtooth',
      leadWave: 'sawtooth',
      bassWave: 'square',
      gain: 0.13,
      perc: 'rock',
      mp3: 'audio/delay_rock.mp3',
      trackTitle: 'Delay Rock',
      trackDesc: '2:59 • 112 BPM • Gitar elektrik, bass, drum',
      trackUrl: 'https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100262&Search=Search',
      chords: [
        [164.81, 246.94, 329.63], // E5
        [164.81, 246.94, 329.63], // E5
        [196.00, 293.66, 392.00], // G5
        [146.83, 220.00, 293.66]  // D5
      ],
      melody: [659.25, 659.25, 0, 587.33, 659.25, 0, 783.99, 0, 739.99, 0, 659.25, 587.33, 523.25, 587.33, 659.25, 0],
      bass: [82.41, 82.41, 82.41, 0, 82.41, 82.41, 98.00, 0, 98.00, 98.00, 98.00, 0, 73.42, 73.42, 73.42, 0]
    },
    jazz: {
      label: 'Jazz',
      tempoMs: 260,
      filterHz: 2100,
      chordWave: 'triangle',
      leadWave: 'sine',
      bassWave: 'triangle',
      gain: 0.22,
      perc: 'swing',
      mp3: 'audio/off_to_osaka.mp3',
      trackTitle: 'Off to Osaka',
      trackDesc: '1:50 • Bright • Piano, sax, terompet, vibraphone',
      trackUrl: 'https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100128&Search=Search',
      chords: [
        [293.66, 349.23, 440.00, 523.25, 659.25], // Dm9
        [196.00, 246.94, 349.23, 440.00, 493.88], // G13
        [261.63, 329.63, 392.00, 493.88, 587.33], // Cmaj9
        [220.00, 261.63, 329.63, 392.00, 493.88]  // Am9
      ],
      melody: [587.33, 0, 659.25, 783.99, 739.99, 0, 659.25, 587.33, 523.25, 0, 493.88, 440.00, 493.88, 587.33, 0, 523.25],
      bass: [146.83, 164.81, 174.61, 185.00, 196.00, 220.00, 246.94, 233.08, 130.81, 146.83, 164.81, 174.61, 110.00, 123.47, 130.81, 138.59]
    },
    indie: {
      label: 'Indie',
      tempoMs: 240,
      filterHz: 2600,
      chordWave: 'triangle',
      leadWave: 'triangle',
      bassWave: 'sine',
      gain: 0.21,
      perc: 'none',
      mp3: 'audio/clear_air.mp3',
      trackTitle: 'Clear Air',
      trackDesc: '3:04 • 68 BPM • Gitar akustik & soft piano',
      trackUrl: 'https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100626&Search=Search',
      chords: [
        [293.66, 369.99, 440.00, 554.37], // Dmaj7
        [220.00, 277.18, 329.63, 440.00], // A
        [246.94, 293.66, 369.99, 440.00], // Bm7
        [196.00, 246.94, 293.66, 369.99]  // Gmaj7
      ],
      melody: [587.33, 739.99, 880.00, 739.99, 554.37, 659.25, 880.00, 659.25, 493.88, 587.33, 739.99, 587.33, 392.00, 493.88, 739.99, 493.88],
      bass: [146.83, 0, 146.83, 0, 110.00, 0, 110.00, 0, 123.47, 0, 123.47, 0, 98.00, 0, 98.00, 0]
    },
    classical: {
      label: 'Classical',
      tempoMs: 430,
      filterHz: 1800,
      chordWave: 'sine',
      leadWave: 'sine',
      bassWave: 'sine',
      gain: 0.24,
      perc: 'none',
      mp3: 'audio/gymnopedie_no_1.mp3',
      trackTitle: 'Gymnopedie No. 1',
      trackDesc: '3:07 • Famous Classics • Piano',
      trackUrl: 'https://incompetech.com/music/royalty-free/index.html?Search=Search&isrc=USUAN1100787',
      // Inspired by slow Gmaj7 - Dmaj7 Gymnopédie cadence
      chords: [
        [246.94, 293.66, 369.99],
        [220.00, 277.18, 369.99],
        [246.94, 293.66, 369.99],
        [220.00, 277.18, 369.99]
      ],
      melody: [0, 739.99, 880.00, 830.61, 739.99, 554.37, 493.88, 554.37, 587.33, 0, 0, 440.00, 0, 739.99, 880.00, 0],
      bass: [196.00, 0, 0, 0, 146.83, 0, 0, 0, 196.00, 0, 0, 0, 146.83, 0, 0, 0]
    }
  };

  let curGenre = 'lofi';
  try {
    const saved = localStorage.getItem(LS_KEY);
    if (saved && GENRES[saved]) curGenre = saved;
  } catch (e) { if (window.__wniRecordSilentErr) window.__wniRecordSilentErr(e); }

  let gCtx = null;
  let gMaster = null;
  let gFilter = null;
  let gTimer = null;
  let gStep = 0;
  let gPlaying = false;
  let gMode = 'off'; // 'mp3' | 'synth' | 'off'
  let gReqId = 0;
  const mp3Audio = new Audio();
  mp3Audio.loop = true;
  mp3Audio.volume = 0.55;
  mp3Audio.preload = 'none';

  const killLegacyBgm = () => {
    try {
      if (typeof window.__stopLegacyBgm === 'function') window.__stopLegacyBgm(true);
    } catch (e) { if (window.__wniRecordSilentErr) window.__wniRecordSilentErr(e); }
    try {
      if (typeof bgmTimer !== 'undefined' && bgmTimer) { clearInterval(bgmTimer); bgmTimer = null; }
      if (typeof bgmAudioEl !== 'undefined' && bgmAudioEl) { bgmAudioEl.pause(); }
      if (typeof bgmPlaying !== 'undefined') { bgmPlaying = false; }
    } catch (e) { if (window.__wniRecordSilentErr) window.__wniRecordSilentErr(e); }
  };

  const syncHeaderBgmButtons = () => {
    const label = gPlaying ? `${GENRES[curGenre].label}` : 'BGM';
    document.querySelectorAll('.bgm-toggle-btn').forEach((b) => {
      b.innerHTML = gPlaying
        ? `<span class="eq-bars playing"><i></i><i></i><i></i></span><span>${label}</span>`
        : `<span class="eq-bars"><i></i><i></i><i></i></span><span>BGM</span>`;
      if (b.id === 'bgmToggleBtn') {
        b.className = gPlaying
          ? 'bgm-toggle-btn font-mono-id text-[10px] bg-emerald-500 text-white font-bold px-2 py-0.5 rounded-full cursor-pointer'
          : 'bgm-toggle-btn font-mono-id text-[10px] bg-white/15 border border-white/30 text-white font-bold px-2 py-0.5 rounded-full cursor-pointer';
      } else {
        b.className = gPlaying
          ? 'bgm-toggle-btn btn-ui bg-emerald-600 text-white rounded-xl px-2.5 py-1.5 text-[10px] font-bold shrink-0 inline-flex items-center gap-1'
          : 'bgm-toggle-btn btn-ui bg-slate-100 text-slate-800 rounded-xl px-2.5 py-1.5 text-[10px] font-mono-id font-bold shrink-0 inline-flex items-center gap-1';
      }
    });
  };

  const ensureCtx = (filterHz) => {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!gCtx) {
      gCtx = new AC();
      gFilter = gCtx.createBiquadFilter();
      gFilter.type = 'lowpass';
      gFilter.frequency.value = filterHz || 2000;
      gMaster = gCtx.createGain();
      gMaster.gain.value = 0.6;
      gFilter.connect(gMaster);
      gMaster.connect(gCtx.destination);
    } else if (gFilter && filterHz) {
      gFilter.frequency.setValueAtTime(filterHz, gCtx.currentTime);
    }
    if (gCtx.state === 'suspended') gCtx.resume();
    return gCtx;
  };

  const playNote = (freq, dur, vol, wave) => {
    if (!gCtx || !gFilter || !freq || freq <= 0) return;
    const now = gCtx.currentTime;
    const osc = gCtx.createOscillator();
    const gn = gCtx.createGain();
    osc.type = wave || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gn.gain.setValueAtTime(0.0001, now);
    gn.gain.exponentialRampToValueAtTime(Math.max(0.001, vol), now + 0.02);
    gn.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gn);
    gn.connect(gFilter);
    osc.start(now);
    osc.stop(now + dur + 0.03);
  };

  const playKick = (vol) => {
    if (!gCtx || !gMaster) return;
    const now = gCtx.currentTime;
    const osc = gCtx.createOscillator();
    const gn = gCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.11);
    gn.gain.setValueAtTime(vol, now);
    gn.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    osc.connect(gn);
    gn.connect(gMaster);
    osc.start(now);
    osc.stop(now + 0.15);
  };

  const playHat = (vol, dur) => {
    if (!gCtx || !gMaster) return;
    const sampleCount = Math.floor(gCtx.sampleRate * (dur || 0.04));
    const buf = gCtx.createBuffer(1, sampleCount, gCtx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) data[i] = Math.random() * 2 - 1;
    const src = gCtx.createBufferSource();
    src.buffer = buf;
    const hp = gCtx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 6500;
    const gn = gCtx.createGain();
    const now = gCtx.currentTime;
    gn.gain.setValueAtTime(vol, now);
    gn.gain.exponentialRampToValueAtTime(0.0001, now + (dur || 0.04));
    src.connect(hp);
    hp.connect(gn);
    gn.connect(gMaster);
    src.start(now);
  };

  const stopSynthOnly = () => {
    if (gTimer) { clearInterval(gTimer); gTimer = null; }
  };

  const stopGenreBgm = (silent) => {
    gReqId += 1;
    gPlaying = false;
    gMode = 'off';
    stopSynthOnly();
    killLegacyBgm();
    try {
      mp3Audio.pause();
      mp3Audio.removeAttribute('src');
      mp3Audio.load();
    } catch (e) { if (window.__wniRecordSilentErr) window.__wniRecordSilentErr(e); }
    syncHeaderBgmButtons();
    if (!silent && typeof window.showToast === 'function') window.showToast('BGM dimatikan.');
    renderGenreBar();
  };

  const startSynthFallback = (key, reqId, toastMsg) => {
    if (reqId !== gReqId) return;
    const g = GENRES[key];
    stopSynthOnly();
    killLegacyBgm();
    try {
      if (!ensureCtx(g.filterHz)) {
        if (typeof window.showToast === 'function') window.showToast('Browser tidak mendukung audio.');
        return;
      }
      gPlaying = true;
      gMode = 'synth';
      gStep = 0;
      const tick = () => {
        if (!gPlaying || gMode !== 'synth' || (window.state && window.state.dead)) { stopGenreBgm(true); return; }
        const ci = Math.floor(gStep / 4) % g.chords.length;
        if (gStep % 4 === 0) {
          g.chords[ci].forEach((f, idx) => playNote(f, (g.tempoMs * 3.8) / 1000, g.gain * (idx === 0 ? 0.42 : 0.22), g.chordWave));
        }
        const mel = g.melody[gStep % g.melody.length];
        if (mel) playNote(mel, (g.tempoMs * 1.15) / 1000, g.gain * 0.65, g.leadWave);
        const bs = g.bass[gStep % g.bass.length];
        if (bs) playNote(bs, (g.tempoMs * 0.85) / 1000, g.gain * 0.55, g.bassWave);
        if (g.perc === 'rock') {
          if (gStep % 4 === 0 || gStep % 4 === 2) playKick(0.24);
          if (gStep % 2 === 1) playHat(0.08, 0.05);
        } else if (g.perc === 'swing') {
          if (gStep % 4 === 0) playKick(0.09);
          playHat(gStep % 2 === 0 ? 0.045 : 0.025, 0.035);
        } else if (g.perc === 'soft') {
          if (gStep % 4 === 0) playKick(0.08);
          if (gStep % 4 === 2) playHat(0.025, 0.03);
        }
        gStep += 1;
      };
      tick();
      gTimer = setInterval(tick, g.tempoMs);
      syncHeaderBgmButtons();
      if (typeof window.showToast === 'function') window.showToast(toastMsg || `BGM ${g.label} aktif (Synth).`);
      renderGenreBar();
    } catch (e) {
      if (window.__wniRecordSilentErr) window.__wniRecordSilentErr(e);
    }
  };

  const startGenreBgm = (genreKey) => {
    const key = GENRES[genreKey] ? genreKey : curGenre;
    curGenre = key;
    try { localStorage.setItem(LS_KEY, key); } catch (e) { if (window.__wniRecordSilentErr) window.__wniRecordSilentErr(e); }
    const g = GENRES[key];
    stopGenreBgm(true);
    const myReq = gReqId;
    gPlaying = true;
    gMode = 'mp3';
    syncHeaderBgmButtons();
    let fellBack = false;
    const fallbackNow = () => {
      if (fellBack || myReq !== gReqId) return;
      fellBack = true;
      startSynthFallback(key, myReq, `BGM ${g.label} aktif (Fallback Synth).`);
    };
    mp3Audio.onerror = () => fallbackNow();
    try {
      mp3Audio.src = (window.__WNI_BGM_DATA && window.__WNI_BGM_DATA[key]) ? window.__WNI_BGM_DATA[key] : g.mp3;
      mp3Audio.loop = true;
      mp3Audio.volume = 0.55;
      const p = mp3Audio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          if (myReq !== gReqId || fellBack) return;
          gPlaying = true;
          gMode = 'mp3';
          syncHeaderBgmButtons();
          if (typeof window.showToast === 'function') window.showToast(`BGM ${g.label}: ${g.trackTitle}`);
          renderGenreBar();
        }).catch(() => fallbackNow());
      } else {
        syncHeaderBgmButtons();
        if (typeof window.showToast === 'function') window.showToast(`BGM ${g.label}: ${g.trackTitle}`);
        renderGenreBar();
      }
    } catch (e) {
      if (window.__wniRecordSilentErr) window.__wniRecordSilentErr(e);
      fallbackNow();
    }
  };

  window.openBgmPickerModal = () => {
    const cards = Object.entries(GENRES).map(([k, info]) => {
      const isNow = curGenre === k && gPlaying;
      const badge = isNow ? (gMode === 'mp3' ? 'AKTIF' : 'SYNTH') : 'PUTAR';
      return `<div class="w-full p-2.5 rounded-2xl border-2 transition flex items-center justify-between gap-2 ${isNow ? 'bg-amber-50 border-amber-400 text-slate-900' : 'bg-white border-slate-200 hover:border-slate-400 text-slate-800'}">
        <button type="button" onclick="window.setBgmGenre('${k}');if(typeof window.closeModal==='function')window.closeModal();" class="flex-1 text-left cursor-pointer min-w-0">
          <div class="font-extrabold text-xs">${info.label} &bull; <span class="font-semibold text-slate-700">${info.trackTitle}</span></div>
          <div class="text-[10px] text-slate-500 truncate">${info.trackDesc}</div>
          <div class="text-[9.5px] text-emerald-600 font-semibold truncate">&#10003; MP3 tertanam (45s loop)</div>
        </button>
        <div class="flex flex-col items-end gap-1 shrink-0">
          <button type="button" onclick="window.setBgmGenre('${k}');if(typeof window.closeModal==='function')window.closeModal();" class="px-2 py-0.5 rounded-full text-[9.5px] font-extrabold cursor-pointer ${isNow ? 'bg-emerald-500 text-white' : 'bg-slate-900 text-amber-300'}">${badge}</button>
          <a href="${info.trackUrl}" target="_blank" rel="noopener noreferrer" class="text-[9px] text-sky-600 hover:underline font-semibold">Full Track</a>
        </div>
      </div>`;
    }).join('');
    const body = `<div class="space-y-2 text-xs">
      <div class="text-[11px] text-slate-600 leading-snug">Pilih genre BGM <i>royalty-free</i> (rekaman MP3 asli tertanam langsung di game, langsung putar offline &amp; otomatis loop).</div>
      <div class="space-y-1.5">${cards}</div>
      <button type="button" onclick="window.stopGenreBgmPublic();if(typeof window.closeModal==='function')window.closeModal();" class="w-full py-2.5 rounded-xl font-extrabold text-xs cursor-pointer ${gPlaying ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-500'}">Matikan BGM</button>
      <div class="p-2 rounded-xl bg-slate-50 border border-slate-200 text-[9.5px] text-slate-500 leading-snug">
        <div class="font-bold text-slate-700 mb-0.5">Kredit Musik (CC-BY 4.0)</div>
        Lagu oleh Kevin MacLeod (<a href="https://incompetech.com/music/royalty-free/licenses/" target="_blank" rel="noopener noreferrer" class="text-sky-600 hover:underline">incompetech.com</a>). Licensed under Creative Commons: By Attribution 4.0 License.
      </div>
    </div>`;
    if (typeof window.openModal === 'function') {
      window.openModal('Pilih Genre BGM', body);
    } else {
      startGenreBgm(curGenre);
    }
  };

  window.stopGenreBgmPublic = () => stopGenreBgm(false);
  window.setBgmGenre = (genreKey) => {
    if (!GENRES[genreKey]) return;
    startGenreBgm(genreKey);
  };
  window.toggleGenreBgm = () => {
    if (gPlaying) stopGenreBgm(false);
    else startGenreBgm(curGenre);
  };
  // Redirect legacy toggleBgm calls to the multi-genre picker/toggle
  window.toggleBgm = () => window.toggleGenreBgm();
  window.getBgmGenres = () => Object.keys(GENRES);
  window.getBgmStatus = () => ({ genre: curGenre, playing: gPlaying, mode: gMode, mp3: GENRES[curGenre].mp3, title: GENRES[curGenre].trackTitle });

  function renderGenreBar() {
    try {
      const sp = document.getElementById('view-spotify');
      if (!sp) return;
      const oldBar = document.getElementById('wniBgmGenreBar');
      if (typeof activeApp !== 'undefined' && activeApp === 'ytmusic') { if (oldBar) oldBar.remove(); return; }
      let bar = document.getElementById('wniBgmGenreBar');
      if (!bar) {
        bar = document.createElement('div');
        bar.id = 'wniBgmGenreBar';
        bar.className = 'mx-3 my-2 p-2.5 rounded-2xl bg-slate-900 text-white space-y-2';
        sp.insertBefore(bar, sp.children[1] || sp.firstChild);
      }
      const modeTag = gPlaying ? (gMode === 'mp3' ? 'MP3' : 'Fallback Synth') : 'Siap';
      bar.innerHTML = `
        <div class="flex items-center justify-between gap-2">
          <div class="text-[11px] font-extrabold tracking-wide truncate">BGM &bull; ${GENRES[curGenre].label} (${modeTag})</div>
          <button type="button" onclick="window.toggleGenreBgm()" class="px-2.5 py-1 rounded-lg text-[10px] font-extrabold cursor-pointer shrink-0 ${gPlaying ? 'bg-rose-500 text-white' : 'bg-emerald-500 text-slate-950'}">${gPlaying ? 'Stop' : 'Play'}</button>
        </div>
        <div class="flex gap-1.5 overflow-x-auto pb-0.5">
          ${Object.entries(GENRES).map(([k, info]) => {
            const active = curGenre === k && gPlaying;
            return `<button type="button" onclick="window.setBgmGenre('${k}')" class="px-2.5 py-1 rounded-xl text-[10px] font-bold shrink-0 cursor-pointer border ${active ? 'bg-amber-400 border-amber-300 text-slate-950' : (curGenre === k ? 'bg-white/15 border-white/30 text-white' : 'bg-white/5 border-white/10 text-slate-300')}">${info.label}</button>`;
          }).join('')}
        </div>
        <div class="text-[9px] text-slate-400 flex items-center justify-between gap-2">
          <span class="truncate">${GENRES[curGenre].trackTitle} &mdash; Kevin MacLeod (CC-BY 4.0)</span>
          <a href="${GENRES[curGenre].trackUrl}" target="_blank" rel="noopener noreferrer" class="text-amber-300 hover:underline shrink-0">Sumber</a>
        </div>
      `;
    } catch (e) {
      if (window.__wniRecordSilentErr) window.__wniRecordSilentErr(e);
    }
  }

  const origRenderActiveApp = window.renderActiveApp;
  if (typeof origRenderActiveApp === 'function') {
    window.renderActiveApp = function() {
      const res = origRenderActiveApp.apply(this, arguments);
      renderGenreBar();
      return res;
    };
  }
  document.addEventListener('DOMContentLoaded', () => setTimeout(() => { renderGenreBar(); syncHeaderBgmButtons(); }, 300));
})();
