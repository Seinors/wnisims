  window.ensureCelebSocialState = function() {
    if (typeof window.ensureImmersiveState === 'function') window.ensureImmersiveState();
    if (!state) return;
    if (!state.celeb || typeof state.celeb !== 'object') {
      state.celeb = { path: 'Kreator Digital', fame: 0, sponsors: 0, trophies: 0, royaltyMonthly: 0, sponsorCountYear: 0, scandal: null };
    }
    const cb = state.celeb;
    if (!cb.activePlatform || !['instagram','tiktok','youtube'].includes(cb.activePlatform)) cb.activePlatform = 'instagram';
    if (!cb.platforms || typeof cb.platforms !== 'object') {
      cb.platforms = {
        instagram: { followers: 0, postsThisMonth: 0, monthKey: '', lastPostMonthIdx: -999, totalPosts: 0, streak: 0 },
        tiktok:    { followers: 0, postsThisMonth: 0, monthKey: '', lastPostMonthIdx: -999, totalPosts: 0, streak: 0 },
        youtube:   { followers: 0, postsThisMonth: 0, monthKey: '', lastPostMonthIdx: -999, totalPosts: 0, streak: 0 }
      };
    }
    const curK = (typeof window.getCurMonthKey === 'function') ? window.getCurMonthKey() : `${state.age}-${state.month || 1}`;
    const curIdx = (state.age || 0) * 12 + (state.month || 1);
    ['instagram','tiktok','youtube'].forEach((p) => {
      if (!cb.platforms[p]) cb.platforms[p] = { followers: 0, postsThisMonth: 0, monthKey: curK, lastPostMonthIdx: -999, totalPosts: 0, streak: 0 };
      const ps = cb.platforms[p];
      if (ps.monthKey !== curK) {
        ps.postsThisMonth = 0;
        ps.monthKey = curK;
        if (typeof ps.lastPostMonthIdx === 'number' && curIdx - ps.lastPostMonthIdx > 2) {
          ps.streak = 0;
        }
      }
    });
    if (state.digital) {
      const dg = state.digital;
      cb.platforms.tiktok.followers = Math.max(cb.platforms.tiktok.followers || 0, Number(dg.followersTikTok) || 0);
      cb.platforms.youtube.followers = Math.max(cb.platforms.youtube.followers || 0, Number(dg.followersYT) || 0);
      cb.platforms.instagram.followers = Math.max(cb.platforms.instagram.followers || 0, Number(dg.followersIG) || 0);
    }
  };

  window.setCelebPlatform = (plat) => {
    window.ensureCelebSocialState();
    if (!['instagram','tiktok','youtube'].includes(plat)) return;
    state.celeb.activePlatform = plat;
    saveState();
    if (typeof window.getActiveApp === 'function' && window.getActiveApp() === 'digital' && typeof window.renderDigital === 'function') window.renderDigital();
    else if (typeof window.getActiveApp === 'function' && window.getActiveApp() === 'ekspansi' && typeof window.renderEkspansi === 'function') window.renderEkspansi();
    else if (typeof window.renderKerja === 'function') window.renderKerja();
  };

  window.doCelebPost = (plat, taskId) => {
    window.ensureCelebSocialState();
    if (!['instagram','tiktok','youtube'].includes(plat)) return;
    const ps = state.celeb.platforms[plat];
    const curIdx = (state.age || 0) * 12 + (state.month || 1);
    if ((ps.postsThisMonth || 0) >= 3) {
      return showToast('Batas maksimal 3 posting per bulan di platform ini sudah tercapai.');
    }
    ps.postsThisMonth = (ps.postsThisMonth || 0) + 1;
    ps.totalPosts = (ps.totalPosts || 0) + 1;
    if (ps.lastPostMonthIdx === curIdx - 1) {
      ps.streak = Math.min(120, (ps.streak || 0) + 1);
    } else if (ps.lastPostMonthIdx !== curIdx) {
      ps.streak = Math.max(1, ps.streak || 1);
    }
    ps.lastPostMonthIdx = curIdx;

    // Random growth; when consistent, annual compounded pace targets 20%–40% / year (36 posts/yr)
    const curFol = Math.max(0, ps.followers || 0);
    const isViral = Math.random() < 0.08;
    let gain = 0;
    if (curFol < 500) {
      const baseRand = Math.floor(Math.random() * 55) + 12;
      const streakMult = ps.streak >= 3 ? (1.2 + Math.random() * 0.25) : 1;
      gain = Math.round(baseRand * streakMult) + (isViral ? Math.floor(Math.random() * 250 + 80) : 0);
    } else {
      // Per-post rate for 20-40% annual compounding over 36 posts/year is ~0.51% - 0.94%
      const minPct = ps.streak >= 3 ? 0.0051 : 0.0015;
      const maxPct = ps.streak >= 3 ? 0.0094 : 0.0052;
      const pct = minPct + Math.random() * (maxPct - minPct);
      const flatNoise = Math.floor(Math.random() * 35) + 5;
      gain = Math.max(5, Math.round(curFol * pct) + flatNoise + (isViral ? Math.round(curFol * (0.02 + Math.random() * 0.04)) : 0));
    }
    ps.followers = curFol + gain;
    if (state.digital) {
      const dg = state.digital;
      if (plat === 'tiktok') dg.followersTikTok = ps.followers;
      else if (plat === 'youtube') dg.followersYT = ps.followers;
      else dg.followersIG = ps.followers;
      if (typeof window.syncSocialFollowers === 'function') window.syncSocialFollowers(dg);
    }
    const totalFol = (state.celeb.platforms.instagram.followers || 0) + (state.celeb.platforms.tiktok.followers || 0) + (state.celeb.platforms.youtube.followers || 0);
    const fameFromFol = Math.min(100, Math.round(Math.log10(Math.max(10, totalFol)) * 16 - 10));
    state.celeb.fame = Math.max(state.celeb.fame || 0, Math.max(0, fameFromFol));
    const platName = plat === 'instagram' ? 'Instagram' : (plat === 'tiktok' ? 'TikTok' : 'YouTube');
    const unit = plat === 'youtube' ? 'subscribers' : 'followers';
    if (state.healthSys) state.healthSys.burnout = Math.min(100, (state.healthSys.burnout || 0) + 3);
    saveState();
    if (typeof window.getActiveApp === 'function' && window.getActiveApp() === 'digital' && typeof window.renderDigital === 'function') window.renderDigital();
    else if (typeof window.getActiveApp === 'function' && window.getActiveApp() === 'ekspansi' && typeof window.renderEkspansi === 'function') window.renderEkspansi();
    else if (typeof window.renderKerja === 'function') window.renderKerja();
    showToast(`${isViral ? 'VIRAL! ' : ''}${platName}: +${gain.toLocaleString('id-ID')} ${unit} (${ps.postsThisMonth}/3 bln ini)`);
  };
