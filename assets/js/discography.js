
(function() {
  let _previewAudio = null;
  let _curPreviewUrl = '';

  const esc = (s) => String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const escJs = (s) => String(s || '').replace(/\\/g,'\\\\').replace(/'/g,"\\'").replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\r?\n/g,' ');

  window.stopDiscoPreview = () => {
    try { if (_previewAudio) { _previewAudio.pause(); _previewAudio = null; } } catch (e) {}
    _curPreviewUrl = '';
  };

  window.playDiscoPreview = (url, title) => {
    if (!url) {
      if (typeof window.showToast === 'function') window.showToast('Preview audio tidak tersedia untuk lagu ini.');
      return;
    }
    if (_curPreviewUrl === url && _previewAudio && !_previewAudio.paused) {
      window.stopDiscoPreview();
      if (typeof window.showToast === 'function') window.showToast('Preview dijeda.');
      return;
    }
    window.stopDiscoPreview();
    _previewAudio = new Audio(url);
    _previewAudio.volume = 0.7;
    _curPreviewUrl = url;
    _previewAudio.play().then(() => {
      if (typeof window.showToast === 'function') window.showToast(`Memutar preview: ${title}`);
    }).catch(() => {
      if (typeof window.showToast === 'function') window.showToast('Gagal memutar preview audio.');
    });
  };

  window.openAlbumTracklist = async (collectionId, albumName, artistName, artwork) => {
    const bodyLoading = `<div class="text-xs text-slate-500 py-6 text-center">Memuat semua lagu di album <b>${esc(albumName)}</b>...</div>`;
    if (typeof window.openModal === 'function') window.openModal(albumName, bodyLoading);
    try {
      const resp = await fetch(`https://itunes.apple.com/lookup?id=${encodeURIComponent(collectionId)}&entity=song&limit=100`);
      const data = await resp.json();
      const tracks = (data.results || []).filter((x) => x.wrapperType === 'track');
      if (!tracks.length) {
        if (typeof window.openModal === 'function') window.openModal(albumName, `<div class="text-xs text-slate-500 py-4 text-center">Tidak ada track ditemukan.</div>`);
        return;
      }
      const rows = tracks.map((t, i) => {
        const ms = t.trackTimeMillis || 0;
        const mm = Math.floor(ms / 60000);
        const ss = String(Math.floor((ms % 60000) / 1000)).padStart(2, '0');
        const pUrl = t.previewUrl || '';
        return `<div class="flex items-center justify-between gap-2 py-2 border-b border-slate-100 last:border-0">
          <button type="button" onclick="if(typeof closeModal==='function')closeModal();if(typeof window.ytmPlayFullQuery==='function')window.ytmPlayFullQuery('${escJs(t.trackName)}','${escJs(t.artistName)}');" class="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer">
            <span class="w-5 text-[10px] font-mono text-slate-400 shrink-0">${i + 1}</span>
            <div class="min-w-0">
              <div class="text-xs font-bold text-slate-900 truncate">${esc(t.trackName)}</div>
              <div class="text-[10px] text-slate-500 truncate">${esc(t.artistName)} &bull; ${mm}:${ss}</div>
            </div>
          </button>
          <button type="button" onclick="if(typeof closeModal==='function')closeModal();if(typeof window.ytmPlayFullQuery==='function')window.ytmPlayFullQuery('${escJs(t.trackName)}','${escJs(t.artistName)}');" class="px-2.5 py-1 rounded-full bg-red-600 text-white text-[9.5px] font-bold shrink-0 cursor-pointer">Putar Full</button>
        </div>`;
      }).join('');
      const html = `<div class="space-y-2">
        <div class="flex items-center gap-3 pb-2 border-b border-slate-200">
          ${artwork ? `<img alt="" src="${esc(artwork)}" class="w-14 h-14 rounded-xl object-cover shrink-0 shadow" loading="lazy" decoding="async" referrerpolicy="no-referrer" />` : ''}
          <div class="min-w-0">
            <div class="text-sm font-extrabold text-slate-900 truncate">${esc(albumName)}</div>
            <div class="text-xs text-slate-500 truncate">${esc(artistName)} &bull; ${tracks.length} lagu</div>
          </div>
        </div>
        <div class="max-h-[55vh] overflow-y-auto">${rows}</div>
        <button type="button" onclick="window.openArtistFullDiscography('${escJs(artistName)}')" class="w-full py-2 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer">&larr; Kembali ke Semua Album</button>
      </div>`;
      if (typeof window.openModal === 'function') window.openModal(albumName, html);
    } catch (e) {
      if (window.__wniRecordSilentErr) window.__wniRecordSilentErr(e);
      if (typeof window.openModal === 'function') window.openModal(albumName, `<div class="text-xs text-rose-600 py-4 text-center">Gagal memuat album (cek koneksi internet).</div>`);
    }
  };

  window.openArtistFullDiscography = async (artistName) => {
    const clean = (artistName || '').trim();
    if (!clean) return;
    if (typeof window.openModal === 'function') {
      window.openModal(clean, `<div class="text-xs text-slate-500 py-6 text-center">Mengambil semua album &amp; lagu <b>${esc(clean)}</b> secara live...</div>`);
    }
    try {
      const sResp = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(clean)}&entity=musicArtist&limit=1`);
      const sData = await sResp.json();
      const artistObj = (sData.results || [])[0];
      if (!artistObj || !artistObj.artistId) {
        if (typeof window.openModal === 'function') {
          window.openModal(clean, `<div class="text-xs text-slate-500 py-4 text-center space-y-2">
            <div>Diskografi live tidak ditemukan untuk <b>${esc(clean)}</b>.</div>
            <button type="button" onclick="if(typeof closeModal==='function')closeModal();if(typeof window.ytmPlayFullQuery==='function')window.ytmPlayFullQuery('','${escJs(clean)}');" class="inline-block px-3.5 py-2 rounded-full bg-red-600 text-white font-bold cursor-pointer">Putar Lagu ${esc(clean)} di App</button>
          </div>`);
        }
        return;
      }
      const aResp = await fetch(`https://itunes.apple.com/lookup?id=${artistObj.artistId}&entity=album&limit=50`);
      const aData = await aResp.json();
      const albums = (aData.results || []).filter((x) => x.wrapperType === 'collection');
      const grid = albums.length ? albums.map((al) => {
        const yr = (al.releaseDate || '').slice(0, 4);
        const art = (al.artworkUrl100 || '').replace('100x100', '300x300');
        return `<button type="button" onclick="window.openAlbumTracklist('${al.collectionId}','${escJs(al.collectionName)}','${escJs(clean)}','${escJs(art)}')" class="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 flex items-center gap-2.5 text-left cursor-pointer w-full">
          <img alt="" src="${esc(art)}" class="w-12 h-12 rounded-lg object-cover bg-slate-200 shrink-0" loading="lazy" decoding="async" referrerpolicy="no-referrer" />
          <div class="min-w-0 flex-1">
            <div class="text-xs font-bold text-slate-900 truncate">${esc(al.collectionName)}</div>
            <div class="text-[10px] text-slate-500 truncate">${yr || 'Album'} &bull; ${al.trackCount || 0} lagu</div>
          </div>
          <span class="text-[10px] font-bold text-slate-400">&rsaquo;</span>
        </button>`;
      }).join('') : `<div class="text-xs text-slate-500 py-4 text-center">Belum ada album tercatat.</div>`;

      const html = `<div class="space-y-2.5">
        <div class="flex items-center justify-between gap-2 pb-1.5 border-b border-slate-200">
          <div>
            <div class="text-sm font-extrabold text-slate-900">${esc(artistObj.artistName || clean)}</div>
            <div class="text-[10.5px] text-slate-500">${esc(artistObj.primaryGenreName || 'Music')} &bull; ${albums.length} album / EP / single (Live)</div>
          </div>
          
        </div>
        <div class="max-h-[58vh] overflow-y-auto space-y-1.5">${grid}</div>
      </div>`;
      if (typeof window.openModal === 'function') window.openModal(`Album — ${clean}`, html);
    } catch (e) {
      if (window.__wniRecordSilentErr) window.__wniRecordSilentErr(e);
      if (typeof window.openModal === 'function') window.openModal(clean, `<div class="text-xs text-rose-600 py-4 text-center">Koneksi live gagal. Coba lagi saat online.</div>`);
    }
  };
})();
