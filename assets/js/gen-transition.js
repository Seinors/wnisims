(function(){
  if (window.__wniGenTransBound) return;
  window.__wniGenTransBound = true;

  window.playGenTransition = function(opts, onMidSwap) {
    const o = opts || {};
    const prevGen = o.prevGen || 1;
    const nextGen = o.nextGen || (prevGen + 1);
    const oldName = String(o.oldName || 'Generasi Sebelumnya');
    const newName = String(o.newName || 'Pewaris Baru');
    const note = String(o.note || 'Membuka lembaran arsip keluarga baru...');

    const oldOv = document.getElementById('wniGenTransitionOverlay');
    if (oldOv) oldOv.remove();

    const ov = document.createElement('div');
    ov.id = 'wniGenTransitionOverlay';
    ov.innerHTML = `
      <div class="wni-gen-scan"></div>
      <div class="wni-gen-paper">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:14px;">
          <div style="font-size:9.5px;font-weight:900;letter-spacing:.14em;color:#64748b;text-transform:uppercase;">ARSIP KELUARGA • WNI SIMULATOR</div>
          <div class="wni-gen-stamp">BABAK BARU</div>
        </div>
        <div style="font-size:11px;font-weight:700;color:#64748b;text-decoration:line-through;opacity:.78;">
          GEN ${prevGen} — ${oldName}
        </div>
        <div class="wni-gen-glitch-txt" style="font-size:26px;font-weight:900;letter-spacing:-0.02em;color:#0f2942;line-height:1.15;margin-top:6px;">
          Generasi ${nextGen}
        </div>
        <div style="font-size:15px;font-weight:800;color:#0194f3;margin-top:3px;">
          ${newName}
        </div>
        <div style="font-size:11px;color:#475569;margin-top:10px;line-height:1.4;">
          ${note}
        </div>
        <div class="wni-gen-bar"><span></span></div>
      </div>
    `;
    document.body.appendChild(ov);

    let swapped = false;
    const doSwap = () => {
      if (swapped) return;
      swapped = true;
      if (typeof onMidSwap === 'function') {
        try { onMidSwap(); } catch (e) { console.error(e); }
      }
    };
    setTimeout(doSwap, 780);
    setTimeout(() => {
      doSwap();
      ov.remove();
    }, 2280);
  };
})();
