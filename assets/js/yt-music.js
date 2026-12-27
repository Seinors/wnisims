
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
  let ytmNowMode = 'song';
  let ytmEmbedQuery = '';
  let ytmCustomTitle = '';
  let ytmCustomArtist = '';
  let ytmReplaySaved = false;
  let ytmSheet = null; // null | 'plans' | 'confirm'
  let ytmSelectedPlan = 'individual'; // 'individual' | 'family'
  let ytmPaused = false;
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
  const escJs = (s) => String(s || '').replace(/\\/g,'\\\\').replace(/'/g,"\\'").replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\r?\n/g,' ');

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
  window.ytmSetNowMode = (m) => { ytmNowMode = m; rerender(); };
  window.ytmStepTrack = (delta) => {
    const list = getTracks();
    if (!list.length) return;
    const cur = (_lastCtx && _lastCtx.activeId) || '';
    let idx = list.findIndex((t) => t.id === cur);
    if (idx === -1) idx = 0;
    idx = (idx + delta + list.length) % list.length;
    const t = list[idx];
    window.ytmPlayTrack(t.id, t.title, t.artist);
  };
  window.ytmToggleReplaySave = () => { ytmReplaySaved = !ytmReplaySaved; if (typeof window.showToast === 'function') window.showToast(ytmReplaySaved ? 'Replay Mix disimpan ke Library!' : 'Dihapus dari Library'); rerender(); };
  window.ytmSetMood = (m) => { ytmMood = (ytmMood === m ? 'All' : m); rerender(); };
  window.ytmSetLibChip = (c) => { ytmLibChip = c; rerender(); };
  window.ytmToggleLibGrid = () => { ytmLibGrid = !ytmLibGrid; rerender(); };
  window.ytmDismissPromo = () => { ytmPromoDismissed = true; rerender(); };
  window.ytmToggleVideo = () => { ytmShowVideo = !ytmShowVideo; rerender(); };
  window.ytmTogglePlay = () => {
    ytmPaused = !ytmPaused;
    if (!ytmPaused && typeof window.playYtLyric === 'function') {
      window.playYtLyric((_lastCtx&&_lastCtx.activeId)||'', (_lastCtx&&_lastCtx.activeTitle)||'', (_lastCtx&&_lastCtx.activeArtist)||'');
    }
    rerender();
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
    ytmEmbedQuery = `${artist || ''} ${title || ''} official lyric`.trim();
    if (title && !ytmHistory.includes(title.toLowerCase())) {
      ytmHistory.unshift(title.toLowerCase());
      saveHist();
    }
    if (typeof window.openApp === 'function') window.openApp('ytmusic');
    if (typeof window.showToast === 'function') window.showToast(`Memutar full (YT): ${ytmCustomTitle}`);
    rerender();
  };
  window.ytmPlayTrack = (id, title, artist) => {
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
        <img alt="" src="${coverUrl(id)}" class="w-11 h-11 rounded-lg object-cover bg-slate-200 shrink-0" onerror="this.style.display='none'" loading="lazy" decoding="async" referrerpolicy="no-referrer" />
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
                <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="text-white/80 shrink-0"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/></svg>
                <span class="text-[14px] text-white truncate">${esc(h)}</span>
              </button>
              <button type="button" onclick="window.ytmFillSearch('${escJs(h)}')" class="text-white/70 hover:text-white cursor-pointer shrink-0">
                <svg aria-hidden="true" focusable="false" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>
              </button>
            </div>`).join('')}
        </div>
        <div class="grid grid-cols-3 gap-2.5 pt-4">
          <button type="button" onclick="window.ytmSetMood('Energize');window.ytmSetTab('home');" class="aspect-square rounded-2xl bg-[#181818] hover:bg-[#222] p-3 flex flex-col justify-between text-left cursor-pointer border border-white/5">
            <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8"><path d="M12 2l2.4 2.4h3.4v3.4L20.2 10l-1.4 3.1.9 3.3-3.1 1.4-1.4 3.1-3.2-.9-3.2.9-1.4-3.1-3.1-1.4.9-3.3L3.8 10l2.4-2.2V4.4h3.4L12 2z"/></svg>
            <div class="text-[15px] font-extrabold text-white leading-tight">New releases</div>
          </button>
          <button type="button" onclick="window.ytmSetTab('home');" class="aspect-square rounded-2xl bg-[#181818] hover:bg-[#222] p-3 flex flex-col justify-between text-left cursor-pointer border border-white/5">
            <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
            <div class="text-[15px] font-extrabold text-white leading-tight">Charts</div>
          </button>
          <button type="button" onclick="window.ytmSetMood('Relax');window.ytmSetTab('home');" class="aspect-square rounded-2xl bg-[#181818] hover:bg-[#222] p-3 flex flex-col justify-between text-left cursor-pointer border border-white/5">
            <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>
            <div class="text-[15px] font-extrabold text-white leading-tight">Moods &amp; genres</div>
          </button>
        </div>`;
    }
    const matchedArtists = getAllArtists().filter((a) => (a.name || '').toLowerCase().includes(q) || (a.genre || '').toLowerCase().includes(q) || (a.songs || []).some((s) => s.toLowerCase().includes(q))).slice(0, 12);
    const matched = all.filter((t) => t.title.toLowerCase().includes(q) || t.artist.toLowerCase().includes(q) || (t.cat || '').toLowerCase().includes(q));
    if (!matched.length && !matchedArtists.length) {
      return `<div class="py-8 text-center text-xs text-neutral-400">Lagu belum ada di list lokal. <button type="button" onclick="window.ytmPlayFullQuery('${escJs(qRaw)}','')" class="mt-2 inline-block px-4 py-2 rounded-full bg-red-600 text-white font-extrabold cursor-pointer">Putar Full (Lyric): ${esc(qRaw)}</button></div>`;
    }
    const artistRowsHtml = matchedArtists.length ? `<div class="pt-1 pb-2 space-y-1.5">
      <div class="text-[10.5px] font-bold uppercase tracking-wider text-neutral-400">Musisi &amp; Album (${matchedArtists.length})</div>
      ${matchedArtists.map((a) => `<button type="button" onclick="window.openArtistFullDiscography('${escJs(a.name)}')" class="w-full flex items-center justify-between gap-3 py-1.5 text-left cursor-pointer hover:bg-white/5 rounded-xl px-1.5">
        <div class="flex items-center gap-3 min-w-0">
          <span class="w-10 h-10 rounded-full bg-red-600/25 text-red-300 font-extrabold text-xs flex items-center justify-center shrink-0">${esc((a.name||'??').slice(0,2).toUpperCase())}</span>
          <div class="min-w-0">
            <div class="text-[13.5px] font-bold text-white truncate">${esc(a.name)}</div>
            <div class="text-[11px] text-neutral-400 truncate">${esc(a.origin)} &bull; ${esc(a.genre)} &bull; Semua Album</div>
          </div>
        </div>
        <span class="text-[10px] font-bold text-red-400 shrink-0">Album &rsaquo;</span>
      </button>`).join('')}
    </div>` : '';
    return `${artistRowsHtml}<div class="space-y-2 pt-1">${matched.length ? `<div class="text-[10.5px] font-bold uppercase tracking-wider text-neutral-400 pb-0.5">Lagu Official (${matched.length})</div>` : ""}${matched.slice(0, 20).map((t, i) => `
      <div class="flex items-center justify-between gap-3 py-1">
        <button type="button" onclick="window.ytmPlayTrack('${escJs(t.id)}','${escJs(t.title)}','${escJs(t.artist)}')" class="flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer">
          <img alt="" src="${coverUrl(t.id)}" class="w-12 h-12 rounded-md object-cover bg-neutral-800 shrink-0" onerror="this.style.opacity='0.3'" loading="lazy" decoding="async" referrerpolicy="no-referrer" />
          <div class="min-w-0">
            <div class="text-[14px] font-bold text-white truncate">${esc(t.title)}</div>
            <div class="text-[12px] text-neutral-400 truncate">${esc(t.artist)} &bull; ${fakePlays(i)}</div>
          </div>
        </button>
        <button type="button" onclick="window.ytmOpenTrackMenu('${escJs(t.id)}','${escJs(t.title)}','${escJs(t.artist)}')" class="text-neutral-300 hover:text-white p-1 cursor-pointer shrink-0">
          <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>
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
    const mixes = filtered.slice(0, 24);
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
              <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            ${ytLogoSvg(26)}
            <span class="text-[20px] font-extrabold tracking-tight text-white">Music</span>
          </div>
          <div class="flex items-center gap-2.5 shrink-0">
            <button type="button" onclick="if(typeof window.openBgmPickerModal==='function')window.openBgmPickerModal();" class="text-[10px] font-bold px-2 py-1 rounded-full bg-white/15 border border-white/20 text-white cursor-pointer" title="Pilih BGM Offline">BGM</button>
            <button type="button" onclick="window.ytmSetTab('library');" class="relative text-white cursor-pointer" title="Library & 867 Musisi">
              <svg aria-hidden="true" focusable="false" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
              <span class="absolute -top-1 -right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#ff0033] text-white text-[9.5px] font-extrabold flex items-center justify-center">5</span>
            </button>
            <button type="button" onclick="window.ytmSetTab('upgrade')" class="w-7 h-7 rounded-full bg-white text-slate-950 font-black text-[10px] flex items-center justify-center cursor-pointer">${getCharAvatar()}</button>
          </div>
        </div>`;

      const moods = ['Feel good', 'Relax', 'Commute', 'Energize', 'Sad'];
      const _ytOrigin = (location.protocol === 'https:' || location.protocol === 'http:') ? `&origin=${encodeURIComponent(location.origin)}` : '';
      const videoDrawer = ytmShowVideo ? `
        <div class="rounded-2xl overflow-hidden bg-black border border-white/15 mb-3">
          <div class="relative w-full" style="padding-top:56.25%;">
            <iframe src="${ytmEmbedQuery ? `https://www.youtube.com/embed?listType=search&list=${encodeURIComponent(ytmEmbedQuery)}&autoplay=1&rel=0&playsinline=1&modestbranding=1${_ytOrigin}` : `https://www.youtube.com/embed/${curId}?autoplay=1&rel=0&playsinline=1&modestbranding=1${_ytOrigin}`}" title="${esc(curTitle)}" class="absolute inset-0 w-full h-full border-0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
          </div>
          <div class="px-3 py-2 bg-[#161616] flex items-center justify-between gap-2 text-xs">
            <span class="text-white font-bold truncate">${esc(curTitle)} &bull; ${esc(curArtist)}</span>
            <button type="button" onclick="window.ytmToggleVideo()" class="text-[10px] text-neutral-300 font-bold cursor-pointer">Tutup</button>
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
                    <img alt="" src="${coverUrl(t.id)}" class="w-12 h-12 rounded-md object-cover bg-neutral-800 shrink-0" onerror="this.style.opacity='0.25'" loading="lazy" decoding="async" referrerpolicy="no-referrer" />
                    <div class="min-w-0">
                      <div class="text-[15px] font-bold text-white truncate">${esc(t.title)}</div>
                      <div class="text-[13px] text-neutral-400 truncate">${esc(t.artist)} &bull; ${fakePlays(pi * 4 + idx)}</div>
                    </div>
                  </button>
                  <button type="button" onclick="window.ytmOpenTrackMenu('${escJs(t.id)}','${escJs(t.title)}','${escJs(t.artist)}')" class="text-white/80 hover:text-white p-1 cursor-pointer shrink-0">
                    <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>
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
              ${mixes.slice(0,3).map((t)=>`<img alt="" src="${coverUrl(t.id)}" class="w-full aspect-square object-cover rounded-sm" loading="lazy" decoding="async" referrerpolicy="no-referrer" />`).join('')}
            </div>
            <div class="text-[11px] font-extrabold text-white flex items-center justify-between drop-shadow"><span class="truncate">Replay...</span><span>&rsaquo;</span></div>
          </button>
          ${dialArtists.slice(0, 11).map((t) => `
            <button type="button" onclick="window.ytmPlayTrack('${escJs(t.id)}','${escJs(t.title)}','${escJs(t.artist)}')" class="ytm-dial-item w-[112px] h-[112px] rounded-lg overflow-hidden relative bg-neutral-900 text-left cursor-pointer active:scale-95 transition">
              <img alt="" src="${coverUrl(t.id)}" class="w-full h-full object-cover" onerror="this.style.opacity='0.2'" loading="lazy" decoding="async" referrerpolicy="no-referrer" />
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
              <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <input id="ytmSearchField" type="text" value="${esc(qCur)}" oninput="window.ytmSearchInput(this.value)" placeholder="Type to search" class="flex-1 bg-transparent text-white text-[14px] placeholder:text-neutral-400 focus:outline-none min-w-0" />
            <button type="button" onclick="window.ytmSubmitSearch()" class="text-white/80 cursor-pointer">
              <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
            </button>
          </form>
          <button type="button" onclick="if(typeof window.openBgmPickerModal==='function')window.openBgmPickerModal();" class="w-10 h-10 rounded-full bg-[#212121] text-white flex items-center justify-center cursor-pointer shrink-0" title="BGM Genre">
            <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="10" x2="4" y2="14"/><line x1="8" y1="6" x2="8" y2="18"/><line x1="12" y1="3" x2="12" y2="21"/><line x1="16" y1="7" x2="16" y2="17"/><line x1="20" y1="10" x2="20" y2="14"/></svg>
          </button>
        </div>`;
      bodyHtml = `<div id="ytmSearchResults">${buildSearchResultsHtml(qCur)}</div>`;
    } else if (ytmTab === 'library') {
      topBar = `
        <div class="px-3.5 pt-3 pb-2 flex items-center justify-between gap-2 shrink-0 bg-[#030303]">
          <div class="text-[22px] font-extrabold text-white tracking-tight">Library</div>
          <div class="flex items-center gap-3 text-white">
            <button type="button" onclick="window.ytmSetTab('search')" class="cursor-pointer"><svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/></svg></button>
            <button type="button" onclick="window.ytmSetTab('search')" class="cursor-pointer"><svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></button>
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
              <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
            </button>
          </div>
          ${!ytmPromoDismissed ? `
            <div class="rounded-xl p-3.5 mb-3 flex items-start gap-3 text-white" style="background:#3e45ff;">
              <div class="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="9" fill="#0f172a"/><circle cx="12" cy="12" r="3" fill="#fff"/></svg>
              </div>
              <button type="button" onclick="window.ytmSetTab('upgrade')" class="flex-1 text-left text-[13.5px] font-bold leading-snug cursor-pointer">Transfer playlists from other apps with Music Premium</button>
              <button type="button" onclick="window.ytmDismissPromo()" class="text-white/80 hover:text-white cursor-pointer text-lg leading-none">&times;</button>
            </div>` : ''}
          <div class="${ytmLibGrid ? 'grid grid-cols-2 gap-3' : 'space-y-3'}">
            <div class="flex items-center justify-between gap-3">
              <div class="flex items-center gap-3 min-w-0">
                <div class="w-12 h-12 rounded-md flex items-center justify-center shrink-0" style="background:linear-gradient(135deg,#818cf8,#f472b6);">
                  <svg aria-hidden="true" focusable="false" width="22" height="22" viewBox="0 0 24 24" fill="#fff"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>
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
            <div class="text-[11px] font-bold text-neutral-400 pt-1">Musisi (${getAllArtists().length || dialArtists.length}) &bull; Ketuk untuk semua album &amp; lagu</div>
            ${(getAllArtists().length ? getAllArtists().slice(0, 30) : dialArtists.slice(0, 10)).map((item, i) => {
              const aName = item.name || item.artist;
              const aSub = item.genre ? `${item.origin} • ${item.genre} • Live Album` : `Artist • ${fakeSubs(i)}`;
              const artImg = item.id && !String(item.id).startsWith('art_') ? `<img alt="" src="${coverUrl(item.id)}" class="w-12 h-12 rounded-full object-cover bg-neutral-800 shrink-0" onerror="this.style.opacity='0.25'" loading="lazy" decoding="async" referrerpolicy="no-referrer" />` : `<span class="w-12 h-12 rounded-full bg-white/10 text-white font-extrabold text-sm flex items-center justify-center shrink-0">${esc(String(aName||'??').slice(0,2).toUpperCase())}</span>`;
              return `<button type="button" onclick="window.openArtistFullDiscography('${escJs(aName)}')" class="w-full flex items-center justify-between gap-3 text-left cursor-pointer">
                <div class="flex items-center gap-3 min-w-0">
                  ${artImg}
                  <div class="min-w-0">
                    <div class="text-[14.5px] font-bold text-white truncate">${esc(aName)}</div>
                    <div class="text-[12px] text-neutral-400 truncate">${esc(aSub)}</div>
                  </div>
                </div>
                <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" class="text-neutral-300 shrink-0"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>
              </button>`;
            }).join('')}
            ${dialArtists.slice(0, 0).map((t, i) => `
              <button type="button" onclick="window.openArtistFullDiscography('${escJs(t.artist)}')" class="w-full flex items-center justify-between gap-3 text-left cursor-pointer">
                <div class="flex items-center gap-3 min-w-0">
                  <img alt="" src="${coverUrl(t.id)}" class="w-12 h-12 rounded-full object-cover bg-neutral-800 shrink-0" onerror="this.style.opacity='0.25'" loading="lazy" decoding="async" referrerpolicy="no-referrer" />
                  <div class="min-w-0">
                    <div class="text-[14.5px] font-bold text-white truncate">${esc(t.artist)}</div>
                    <div class="text-[12px] text-neutral-400 truncate">Artist &bull; ${fakeSubs(i)}</div>
                  </div>
                </div>
                <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" class="text-neutral-300 shrink-0"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>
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
              <svg aria-hidden="true" focusable="false" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <div class="text-[13px] font-bold text-white/90">Replay Mix</div>
            <button type="button" onclick="window.ytmPlayAll()" class="w-8 h-8 rounded-full flex items-center justify-center text-white cursor-pointer hover:bg-white/10">
              <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>
            </button>
          </div>
          <div class="flex-1 overflow-y-auto custom-scroll pb-24">
            <div class="px-5 pt-4 pb-5 text-center space-y-3" style="background:linear-gradient(180deg,#253342 0%,#121016 55%,#030303 100%);">
              <div class="mx-auto w-44 h-44 rounded-xl overflow-hidden shadow-2xl p-3 flex flex-col justify-between" style="background:linear-gradient(135deg,#4f46e5 0%,#c026d3 55%,#f43f5e 100%);">
                <div class="text-[20px] font-black text-white tracking-tight flex justify-between items-center"><span>Replay</span><span class="text-black/75">Mix</span></div>
                <div class="grid grid-cols-3 gap-1.5">
                  ${mixes.slice(0,3).map((t)=>`<img alt="" src="${coverUrl(t.id)}" class="w-full aspect-square object-cover rounded" loading="lazy" decoding="async" referrerpolicy="no-referrer" />`).join('')}
                </div>
                <div class="text-[10px] font-bold text-white/85 uppercase tracking-wider">YouTube Music</div>
              </div>
              <div class="text-[28px] font-black tracking-tight">Replay Mix</div>
              <div class="text-[12.5px] text-neutral-300 leading-snug px-2">A mix of the songs you've been listening to most in the last few weeks.</div>
              <div class="text-[12px] font-semibold text-neutral-400">YouTube Music</div>
              <div class="flex items-center justify-center gap-4 pt-1">
                <button type="button" onclick="if(typeof window.showToast==='function')window.showToast('Download offline tersedia di Music Premium');" class="w-10 h-10 rounded-full bg-white/12 flex items-center justify-center text-white cursor-pointer hover:bg-white/20">
                  <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M5 20h14"/></svg>
                </button>
                <button type="button" onclick="window.ytmToggleReplaySave()" class="w-10 h-10 rounded-full bg-white/12 flex items-center justify-center text-white cursor-pointer hover:bg-white/20">
                  <svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="${ytmReplaySaved?'currentColor':'none'}" stroke="currentColor" stroke-width="2"><path d="M6 4h12a1 1 0 0 1 1 1v16l-7-4-7 4V5a1 1 0 0 1 1-1z"/></svg>
                </button>
                <button type="button" onclick="window.ytmPlayAll();window.ytmCloseReplayMix();" class="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center shadow-xl cursor-pointer active:scale-95 transition">
                  <svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="7,4 20,12 7,20"/></svg>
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
                    <img alt="" src="${coverUrl(t.id)}" class="w-11 h-11 rounded object-cover bg-neutral-800 shrink-0" onerror="this.style.opacity='0.25'" loading="lazy" decoding="async" referrerpolicy="no-referrer" />
                    <div class="min-w-0">
                      <div class="text-[14px] font-bold text-white truncate">${esc(t.title)}</div>
                      <div class="text-[12px] text-neutral-400 truncate">${esc(t.artist)} &bull; ${durArr[i % durArr.length]}</div>
                    </div>
                  </button>
                  <button type="button" onclick="window.ytmOpenTrackMenu('${escJs(t.id)}','${escJs(t.title)}','${escJs(t.artist)}')" class="text-neutral-300 hover:text-white p-1 cursor-pointer shrink-0">
                    <svg aria-hidden="true" focusable="false" width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>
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
        <div class="ytm-slide-in absolute inset-0 z-50 flex flex-col bg-[#030303] text-white overflow-hidden">
          <div class="px-4 pt-3 pb-2 flex items-center justify-between shrink-0">
            <button type="button" onclick="window.ytmCloseNowPlaying()" class="text-white/90 hover:text-white cursor-pointer p-1">
              <svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 9l6 6 6-6"/></svg>
            </button>
            <div class="bg-[#1f1f1f] rounded-full p-0.5 flex items-center text-[11px] font-bold">
              <button type="button" onclick="window.ytmSetNowMode('song')" class="px-3 py-1 rounded-full cursor-pointer ${ytmNowMode==='song'?'bg-[#3a3a3a] text-white':'text-neutral-400'}">Song</button>
              <button type="button" onclick="window.ytmSetNowMode('video')" class="px-3 py-1 rounded-full cursor-pointer ${ytmNowMode==='video'?'bg-[#3a3a3a] text-white':'text-neutral-400'}">Video</button>
            </div>
            <button type="button" onclick="window.ytmOpenTrackMenu('${escJs(curId)}','${escJs(curTitle)}','${escJs(curArtist)}')" class="text-white/90 cursor-pointer p-1">
              <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>
            </button>
          </div>
          <div class="flex-1 overflow-y-auto custom-scroll px-5 pb-6 flex flex-col justify-between gap-4">
            <div class="pt-2">
              ${ytmNowMode === 'video' || ytmEmbedQuery
                ? `<div class="rounded-2xl overflow-hidden bg-black border border-white/10 shadow-2xl"><div class="relative w-full" style="padding-top:56.25%;"><iframe src="${npEmbed}" title="${esc(curTitle)}" class="absolute inset-0 w-full h-full border-0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div></div>`
                : `<img alt="" src="${coverUrl(curId)}" class="w-full aspect-square rounded-2xl object-cover shadow-2xl bg-neutral-900" onerror="this.style.opacity='0.25'" loading="lazy" decoding="async" referrerpolicy="no-referrer" />`}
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
                  <svg aria-hidden="true" focusable="false" width="15" height="15" viewBox="0 0 24 24" fill="${likedNow?'currentColor':'none'}" stroke="currentColor" stroke-width="2"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>
                  <span>${likedNow ? 'Liked' : 'Like'}</span>
                </button>
                <button type="button" onclick="window.ytmSetNowMode('video')" class="px-3.5 py-2 rounded-full bg-white/12 text-xs font-bold shrink-0 cursor-pointer">Video / Lyrics</button>
                <a href="https://www.youtube.com/watch?v=${encodeURIComponent(curId)}" target="_blank" rel="noopener" class="px-3.5 py-2 rounded-full bg-white/12 text-xs font-bold shrink-0">Buka YT</a>
              </div>
              <div class="h-1 bg-white/20 rounded-full overflow-hidden"><div class="h-full w-1/3 bg-white rounded-full"></div></div>
              <div class="flex items-center justify-between px-2 pt-1">
                <button type="button" onclick="window.ytmPlayAll()" class="text-white/80 cursor-pointer" title="Shuffle">
                  <svg aria-hidden="true" focusable="false" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/></svg>
                </button>
                <button type="button" onclick="window.ytmStepTrack(-1)" class="text-white cursor-pointer" title="Previous">
                  <svg aria-hidden="true" focusable="false" width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><polygon points="19,20 9,12 19,4"/><rect x="5" y="4" width="2.5" height="16"/></svg>
                </button>
                <button type="button" onclick="window.ytmTogglePlay()" class="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center shadow-xl cursor-pointer active:scale-95 transition">
                  ${ytmPaused
                    ? '<svg aria-hidden="true" focusable="false" width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><polygon points="7,4 20,12 7,20"/></svg>'
                    : '<svg aria-hidden="true" focusable="false" width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4.5" height="16" rx="1"/><rect x="13.5" y="4" width="4.5" height="16" rx="1"/></svg>'}
                </button>
                <button type="button" onclick="window.ytmStepTrack(1)" class="text-white cursor-pointer" title="Next">
                  <svg aria-hidden="true" focusable="false" width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,4 15,12 5,20"/><rect x="16.5" y="4" width="2.5" height="16"/></svg>
                </button>
                <button type="button" onclick="if(typeof window.showToast==='function')window.showToast('Repeat aktif');" class="text-white/80 cursor-pointer" title="Repeat">
                  <svg aria-hidden="true" focusable="false" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>
                </button>
              </div>
            </div>
          </div>
        </div>`;
    }

    let sheetHtml = '';
    if (ytmSheet === 'plans') {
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
      <div class="bg-[#181818] border-t border-white/10 px-3 py-2 flex items-center justify-between gap-2.5 shrink-0">
        <button type="button" onclick="window.ytmOpenNowPlaying()" class="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer">
          <img alt="" src="${coverUrl(curId)}" class="w-10 h-10 rounded object-cover bg-neutral-800 shrink-0" onerror="this.style.opacity='0.25'" loading="lazy" decoding="async" referrerpolicy="no-referrer" />
          <div class="min-w-0">
            <div class="text-[13.5px] font-bold text-white truncate">${esc(curTitle)}</div>
            <div class="text-[11.5px] text-neutral-400 truncate">${esc(curArtist)}</div>
          </div>
        </button>
        <div class="flex items-center gap-3 text-white shrink-0">
          <button type="button" onclick="window.ytmToggleVideo()" class="cursor-pointer" title="Toggle Video">
            <svg aria-hidden="true" focusable="false" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M2 16.1A5 5 0 0 1 5.9 20M2 12.05A9 9 0 0 1 9.95 20M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6"/><line x1="2" y1="20" x2="2.01" y2="20"/></svg>
          </button>
          <button type="button" onclick="window.ytmTogglePlay()" class="cursor-pointer" title="Play/Pause">
            ${ytmPaused
              ? '<svg aria-hidden="true" focusable="false" width="21" height="21" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>'
              : '<svg aria-hidden="true" focusable="false" width="21" height="21" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>'}
          </button>
        </div>
      </div>`;

    const bottomNav = `
      <div class="bg-[#0a0a0a] border-t border-white/10 px-2 py-1.5 grid grid-cols-4 shrink-0">
        <button type="button" onclick="window.ytmSetTab('home')" class="flex flex-col items-center gap-0.5 py-0.5 cursor-pointer ${ytmTab==='home'?'text-white':'text-neutral-400'}">
          <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="${ytmTab==='home'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z"/></svg>
          <span class="text-[10px] font-semibold">Home</span>
        </button>
        <button type="button" onclick="window.ytmSetTab('search')" class="flex flex-col items-center gap-0.5 py-0.5 cursor-pointer ${ytmTab==='search'?'text-white':'text-neutral-400'}">
          <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${ytmTab==='search'?'2.4':'1.9'}"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <span class="text-[10px] font-semibold">Search</span>
        </button>
        <button type="button" onclick="window.ytmSetTab('library')" class="flex flex-col items-center gap-0.5 py-0.5 cursor-pointer ${ytmTab==='library'?'text-white':'text-neutral-400'}">
          <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="${ytmTab==='library'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8"><path d="M6 4h12a1 1 0 0 1 1 1v16l-7-4-7 4V5a1 1 0 0 1 1-1z"/></svg>
          <span class="text-[10px] font-semibold">Library</span>
        </button>
        <button type="button" onclick="window.ytmSetTab('upgrade')" class="flex flex-col items-center gap-0.5 py-0.5 cursor-pointer ${ytmTab==='upgrade'?'text-white':'text-neutral-400'}">
          <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><polygon points="10.8,9.8 14.8,12 10.8,14.2" fill="currentColor" stroke="none"/></svg>
          <span class="text-[10px] font-semibold">Upgrade</span>
        </button>
      </div>`;

    el.innerHTML = `
      <div class="relative flex flex-col h-full w-full text-white overflow-hidden" style="${bgStyle}">
        ${topBar}
        <div class="flex-1 overflow-y-auto custom-scroll px-3.5 pb-3 pt-1 ytm-fade-in">${bodyHtml}</div>
        ${miniPlayer}
        ${bottomNav}
        ${replayHtml}
        ${nowPlayingHtml}
        ${sheetHtml}
      </div>`;
  }

  window.__renderYtMusicUiClone = renderYtMusicUi;
  window.__renderYtMusicStandalone = () => renderYtMusicUi(document.getElementById('view-ytmusic'), { tracks: (typeof window.__getYtTracks==='function'?window.__getYtTracks():[]), activeId: (_lastCtx&&_lastCtx.activeId)||'', activeTitle: (_lastCtx&&_lastCtx.activeTitle)||'', activeArtist: (_lastCtx&&_lastCtx.activeArtist)||'', query: (_lastCtx&&_lastCtx.query)||'' });
})();
