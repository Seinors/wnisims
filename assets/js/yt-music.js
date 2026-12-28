(function() {
  const LS_LIKED = 'wni_ytm_liked_v1';
  const LS_HIST = 'wni_ytm_hist_v1';
  const LS_PL = 'wni_ytm_playlists_v1';

  let ytmTab = 'home'; // 'home' | 'search' | 'library' | 'upgrade'
  let ytmMood = 'All';
  let ytmLibChip = 'Playlists';
  let ytmLibGrid = false;
  let ytmPromoDismissed = false;
  let ytmShowVideo = false;
  let ytmShowReplay = false;
  let ytmShowNowPlaying = false;
  let ytmNowMode = 'song'; // 'song' | 'video' | 'lyrics'
  let ytmQueue = []; // [{id, title, artist}]
  let ytmSpeed = 1;
  let ytmSleepMode = 'off'; // 'off' | 'end' | 'timer'
  let ytmSleepEndsAt = 0;
  let ytmBgTint = 'linear-gradient(180deg,#1a1f2e 0%,#0b0d12 52%,#030303 100%)';
  const ytmBgCache = {};
  const ytmLyricsCache = {}; // key -> { status: 'loading'|'synced'|'plain'|'empty', lines: [{time,text}], plain: '' }
  let ytmActiveLyricKey = '';
  let ytmLastLyricIdx = -1;

  const parseLrc = (lrc) => {
    const out = [];
    String(lrc || '').split(/\r?\n/).forEach((line) => {
      const m = line.match(/^\[(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?\](.*)$/);
      if (!m) return;
      const min = Number(m[1]) || 0;
      const sec = Number(m[2]) || 0;
      const ms = m[3] ? Number(m[3].padEnd(3, '0')) / 1000 : 0;
      const txt = m[4].trim();
      if (txt) out.push({ time: min * 60 + sec + ms, text: txt });
    });
    return out.sort((a, b) => a.time - b.time);
  };

  const splitArtistTrack = (title, artist) => {
    const t = String(title || '').replace(/\s*\((?:official|lyric|lyrics|audio|video)[^)]*\)/gi, '').trim();
    const a = String(artist || '').trim();
    if (t.includes(' - ')) {
      const parts = t.split(' - ');
      return { artist: parts[0].trim() || a, track: parts.slice(1).join(' - ').trim() };
    }
    return { artist: a, track: t };
  };

  const ensureLyricsLoaded = (id, title, artist) => {
    const key = id || (artist + '|' + title);
    ytmActiveLyricKey = key;
    if (ytmLyricsCache[key] && ytmLyricsCache[key].status !== 'error') return ytmLyricsCache[key];
    ytmLyricsCache[key] = { status: 'loading', lines: [], plain: '' };
    const { artist: aName, track: tName } = splitArtistTrack(title, artist);
    const applyRes = (data) => {
      if (data && data.syncedLyrics) {
        ytmLyricsCache[key] = { status: 'synced', lines: parseLrc(data.syncedLyrics), plain: data.plainLyrics || '' };
      } else if (data && data.plainLyrics) {
        ytmLyricsCache[key] = { status: 'plain', lines: [], plain: data.plainLyrics };
      } else {
        ytmLyricsCache[key] = { status: 'empty', lines: [], plain: '' };
      }
      if (ytmShowNowPlaying && ytmNowMode === 'lyrics' && ytmActiveLyricKey === key) rerender();
    };
    const q1 = `https://lrclib.net/api/get?artist_name=${encodeURIComponent(aName)}&track_name=${encodeURIComponent(tName)}`;
    fetch(q1).then((r) => (r.ok ? r.json() : null)).then((d) => {
      if (d && (d.syncedLyrics || d.plainLyrics)) return applyRes(d);
      const q2 = `https://lrclib.net/api/search?q=${encodeURIComponent(aName + ' ' + tName)}`;
      return fetch(q2).then((r2) => (r2.ok ? r2.json() : [])).then((arr) => {
        const list = Array.isArray(arr) ? arr : [];
        const best = list.find((x) => x && x.syncedLyrics) || list.find((x) => x && x.plainLyrics) || null;
        applyRes(best);
      });
    }).catch(() => {
      ytmLyricsCache[key] = { status: 'empty', lines: [], plain: '' };
      if (ytmShowNowPlaying && ytmNowMode === 'lyrics' && ytmActiveLyricKey === key) rerender();
    });
    return ytmLyricsCache[key];
  };

  const hashPalette = (str) => {
    let h = 0;
    const s = String(str || 'ytm');
    for (let i = 0; i < s.length; i++) h = ((h << 5) - h) + s.charCodeAt(i);
    const hue = Math.abs(h) % 360;
    return `linear-gradient(180deg,hsl(${hue},46%,26%) 0%,hsl(${(hue + 20) % 360},38%,12%) 52%,#050507 100%)`;
  };

  const extractDynamicBg = (id) => {
    if (!id) return ytmBgTint;
    if (ytmBgCache[id]) { ytmBgTint = ytmBgCache[id]; return ytmBgTint; }
    ytmBgTint = hashPalette(id);
    try {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const c = document.createElement('canvas');
          c.width = 16; c.height = 16;
          const ctx = c.getContext('2d');
          ctx.drawImage(img, 0, 0, 16, 16);
          const data = ctx.getImageData(0, 0, 16, 16).data;
          let r = 0, g = 0, b = 0, n = 0;
          for (let i = 0; i < data.length; i += 4) {
            const lum = (data[i] + data[i + 1] + data[i + 2]) / 3;
            if (lum < 25 || lum > 235) continue;
            r += data[i]; g += data[i + 1]; b += data[i + 2]; n++;
          }
          if (n > 0) {
            r = Math.round(r / n); g = Math.round(g / n); b = Math.round(b / n);
            const grad = `linear-gradient(180deg, rgba(${r},${g},${b},0.88) 0%, rgba(${Math.round(r*0.42)},${Math.round(g*0.42)},${Math.round(b*0.42)},0.94) 50%, #050507 100%)`;
            ytmBgCache[id] = grad;
            ytmBgTint = grad;
            const shell = document.getElementById('ytmNpShell');
            if (shell) shell.style.background = grad;
          }
        } catch (_) {}
      };
      img.src = coverUrl(id);
    } catch (_) {}
    return ytmBgTint;
  };

  const applyPlaybackSpeed = () => {
    try {
      if (ytmPlayer && ytmPlayerReady && typeof ytmPlayer.setPlaybackRate === 'function') {
        ytmPlayer.setPlaybackRate(ytmSpeed);
      }
    } catch (_) {}
  };

  const fmtSleepRemain = () => {
    if (ytmSleepMode === 'end') return 'Akhir lagu';
    if (ytmSleepMode === 'timer' && ytmSleepEndsAt > Date.now()) {
      const rem = Math.max(0, Math.ceil((ytmSleepEndsAt - Date.now()) / 1000));
      return fmtSec(rem);
    }
    return '';
  };

  const syncSyncedLyricsDom = (curSec) => {
    if (!ytmShowNowPlaying || ytmNowMode !== 'lyrics') return;
    const entry = ytmLyricsCache[ytmActiveLyricKey];
    if (!entry || entry.status !== 'synced' || !entry.lines.length) return;
    let activeIdx = -1;
    for (let i = 0; i < entry.lines.length; i++) {
      if (curSec >= entry.lines[i].time - 0.15) activeIdx = i;
      else break;
    }
    if (activeIdx === ytmLastLyricIdx) return;
    ytmLastLyricIdx = activeIdx;
    const box = document.getElementById('ytmLyricsScroll');
    if (!box) return;
    box.querySelectorAll('[data-lrc-idx]').forEach((el) => {
      const i = Number(el.dataset.lrcIdx);
      if (i === activeIdx) {
        el.className = 'py-2 px-2 rounded-xl text-[20px] leading-snug font-black text-white transition-all duration-300 cursor-pointer bg-white/10';
        try { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (_) {}
      } else if (i < activeIdx) {
        el.className = 'py-1.5 px-2 text-[16px] leading-snug font-bold text-white/40 transition-all duration-300 cursor-pointer hover:text-white/75';
      } else {
        el.className = 'py-1.5 px-2 text-[16px] leading-snug font-bold text-white/62 transition-all duration-300 cursor-pointer hover:text-white/90';
      }
    });
  };
  let ytmEmbedQuery = '';
  let ytmCustomTitle = '';
  let ytmCustomArtist = '';
  let ytmReplaySaved = false;
  let ytmSheet = null; // null | 'plans' | 'confirm'
  let ytmSelectedPlan = 'individual'; // 'individual' | 'family'
  let ytmPaused = true;
  let ytmShuffle = false;
  let ytmRepeat = 'all'; // 'off' | 'all' | 'one'
  let ytmAutoplay = true;
  let ytmPlayHist = [];
  let ytmErrStreak = 0;
  let ytmHasInteracted = false;
  let ytmPlayer = null;
  let ytmPlayerReady = false;
  let ytmPendingLoad = null;
  let ytmProgTimer = null;
  let ytmApiLoading = false;
  let ytmLastLoadedId = '';
  const LS_PREFS = 'wni_ytm_prefs_v1';
  try {
    const _pr = JSON.parse(localStorage.getItem(LS_PREFS) || 'null');
    if (_pr && typeof _pr === 'object') {
      if (typeof _pr.shuffle === 'boolean') ytmShuffle = _pr.shuffle;
      if (_pr.repeat === 'off' || _pr.repeat === 'all' || _pr.repeat === 'one') ytmRepeat = _pr.repeat;
      if (typeof _pr.autoplay === 'boolean') ytmAutoplay = _pr.autoplay;
    }
  } catch (e) {}
  const savePrefs = () => {
    try { localStorage.setItem(LS_PREFS, JSON.stringify({ shuffle: ytmShuffle, repeat: ytmRepeat, autoplay: ytmAutoplay })); } catch (e) {}
  };
  const fmtSec = (s) => {
    s = Math.max(0, Math.floor(Number(s) || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m + ':' + (r < 10 ? '0' : '') + r;
  };
  const syncPlayBtnsDom = () => {
    const miniIco = document.getElementById('ytmMiniPlayIcon');
    const npIco = document.getElementById('ytmNpPlayIcon');
    const svgSm = ytmPaused
      ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>'
      : '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
    const svgLg = ytmPaused
      ? '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><polygon points="7,4 20,12 7,20"/></svg>'
      : '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4.5" height="16" rx="1"/><rect x="13.5" y="4" width="4.5" height="16" rx="1"/></svg>';
    if (miniIco) miniIco.innerHTML = svgSm;
    if (npIco) npIco.innerHTML = svgLg;
  };
  const startProgTimer = () => {
    if (ytmProgTimer) return;
    ytmProgTimer = setInterval(() => {
      if (!ytmPlayer || !ytmPlayerReady) return;
      try {
        const cur = Number(ytmPlayer.getCurrentTime ? ytmPlayer.getCurrentTime() : 0) || 0;
        const dur = Number(ytmPlayer.getDuration ? ytmPlayer.getDuration() : 0) || 0;
        const pct = dur > 0 ? Math.min(100, Math.max(0, (cur / dur) * 100)) : 0;
        const mp = document.getElementById('ytmMiniProg');
        if (mp) mp.style.width = pct.toFixed(1) + '%';
        const np = document.getElementById('ytmNpProg');
        if (np) np.style.width = pct.toFixed(1) + '%';
        const ct = document.getElementById('ytmNpCurTime');
        if (ct) ct.textContent = fmtSec(cur);
        const dt = document.getElementById('ytmNpDurTime');
        if (dt && dur > 0) dt.textContent = fmtSec(dur);
        syncSyncedLyricsDom(cur);
        if (ytmSleepMode === 'timer' && ytmSleepEndsAt > 0) {
          const sl = document.getElementById('ytmSleepChipTxt');
          if (Date.now() >= ytmSleepEndsAt) {
            ytmSleepMode = 'off';
            ytmSleepEndsAt = 0;
            try { ytmPlayer.pauseVideo(); } catch (_) {}
            ytmPaused = true;
            syncPlayBtnsDom();
            if (sl) sl.textContent = 'Timer';
            if (typeof window.showToast === 'function') window.showToast('Sleep timer selesai — musik dihentikan.');
          } else if (sl) {
            sl.textContent = fmtSleepRemain();
          }
        }
      } catch (e) {}
    }, 500);
  };
  const stopProgTimer = () => {
    if (ytmProgTimer) { clearInterval(ytmProgTimer); ytmProgTimer = null; }
  };
  const ensureHostInside = (container) => {
    if (!container) return null;
    if (getComputedStyle(container).position === 'static') container.style.position = 'relative';
    let uiRoot = container.querySelector('#ytmUiRoot');
    if (!uiRoot) {
      uiRoot = document.createElement('div');
      uiRoot.id = 'ytmUiRoot';
      uiRoot.className = 'w-full h-full';
      container.innerHTML = '';
      container.appendChild(uiRoot);
    }
    let host = container.querySelector('#ytmPersistentPlayerHost');
    if (!host) {
      host = document.createElement('div');
      host.id = 'ytmPersistentPlayerHost';
      host.style.cssText = 'position:absolute;width:1px;height:1px;opacity:0.001;pointer-events:none;left:-9999px;top:0;z-index:2;border-radius:14px;overflow:hidden;background:#000;';
      const target = document.createElement('div');
      target.id = 'ytmYtApiTarget';
      target.style.cssText = 'width:100%;height:100%;';
      host.appendChild(target);
      container.appendChild(host);
    }
    return { uiRoot, host };
  };
  const hidePersistentHost = () => {
    const host = document.getElementById('ytmPersistentPlayerHost');
    if (!host) return;
    host.style.left = '-9999px';
    host.style.top = '0';
    host.style.width = '1px';
    host.style.height = '1px';
    host.style.opacity = '0.001';
    host.style.pointerEvents = 'none';
    host.style.zIndex = '2';
  };
  const syncPersistentPlayerPos = () => {
    const container = document.getElementById('view-ytmusic');
    const host = document.getElementById('ytmPersistentPlayerHost');
    if (!container || !host) return;
    const npSlot = ytmShowNowPlaying ? document.getElementById('ytmNpVideoSlot') : null;
    const homeSlot = (!ytmShowNowPlaying && ytmTab === 'home' && ytmShowVideo) ? document.getElementById('ytmHomeVideoSlot') : null;
    const slot = npSlot || homeSlot;
    if (!slot || !ytmHasInteracted) {
      hidePersistentHost();
      return;
    }
    const cRect = container.getBoundingClientRect();
    const sRect = slot.getBoundingClientRect();
    if (sRect.width < 10 || sRect.height < 10) {
      hidePersistentHost();
      return;
    }
    host.style.left = Math.round(sRect.left - cRect.left) + 'px';
    host.style.top = Math.round(sRect.top - cRect.top) + 'px';
    host.style.width = Math.round(sRect.width) + 'px';
    host.style.height = Math.round(sRect.height) + 'px';
    host.style.opacity = '1';
    host.style.pointerEvents = 'auto';
    host.style.zIndex = npSlot ? '55' : '15';
  };
  const initYtApiPlayer = (videoId) => {
    const container = document.getElementById('view-ytmusic');
    if (!container) return;
    ensureHostInside(container);
    const loadNow = () => {
      if (typeof window.YT === 'undefined' || typeof window.YT.Player !== 'function') return false;
      if (ytmPlayer) {
        if (ytmPlayerReady && videoId) {
          ytmLastLoadedId = videoId;
          try { ytmPlayer.loadVideoById({ videoId, suggestedQuality: 'medium' }); ytmPaused = false; syncPlayBtnsDom(); } catch (e) {}
        } else if (videoId) {
          ytmPendingLoad = videoId;
        }
        return true;
      }
      ytmPendingLoad = videoId || '';
      const playerVars = { autoplay: 1, controls: 1, playsinline: 1, rel: 0, modestbranding: 1, enablejsapi: 1 };
      if (location.protocol === 'https:' || location.protocol === 'http:') playerVars.origin = location.origin;
      try {
        ytmPlayer = new window.YT.Player('ytmYtApiTarget', {
          width: '100%',
          height: '100%',
          videoId: videoId || '',
          playerVars,
          events: {
            onReady: (ev) => {
              ytmPlayerReady = true;
              const toPlay = ytmPendingLoad || ytmLastLoadedId || '';
              ytmPendingLoad = null;
              if (toPlay && ytmHasInteracted) {
                ytmLastLoadedId = toPlay;
                try { ev.target.loadVideoById({ videoId: toPlay, suggestedQuality: 'medium' }); ev.target.playVideo(); ytmPaused = false; } catch (e) {}
                syncPlayBtnsDom();
              }
              startProgTimer();
              setTimeout(syncPersistentPlayerPos, 80);
            },
            onStateChange: (ev) => {
              const st = ev.data;
              if (st === 1) { // PLAYING
                ytmPaused = false;
                ytmErrStreak = 0;
                applyPlaybackSpeed();
                startProgTimer();
                syncPlayBtnsDom();
              } else if (st === 2) { // PAUSED
                ytmPaused = true;
                syncPlayBtnsDom();
              } else if (st === 0) { // ENDED -> AUTOPLAY!
                ytmPaused = true;
                syncPlayBtnsDom();
                if (ytmSleepMode === 'end') {
                  ytmSleepMode = 'off';
                  ytmSleepEndsAt = 0;
                  if (typeof window.showToast === 'function') window.showToast('Sleep timer: lagu selesai, musik berhenti.');
                  rerender();
                } else if (ytmRepeat === 'one' && ytmPlayer && ytmPlayerReady) {
                  try { ytmPlayer.seekTo(0, true); ytmPlayer.playVideo(); ytmPaused = false; syncPlayBtnsDom(); } catch (e) {}
                } else if (ytmAutoplay) {
                  const list = getTracks();
                  const curId = (_lastCtx && _lastCtx.activeId) || '';
                  const idx = list.findIndex((t) => t.id === curId);
                  if (ytmRepeat === 'off' && !ytmShuffle && idx === list.length - 1) {
                    if (typeof window.showToast === 'function') window.showToast('Playlist selesai.');
                  } else {
                    window.ytmStepTrack(1, true);
                  }
                }
              }
            },
            onError: () => {
              ytmErrStreak += 1;
              if (ytmAutoplay && ytmErrStreak <= 4) {
                if (typeof window.showToast === 'function') window.showToast('Lagu tidak bisa di-embed, lanjut ke berikutnya...');
                setTimeout(() => window.ytmStepTrack(1, true), 400);
              }
            }
          }
        });
      } catch (e) {
        ytmPlayer = null;
      }
      return true;
    };
    if (loadNow()) return;
    ytmPendingLoad = videoId || '';
    if (ytmApiLoading) return;
    ytmApiLoading = true;
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevReady === 'function') try { prevReady(); } catch (e) {}
      loadNow();
    };
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.async = true;
    s.onerror = () => { ytmApiLoading = false; };
    document.head.appendChild(s);
  };
  let ytmLiked = [];
  let ytmHistory = [];
  let ytmPlaylists = [];

  try { ytmLiked = JSON.parse(localStorage.getItem(LS_LIKED) || '[]') || []; } catch (e) {}
  try {
    ytmHistory = JSON.parse(localStorage.getItem(LS_HIST) || 'null') || [
      'pes 2018 soundtrack', 'feast o tuan', 'sheila on 7 dan', 'tulus monokrom', 'hindia evaluasi'
    ];
  } catch (e) { ytmHistory = ['feast o tuan', 'hindia evaluasi']; }
  try { ytmPlaylists = JSON.parse(localStorage.getItem(LS_PL) || '[]') || []; } catch (e) {}

  const saveLiked = () => { try { localStorage.setItem(LS_LIKED, JSON.stringify(ytmLiked)); } catch (e) {} };
  const saveHist = () => { try { localStorage.setItem(LS_HIST, JSON.stringify(ytmHistory.slice(0, 10))); } catch (e) {} };
  const savePl = () => { try { localStorage.setItem(LS_PL, JSON.stringify(ytmPlaylists)); } catch (e) {} };

  const esc = (s) => String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const escJs = (s) => String(s || '').replace(/\\/g,'\\\\').replace(/'/g,"\\'");

  const ytLogoSvg = (size = 24) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="11" fill="#ff0033"/>
    <circle cx="12" cy="12" r="6.8" fill="none" stroke="#ffffff" stroke-width="1.4"/>
    <polygon points="10.2,8.8 16.2,12 10.2,15.2" fill="#ffffff"/>
  </svg>`;

  const getCharAvatar = () => {
    const nm = (window.state && window.state.name) ? window.state.name : 'WNI';
    const parts = nm.trim().split(/\s+/);
    return (parts.length > 1 ? parts[0][0] + parts[1][0] : nm.slice(0, 2)).toUpperCase();
  };

  const getCharEmail = () => {
    const nm = (window.state && window.state.name) ? window.state.name : 'pemain';
    return nm.toLowerCase().replace(/[^a-z0-9]/g, '') + '@wnisims.web.id';
  };

  let _lastCtx = null;
  const getTracks = () => {
    if (_lastCtx && Array.isArray(_lastCtx.tracks) && _lastCtx.tracks.length) return _lastCtx.tracks;
    if (typeof window.__getYtTracks === 'function') {
      const t = window.__getYtTracks();
      if (Array.isArray(t) && t.length) return t;
    }
    return [
      { id: 'wnAKxtEi78c', title: 'Secukupnya', artist: 'Hindia', cat: 'Indo' },
      { id: 'qZIQAk-BUEc', title: 'Monokrom', artist: 'Tulus', cat: 'Indo' }
    ];
  };

  const coverUrl = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  const fakePlays = (i) => {
    const arr = ['86M plays', '2.1M plays', '59M plays', '18M plays', '12M plays', '4.7M plays', '33M plays', '9.4M plays'];
    return arr[i % arr.length];
  };
  const fakeSubs = (i) => {
    const arr = ['77.5K subscribers', '1.34M subscribers', '7.13M subscribers', '420K subscribers', '2.8M subscribers'];
    return arr[i % arr.length];
  };

  const getAllArtists = () => (Array.isArray(window.__SPOTIFY_ARTISTS) ? window.__SPOTIFY_ARTISTS : []);
  const isLiked = (id) => ytmLiked.includes(id);

  const rerender = () => {
    renderYtMusicUi();
  };

  window.ytmSetTab = (t) => { ytmTab = t; ytmSheet = null; ytmShowReplay = false; rerender(); };
  window.ytmOpenReplayMix = () => { ytmShowReplay = true; rerender(); };
  window.ytmCloseReplayMix = () => { ytmShowReplay = false; rerender(); };
  window.ytmOpenNowPlaying = () => { ytmShowNowPlaying = true; rerender(); };
  window.ytmCloseNowPlaying = () => { ytmShowNowPlaying = false; rerender(); };
  window.ytmSetNowMode = (m) => {
    ytmNowMode = m;
    ytmLastLyricIdx = -1;
    if (m === 'lyrics' && _lastCtx && _lastCtx.activeId) {
      ensureLyricsLoaded(_lastCtx.activeId, _lastCtx.activeTitle, _lastCtx.activeArtist);
    }
    rerender();
  };
  window.ytmSeekSec = (sec) => {
    if (!ytmPlayer || !ytmPlayerReady) return;
    try { ytmPlayer.seekTo(Math.max(0, Number(sec) || 0), true); ytmPlayer.playVideo(); ytmPaused = false; syncPlayBtnsDom(); } catch (_) {}
  };
  window.ytmSetSpeed = (rate) => {
    ytmSpeed = Number(rate) || 1;
    applyPlaybackSpeed();
    if (typeof window.showToast === 'function') window.showToast(`Kecepatan putar: ${ytmSpeed}×`);
    rerender();
  };
  window.ytmSetSleep = (mins) => {
    if (mins === 'off') {
      ytmSleepMode = 'off'; ytmSleepEndsAt = 0;
      if (typeof window.showToast === 'function') window.showToast('Sleep timer dimatikan.');
    } else if (mins === 'end') {
      ytmSleepMode = 'end'; ytmSleepEndsAt = 0;
      if (typeof window.showToast === 'function') window.showToast('Musik berhenti setelah lagu ini selesai.');
    } else {
      const m = Number(mins) || 15;
      ytmSleepMode = 'timer'; ytmSleepEndsAt = Date.now() + m * 60 * 1000;
      if (typeof window.showToast === 'function') window.showToast(`Sleep timer aktif: ${m} menit.`);
    }
    rerender();
  };
  window.ytmOpenQueue = () => { ytmSheet = 'queue'; rerender(); };
  window.ytmOpenTimer = () => { ytmSheet = 'timer'; rerender(); };
  window.ytmAddQueue = (id, title, artist) => {
    if (!id) return;
    ytmQueue.push({ id, title, artist });
    if (typeof window.showToast === 'function') window.showToast(`+ Antrean: ${title}`);
    if (ytmSheet === 'queue') rerender();
  };
  window.ytmQueueRemove = (idx) => { ytmQueue.splice(idx, 1); rerender(); };
  window.ytmQueueMove = (idx, dir) => {
    const ni = idx + dir;
    if (ni < 0 || ni >= ytmQueue.length) return;
    const tmp = ytmQueue[idx]; ytmQueue[idx] = ytmQueue[ni]; ytmQueue[ni] = tmp;
    rerender();
  };
  window.ytmQueueShuffle = () => {
    for (let i = ytmQueue.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = ytmQueue[i]; ytmQueue[i] = ytmQueue[j]; ytmQueue[j] = tmp;
    }
    rerender();
  };
  window.ytmQueueClear = () => { ytmQueue = []; rerender(); };
  window.ytmQueuePlayAt = (idx) => {
    const item = ytmQueue[idx];
    if (!item) return;
    ytmQueue.splice(idx, 1);
    ytmSheet = null;
    window.ytmPlayTrack(item.id, item.title, item.artist);
  };
  window.ytmToggleShuffle = () => {
    ytmShuffle = !ytmShuffle;
    savePrefs();
    if (typeof window.showToast === 'function') window.showToast(ytmShuffle ? 'Shuffle: ON' : 'Shuffle: OFF');
    rerender();
  };
  window.ytmCycleRepeat = () => {
    ytmRepeat = ytmRepeat === 'off' ? 'all' : (ytmRepeat === 'all' ? 'one' : 'off');
    savePrefs();
    const label = ytmRepeat === 'one' ? 'Repeat: 1 lagu' : (ytmRepeat === 'all' ? 'Repeat: Semua' : 'Repeat: OFF');
    if (typeof window.showToast === 'function') window.showToast(label);
    rerender();
  };
  window.ytmToggleAutoplay = () => {
    ytmAutoplay = !ytmAutoplay;
    savePrefs();
    if (typeof window.showToast === 'function') window.showToast(ytmAutoplay ? 'Autoplay: ON' : 'Autoplay: OFF');
    rerender();
  };
  window.ytmSeek = (ev, el) => {
    if (!ytmPlayer || !ytmPlayerReady || !el) return;
    try {
      const rect = el.getBoundingClientRect();
      const pct = Math.min(1, Math.max(0, (ev.clientX - rect.left) / (rect.width || 1)));
      const dur = Number(ytmPlayer.getDuration ? ytmPlayer.getDuration() : 0) || 0;
      if (dur > 0) ytmPlayer.seekTo(dur * pct, true);
      const np = document.getElementById('ytmNpProg');
      if (np) np.style.width = (pct * 100).toFixed(1) + '%';
    } catch (e) {}
  };
  window.ytmStepTrack = (delta, fromAuto) => {
    if (delta > 0 && ytmQueue.length > 0) {
      const nextQ = ytmQueue.shift();
      if (nextQ && nextQ.id) return window.ytmPlayTrack(nextQ.id, nextQ.title, nextQ.artist);
    }
    const list = getTracks();
    if (!list.length) return;
    const cur = (_lastCtx && _lastCtx.activeId) || '';
    if (!fromAuto) ytmErrStreak = 0;
    if (delta < 0 && ytmPlayHist.length > 0) {
      const prevId = ytmPlayHist.pop();
      const prevTrack = list.find((t) => t.id === prevId);
      if (prevTrack) {
        window.ytmPlayTrack(prevTrack.id, prevTrack.title, prevTrack.artist, true);
        return;
      }
    }
    let idx = list.findIndex((t) => t.id === cur);
    if (idx === -1) idx = 0;
    let nextIdx;
    if (ytmShuffle && list.length > 1) {
      do { nextIdx = Math.floor(Math.random() * list.length); } while (nextIdx === idx);
    } else {
      nextIdx = (idx + delta + list.length) % list.length;
    }
    const t = list[nextIdx];
    window.ytmPlayTrack(t.id, t.title, t.artist, false);
  };
  window.ytmToggleReplaySave = () => { ytmReplaySaved = !ytmReplaySaved; if (typeof window.showToast === 'function') window.showToast(ytmReplaySaved ? 'Replay Mix disimpan ke Library!' : 'Dihapus dari Library'); rerender(); };
  window.ytmSetMood = (m) => { ytmMood = (ytmMood === m ? 'All' : m); rerender(); };
  window.ytmSetLibChip = (c) => { ytmLibChip = c; rerender(); };
  window.ytmToggleLibGrid = () => { ytmLibGrid = !ytmLibGrid; rerender(); };
  window.ytmDismissPromo = () => { ytmPromoDismissed = true; rerender(); };
  window.ytmToggleVideo = () => { ytmShowVideo = !ytmShowVideo; rerender(); };
  window.ytmTogglePlay = () => {
    const list = getTracks();
    const curId = (_lastCtx && _lastCtx.activeId) || (list[0] ? list[0].id : '');
    if (!ytmHasInteracted && curId) {
      const t = list.find((x) => x.id === curId) || list[0];
      if (t) return window.ytmPlayTrack(t.id, t.title, t.artist);
    }
    if (ytmPlayer && ytmPlayerReady) {
      try {
        const st = ytmPlayer.getPlayerState ? ytmPlayer.getPlayerState() : -1;
        if (st === 1 || (!ytmPaused && st !== 2)) {
          ytmPlayer.pauseVideo();
          ytmPaused = true;
        } else {
          ytmPlayer.playVideo();
          ytmPaused = false;
        }
        syncPlayBtnsDom();
        return;
      } catch (e) {}
    }
    ytmPaused = !ytmPaused;
    if (!ytmPaused && curId) initYtApiPlayer(curId);
    syncPlayBtnsDom();
  };
  window.ytmPlayFullQuery = (title, artist) => {
    const tLow = String(title || '').trim().toLowerCase();
    const aLow = String(artist || '').trim().toLowerCase();
    const matched = getTracks().find((x) => {
      const xt = String(x.title || '').toLowerCase();
      const xa = String(x.artist || '').toLowerCase();
      return tLow && (xt === tLow || (xt.includes(tLow) && (!aLow || xa.includes(aLow))));
    });
    if (matched && matched.id) {
      window.ytmPlayTrack(matched.id, matched.title, matched.artist);
      ytmShowNowPlaying = true;
      ytmNowMode = 'video';
      rerender();
      return;
    }
    ytmPaused = false;
    ytmShowVideo = true;
    ytmShowReplay = false;
    ytmShowNowPlaying = true;
    ytmNowMode = 'video';
    ytmTab = 'home';
    ytmCustomTitle = title || 'Lagu Full';
    ytmCustomArtist = artist || '';
    ytmEmbedQuery = (title && artist && title.toLowerCase().includes(artist.toLowerCase())) ? `${title} lyric video`.trim() : `${artist || ''} ${title || ''} lyric video`.trim();
    if (title && !ytmHistory.includes(title.toLowerCase())) {
      ytmHistory.unshift(title.toLowerCase());
      saveHist();
    }
    if (typeof window.openApp === 'function') window.openApp('ytmusic');
    if (typeof window.showToast === 'function') window.showToast(`Memutar full (YT): ${ytmCustomTitle}`);
    rerender();
  };
  window.ytmPlayTrack = (id, title, artist, skipHistPush) => {
    ytmLastLyricIdx = -1;
    extractDynamicBg(id);
    if (ytmNowMode === 'lyrics') ensureLyricsLoaded(id, title, artist);
    const prevId = (_lastCtx && _lastCtx.activeId) || '';
    if (!skipHistPush && prevId && prevId !== id) {
      ytmPlayHist.push(prevId);
      if (ytmPlayHist.length > 30) ytmPlayHist.shift();
    }
    ytmHasInteracted = true;
    ytmPaused = false;
    ytmShowVideo = true;
    ytmEmbedQuery = '';
    ytmCustomTitle = '';
    ytmCustomArtist = '';
    _lastCtx = Object.assign({}, _lastCtx || {}, {
      activeId: id,
      activeTitle: title,
      activeArtist: artist
    });
    if (typeof window.playYtLyric === 'function') {
      window.playYtLyric(id, title, artist);
    }
    if (title && !ytmHistory.includes(title.toLowerCase())) {
      ytmHistory.unshift(title.toLowerCase());
      saveHist();
    }
    rerender();
    initYtApiPlayer(id);
    setTimeout(syncPersistentPlayerPos, 60);
  };
  window.ytmPlayAll = () => {
    const list = getTracks();
    if (list[0]) window.ytmPlayTrack(list[0].id, list[0].title, list[0].artist);
    if (typeof window.showToast === 'function') window.showToast('Memutar Song mixes!');
  };
  window.ytmToggleLike = (id, title) => {
    const idx = ytmLiked.indexOf(id);
    if (idx === -1) {
      ytmLiked.push(id);
      if (typeof window.showToast === 'function') window.showToast(`Disukai: ${title || 'Lagu'}`);
    } else {
      ytmLiked.splice(idx, 1);
      if (typeof window.showToast === 'function') window.showToast('Dihapus dari Liked Music');
    }
    saveLiked();
    rerender();
  };
  window.ytmOpenTrackMenu = (id, title, artist) => {
    const liked = isLiked(id);
    const body = `<div class="space-y-2 text-xs">
      <div class="flex items-center gap-2.5 pb-2 border-b border-slate-200">
        <img src="${coverUrl(id)}" class="w-11 h-11 rounded-lg object-cover bg-slate-200 shrink-0" onerror="this.style.display='none'" />
        <div class="min-w-0">
          <div class="font-extrabold text-slate-900 truncate">${esc(title)}</div>
          <div class="text-[11px] text-slate-500 truncate">${esc(artist)}</div>
        </div>
      </div>
      <button type="button" onclick="window.ytmPlayTrack('${escJs(id)}','${escJs(title)}','${escJs(artist)}');if(typeof closeModal==='function')closeModal();" class="w-full py-2.5 px-3 rounded-xl bg-slate-900 text-white font-bold text-left cursor-pointer">Putar sekarang</button>
      <button type="button" onclick="window.ytmToggleLike('${escJs(id)}','${escJs(title)}');if(typeof closeModal==='function')closeModal();" class="w-full py-2.5 px-3 rounded-xl bg-slate-100 text-slate-900 font-bold text-left cursor-pointer">${liked ? 'Hapus dari Liked Music' : 'Simpan ke Liked Music'}</button>
      <a href="https://www.youtube.com/watch?v=${encodeURIComponent(id)}" target="_blank" rel="noopener" class="block w-full py-2.5 px-3 rounded-xl bg-red-600 text-white font-bold text-left">Buka di YouTube</a>
    </div>`;
    if (typeof window.openModal === 'function') window.openModal('Opsi Lagu', body);
  };
  window.ytmSearchInput = (val) => {
    if (_lastCtx) _lastCtx.query = val;
    const listBox = document.getElementById('ytmSearchResults');
    if (listBox) listBox.innerHTML = buildSearchResultsHtml(val);
  };
  window.ytmFillSearch = (q) => {
    if (_lastCtx) _lastCtx.query = q;
    const inp = document.getElementById('ytmSearchField');
    if (inp) { inp.value = q; inp.focus(); }
    const listBox = document.getElementById('ytmSearchResults');
    if (listBox) listBox.innerHTML = buildSearchResultsHtml(q);
  };
  window.ytmSubmitSearch = () => {
    const inp = document.getElementById('ytmSearchField');
    const q = inp ? inp.value.trim() : '';
    if (!q) return;
    if (/youtube\.com|youtu\.be/i.test(q)) {
      const m = q.match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{11})/);
      if (m) {
        window.ytmPlayTrack(m[1], 'YouTube Track', 'Custom Link');
        return;
      }
    }
    ytmHistory = [q, ...ytmHistory.filter((x) => x !== q)].slice(0, 10);
    saveHist();
    rerender();
  };
  window.ytmNewPlaylist = () => {
    const body = `<div class="space-y-3 text-xs">
      <div class="text-slate-600">Buat playlist baru di Library Music kamu:</div>
      <input id="ytmNewPlName" type="text" placeholder="Nama playlist..." class="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-slate-900 font-semibold" />
      <button type="button" onclick="window.ytmConfirmNewPlaylist()" class="w-full py-2.5 rounded-xl bg-slate-900 text-white font-extrabold cursor-pointer">Buat Playlist</button>
    </div>`;
    if (typeof window.openModal === 'function') window.openModal('Playlist Baru', body);
  };
  window.ytmConfirmNewPlaylist = () => {
    const inp = document.getElementById('ytmNewPlName');
    const name = inp ? inp.value.trim() : '';
    if (!name) return;
    ytmPlaylists.unshift({ id: 'pl_' + Date.now(), name, tracks: ytmLiked.slice(0, 5) });
    savePl();
    if (typeof window.closeModal === 'function') window.closeModal();
    if (typeof window.showToast === 'function') window.showToast(`Playlist "${name}" dibuat!`);
    rerender();
  };
  window.ytmOpenPlanSheet = (defaultPlan) => {
    ytmSelectedPlan = defaultPlan || 'individual';
    ytmSheet = 'plans';
    rerender();
  };
  window.ytmSelectPlan = (p) => { ytmSelectedPlan = p; rerender(); };
  window.ytmCloseSheet = () => { ytmSheet = null; rerender(); };
  window.ytmOpenConfirmSheet = () => { ytmSheet = 'confirm'; rerender(); };
  window.ytmSubscribe = () => {
    const price = ytmSelectedPlan === 'family' ? 115000 : 75000;
    const planLabel = ytmSelectedPlan === 'family' ? 'Family' : 'Individual';
    if (!window.state) return;
    if ((window.state.balance || 0) < price) {
      if (typeof window.showToast === 'function') window.showToast(`Saldo kurang! Butuh Rp ${price.toLocaleString('id-ID')}.`);
      return;
    }
    window.state.balance -= price;
    if (!window.state.spotify) window.state.spotify = { plan: 'free', autoRenew: true };
    window.state.spotify.plan = ytmSelectedPlan === 'family' ? 'family' : 'individual';
    window.state.spotify.autoRenew = true;
    if (typeof window.saveState === 'function') window.saveState();
    ytmSheet = null;
    if (typeof window.showToast === 'function') window.showToast(`Music Premium (${planLabel}) aktif!`);
    rerender();
  };

  function buildSearchResultsHtml(qRaw) {
    const q = (qRaw || '').trim().toLowerCase();
    const all = getTracks();
    if (!q) {
      return `
        <div class="divide-y divide-white/5">
          ${ytmHistory.map((h) => `
            <div class="flex items-center justify-between py-2.5 gap-3">
              <button type="button" onclick="window.ytmFillSearch('${escJs(h)}')" class="flex items-center gap-3.5 min-w-0 flex-1 text-left cursor-pointer">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="text-white/80 shrink-0"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/></svg>
                <span class="text-[14px] text-white truncate">${esc(h)}</span>
              </button>
              <button type="button" onclick="window.ytmFillSearch('${escJs(h)}')" class="text-white/70 hover:text-white cursor-pointer shrink-0">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>
              </button>
            </div>`).join('')}
        </div>
        <div class="grid grid-cols-3 gap-2.5 pt-4">
          <button type="button" onclick="window.ytmSetMood('Energize');window.ytmSetTab('home');" class="aspect-square rounded-2xl bg-[#181818] hover:bg-[#222] p-3 flex flex-col justify-between text-left cursor-pointer border border-white/5">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8"><path d="M12 2l2.4 2.4h3.4v3.4L20.2 10l-1.4 3.1.9 3.3-3.1 1.4-1.4 3.1-3.2-.9-3.2.9-1.4-3.1-3.1-1.4.9-3.3L3.8 10l2.4-2.2V4.4h3.4L12 2z"/></svg>
            <div class="text-[15px] font-extrabold text-white leading-tight">New releases</div>
          </button>
          <button type="button" onclick="window.ytmSetTab('home');" class="aspect-square rounded-2xl bg-[#181818] hover:bg-[#222] p-3 flex flex-col justify-between text-left cursor-pointer border border-white/5">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
            <div class="text-[15px] font-extrabold text-white leading-tight">Charts</div>
          </button>
          <button type="button" onclick="window.ytmSetMood('Relax');window.ytmSetTab('home');" class="aspect-square rounded-2xl bg-[#181818] hover:bg-[#222] p-3 flex flex-col justify-between text-left cursor-pointer border border-white/5">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>
            <div class="text-[15px] font-extrabold text-white leading-tight">Moods &amp; genres</div>
          </button>
        </div>`;
    }
    const artistRowsHtml = '';
    return `${artistRowsHtml}<div class="space-y-2 pt-1">${matched.length ? `<div class="text-[10.5px] font-bold uppercase tracking-wider text-neutral-400 pb-0.5">Lagu Official (${matched.length})</div>` : ""}${matched.slice(0, 20).map((t, i) => `
      <div class="flex items-center justify-between gap-3 py-1">
        <button type="button" onclick="window.ytmPlayTrack('${escJs(t.id)}','${escJs(t.title)}','${escJs(t.artist)}')" class="flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer">
          <img src="${coverUrl(t.id)}" class="w-12 h-12 rounded-md object-cover bg-neutral-800 shrink-0" onerror="this.style.opacity='0.3'" />
          <div class="min-w-0">
            <div class="text-[14px] font-bold text-white truncate">${esc(t.title)}</div>
            <div class="text-[12px] text-neutral-400 truncate">${esc(t.artist)} &bull; ${fakePlays(i)}</div>
          </div>
        </button>
        <button type="button" onclick="window.ytmOpenTrackMenu('${escJs(t.id)}','${escJs(t.title)}','${escJs(t.artist)}')" class="text-neutral-300 hover:text-white p-1 cursor-pointer shrink-0">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>
        </button>
      </div>`).join('')}</div>`;
  }

  function renderYtMusicUi(elArg, ctx) {
    const el = elArg || document.getElementById('view-ytmusic');
    if (!el) return;
    if (ctx) _lastCtx = ctx;
    const allTracks = getTracks();
    const curId = (_lastCtx && _lastCtx.activeId) ? _lastCtx.activeId : (allTracks[0] ? allTracks[0].id : '');
    const curTitle = ytmCustomTitle || ((_lastCtx && _lastCtx.activeTitle) ? _lastCtx.activeTitle : (allTracks[0] ? allTracks[0].title : 'Music'));
    const curArtist = ytmCustomArtist || ((_lastCtx && _lastCtx.activeArtist) ? _lastCtx.activeArtist : (allTracks[0] ? allTracks[0].artist : 'YouTube Music'));
    const moodMap = { 'All': null, 'Feel good': 'Indo', 'Relax': 'Indo', 'Commute': 'Global', 'Energize': 'Global', 'Sad': 'Playlist' };
    const filtered = moodMap[ytmMood] ? allTracks.filter((t) => t.cat === moodMap[ytmMood]) : allTracks;
    const mixes = filtered.slice(0, 40);
    const dialArtists = [];
    const seen = new Set();
    allTracks.forEach((t) => {
      if (!seen.has(t.artist) && dialArtists.length < 18) {
        seen.add(t.artist);
        dialArtists.push(t);
      }
    });

    let topBar = '';
    let bodyHtml = '';

    if (ytmTab === 'home') {
      topBar = `
        <div class="px-3.5 pt-3 pb-2 flex items-center justify-between gap-2 shrink-0" style="background:linear-gradient(180deg,rgba(45,62,56,0.92) 0%,rgba(12,15,14,0.6) 100%);">
          <div class="flex items-center gap-2 min-w-0">
            <button type="button" onclick="if(typeof window.returnHome==='function')window.returnHome();" class="text-white/80 hover:text-white cursor-pointer mr-0.5" title="Kembali">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            ${ytLogoSvg(26)}
            <span class="text-[20px] font-extrabold tracking-tight text-white">Music</span>
          </div>
          <div class="flex items-center gap-2.5 shrink-0">
            <button type="button" onclick="if(typeof window.openBgmPickerModal==='function')window.openBgmPickerModal();" class="text-[10px] font-bold px-2 py-1 rounded-full bg-white/15 border border-white/20 text-white cursor-pointer" title="Pilih BGM Offline">BGM</button>
            <button type="button" onclick="window.ytmSetTab('library');" class="relative text-white cursor-pointer" title="Library">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
              <span class="absolute -top-1 -right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#ff0033] text-white text-[9.5px] font-extrabold flex items-center justify-center">5</span>
            </button>
            <button type="button" onclick="window.ytmSetTab('upgrade')" class="w-7 h-7 rounded-full bg-white text-slate-950 font-black text-[10px] flex items-center justify-center cursor-pointer">${getCharAvatar()}</button>
          </div>
        </div>`;

      const moods = ['Feel good', 'Relax', 'Commute', 'Energize', 'Sad'];
      const _ytOrigin = (location.protocol === 'https:' || location.protocol === 'http:') ? `&origin=${encodeURIComponent(location.origin)}` : '';
      const videoDrawer = (ytmShowVideo && ytmHasInteracted) ? `
        <div class="rounded-2xl overflow-hidden bg-black border border-white/15 mb-3">
          <div id="ytmHomeVideoSlot" class="relative w-full bg-black flex items-center justify-center text-[11px] text-neutral-500" style="padding-top:56.25%;">
            ${ytmEmbedQuery ? `<iframe src="https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(ytmEmbedQuery)}&autoplay=1&rel=0&playsinline=1&modestbranding=1${_ytOrigin}" title="${esc(curTitle)}" class="absolute inset-0 w-full h-full border-0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>` : ''}
          </div>
          <div class="px-3 py-2 bg-[#161616] flex items-center justify-between gap-2 text-xs">
            <span class="text-white font-bold truncate">${esc(curTitle)}</span>
            <div class="flex items-center gap-2 shrink-0">
              <button type="button" onclick="window.ytmToggleAutoplay()" class="text-[10px] font-bold px-2 py-0.5 rounded-full border cursor-pointer ${ytmAutoplay?'bg-[#ff0033] text-white border-[#ff0033]':'text-neutral-300 border-white/20'}">Autoplay</button>
              <button type="button" onclick="window.ytmToggleVideo()" class="text-[10px] text-neutral-300 font-bold cursor-pointer">Tutup</button>
            </div>
          </div>
        </div>` : '';

      bodyHtml = `
        <div class="flex gap-2 overflow-x-auto pb-2 no-scrollbar -mx-1 px-1">
          ${moods.map((m) => `<button type="button" onclick="window.ytmSetMood('${m}')" class="px-3.5 py-1.5 rounded-lg text-[13px] font-semibold shrink-0 cursor-pointer border transition ${ytmMood===m ? 'bg-white text-black border-white' : 'bg-white/12 text-white border-white/15'}">${m}</button>`).join('')}
        </div>
        ${videoDrawer}
        <div class="flex items-center justify-between pt-2 pb-2.5">
          <h2 class="text-[22px] font-extrabold text-white tracking-tight">Song mixes</h2>
          <button type="button" onclick="window.ytmPlayAll()" class="px-3.5 py-1 rounded-full border border-white/30 text-[12px] font-bold text-white cursor-pointer hover:bg-white/10">Play all</button>
        </div>
        <div class="ytm-snap-x -mx-1 px-1">
          ${Array.from({ length: Math.ceil(mixes.length / 4) }, (_, pi) => {
            const page = mixes.slice(pi * 4, pi * 4 + 4);
            return `<div class="ytm-mix-page">
              ${page.map((t, idx) => `
                <div class="flex items-center justify-between gap-3">
                  <button type="button" onclick="window.ytmPlayTrack('${escJs(t.id)}','${escJs(t.title)}','${escJs(t.artist)}')" class="flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer active:opacity-75 transition">
                    <img src="${coverUrl(t.id)}" class="w-12 h-12 rounded-md object-cover bg-neutral-800 shrink-0" onerror="this.style.opacity='0.25'" />
                    <div class="min-w-0">
                      <div class="text-[15px] font-bold text-white truncate">${esc(t.title)}</div>
                      <div class="text-[13px] text-neutral-400 truncate">${esc(t.artist)} &bull; ${fakePlays(pi * 4 + idx)}</div>
                    </div>
                  </button>
                  <button type="button" onclick="window.ytmOpenTrackMenu('${escJs(t.id)}','${escJs(t.title)}','${escJs(t.artist)}')" class="text-white/80 hover:text-white p-1 cursor-pointer shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>
                  </button>
                </div>`).join('')}
            </div>`;
          }).join('')}
        </div>
        <div class="pt-5 pb-2">
          <h2 class="text-[22px] font-extrabold text-white tracking-tight">Speed dial</h2>
        </div>
        <div class="ytm-dial-grid -mx-1 px-1">
          <button type="button" onclick="window.ytmOpenReplayMix()" class="ytm-dial-item w-[112px] h-[112px] rounded-lg overflow-hidden relative p-2 flex flex-col justify-between text-left cursor-pointer active:scale-95 transition" style="background:linear-gradient(135deg,#667eea 0%,#c471ed 50%,#f7797d 100%);">
            <div class="text-[13.5px] font-extrabold text-white drop-shadow">Replay <span class="text-black/80">Mix</span></div>
            <div class="grid grid-cols-3 gap-1">
              ${mixes.slice(0,3).map((t)=>`<img src="${coverUrl(t.id)}" class="w-full aspect-square object-cover rounded-sm" />`).join('')}
            </div>
            <div class="text-[11px] font-extrabold text-white flex items-center justify-between drop-shadow"><span class="truncate">Replay...</span><span>&rsaquo;</span></div>
          </button>
          ${dialArtists.slice(0, 11).map((t) => `
            <button type="button" onclick="window.ytmPlayTrack('${escJs(t.id)}','${escJs(t.title)}','${escJs(t.artist)}')" class="ytm-dial-item w-[112px] h-[112px] rounded-lg overflow-hidden relative bg-neutral-900 text-left cursor-pointer active:scale-95 transition">
              <img src="${coverUrl(t.id)}" class="w-full h-full object-cover" onerror="this.style.opacity='0.2'" />
              <div class="absolute inset-x-0 bottom-0 p-1.5" style="background:linear-gradient(180deg,transparent,rgba(0,0,0,0.88));">
                <div class="text-[11.5px] font-extrabold text-white flex items-center justify-between gap-1"><span class="truncate">${esc(t.artist)}</span><span>&rsaquo;</span></div>
              </div>
            </button>`).join('')}
        </div>`;
    } else if (ytmTab === 'search') {
      const qCur = (_lastCtx && _lastCtx.query) ? _lastCtx.query : '';
      topBar = `
        <div class="px-3.5 pt-3 pb-2 flex items-center gap-2 shrink-0 bg-[#030303]">
          <form onsubmit="event.preventDefault();window.ytmSubmitSearch();" class="flex-1 flex items-center gap-2 bg-[#212121] rounded-full px-3 py-2">
            <button type="button" onclick="window.ytmSetTab('home')" class="text-white cursor-pointer">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <input id="ytmSearchField" type="text" value="${esc(qCur)}" oninput="window.ytmSearchInput(this.value)" placeholder="Type to search" class="flex-1 bg-transparent text-white text-[14px] placeholder:text-neutral-400 focus:outline-none min-w-0" />
            <button type="button" onclick="window.ytmSubmitSearch()" class="text-white/80 cursor-pointer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
            </button>
          </form>
          <button type="button" onclick="if(typeof window.openBgmPickerModal==='function')window.openBgmPickerModal();" class="w-10 h-10 rounded-full bg-[#212121] text-white flex items-center justify-center cursor-pointer shrink-0" title="BGM Genre">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="10" x2="4" y2="14"/><line x1="8" y1="6" x2="8" y2="18"/><line x1="12" y1="3" x2="12" y2="21"/><line x1="16" y1="7" x2="16" y2="17"/><line x1="20" y1="10" x2="20" y2="14"/></svg>
          </button>
        </div>`;
      bodyHtml = `<div id="ytmSearchResults">${buildSearchResultsHtml(qCur)}</div>`;
    } else if (ytmTab === 'library') {
      topBar = `
        <div class="px-3.5 pt-3 pb-2 flex items-center justify-between gap-2 shrink-0 bg-[#030303]">
          <div class="text-[22px] font-extrabold text-white tracking-tight">Library</div>
          <div class="flex items-center gap-3 text-white">
            <button type="button" onclick="window.ytmSetTab('search')" class="cursor-pointer"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/></svg></button>
            <button type="button" onclick="window.ytmSetTab('search')" class="cursor-pointer"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></button>
            <button type="button" onclick="window.ytmSetTab('upgrade')" class="w-7 h-7 rounded-full bg-white text-slate-950 font-black text-[10px] flex items-center justify-center cursor-pointer">${getCharAvatar()}</button>
          </div>
        </div>`;
      const chips = ['Downloads', 'Playlists', 'Songs', 'Albums'];
      bodyHtml = `
        <div class="relative pb-12">
          <div class="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            ${chips.map((c) => `<button type="button" onclick="window.ytmSetLibChip('${c}')" class="px-3.5 py-1.5 rounded-lg text-[13px] font-semibold shrink-0 cursor-pointer border ${ytmLibChip===c ? 'bg-white text-black border-white' : 'bg-[#1a1a1a] text-white border-white/10'}">${c}</button>`).join('')}
          </div>
          <div class="flex items-center justify-between py-2 text-[13px] font-bold text-white">
            <span>Recent activity &#9662;</span>
            <button type="button" onclick="window.ytmToggleLibGrid()" class="text-white/80 cursor-pointer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
            </button>
          </div>
          ${!ytmPromoDismissed ? `
            <div class="rounded-xl p-3.5 mb-3 flex items-start gap-3 text-white" style="background:#3e45ff;">
              <div class="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="9" fill="#0f172a"/><circle cx="12" cy="12" r="3" fill="#fff"/></svg>
              </div>
              <button type="button" onclick="window.ytmSetTab('upgrade')" class="flex-1 text-left text-[13.5px] font-bold leading-snug cursor-pointer">Transfer playlists from other apps with Music Premium</button>
              <button type="button" onclick="window.ytmDismissPromo()" class="text-white/80 hover:text-white cursor-pointer text-lg leading-none">&times;</button>
            </div>` : ''}
          <div class="${ytmLibGrid ? 'grid grid-cols-2 gap-3' : 'space-y-3'}">
            <div class="flex items-center justify-between gap-3">
              <div class="flex items-center gap-3 min-w-0">
                <div class="w-12 h-12 rounded-md flex items-center justify-center shrink-0" style="background:linear-gradient(135deg,#818cf8,#f472b6);">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>
                </div>
                <div class="min-w-0">
                  <div class="text-[14.5px] font-bold text-white truncate">Liked Music</div>
                  <div class="text-[12px] text-neutral-400 truncate">&#128204; Auto playlist &bull; ${ytmLiked.length} lagu</div>
                </div>
              </div>
            </div>
            ${ytmPlaylists.map((pl) => `
              <div class="flex items-center justify-between gap-3">
                <div class="flex items-center gap-3 min-w-0">
                  <div class="w-12 h-12 rounded-md bg-neutral-800 flex items-center justify-center text-white font-extrabold text-sm shrink-0">${esc(pl.name.slice(0,2).toUpperCase())}</div>
                  <div class="min-w-0">
                    <div class="text-[14.5px] font-bold text-white truncate">${esc(pl.name)}</div>
                    <div class="text-[12px] text-neutral-400 truncate">Playlist &bull; ${pl.tracks.length} lagu</div>
                  </div>
                </div>
              </div>`).join('')}
            <div class="text-[11px] font-bold text-neutral-400 pt-1">Artis di YT Music (${dialArtists.length})</div>
            ${dialArtists.slice(0, 16).map((item, i) => {
              const aName = item.name || item.artist;
              const aSub = `Artist • ${fakeSubs(i)}`;
              const artImg = item.id && !String(item.id).startsWith('art_') ? `<img src="${coverUrl(item.id)}" class="w-12 h-12 rounded-full object-cover bg-neutral-800 shrink-0" onerror="this.style.opacity='0.25'" />` : `<span class="w-12 h-12 rounded-full bg-white/10 text-white font-extrabold text-sm flex items-center justify-center shrink-0">${esc(String(aName||'??').slice(0,2).toUpperCase())}</span>`;
              return `<button type="button" onclick="window.ytmPlayTrack('${escJs(item.id)}','${escJs(item.title)}','${escJs(item.artist)}')" class="w-full flex items-center justify-between gap-3 text-left cursor-pointer">
                <div class="flex items-center gap-3 min-w-0">
                  ${artImg}
                  <div class="min-w-0">
                    <div class="text-[14.5px] font-bold text-white truncate">${esc(aName)}</div>
                    <div class="text-[12px] text-neutral-400 truncate">${esc(aSub)}</div>
                  </div>
                </div>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" class="text-neutral-300 shrink-0"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>
              </button>`;
            }).join('')}
            ${dialArtists.slice(0, 0).map((t, i) => `
              <button type="button" onclick="window.ytmPlayTrack('${escJs(t.id)}','${escJs(t.title)}','${escJs(t.artist)}')" class="w-full flex items-center justify-between gap-3 text-left cursor-pointer">
                <div class="flex items-center gap-3 min-w-0">
                  <img src="${coverUrl(t.id)}" class="w-12 h-12 rounded-full object-cover bg-neutral-800 shrink-0" onerror="this.style.opacity='0.25'" />
                  <div class="min-w-0">
                    <div class="text-[14.5px] font-bold text-white truncate">${esc(t.artist)}</div>
                    <div class="text-[12px] text-neutral-400 truncate">Artist &bull; ${fakeSubs(i)}</div>
                  </div>
                </div>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" class="text-neutral-300 shrink-0"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>
              </button>`).join('')}
          </div>
          <button type="button" onclick="window.ytmNewPlaylist()" class="fixed right-5 bottom-[122px] z-30 bg-white text-black font-extrabold text-[13.5px] px-4 py-2.5 rounded-full shadow-xl cursor-pointer flex items-center gap-1.5" style="position:sticky;float:right;margin-top:8px;">+ New</button>
        </div>`;
    } else if (ytmTab === 'upgrade') {
      topBar = `
        <div class="px-3.5 pt-3 pb-2 flex items-center justify-between shrink-0 bg-[#030303]">
          <div class="flex items-center gap-2">${ytLogoSvg(24)}<span class="text-[19px] font-extrabold text-white">Music</span></div>
          <div class="w-7 h-7 rounded-full bg-white text-slate-950 font-black text-[10px] flex items-center justify-center">${getCharAvatar()}</div>
        </div>`;
      const curPlanId = (window.state && window.state.spotify) ? window.state.spotify.plan : 'free';
      bodyHtml = `
        <div class="rounded-2xl p-6 text-center space-y-5 text-white min-h-[420px] flex flex-col justify-center" style="background:linear-gradient(150deg,#081512 0%,#120714 25%,#a855f7 68%,#ec4899 100%);">
          <div class="flex items-center justify-center gap-2">${ytLogoSvg(30)}<span class="text-[23px] font-extrabold tracking-tight">YouTube Music</span></div>
          <h2 class="text-[24px] font-extrabold leading-tight tracking-tight">Get Music Premium to listen to music ad-free, offline &amp; with your screen off</h2>
          <div class="text-[15px] font-bold text-white/95">IDR 75,000/month &bull; Cancel anytime</div>
          <button type="button" onclick="window.ytmOpenPlanSheet('individual')" class="w-full py-3 rounded-full bg-[#3ea6ff] hover:bg-[#65b8ff] text-black font-extrabold text-[14.5px] cursor-pointer">${curPlanId !== 'free' ? 'Manage Music Premium' : 'Get Music Premium'}</button>
          <div class="text-[13px] font-semibold">Or save money with a <button type="button" onclick="window.ytmOpenPlanSheet('family')" class="text-[#3ea6ff] underline cursor-pointer">family membership</button></div>
        </div>`;
    }

    // Bottom sheets for Plan Picker & In-App Purchase confirmation
    
    let replayHtml = '';
    if (ytmShowReplay) {
      const durArr = ['4:12', '5:06', '4:53', '3:48', '4:03', '4:21', '5:55', '3:29', '3:36', '5:42', '3:25'];
      replayHtml = `
        <div class="ytm-slide-in absolute inset-0 z-30 flex flex-col bg-[#030303] text-white overflow-hidden">
          <div class="px-3 pt-3 pb-2 flex items-center justify-between shrink-0" style="background:linear-gradient(180deg,#2c3e50,#161b22);">
            <button type="button" onclick="window.ytmCloseReplayMix()" class="w-8 h-8 rounded-full flex items-center justify-center text-white cursor-pointer hover:bg-white/10">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <div class="text-[13px] font-bold text-white/90">Replay Mix</div>
            <button type="button" onclick="window.ytmPlayAll()" class="w-8 h-8 rounded-full flex items-center justify-center text-white cursor-pointer hover:bg-white/10">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>
            </button>
          </div>
          <div class="flex-1 overflow-y-auto custom-scroll pb-24">
            <div class="px-5 pt-4 pb-5 text-center space-y-3" style="background:linear-gradient(180deg,#253342 0%,#121016 55%,#030303 100%);">
              <div class="mx-auto w-44 h-44 rounded-xl overflow-hidden shadow-2xl p-3 flex flex-col justify-between" style="background:linear-gradient(135deg,#4f46e5 0%,#c026d3 55%,#f43f5e 100%);">
                <div class="text-[20px] font-black text-white tracking-tight flex justify-between items-center"><span>Replay</span><span class="text-black/75">Mix</span></div>
                <div class="grid grid-cols-3 gap-1.5">
                  ${mixes.slice(0,3).map((t)=>`<img src="${coverUrl(t.id)}" class="w-full aspect-square object-cover rounded" />`).join('')}
                </div>
                <div class="text-[10px] font-bold text-white/85 uppercase tracking-wider">YouTube Music</div>
              </div>
              <div class="text-[28px] font-black tracking-tight">Replay Mix</div>
              <div class="text-[12.5px] text-neutral-300 leading-snug px-2">A mix of the songs you've been listening to most in the last few weeks.</div>
              <div class="text-[12px] font-semibold text-neutral-400">YouTube Music</div>
              <div class="flex items-center justify-center gap-4 pt-1">
                <button type="button" onclick="if(typeof window.showToast==='function')window.showToast('Download offline tersedia di Music Premium');" class="w-10 h-10 rounded-full bg-white/12 flex items-center justify-center text-white cursor-pointer hover:bg-white/20">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M5 20h14"/></svg>
                </button>
                <button type="button" onclick="window.ytmToggleReplaySave()" class="w-10 h-10 rounded-full bg-white/12 flex items-center justify-center text-white cursor-pointer hover:bg-white/20">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="${ytmReplaySaved?'currentColor':'none'}" stroke="currentColor" stroke-width="2"><path d="M6 4h12a1 1 0 0 1 1 1v16l-7-4-7 4V5a1 1 0 0 1 1-1z"/></svg>
                </button>
                <button type="button" onclick="window.ytmPlayAll();window.ytmCloseReplayMix();" class="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center shadow-xl cursor-pointer active:scale-95 transition">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="7,4 20,12 7,20"/></svg>
                </button>
              </div>
              <div class="rounded-2xl bg-[#1a1a1a] border border-white/10 p-3 flex items-center justify-between text-left gap-3 mt-2">
                <div>
                  <div class="text-[11px] font-bold text-neutral-400">Sample this</div>
                  <div class="text-[13.5px] font-extrabold text-white leading-tight">Tap to preview this mix and find your favorites</div>
                </div>
                <div class="w-12 h-14 rounded-lg shrink-0 rotate-6 shadow-lg" style="background:linear-gradient(135deg,#2563eb,#db2777);"></div>
              </div>
            </div>
            <div class="px-3.5 space-y-2.5 pt-1">
              ${mixes.slice(0, 16).map((t, i) => `
                <div class="flex items-center justify-between gap-3">
                  <button type="button" onclick="window.ytmPlayTrack('${escJs(t.id)}','${escJs(t.title)}','${escJs(t.artist)}');window.ytmCloseReplayMix();" class="flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer">
                    <img src="${coverUrl(t.id)}" class="w-11 h-11 rounded object-cover bg-neutral-800 shrink-0" onerror="this.style.opacity='0.25'" />
                    <div class="min-w-0">
                      <div class="text-[14px] font-bold text-white truncate">${esc(t.title)}</div>
                      <div class="text-[12px] text-neutral-400 truncate">${esc(t.artist)} &bull; ${durArr[i % durArr.length]}</div>
                    </div>
                  </button>
                  <button type="button" onclick="window.ytmOpenTrackMenu('${escJs(t.id)}','${escJs(t.title)}','${escJs(t.artist)}')" class="text-neutral-300 hover:text-white p-1 cursor-pointer shrink-0">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>
                  </button>
                </div>`).join('')}
            </div>
          </div>
        </div>`;
    }

    
    let nowPlayingHtml = '';
    if (ytmShowNowPlaying) {
      const _npOrigin = (location.protocol === 'https:' || location.protocol === 'http:') ? `&origin=${encodeURIComponent(location.origin)}` : '';
      const npEmbed = ytmEmbedQuery
        ? `https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(ytmEmbedQuery)}&autoplay=1&rel=0&playsinline=1&modestbranding=1${_npOrigin}`
        : `https://www.youtube.com/embed/${curId}?autoplay=1&rel=0&playsinline=1&modestbranding=1${_npOrigin}`;
      const likedNow = isLiked(curId);
      nowPlayingHtml = `
        <div id="ytmNpShell" class="ytm-slide-in absolute inset-0 z-50 flex flex-col text-white overflow-hidden" style="background:${extractDynamicBg(curId)};transition:background 0.8s ease;">
          <div class="px-4 pt-3 pb-2 flex items-center justify-between shrink-0">
            <button type="button" onclick="window.ytmCloseNowPlaying()" class="text-white/90 hover:text-white cursor-pointer p-1">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 9l6 6 6-6"/></svg>
            </button>
            <div class="bg-[#1f1f1f] rounded-full p-0.5 flex items-center text-[11px] font-bold">
              <button type="button" onclick="window.ytmSetNowMode('song')" class="px-3 py-1 rounded-full cursor-pointer ${ytmNowMode==='song'?'bg-[#3a3a3a] text-white':'text-neutral-400'}">Song</button>
              <button type="button" onclick="window.ytmSetNowMode('lyrics')" class="px-3 py-1 rounded-full cursor-pointer ${ytmNowMode==='lyrics'?'bg-[#3a3a3a] text-white':'text-neutral-400'}">Lyrics</button>
              <button type="button" onclick="window.ytmSetNowMode('video')" class="px-3 py-1 rounded-full cursor-pointer ${ytmNowMode==='video'?'bg-[#3a3a3a] text-white':'text-neutral-400'}">Video</button>
            </div>
            <button type="button" onclick="window.ytmOpenTrackMenu('${escJs(curId)}','${escJs(curTitle)}','${escJs(curArtist)}')" class="text-white/90 cursor-pointer p-1">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>
            </button>
          </div>
          <div class="flex-1 overflow-y-auto custom-scroll px-5 pb-6 flex flex-col justify-between gap-4">
            <div class="pt-2">
              ${ytmNowMode === 'lyrics'
                ? (() => {
                    const lr = ensureLyricsLoaded(curId, curTitle, curArtist);
                    if (lr.status === 'loading') return `<div class="h-72 rounded-2xl bg-black/30 border border-white/10 flex flex-col items-center justify-center gap-2 text-white/75 text-sm font-semibold">Memuat lirik tersinkronisasi dari LRCLIB...</div>`;
                    if (lr.status === 'synced' && lr.lines.length) {
                      return `<div id="ytmLyricsScroll" class="h-72 overflow-y-auto custom-scroll rounded-2xl bg-black/28 border border-white/10 px-3 py-10 space-y-1 text-left">${lr.lines.map((ln, idx) => `<div data-lrc-idx="${idx}" onclick="window.ytmSeekSec(${ln.time.toFixed(2)})" class="py-1.5 px-2 text-[16px] leading-snug font-bold text-white/62 transition-all duration-300 cursor-pointer hover:text-white/90">${esc(ln.text)}</div>`).join('')}</div>`;
                    }
                    if (lr.status === 'plain' && lr.plain) {
                      return `<div class="h-72 overflow-y-auto custom-scroll rounded-2xl bg-black/28 border border-white/10 p-4 text-[14.5px] leading-relaxed font-semibold text-white/85 whitespace-pre-line">${esc(lr.plain)}</div>`;
                    }
                    return `<div class="h-72 rounded-2xl bg-black/30 border border-white/10 flex flex-col items-center justify-center gap-2 px-5 text-center text-white/70 text-xs font-semibold"><div>Lirik tidak ditemukan di LRCLIB untuk lagu ini.</div><button type="button" onclick="window.ytmSetNowMode('video')" class="mt-1 px-3 py-1.5 rounded-full bg-white/15 text-white cursor-pointer">Tonton Video Lirik</button></div>`;
                  })()
                : (ytmNowMode === 'video' || ytmEmbedQuery
                  ? `<div class="rounded-2xl overflow-hidden bg-black border border-white/10 shadow-2xl"><div id="ytmNpVideoSlot" class="relative w-full bg-black" style="padding-top:56.25%;">${ytmEmbedQuery ? `<iframe src="${npEmbed}" title="${esc(curTitle)}" class="absolute inset-0 w-full h-full border-0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>` : ''}</div></div>`
                  : `<img src="${coverUrl(curId)}" class="w-full aspect-square rounded-2xl object-cover shadow-2xl bg-neutral-900" onerror="this.style.opacity='0.25'" />`)}
            </div>
            <div class="space-y-4">
              <div class="flex items-center justify-between gap-2">
                <div class="min-w-0">
                  <div class="text-[24px] font-black text-white truncate tracking-tight">${esc(curTitle)}</div>
                  <div class="text-[15px] text-neutral-300 truncate">${esc(curArtist)}</div>
                </div>
                <span class="text-neutral-400 text-xl">&rsaquo;</span>
              </div>
              <div class="flex items-center gap-2 overflow-x-auto no-scrollbar">
                <button type="button" onclick="window.ytmToggleLike('${escJs(curId)}','${escJs(curTitle)}')" class="px-3.5 py-2 rounded-full bg-white/12 text-xs font-bold flex items-center gap-1.5 shrink-0 cursor-pointer">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="${likedNow?'currentColor':'none'}" stroke="currentColor" stroke-width="2"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>
                  <span>${likedNow ? 'Liked' : 'Like'}</span>
                </button>
                <button type="button" onclick="window.ytmSetNowMode('lyrics')" class="px-3.5 py-2 rounded-full bg-white/12 text-xs font-bold shrink-0 cursor-pointer">Lirik Sync</button>
                <button type="button" onclick="window.ytmOpenQueue()" class="px-3.5 py-2 rounded-full bg-white/12 text-xs font-bold shrink-0 cursor-pointer">Antrean (${ytmQueue.length})</button>
                <button type="button" onclick="window.ytmOpenTimer()" class="px-3.5 py-2 rounded-full ${ytmSleepMode!=='off' || ytmSpeed!==1 ? 'bg-emerald-500/30 border border-emerald-400/50' : 'bg-white/12'} text-xs font-bold shrink-0 cursor-pointer"><span id="ytmSleepChipTxt">${fmtSleepRemain() || (ytmSpeed !== 1 ? ytmSpeed + '×' : 'Timer')}</span></button>
                <button type="button" onclick="window.ytmAddQueue('${escJs(curId)}','${escJs(curTitle)}','${escJs(curArtist)}')" class="px-3.5 py-2 rounded-full bg-white/12 text-xs font-bold shrink-0 cursor-pointer">+ Antrean</button>
                <a href="https://www.youtube.com/watch?v=${encodeURIComponent(curId)}" target="_blank" rel="noopener" class="px-3.5 py-2 rounded-full bg-white/12 text-xs font-bold shrink-0">Buka YT</a>
              </div>
              <div class="space-y-1.5">
                <div class="h-1.5 bg-white/20 rounded-full overflow-hidden cursor-pointer" onclick="window.ytmSeek(event, this)"><div id="ytmNpProg" class="h-full w-0 bg-white rounded-full transition-all duration-300"></div></div>
                <div class="flex justify-between text-[10.5px] font-mono text-neutral-400"><span id="ytmNpCurTime">0:00</span><span class="${ytmAutoplay?'text-emerald-400':'text-neutral-500'} cursor-pointer" onclick="window.ytmToggleAutoplay()">Autoplay ${ytmAutoplay?'ON':'OFF'}</span><span id="ytmNpDurTime">--:--</span></div>
              </div>
              <div class="flex items-center justify-between px-2 pt-1">
                <button type="button" onclick="window.ytmToggleShuffle()" class="cursor-pointer ${ytmShuffle?'text-[#ff4d6d]':'text-white/60'}" title="Shuffle">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/></svg>
                </button>
                <button type="button" onclick="window.ytmStepTrack(-1)" class="text-white cursor-pointer active:scale-90 transition" title="Previous">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><polygon points="19,20 9,12 19,4"/><rect x="5" y="4" width="2.5" height="16"/></svg>
                </button>
                <button id="ytmNpPlayIcon" type="button" onclick="window.ytmTogglePlay()" class="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center shadow-xl cursor-pointer active:scale-95 transition" title="Play/Pause">
                  ${ytmPaused
                    ? '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><polygon points="7,4 20,12 7,20"/></svg>'
                    : '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4.5" height="16" rx="1"/><rect x="13.5" y="4" width="4.5" height="16" rx="1"/></svg>'}
                </button>
                <button type="button" onclick="window.ytmStepTrack(1)" class="text-white cursor-pointer active:scale-90 transition" title="Next">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,4 15,12 5,20"/><rect x="16.5" y="4" width="2.5" height="16"/></svg>
                </button>
                <button type="button" onclick="window.ytmCycleRepeat()" class="relative cursor-pointer ${ytmRepeat!=='off'?'text-[#ff4d6d]':'text-white/60'}" title="Repeat">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>
                  ${ytmRepeat==='one'?'<span class="absolute -top-1.5 -right-1.5 text-[8px] font-black bg-[#ff0033] text-white rounded-full w-3.5 h-3.5 flex items-center justify-center">1</span>':''}
                </button>
              </div>
            </div>
          </div>
        </div>`;
    }

    let sheetHtml = '';
    if (ytmSheet === 'queue') {
      sheetHtml = `
        <div class="absolute inset-0 z-[60] bg-black/70 flex flex-col justify-end" onclick="if(event.target===this)window.ytmCloseSheet();">
          <div class="bg-[#121214] text-white rounded-t-3xl p-4 max-h-[78%] flex flex-col border-t border-white/15">
            <div class="flex items-center justify-between pb-3 border-b border-white/10 shrink-0">
              <span class="text-[16px] font-black">Antrean Putar (${ytmQueue.length})</span>
              <div class="flex items-center gap-2">
                ${ytmQueue.length > 1 ? `<button type="button" onclick="window.ytmQueueShuffle()" class="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/12 cursor-pointer">Acak</button>` : ''}
                ${ytmQueue.length > 0 ? `<button type="button" onclick="window.ytmQueueClear()" class="text-[11px] font-bold px-2.5 py-1 rounded-full bg-rose-500/25 text-rose-200 cursor-pointer">Hapus</button>` : ''}
                <button type="button" onclick="window.ytmCloseSheet()" class="text-2xl leading-none text-neutral-300 cursor-pointer">&times;</button>
              </div>
            </div>
            <div class="pt-3 pb-2 shrink-0">
              <div class="text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1.5">Sedang Diputar</div>
              <div class="flex items-center gap-3 p-2 rounded-xl bg-white/10">
                <img src="${coverUrl(curId)}" class="w-10 h-10 rounded-lg object-cover bg-neutral-800" />
                <div class="min-w-0 flex-1">
                  <div class="text-[12.5px] font-bold truncate">${esc(curTitle)}</div>
                  <div class="text-[11px] text-neutral-300 truncate">${esc(curArtist)}</div>
                </div>
              </div>
            </div>
            <div class="flex-1 overflow-y-auto custom-scroll space-y-1.5 pt-2">
              <div class="text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Berikutnya</div>
              ${ytmQueue.length ? ytmQueue.map((q, qi) => `
                <div class="flex items-center gap-2.5 p-2 rounded-xl bg-white/5 hover:bg-white/10">
                  <img src="${coverUrl(q.id)}" onclick="window.ytmQueuePlayAt(${qi})" class="w-9 h-9 rounded-lg object-cover bg-neutral-800 cursor-pointer shrink-0" />
                  <div onclick="window.ytmQueuePlayAt(${qi})" class="min-w-0 flex-1 cursor-pointer">
                    <div class="text-[12px] font-bold truncate">${esc(q.title)}</div>
                    <div class="text-[10.5px] text-neutral-400 truncate">${esc(q.artist)}</div>
                  </div>
                  <div class="flex items-center gap-1 shrink-0">
                    <button type="button" onclick="window.ytmQueueMove(${qi},-1)" class="w-6 h-6 rounded bg-white/10 text-[11px] cursor-pointer">↑</button>
                    <button type="button" onclick="window.ytmQueueMove(${qi},1)" class="w-6 h-6 rounded bg-white/10 text-[11px] cursor-pointer">↓</button>
                    <button type="button" onclick="window.ytmQueueRemove(${qi})" class="w-6 h-6 rounded bg-rose-500/20 text-rose-200 text-[12px] cursor-pointer">×</button>
                  </div>
                </div>`).join('') : '<div class="text-center text-xs text-neutral-400 py-8">Antrean kosong. Tekan <b>+ Antrean</b> pada lagu untuk menambahkannya.</div>'}
            </div>
          </div>
        </div>`;
    } else if (ytmSheet === 'timer') {
      sheetHtml = `
        <div class="absolute inset-0 z-[60] bg-black/70 flex flex-col justify-end" onclick="if(event.target===this)window.ytmCloseSheet();">
          <div class="bg-[#121214] text-white rounded-t-3xl p-4 space-y-4 border-t border-white/15">
            <div class="flex items-center justify-between pb-2 border-b border-white/10">
              <span class="text-[16px] font-black">Sleep Timer &amp; Kecepatan</span>
              <button type="button" onclick="window.ytmCloseSheet()" class="text-2xl leading-none text-neutral-300 cursor-pointer">&times;</button>
            </div>
            <div>
              <div class="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-2">Kecepatan Putar</div>
              <div class="grid grid-cols-6 gap-1.5">
                ${[0.5, 0.75, 1, 1.25, 1.5, 2].map(r => `<button type="button" onclick="window.ytmSetSpeed(${r})" class="py-2 rounded-xl text-[12px] font-bold cursor-pointer ${ytmSpeed===r?'bg-white text-black':'bg-white/10 text-white'}">${r}×</button>`).join('')}
              </div>
            </div>
            <div>
              <div class="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-2">Sleep Timer ${fmtSleepRemain() ? `• Aktif (${fmtSleepRemain()})` : ''}</div>
              <div class="grid grid-cols-3 gap-2">
                <button type="button" onclick="window.ytmSetSleep('off')" class="py-2.5 rounded-xl text-[12px] font-bold cursor-pointer ${ytmSleepMode==='off'?'bg-white text-black':'bg-white/10 text-white'}">Matikan</button>
                <button type="button" onclick="window.ytmSetSleep('end')" class="py-2.5 rounded-xl text-[11px] font-bold cursor-pointer ${ytmSleepMode==='end'?'bg-emerald-400 text-black':'bg-white/10 text-white'}">Akhir lagu</button>
                ${[15, 30, 45, 60].map(m => `<button type="button" onclick="window.ytmSetSleep(${m})" class="py-2.5 rounded-xl text-[12px] font-bold cursor-pointer bg-white/10 hover:bg-white/20 text-white">${m} menit</button>`).join('')}
              </div>
            </div>
          </div>
        </div>`;
    } else     if (ytmSheet === 'plans') {
      sheetHtml = `
        <div class="absolute inset-0 z-40 bg-black/70 flex flex-col justify-end" onclick="if(event.target===this)window.ytmCloseSheet();">
          <div class="bg-[#121212] text-white rounded-t-3xl p-4 space-y-4 border-t border-white/10">
            <div class="flex items-center justify-between pb-1 border-b border-white/10">
              <span class="text-[16px] font-extrabold">Get Music Premium</span>
              <button type="button" onclick="window.ytmCloseSheet()" class="text-2xl leading-none text-neutral-300 cursor-pointer">&times;</button>
            </div>
            <h3 class="text-[22px] font-extrabold text-center leading-tight px-3">Get the Music Premium that's right for you</h3>
            <div class="space-y-2.5">
              <button type="button" onclick="window.ytmSelectPlan('individual')" class="w-full p-4 rounded-2xl bg-[#1f1f1f] flex items-center gap-3.5 text-left cursor-pointer border-2 ${ytmSelectedPlan==='individual'?'border-[#3ea6ff]':'border-transparent'}">
                <span class="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${ytmSelectedPlan==='individual'?'border-white':'border-neutral-400'}">${ytmSelectedPlan==='individual'?'<span class="w-2.5 h-2.5 rounded-full bg-white"></span>':''}</span>
                <div>
                  <div class="text-[15px] font-extrabold">Individual</div>
                  <div class="text-[13px] text-neutral-200">IDR 75,000/month</div>
                  <div class="text-[11px] text-[#3ea6ff] font-semibold">Restrictions apply.</div>
                </div>
              </button>
              <button type="button" onclick="window.ytmSelectPlan('family')" class="w-full p-4 rounded-2xl bg-[#1f1f1f] flex items-center gap-3.5 text-left cursor-pointer border-2 ${ytmSelectedPlan==='family'?'border-[#3ea6ff]':'border-transparent'}">
                <span class="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${ytmSelectedPlan==='family'?'border-white':'border-neutral-400'}">${ytmSelectedPlan==='family'?'<span class="w-2.5 h-2.5 rounded-full bg-white"></span>':''}</span>
                <div>
                  <div class="text-[15px] font-extrabold">Family</div>
                  <div class="text-[13px] text-neutral-200">IDR 115,000/month</div>
                  <div class="text-[11.5px] text-neutral-400 leading-snug">Add up to 5 family members (ages 13+) in your household.</div>
                  <div class="text-[11px] text-[#3ea6ff] font-semibold">Restrictions apply.</div>
                </div>
              </button>
            </div>
            <div class="grid grid-cols-2 gap-2.5 pt-2">
              <button type="button" onclick="window.ytmCloseSheet()" class="py-3 rounded-full bg-[#24303a] text-[#3ea6ff] font-extrabold text-[14px] cursor-pointer">Cancel</button>
              <button type="button" onclick="window.ytmOpenConfirmSheet()" class="py-3 rounded-full bg-[#3ea6ff] text-black font-extrabold text-[14px] cursor-pointer">Confirm</button>
            </div>
          </div>
        </div>`;
    } else if (ytmSheet === 'confirm') {
      const priceLabel = ytmSelectedPlan === 'family' ? 'Rp 115.000 per month' : 'Rp 75.000 per month';
      sheetHtml = `
        <div class="absolute inset-0 z-40 bg-black/75 flex items-end justify-center p-3" onclick="if(event.target===this)window.ytmCloseSheet();">
          <div class="w-full max-w-sm bg-[#1c1c1e] text-white rounded-3xl p-5 space-y-4 border border-white/10">
            <div class="flex items-center justify-between">
              <button type="button" onclick="window.ytmCloseSheet()" class="w-7 h-7 rounded-full bg-white/10 text-white font-bold cursor-pointer">&times;</button>
              <span class="text-[13px] font-bold">In-App Purchase</span>
              <span class="w-7"></span>
            </div>
            <div class="text-center space-y-1">
              <div class="mx-auto w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow">${ytLogoSvg(36)}</div>
              <div class="text-[18px] font-extrabold pt-1">YouTube Music</div>
              <div class="text-[12px] text-neutral-400">YouTube Music: Songs, Podcasts (13+) &bull; ${ytmSelectedPlan === 'family' ? 'Family' : 'Individual'}</div>
            </div>
            <div class="rounded-2xl bg-[#2c2c2e] p-3.5 space-y-2 text-[12.5px]">
              <div class="font-extrabold text-white text-[14px]">${priceLabel}</div>
              <div class="text-neutral-300 leading-snug">Cancel at any time. Plan automatically renews until cancelled (simulasi saldo game).</div>
              <div class="text-neutral-400 text-[11px]">Account: ${esc(getCharEmail())}</div>
            </div>
            <button type="button" onclick="window.ytmSubscribe()" class="w-full py-3 rounded-full bg-[#3ea6ff] text-black font-extrabold text-[14px] cursor-pointer">Confirm Subscribe</button>
          </div>
        </div>`;
    }

    const bgStyle = ytmTab === 'home'
      ? 'background:linear-gradient(180deg,#1a2621 0%,#0b0d0c 26%,#030303 100%);'
      : 'background:#030303;';

    const miniPlayer = `
      <div class="relative bg-[#181818] border-t border-white/10 shrink-0">
        <div class="h-[2px] w-full bg-white/10"><div id="ytmMiniProg" class="h-full w-0 bg-[#ff0033] transition-all duration-300"></div></div>
        <div class="px-3 py-2 flex items-center justify-between gap-2">
          <button type="button" onclick="window.ytmOpenNowPlaying()" class="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer">
            <img src="${coverUrl(curId)}" class="w-10 h-10 rounded object-cover bg-neutral-800 shrink-0" onerror="this.style.opacity='0.25'" />
            <div class="min-w-0">
              <div class="text-[13px] font-bold text-white truncate">${esc(curTitle)}</div>
              <div class="text-[11px] text-neutral-400 truncate">${esc(curArtist)}</div>
            </div>
          </button>
          <div class="flex items-center gap-2 text-white shrink-0">
            <button type="button" onclick="window.ytmStepTrack(-1)" class="cursor-pointer p-1 text-white/80 hover:text-white" title="Previous">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><polygon points="19,20 9,12 19,4"/><rect x="5" y="4" width="2.5" height="16"/></svg>
            </button>
            <button id="ytmMiniPlayIcon" type="button" onclick="window.ytmTogglePlay()" class="cursor-pointer p-1" title="Play/Pause">
              ${ytmPaused
                ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>'
                : '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>'}
            </button>
            <button type="button" onclick="window.ytmStepTrack(1)" class="cursor-pointer p-1 text-white/80 hover:text-white" title="Next">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,4 15,12 5,20"/><rect x="16.5" y="4" width="2.5" height="16"/></svg>
            </button>
          </div>
        </div>
      </div>`;

    const bottomNav = `
      <div class="bg-[#0a0a0a] border-t border-white/10 px-2 py-1.5 grid grid-cols-4 shrink-0">
        <button type="button" onclick="window.ytmSetTab('home')" class="flex flex-col items-center gap-0.5 py-0.5 cursor-pointer ${ytmTab==='home'?'text-white':'text-neutral-400'}">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="${ytmTab==='home'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z"/></svg>
          <span class="text-[10px] font-semibold">Home</span>
        </button>
        <button type="button" onclick="window.ytmSetTab('search')" class="flex flex-col items-center gap-0.5 py-0.5 cursor-pointer ${ytmTab==='search'?'text-white':'text-neutral-400'}">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${ytmTab==='search'?'2.4':'1.9'}"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <span class="text-[10px] font-semibold">Search</span>
        </button>
        <button type="button" onclick="window.ytmSetTab('library')" class="flex flex-col items-center gap-0.5 py-0.5 cursor-pointer ${ytmTab==='library'?'text-white':'text-neutral-400'}">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="${ytmTab==='library'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8"><path d="M6 4h12a1 1 0 0 1 1 1v16l-7-4-7 4V5a1 1 0 0 1 1-1z"/></svg>
          <span class="text-[10px] font-semibold">Library</span>
        </button>
        <button type="button" onclick="window.ytmSetTab('upgrade')" class="flex flex-col items-center gap-0.5 py-0.5 cursor-pointer ${ytmTab==='upgrade'?'text-white':'text-neutral-400'}">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><polygon points="10.8,9.8 14.8,12 10.8,14.2" fill="currentColor" stroke="none"/></svg>
          <span class="text-[10px] font-semibold">Upgrade</span>
        </button>
      </div>`;

    const _parts = ensureHostInside(el);
    const _targetEl = _parts ? _parts.uiRoot : el;
    _targetEl.innerHTML = `
      <div class="relative flex flex-col h-full w-full text-white overflow-hidden" style="${bgStyle}">
        ${topBar}
        <div class="flex-1 overflow-y-auto custom-scroll px-3.5 pb-3 pt-1 ytm-fade-in">${bodyHtml}</div>
        ${miniPlayer}
        ${bottomNav}
        ${replayHtml}
        ${nowPlayingHtml}
        ${sheetHtml}
      </div>`;
    setTimeout(syncPersistentPlayerPos, 50);
  }

  window.__renderYtMusicUiClone = renderYtMusicUi;
  window.__renderYtMusicStandalone = () => renderYtMusicUi(document.getElementById('view-ytmusic'), { tracks: (typeof window.__getYtTracks==='function'?window.__getYtTracks():[]), activeId: (_lastCtx&&_lastCtx.activeId)||'', activeTitle: (_lastCtx&&_lastCtx.activeTitle)||'', activeArtist: (_lastCtx&&_lastCtx.activeArtist)||'', query: (_lastCtx&&_lastCtx.query)||'' });
})();
