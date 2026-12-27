
(function() {
  let leafletMap = null;
  let activeTileLayer = null;
  let activePoiGroup = null;
  let activeLotsGroup = null;
  let showLotsOnRealMap = true;
  let realMapEnabled = true;
  let currentMapKey = '';
  let currentTileMode = '';

  const REAL_CITY_COORDS = {
    Jakarta: {
      center: [-6.2088, 106.8229], zoom: 12,
      pois: [
        { name: 'Masjid Istiqlal', lat: -6.1702, lng: 106.8314, color: '#64748b', tag: 'M', app: 'kehidupan' },
        { name: 'Monas', lat: -6.1754, lng: 106.8272, color: '#d97706', tag: '★', app: 'arsip' },
        { name: 'SCBD & IDX', lat: -6.2255, lng: 106.8098, color: '#0ea5e9', tag: '$', app: 'idx' },
        { name: 'Bandara Halim', lat: -6.2666, lng: 106.8913, color: '#2563eb', tag: 'H', app: 'diaspora' },
        { name: 'TMII', lat: -6.3024, lng: 106.8952, color: '#9333ea', tag: 'T', app: 'relasi' },
        { name: 'Samsat / SIGNAL', lat: -6.2241, lng: 106.8147, color: '#0b4da2', tag: 'S', app: 'signal' },
        { name: 'RSCM / Medis', lat: -6.1973, lng: 106.8470, color: '#dc2626', tag: '+', app: 'medis' },
        { name: 'Pusat Bisnis', lat: -6.2088, lng: 106.8219, color: '#f59e0b', tag: 'B', app: 'biz' }
      ],
      districts: [
        { code: 'SCBD', name: 'SCBD / Sudirman', tier: 'Prime CBD', color: '#0ea5e9', lat: -6.2265, lng: 106.8090, bearing: -14, rows: 2, cols: 3, pricePerM2: 95000000, areaBase: 220, yieldMult: 1.45, r0: 14, c0: 14 },
        { code: 'MTG', name: 'Menteng', tier: 'Heritage Elite', color: '#f59e0b', lat: -6.1965, lng: 106.8350, bearing: 2, rows: 2, cols: 2, pricePerM2: 72000000, areaBase: 200, yieldMult: 1.35, r0: 11, c0: 21 },
        { code: 'KMG', name: 'Kemang', tier: 'Lifestyle', color: '#10b981', lat: -6.2605, lng: 106.8140, bearing: 10, rows: 2, cols: 2, pricePerM2: 42000000, areaBase: 180, yieldMult: 1.25, r0: 22, c0: 14 },
        { code: 'PLU', name: 'Pluit / Utara', tier: 'Waterfront', color: '#06b6d4', lat: -6.1275, lng: 106.7920, bearing: -4, rows: 2, cols: 2, pricePerM2: 36000000, areaBase: 200, yieldMult: 1.20, r0: 9, c0: 11 },
        { code: 'TBT', name: 'Tebet', tier: 'Transit Hub', color: '#22c55e', lat: -6.2285, lng: 106.8540, bearing: -8, rows: 2, cols: 2, pricePerM2: 26000000, areaBase: 150, yieldMult: 1.15, r0: 22, c0: 22 },
        { code: 'KBL', name: 'Kebayoran Lama', tier: 'Residensial', color: '#84cc16', lat: -6.2455, lng: 106.7790, bearing: 6, rows: 2, cols: 2, pricePerM2: 19000000, areaBase: 140, yieldMult: 1.05, r0: 26, c0: 11 }
      ]
    },
    Bandung: {
      center: [-6.9147, 107.6098], zoom: 13,
      pois: [
        { name: 'Gedung Sate', lat: -6.9025, lng: 107.6188, color: '#64748b', tag: 'G', app: 'politik' },
        { name: 'ITB / Dago', lat: -6.8915, lng: 107.6107, color: '#9333ea', tag: 'U', app: 'karir' },
        { name: 'Bandara Husein', lat: -6.9006, lng: 107.5763, color: '#2563eb', tag: 'H', app: 'diaspora' },
        { name: 'RS Hasan Sadikin', lat: -6.8979, lng: 107.5991, color: '#dc2626', tag: '+', app: 'medis' },
        { name: 'Samsat / SIGNAL', lat: -6.9396, lng: 107.6483, color: '#0b4da2', tag: 'S', app: 'signal' },
        { name: 'CBD Braga', lat: -6.9175, lng: 107.6091, color: '#f59e0b', tag: 'B', app: 'biz' }
      ],
      districts: [
        { code: 'BRG', name: 'Braga / Asia Afrika', tier: 'Prime CBD', color: '#0ea5e9', lat: -6.9185, lng: 107.6095, bearing: 0, rows: 2, cols: 3, pricePerM2: 38000000, areaBase: 180, yieldMult: 1.35, r0: 14, c0: 14 },
        { code: 'DGO', name: 'Dago Atas', tier: 'Heritage Elite', color: '#f59e0b', lat: -6.8855, lng: 107.6140, bearing: -12, rows: 2, cols: 2, pricePerM2: 32000000, areaBase: 190, yieldMult: 1.30, r0: 11, c0: 21 },
        { code: 'RIU', name: 'Riau / Progo', tier: 'Komersial', color: '#10b981', lat: -6.9065, lng: 107.6240, bearing: 5, rows: 2, cols: 2, pricePerM2: 28000000, areaBase: 160, yieldMult: 1.22, r0: 22, c0: 22 },
        { code: 'BBT', name: 'Buah Batu', tier: 'Residensial', color: '#84cc16', lat: -6.9425, lng: 107.6300, bearing: 3, rows: 2, cols: 2, pricePerM2: 14000000, areaBase: 140, yieldMult: 1.05, r0: 26, c0: 14 }
      ]
    },
    Surabaya: {
      center: [-7.2650, 112.7380], zoom: 12,
      pois: [
        { name: 'Tugu Pahlawan', lat: -7.2458, lng: 112.7378, color: '#64748b', tag: '★', app: 'arsip' },
        { name: 'Pelabuhan Tanjung Perak', lat: -7.2043, lng: 112.7366, color: '#0284c7', tag: 'P', app: 'diaspora' },
        { name: 'ITS Sukolilo', lat: -7.2824, lng: 112.7949, color: '#9333ea', tag: 'U', app: 'karir' },
        { name: 'RS Dr. Soetomo', lat: -7.2683, lng: 112.7583, color: '#dc2626', tag: '+', app: 'medis' },
        { name: 'Samsat / SIGNAL', lat: -7.2890, lng: 112.7420, color: '#0b4da2', tag: 'S', app: 'signal' },
        { name: 'CBD Tunjungan', lat: -7.2624, lng: 112.7385, color: '#f59e0b', tag: 'B', app: 'biz' }
      ],
      districts: [
        { code: 'TNJ', name: 'Tunjungan', tier: 'Prime CBD', color: '#0ea5e9', lat: -7.2615, lng: 112.7380, bearing: 3, rows: 2, cols: 3, pricePerM2: 34000000, areaBase: 200, yieldMult: 1.35, r0: 14, c0: 14 },
        { code: 'DRM', name: 'Darmo', tier: 'Heritage Elite', color: '#f59e0b', lat: -7.2845, lng: 112.7370, bearing: 0, rows: 2, cols: 2, pricePerM2: 26000000, areaBase: 210, yieldMult: 1.25, r0: 22, c0: 14 },
        { code: 'PKW', name: 'Pakuwon Barat', tier: 'Modern Elite', color: '#10b981', lat: -7.2890, lng: 112.6770, bearing: -6, rows: 2, cols: 2, pricePerM2: 29000000, areaBase: 200, yieldMult: 1.28, r0: 14, c0: 22 },
        { code: 'RNG', name: 'Rungkut / MERR', tier: 'Industri & Kost', color: '#84cc16', lat: -7.3195, lng: 112.7790, bearing: 4, rows: 2, cols: 2, pricePerM2: 13000000, areaBase: 160, yieldMult: 1.08, r0: 26, c0: 22 }
      ]
    },
    Medan: {
      center: [3.5880, 98.6722], zoom: 12,
      pois: [
        { name: 'Istana Maimun', lat: 3.5752, lng: 98.6838, color: '#d97706', tag: '★', app: 'relasi' },
        { name: 'Masjid Raya', lat: 3.5752, lng: 98.6875, color: '#64748b', tag: 'M', app: 'kehidupan' },
        { name: 'Arah Kualanamu', lat: 3.6200, lng: 98.7600, color: '#2563eb', tag: 'K', app: 'diaspora' },
        { name: 'RS Adam Malik', lat: 3.5194, lng: 98.6095, color: '#dc2626', tag: '+', app: 'medis' },
        { name: 'Samsat / SIGNAL', lat: 3.5680, lng: 98.6420, color: '#0b4da2', tag: 'S', app: 'signal' },
        { name: 'CBD Kesawan', lat: 3.5880, lng: 98.6780, color: '#f59e0b', tag: 'B', app: 'biz' }
      ],
      districts: [
        { code: 'KSW', name: 'Kesawan / Merdeka', tier: 'Prime CBD', color: '#0ea5e9', lat: 3.5895, lng: 98.6775, bearing: 5, rows: 2, cols: 3, pricePerM2: 22000000, areaBase: 190, yieldMult: 1.30, r0: 14, c0: 14 },
        { code: 'PLN', name: 'Polonia', tier: 'Elite', color: '#f59e0b', lat: 3.5675, lng: 98.6730, bearing: -4, rows: 2, cols: 2, pricePerM2: 19000000, areaBase: 200, yieldMult: 1.22, r0: 22, c0: 14 },
        { code: 'RRG', name: 'Ringroad Setiabudi', tier: 'Komersial', color: '#10b981', lat: 3.5640, lng: 98.6250, bearing: 0, rows: 2, cols: 2, pricePerM2: 12000000, areaBase: 160, yieldMult: 1.12, r0: 14, c0: 22 },
        { code: 'HLV', name: 'Helvetia', tier: 'Residensial', color: '#84cc16', lat: 3.6115, lng: 98.6360, bearing: 3, rows: 2, cols: 2, pricePerM2: 7500000, areaBase: 150, yieldMult: 1.0, r0: 26, c0: 22 }
      ]
    },
    Makassar: {
      center: [-5.1477, 119.4327], zoom: 12,
      pois: [
        { name: 'Pantai Losari', lat: -5.1436, lng: 119.4076, color: '#9333ea', tag: 'L', app: 'relasi' },
        { name: 'Benteng Rotterdam', lat: -5.1338, lng: 119.4052, color: '#64748b', tag: '★', app: 'arsip' },
        { name: 'Kampus UNHAS', lat: -5.1330, lng: 119.4883, color: '#9333ea', tag: 'U', app: 'karir' },
        { name: 'RS Wahidin', lat: -5.1355, lng: 119.4952, color: '#dc2626', tag: '+', app: 'medis' },
        { name: 'Samsat / SIGNAL', lat: -5.1610, lng: 119.4420, color: '#0b4da2', tag: 'S', app: 'signal' },
        { name: 'CBD Panakkukang', lat: -5.1583, lng: 119.4470, color: '#f59e0b', tag: 'B', app: 'biz' }
      ],
      districts: [
        { code: 'LSR', name: 'Losari / Somba Opu', tier: 'Waterfront Prime', color: '#0ea5e9', lat: -5.1435, lng: 119.4135, bearing: -7, rows: 2, cols: 2, pricePerM2: 24000000, areaBase: 190, yieldMult: 1.32, r0: 14, c0: 14 },
        { code: 'PNK', name: 'Panakkukang', tier: 'Prime CBD', color: '#f59e0b', lat: -5.1585, lng: 119.4460, bearing: 0, rows: 2, cols: 3, pricePerM2: 19000000, areaBase: 180, yieldMult: 1.25, r0: 14, c0: 21 },
        { code: 'TJB', name: 'Tanjung Bunga / CPI', tier: 'Modern Elite', color: '#10b981', lat: -5.1680, lng: 119.3980, bearing: 9, rows: 2, cols: 2, pricePerM2: 21000000, areaBase: 200, yieldMult: 1.24, r0: 22, c0: 14 },
        { code: 'TML', name: 'Tamalanrea / UNHAS', tier: 'Kampus & Kost', color: '#84cc16', lat: -5.1345, lng: 119.4880, bearing: 2, rows: 2, cols: 2, pricePerM2: 9000000, areaBase: 150, yieldMult: 1.06, r0: 26, c0: 22 }
      ]
    },
    Balikpapan: {
      center: [-1.2479, 116.8529], zoom: 12,
      pois: [
        { name: 'Bandara SAMS', lat: -1.2683, lng: 116.8945, color: '#2563eb', tag: 'S', app: 'diaspora' },
        { name: 'Kilang Pertamina', lat: -1.2580, lng: 116.8170, color: '#64748b', tag: 'B', app: 'biz' },
        { name: 'RS Pertamina', lat: -1.2585, lng: 116.8280, color: '#dc2626', tag: '+', app: 'medis' },
        { name: 'Samsat / SIGNAL', lat: -1.2460, lng: 116.8670, color: '#0b4da2', tag: 'S', app: 'signal' }
      ],
      districts: [
        { code: 'KLD', name: 'Sudirman / Klandasan', tier: 'Prime CBD', color: '#0ea5e9', lat: -1.2740, lng: 116.8350, bearing: -12, rows: 2, cols: 2, pricePerM2: 18000000, areaBase: 190, yieldMult: 1.28, r0: 14, c0: 14 },
        { code: 'BPB', name: 'Balikpapan Baru', tier: 'Elite', color: '#f59e0b', lat: -1.2435, lng: 116.8630, bearing: 0, rows: 2, cols: 2, pricePerM2: 15000000, areaBase: 180, yieldMult: 1.20, r0: 14, c0: 22 },
        { code: 'SPG', name: 'Sepinggan', tier: 'Bandara & Niaga', color: '#10b981', lat: -1.2640, lng: 116.8880, bearing: 6, rows: 2, cols: 2, pricePerM2: 11000000, areaBase: 160, yieldMult: 1.12, r0: 22, c0: 14 },
        { code: 'BTA', name: 'Batu Ampar', tier: 'Residensial', color: '#84cc16', lat: -1.2160, lng: 116.8540, bearing: -3, rows: 2, cols: 2, pricePerM2: 6500000, areaBase: 150, yieldMult: 1.0, r0: 26, c0: 22 }
      ]
    },
    Kupang: {
      center: [-10.1720, 123.6070], zoom: 13,
      pois: [
        { name: 'Bandara El Tari', lat: -10.1716, lng: 123.6711, color: '#2563eb', tag: 'E', app: 'diaspora' },
        { name: 'Pelabuhan Tenau', lat: -10.1986, lng: 123.5269, color: '#0284c7', tag: 'P', app: 'diaspora' },
        { name: 'RSU Prof. Johannes', lat: -10.1670, lng: 123.5950, color: '#dc2626', tag: '+', app: 'medis' },
        { name: 'Samsat / SIGNAL', lat: -10.1645, lng: 123.6115, color: '#0b4da2', tag: 'S', app: 'signal' }
      ],
      districts: [
        { code: 'ELT', name: 'Jl. El Tari / Pusat', tier: 'Prime CBD', color: '#0ea5e9', lat: -10.1665, lng: 123.6065, bearing: 0, rows: 2, cols: 2, pricePerM2: 11000000, areaBase: 180, yieldMult: 1.24, r0: 14, c0: 14 },
        { code: 'OBB', name: 'Oebobo / Fatululi', tier: 'Komersial', color: '#f59e0b', lat: -10.1615, lng: 123.6190, bearing: -6, rows: 2, cols: 2, pricePerM2: 8500000, areaBase: 160, yieldMult: 1.15, r0: 14, c0: 22 },
        { code: 'KPL', name: 'Kelapa Lima / Pantai', tier: 'Waterfront', color: '#10b981', lat: -10.1495, lng: 123.6210, bearing: 7, rows: 2, cols: 2, pricePerM2: 7000000, areaBase: 170, yieldMult: 1.12, r0: 22, c0: 14 },
        { code: 'MLF', name: 'Maulafa', tier: 'Residensial', color: '#84cc16', lat: -10.1865, lng: 123.6160, bearing: 2, rows: 2, cols: 2, pricePerM2: 4200000, areaBase: 150, yieldMult: 1.0, r0: 26, c0: 22 }
      ]
    }
  };

  const DIASPORA_COORDS = {
    au: [-33.8688, 151.2093, 'Sydney'],
    de: [52.5200, 13.4050, 'Berlin'],
    nl: [52.3676, 4.9041, 'Amsterdam'],
    ca: [43.6532, -79.3832, 'Toronto'],
    nz: [-36.8485, 174.7633, 'Auckland'],
    jp: [35.6762, 139.6503, 'Tokyo'],
    sg: [1.3521, 103.8198, 'Singapura'],
    uk: [51.5072, -0.1276, 'London'],
    gb: [51.5072, -0.1276, 'London'],
    us: [40.7128, -74.0060, 'New York'],
    fr: [48.8566, 2.3522, 'Paris'],
    ch: [47.3769, 8.5417, 'Zurich'],
    kr: [37.5665, 126.9780, 'Seoul'],
    no: [59.9139, 10.7522, 'Oslo'],
    se: [59.3293, 18.0686, 'Stockholm'],
    dk: [55.6761, 12.5683, 'Copenhagen'],
    fi: [60.1699, 24.9384, 'Helsinki'],
    ie: [53.3498, -6.2603, 'Dublin'],
    it: [41.9028, 12.4964, 'Rome'],
    es: [40.4168, -3.7038, 'Madrid'],
    ae: [25.2048, 55.2708, 'Dubai'],
    sa: [24.7136, 46.6753, 'Riyadh'],
    my: [3.1390, 101.6869, 'Kuala Lumpur'],
    qa: [25.2854, 51.5310, 'Doha'],
    th: [13.7563, 100.5018, 'Bangkok'],
    vn: [21.0278, 105.8342, 'Hanoi'],
    tw: [25.0330, 121.5654, 'Taipei'],
    hk: [22.3193, 114.1694, 'Hong Kong'],
    tr: [41.0082, 28.9784, 'Istanbul']
  };

  function getActiveMapSpec() {
    if (typeof state !== 'undefined' && state && state.diaspora && state.diaspora.active) {
      const cid = String(state.diaspora.countryId || '').toLowerCase();
      const dc = DIASPORA_COORDS[cid] || [35.6762, 139.6503, state.diaspora.city || 'Diaspora'];
      const lat = dc[0], lng = dc[1], nm = dc[2];
      return {
        key: 'Diaspora_' + cid,
        center: [lat, lng],
        zoom: 13,
        pois: [
          { name: `KBRI / KJRI ${nm}`, lat: lat + 0.008, lng: lng - 0.011, color: '#dc2626', tag: 'RI', app: 'diaspora' },
          { name: 'Pusat Bisnis', lat: lat - 0.007, lng: lng + 0.011, color: '#f59e0b', tag: 'B', app: 'biz' },
          { name: 'Central Bank', lat: lat + 0.003, lng: lng + 0.017, color: '#0ea5e9', tag: '$', app: 'bank' },
          { name: 'Hospital', lat: lat - 0.014, lng: lng - 0.009, color: '#dc2626', tag: '+', app: 'medis' }
        ],
        districts: [
          { code: 'CBD', name: `${nm} Central`, tier: 'Prime Global', color: '#0ea5e9', lat: lat + 0.002, lng: lng + 0.004, bearing: 4, rows: 2, cols: 2, pricePerM2: 120000000, areaBase: 160, yieldMult: 1.50, r0: 14, c0: 14 },
          { code: 'EMB', name: 'Embassy Quarter', tier: 'Elite', color: '#f59e0b', lat: lat + 0.010, lng: lng - 0.010, bearing: -5, rows: 2, cols: 2, pricePerM2: 95000000, areaBase: 170, yieldMult: 1.38, r0: 11, c0: 21 },
          { code: 'RVR', name: 'Riverfront District', tier: 'Komersial', color: '#10b981', lat: lat - 0.009, lng: lng - 0.008, bearing: 8, rows: 2, cols: 2, pricePerM2: 68000000, areaBase: 160, yieldMult: 1.25, r0: 22, c0: 14 },
          { code: 'SUB', name: 'Suburban Belt', tier: 'Residensial', color: '#84cc16', lat: lat - 0.012, lng: lng + 0.014, bearing: 0, rows: 2, cols: 2, pricePerM2: 38000000, areaBase: 150, yieldMult: 1.12, r0: 26, c0: 22 }
        ]
      };
    }
    const cityName = (typeof state !== 'undefined' && state && state.city && state.city.name) ? state.city.name : 'Jakarta';
    const c = REAL_CITY_COORDS[cityName] || REAL_CITY_COORDS.Jakarta;
    return { key: cityName, center: c.center, zoom: c.zoom, pois: c.pois, districts: c.districts };
  }

  // Rotate local meter offset by road bearing & convert to real lat/lng
  function offsetLatLng(originLat, originLng, eastM, northM, bearingDeg) {
    const rad = (bearingDeg || 0) * Math.PI / 180;
    const rotE = eastM * Math.cos(rad) + northM * Math.sin(rad);
    const rotN = -eastM * Math.sin(rad) + northM * Math.cos(rad);
    const dLat = rotN / 111320;
    const dLng = rotE / (111320 * Math.max(0.25, Math.cos(originLat * Math.PI / 180)));
    return [originLat + dLat, originLng + dLng];
  }

  // Short price formatter: Rp95jt, Rp1,2M, Rp500rb
  function fmtShortRp(v) {
    const n = Number(v) || 0;
    if (n >= 1e9) return `Rp${(n / 1e9).toFixed(n % 1e9 === 0 ? 0 : 1).replace('.', ',')}M`;
    if (n >= 1e6) return `Rp${(n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace('.', ',')}jt`;
    if (n >= 1e3) return `Rp${Math.round(n / 1e3)}rb`;
    return `Rp${n}`;
  }

  // Build street-aligned rotated rectangular parcels for a city's districts
  function buildStreetParcels(spec) {
    const parcels = [];
    const lotW = 240; // meters width along street
    const lotH = 190; // meters depth
    const roadGap = 52; // realistic road corridor gap between blocks
    (spec.districts || []).forEach((d) => {
      const totalW = d.cols * lotW + (d.cols - 1) * roadGap;
      const totalH = d.rows * lotH + (d.rows - 1) * roadGap;
      let n = 1;
      for (let rr = 0; rr < d.rows; rr++) {
        for (let cc = 0; cc < d.cols; cc++) {
          const cx = -totalW / 2 + cc * (lotW + roadGap) + lotW / 2;
          const cy = totalH / 2 - rr * (lotH + roadGap) - lotH / 2;
          const hw = lotW / 2, hh = lotH / 2;
          const corners = [
            offsetLatLng(d.lat, d.lng, cx - hw, cy - hh, d.bearing),
            offsetLatLng(d.lat, d.lng, cx + hw, cy - hh, d.bearing),
            offsetLatLng(d.lat, d.lng, cx + hw, cy + hh, d.bearing),
            offsetLatLng(d.lat, d.lng, cx - hw, cy + hh, d.bearing)
          ];
          const center = offsetLatLng(d.lat, d.lng, cx, cy, d.bearing);
          const isCorner = (rr === 0 || rr === d.rows - 1) && (cc === 0 || cc === d.cols - 1);
          const area = Math.round(d.areaBase * (isCorner ? 1.15 : 1.0) / 10) * 10;
          const pricePerM2 = Math.round(d.pricePerM2 * (isCorner ? 1.08 : 1.0));
          const landPrice = area * pricePerM2;
          // Ensure valid non-road grid coordinates (r % 6 !== 0 && c % 6 !== 0)
          let r = d.r0 + rr;
          let c = d.c0 + cc;
          if (r % 6 === 0) r += 1;
          if (c % 6 === 0) c += 1;
          if (r >= 16 && r <= 20 && c >= 16 && c <= 20) r = 14;
          parcels.push({
            id: `${spec.key}_${d.code}_${n}`,
            code: `${d.code}-0${n}`,
            district: d.name,
            districtCode: d.code,
            tier: d.tier,
            color: d.color,
            area,
            pricePerM2,
            landPrice,
            yieldMult: d.yieldMult,
            isCorner,
            corners,
            center,
            r,
            c
          });
          n++;
        }
      }
    });
    return parcels;
  }

  // Animated floating popup DOM helper
  function ensureLotPopupEl() {
    let bd = document.getElementById('wniLotPopupBackdrop');
    if (bd) return bd;
    bd = document.createElement('div');
    bd.id = 'wniLotPopupBackdrop';
    bd.innerHTML = `<div id="wniLotPopupCard" role="dialog" aria-modal="true"></div>`;
    bd.addEventListener('click', (e) => {
      if (e.target === bd) closeLotPopup();
    });
    document.body.appendChild(bd);
    return bd;
  }

  function openLotPopupHtml(innerHtml) {
    const bd = ensureLotPopupEl();
    const card = document.getElementById('wniLotPopupCard');
    if (!card) return;
    card.innerHTML = innerHtml;
    requestAnimationFrame(() => bd.classList.add('is-open'));
  }

  function closeLotPopup() {
    const bd = document.getElementById('wniLotPopupBackdrop');
    if (bd) bd.classList.remove('is-open');
  }
  window.closeLotPopup = closeLotPopup;

  // Store active parcel lookup for inline onclick
  const parcelRegistry = new Map();

  function openAnimatedParcelPopup(parcel, spec) {
    if (!state) return;
    parcelRegistry.set(parcel.id, { parcel, spec });
    const bal = Number(state.balance || 0);
    const defs = (typeof CITY_PROJECT_DEFS !== 'undefined') ? CITY_PROJECT_DEFS : [];
    const rp = (v) => (typeof formatRp === 'function') ? formatRp(v) : ('Rp' + Math.round(v));

    const canBuyLand = bal >= parcel.landPrice;
    const landCardHtml = `
      <button type="button" onclick="window.__buyRawLand('${parcel.id}')" ${canBuyLand ? '' : 'disabled'}
        style="animation-delay:0.06s"
        class="wni-pop-item w-full text-left p-3 rounded-2xl border ${canBuyLand ? 'border-emerald-400/50 bg-emerald-500/10 hover:bg-emerald-500/20 cursor-pointer' : 'border-slate-700 bg-slate-800/40 opacity-55 cursor-not-allowed'} flex items-center justify-between gap-3">
        <div class="flex items-center gap-2.5 min-w-0">
          <div class="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300 shrink-0">
            <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7l6-3 6 3 6-3v13l-6 3-6-3-6 3V7z"/><path d="M9 4v13"/><path d="M15 7v13"/></svg>
          </div>
          <div class="min-w-0">
            <div class="text-xs font-bold text-emerald-200">Beli Lahan Kosong (SHM)</div>
            <div class="text-[10px] text-slate-300 truncate">Investasi tanah murni • Apresiasi nilai tiap tahun</div>
          </div>
        </div>
        <div class="text-right shrink-0">
          <div class="text-[11px] font-mono-id font-bold text-white">${fmtShortRp(parcel.landPrice)}</div>
          <div class="text-[9px] text-emerald-300 font-semibold">${canBuyLand ? 'Pilih' : 'Saldo kurang'}</div>
        </div>
      </button>`;

    const buildCardsHtml = defs.map((d, idx) => {
      const totalCost = parcel.landPrice + d.baseCost;
      const estIncome = Math.round(d.baseIncome * parcel.yieldMult);
      const canAfford = bal >= totalCost;
      return `
        <button type="button" onclick="window.__buyAndBuildOnParcel('${parcel.id}','${d.type}')" ${canAfford ? '' : 'disabled'}
          style="animation-delay:${(0.11 + idx * 0.05).toFixed(2)}s"
          class="wni-pop-item w-full text-left p-3 rounded-2xl border ${canAfford ? 'border-white/15 bg-white/5 hover:bg-white/10 hover:border-amber-300/60 cursor-pointer' : 'border-slate-800 bg-slate-900/50 opacity-50 cursor-not-allowed'} flex items-center justify-between gap-3">
          <div class="flex items-center gap-2.5 min-w-0">
            <div class="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-white font-bold text-xs shadow-inner" style="background:${d.left}">
              ${d.type === 'kos' ? 'KOS' : (d.type === 'apt' ? 'APT' : 'HTL')}
            </div>
            <div class="min-w-0">
              <div class="text-xs font-bold text-white truncate">Lahan + ${d.name}</div>
              <div class="text-[10px] text-slate-300 truncate">Konstruksi ${fmtShortRp(d.baseCost)} • Income <span class="text-amber-300 font-bold">+${fmtShortRp(estIncome)}/bln</span></div>
            </div>
          </div>
          <div class="text-right shrink-0">
            <div class="text-[11px] font-mono-id font-bold text-white">${fmtShortRp(totalCost)}</div>
            <div class="text-[9px] font-semibold ${canAfford ? 'text-amber-300' : 'text-slate-400'}">${canAfford ? 'Bangun' : 'Kurang'}</div>
          </div>
        </button>`;
    }).join('');

    const html = `
      <div class="p-4 space-y-3">
        <div class="flex items-start justify-between gap-2">
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider text-slate-950" style="background:${parcel.color}">${parcel.tier}</span>
              ${parcel.isCorner ? '<span class="px-2 py-0.5 rounded-full text-[9px] font-bold bg-amber-400/20 text-amber-300 border border-amber-400/40">POSISI HOOK</span>' : ''}
            </div>
            <h3 class="text-base font-display font-bold text-white mt-1.5 leading-tight">Kavling ${parcel.code} — ${parcel.district}</h3>
            <p class="text-[10.5px] text-slate-400 font-mono-id mt-0.5">${spec.key.replace('Diaspora_', 'LN: ')} • Saldo kamu: <span class="text-emerald-300 font-bold">${rp(bal)}</span></p>
          </div>
          <button type="button" onclick="closeLotPopup()" class="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-slate-200 flex items-center justify-center shrink-0 cursor-pointer">
            <svg aria-hidden="true" focusable="false" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>
          </button>
        </div>

        <div class="wni-pop-item grid grid-cols-3 gap-2" style="animation-delay:0.03s">
          <div class="rounded-xl bg-white/5 border border-white/10 p-2 text-center">
            <div class="text-[9px] uppercase tracking-wider text-slate-400">Harga / m²</div>
            <div class="text-[11px] font-mono-id font-bold text-white mt-0.5">${fmtShortRp(parcel.pricePerM2)}</div>
          </div>
          <div class="rounded-xl bg-white/5 border border-white/10 p-2 text-center">
            <div class="text-[9px] uppercase tracking-wider text-slate-400">Luas Tanah</div>
            <div class="text-[11px] font-mono-id font-bold text-emerald-300 mt-0.5">${parcel.area} m²</div>
          </div>
          <div class="rounded-xl bg-white/5 border border-white/10 p-2 text-center">
            <div class="text-[9px] uppercase tracking-wider text-slate-400">Yield Daerah</div>
            <div class="text-[11px] font-mono-id font-bold text-amber-300 mt-0.5">${parcel.yieldMult.toFixed(2)}×</div>
          </div>
        </div>

        <div class="space-y-2">
          ${landCardHtml}
          <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-1 pt-1">Atau Beli Lahan + Langsung Bangun</div>
          ${buildCardsHtml}
        </div>

        <div class="text-[10px] text-slate-400 text-center pt-0.5">
          Nilai tanah mengikuti zona daerah asli. Konstruksi Lv.1 selesai 1 jam real-time.
        </div>
      </div>`;
    openLotPopupHtml(html);
  }

  function openAnimatedProjectPopup(pr) {
    if (!pr) return;
    const def = (typeof CITY_PROJECT_DEFS !== 'undefined' ? CITY_PROJECT_DEFS : []).find((d) => d.type === pr.type) || { name: pr.type, left: '#f59e0b', top: '#fde047', maxLevel: 8 };
    const isBuilding = pr.buildEndTs && Date.now() < pr.buildEndTs;
    const upCost = (typeof getProjectUpgradeCost === 'function') ? getProjectUpgradeCost(pr) : 0;
    const rp = (v) => (typeof formatRp === 'function') ? formatRp(v) : ('Rp' + Math.round(v));
    const statusTxt = isBuilding
      ? `Sedang dibangun (${typeof fmtCountdown === 'function' ? fmtCountdown(pr.buildEndTs - Date.now()) : '...'})`
      : `Aktif • Level ${pr.level || 1} / ${def.maxLevel || 8}`;
    const btnHtml = (!isBuilding && (pr.level || 1) < (def.maxLevel || 8))
      ? `<button type="button" onclick="closeLotPopup();if(typeof upgradeCityProject==='function')upgradeCityProject('${pr.id}');setTimeout(()=>window.syncRealMapLots&&window.syncRealMapLots(false),140);" class="wni-pop-item w-full py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs cursor-pointer" style="animation-delay:0.08s">Upgrade ke Lv.${(pr.level || 1) + 1} (${rp(upCost)})</button>`
      : '';
    openLotPopupHtml(`
      <div class="p-4 space-y-3">
        <div class="flex items-start justify-between gap-2">
          <div>
            <span class="px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase text-white" style="background:${def.left};color:${mapReadableInk(def.left)}">${pr.district || 'Properti Kota'}</span>
            <h3 class="text-base font-display font-bold text-white mt-1.5">${pr.name || def.name}</h3>
            <div class="text-[11px] font-semibold mt-0.5" style="color:${def.top || '#fde047'}">${statusTxt}</div>
          </div>
          <button type="button" onclick="closeLotPopup()" class="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-slate-200 flex items-center justify-center shrink-0 cursor-pointer">
            <svg aria-hidden="true" focusable="false" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="wni-pop-item grid grid-cols-2 gap-2" style="animation-delay:0.04s">
          <div class="rounded-xl bg-white/5 border border-white/10 p-2.5">
            <div class="text-[9px] uppercase text-slate-400">Nilai Aset + Tanah</div>
            <div class="text-xs font-mono-id font-bold text-white mt-0.5">${rp(pr.value || 0)}</div>
          </div>
          <div class="rounded-xl bg-white/5 border border-white/10 p-2.5">
            <div class="text-[9px] uppercase text-slate-400">Income / Bulan</div>
            <div class="text-xs font-mono-id font-bold text-emerald-300 mt-0.5">+${rp(pr.monthlyIncome || 0)}</div>
          </div>
        </div>
        ${btnHtml}
      </div>
    `);
  }


  window.__buildOnOwnedShm = function(uid, type) {
    try {
      if (!state || !Array.isArray(state.realEstate)) return;
      const idx = state.realEstate.findIndex((x) => x && x.uid === uid);
      if (idx === -1) return;
      const re = state.realEstate[idx];
      const def = (typeof CITY_PROJECT_DEFS !== 'undefined' ? CITY_PROJECT_DEFS : []).find((d) => d.type === type);
      if (!def) return;
      if ((state.balance || 0) < def.baseCost) {
        return typeof showToast === 'function' && showToast(`Saldo kurang! Biaya bangun ${fmtShortRp(def.baseCost)}.`);
      }
      if (typeof ensureCityProjects === 'function') ensureCityProjects();
      state.cityProjects = Array.isArray(state.cityProjects) ? state.cityProjects : [];
      state.balance -= def.baseCost;
      const ownerFast = (typeof isOwnerMode === 'function') && isOwnerMode();
      const landVal = re.currentValue || re.price || 0;
      const ym = re.yieldMult || (re.district && /scbd|sudirman|menteng|braga|tunjungan/i.test(re.district) ? 1.35 : 1.15);
      const estIncome = Math.round(def.baseIncome * ym);
      state.cityProjects.push({
        id: `proj_${type}_${Date.now()}_${Math.floor(Math.random() * 999)}`,
        type,
        name: `${def.name} ${String(re.name || '').replace(/^SHM Kavling\s*/i, '').split(' ')[0] || 'SHM'}`,
        district: re.district || re.city || 'SHM',
        parcelId: re.parcelId || null,
        lat: re.lat,
        lng: re.lng,
        corners: re.corners,
        area: re.area || 180,
        landPrice: landVal,
        yieldMult: ym,
        baseIncomeOverride: estIncome,
        level: ownerFast ? 1 : 0,
        targetLevel: ownerFast ? 0 : 1,
        buildEndTs: ownerFast ? 0 : (Date.now() + 3600000),
        value: landVal + def.baseCost,
        monthlyIncome: ownerFast ? estIncome : 0,
        r: 14,
        c: 14
      });
      state.realEstate.splice(idx, 1);
      if (typeof addMutasi === 'function') addMutasi(`Bangun ${def.name} di SHM ${re.name}`, def.baseCost, 'out');
      if (typeof addLog === 'function') addLog('PROYEK', `Memulai pembangunan ${def.name} di atas ${re.name} (tanpa biaya tanah ulang).`);
      if (typeof saveState === 'function') saveState();
      if (typeof renderHome === 'function') renderHome();
      if (typeof syncCityShowcaseAssets === 'function') syncCityShowcaseAssets();
      closeLotPopup();
      syncRealMapLots(false);
      if (typeof showToast === 'function') showToast(`${def.name} mulai dibangun di atas SHM milikmu!`);
    } catch (err) { console.error('[WNI BuildSHM]', err); }
  };

  window.__sellOwnedEstate = function(uid) {
    try {
      if (!state || !Array.isArray(state.realEstate)) return;
      const idx = state.realEstate.findIndex((x) => x && x.uid === uid);
      if (idx === -1) return;
      const re = state.realEstate[idx];
      const val = re.currentValue || re.price || 0;
      state.balance = (state.balance || 0) + val;
      state.realEstate.splice(idx, 1);
      if (typeof addMutasi === 'function') addMutasi(`Jual Aset ${re.name}`, val, 'in');
      if (typeof addLog === 'function') addLog('PROPERTI', `Menjual ${re.name} seharga ${fmtShortRp(val)}.`);
      if (typeof saveState === 'function') saveState();
      if (typeof renderHome === 'function') renderHome();
      closeLotPopup();
      syncRealMapLots(false);
      if (typeof showToast === 'function') showToast(`${re.name} terjual ${fmtShortRp(val)}!`);
    } catch (err) { console.error('[WNI SellSHM]', err); }
  };

  window.__buyRawLand = function(parcelId) {
    try {
      const entry = parcelRegistry.get(parcelId);
      if (!entry || !state) return;
      const { parcel, spec } = entry;
      if ((state.balance || 0) < parcel.landPrice) {
        return typeof showToast === 'function' && showToast(`Saldo kurang! Butuh ${fmtShortRp(parcel.landPrice)}.`);
      }
      state.balance -= parcel.landPrice;
      state.realEstate = Array.isArray(state.realEstate) ? state.realEstate : [];
      state.realEstate.push({
        uid: 're_shm_' + Date.now() + '_' + Math.floor(Math.random() * 999),
        name: `SHM Kavling ${parcel.code} (${parcel.district})`,
        cat: 'Villa/Tanah',
        city: spec.key.replace('Diaspora_', ''),
        price: parcel.landPrice,
        currentValue: parcel.landPrice,
        rent: 0,
        rented: false,
        area: parcel.area,
        district: parcel.district,
        parcelId: parcel.id,
        lat: parcel.center[0],
        lng: parcel.center[1],
        corners: parcel.corners
      });
      if (typeof addMutasi === 'function') addMutasi(`Beli SHM Kavling ${parcel.code} (${parcel.district})`, parcel.landPrice, 'out');
      if (typeof addLog === 'function') addLog('PROPERTI', `Membeli SHM Kavling ${parcel.code} ${parcel.area} m² di ${parcel.district} seharga ${fmtShortRp(parcel.landPrice)}.`);
      if (typeof saveState === 'function') saveState();
      if (typeof renderHome === 'function') renderHome();
      closeLotPopup();
      syncRealMapLots(false);
      if (typeof showToast === 'function') showToast(`SHM Kavling ${parcel.code} (${parcel.district}) resmi jadi milikmu!`);
    } catch (err) {
      console.error('[WNI BuyLand]', err);
    }
  };

  window.__buyAndBuildOnParcel = function(parcelId, type) {
    try {
      const entry = parcelRegistry.get(parcelId);
      if (!entry || !state) return;
      const { parcel, spec } = entry;
      const def = (typeof CITY_PROJECT_DEFS !== 'undefined' ? CITY_PROJECT_DEFS : []).find((d) => d.type === type);
      if (!def) return;
      const totalCost = parcel.landPrice + def.baseCost;
      if ((state.balance || 0) < totalCost) {
        return typeof showToast === 'function' && showToast(`Saldo kurang! Total butuh ${fmtShortRp(totalCost)}.`);
      }
      if (typeof ensureCityProjects === 'function') ensureCityProjects();
      state.cityProjects = Array.isArray(state.cityProjects) ? state.cityProjects : [];
      if (state.cityProjects.length >= 30) {
        return typeof showToast === 'function' && showToast('Maksimal 30 proyek investasi aktif!');
      }
      state.balance -= totalCost;
      const ownerFast = (typeof isOwnerMode === 'function') && isOwnerMode();
      const buildMs = ownerFast ? 0 : 3600000;
      const estIncome = Math.round(def.baseIncome * parcel.yieldMult);
      const countSame = state.cityProjects.filter((p) => p.type === type).length + 1;
      state.cityProjects.push({
        id: `proj_${type}_${Date.now()}_${Math.floor(Math.random() * 999)}`,
        type,
        name: `${def.name} ${parcel.code}`,
        district: parcel.district,
        parcelId: parcel.id,
        lat: parcel.center[0],
        lng: parcel.center[1],
        corners: parcel.corners,
        area: parcel.area,
        landPrice: parcel.landPrice,
        yieldMult: parcel.yieldMult,
        level: ownerFast ? 1 : 0,
        targetLevel: ownerFast ? 0 : 1,
        buildEndTs: ownerFast ? 0 : (Date.now() + buildMs),
        value: totalCost,
        monthlyIncome: ownerFast ? estIncome : 0,
        baseIncomeOverride: estIncome,
        r: parcel.r,
        c: parcel.c
      });
      if (typeof cancelCityPlacement === 'function') cancelCityPlacement();
      if (typeof addMutasi === 'function') addMutasi(`Lahan+Bangun ${def.name} ${parcel.code} (${parcel.district})`, totalCost, 'out');
      if (typeof addLog === 'function') addLog('PROYEK', `Membeli kavling ${parcel.code} (${parcel.district}) & mulai bangun ${def.name} #${countSame}.`);
      if (typeof saveState === 'function') saveState();
      if (typeof renderHome === 'function') renderHome();
      if (typeof syncCityShowcaseAssets === 'function') syncCityShowcaseAssets();
      closeLotPopup();
      syncRealMapLots(false);
      if (typeof showToast === 'function') showToast(`${def.name} di ${parcel.district} (${parcel.code}) mulai dibangun!`);
    } catch (err) {
      console.error('[WNI BuyAndBuild]', err);
    }
  };

  function applyTileTheme(mode) {
    if (!leafletMap || typeof L === 'undefined') return;
    if (currentTileMode === mode && activeTileLayer) return;
    currentTileMode = mode;
    const layerEl = document.getElementById('realMapLayer');
    if (layerEl) {
      layerEl.classList.toggle('map-night', mode === 'night');
      layerEl.classList.toggle('map-dusk', mode === 'dusk');
      layerEl.classList.toggle('map-day', mode !== 'night' && mode !== 'dusk');
    }
    if (!activeTileLayer) {
      try {
        activeTileLayer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution: '&copy; OpenStreetMap contributors'
        });
        activeTileLayer.addTo(leafletMap);
      } catch (err) {
        console.warn('[WNI Tile]', err);
      }
    }
  }

  function mapReadableInk(hex) {
    const h = String(hex || '').trim();
    if (/^#[0-9a-fA-F]{6}$/.test(h) || /^#[0-9a-fA-F]{3}$/.test(h)) {
      let c = h.slice(1);
      if (c.length === 3) c = c.split('').map((ch) => ch + ch).join('');
      const r = parseInt(c.slice(0, 2), 16), g = parseInt(c.slice(2, 4), 16), b = parseInt(c.slice(4, 6), 16);
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      return lum > 0.58 ? '#0f172a' : '#ffffff';
    }
    return '#ffffff';
  }
  function populatePois(spec) {
    if (!leafletMap || typeof L === 'undefined') return;
    try {
      if (activePoiGroup) leafletMap.removeLayer(activePoiGroup);
      activePoiGroup = L.layerGroup();
      (spec.pois || []).forEach((poi) => {
        const icon = L.divIcon({
          className: '',
          html: `<div class="wni-real-poi"><span class="wni-real-poi-dot" style="background:${poi.color};color:${mapReadableInk(poi.color)}">${poi.tag}</span><span class="wni-real-poi-lbl">${poi.name}</span></div>`,
          iconSize: [24, 24],
          iconAnchor: [0, 0]
        });
        const marker = L.marker([poi.lat, poi.lng], { icon });
        marker.on('click', () => {
          closeLotPopup();
          if (typeof closeWorld3D === 'function') closeWorld3D();
          setTimeout(() => {
            if (poi.app === 'biz' && typeof openBizSimulator === 'function') openBizSimulator();
            else if (poi.app && typeof openApp === 'function') openApp(poi.app);
          }, 60);
        });
        marker.addTo(activePoiGroup);
      });
      activePoiGroup.addTo(leafletMap);
    } catch (err) {
      console.warn('[WNI POIs]', err);
    }
  }

  function populatePropertyLots(spec) {
    if (!leafletMap || typeof L === 'undefined') return;
    try {
      if (activeLotsGroup) {
        leafletMap.removeLayer(activeLotsGroup);
        activeLotsGroup = null;
      }
      if (!showLotsOnRealMap) return;

      activeLotsGroup = L.layerGroup();
      const isPlacing = (typeof __w2d !== 'undefined' && !!__w2d.placingType);
      const parcels = buildStreetParcels(spec);
      const projects = (typeof state !== 'undefined' && state && Array.isArray(state.cityProjects)) ? state.cityProjects : [];
      const estates = (typeof state !== 'undefined' && state && Array.isArray(state.realEstate)) ? state.realEstate : [];

      const occupiedParcelIds = new Set();
      projects.forEach((pr) => { if (pr && pr.parcelId) occupiedParcelIds.add(pr.parcelId); });
      estates.forEach((re) => { if (re && re.parcelId) occupiedParcelIds.add(re.parcelId); });

      // District header pills showing real area names + land price/m2
      (spec.districts || []).forEach((d) => {
        const hdrPos = offsetLatLng(d.lat, d.lng, 0, (d.rows * 190 + (d.rows - 1) * 52) / 2 + 125, d.bearing);
        L.marker(hdrPos, {
          icon: L.divIcon({
            className: '',
            html: `<div class="wni-district-pill"><span style="width:7px;height:7px;border-radius:99px;background:${d.color};display:inline-block"></span><span>${d.name} • ${fmtShortRp(d.pricePerM2)}/m²</span></div>`,
            iconSize: [0, 0]
          }),
          interactive: false
        }).addTo(activeLotsGroup);
      });

      // 1. Buildable street-aligned parcels
      parcels.forEach((pcl) => {
        if (occupiedParcelIds.has(pcl.id)) return;
        const poly = L.polygon(pcl.corners, {
          color: isPlacing ? '#f59e0b' : pcl.color,
          weight: isPlacing ? 2.4 : 1.7,
          dashArray: isPlacing ? '6,3' : '4,3',
          fillColor: isPlacing ? '#fbbf24' : pcl.color,
          fillOpacity: isPlacing ? 0.34 : 0.19
        });
        poly.on('mouseover', () => poly.setStyle({ fillOpacity: 0.42, weight: 2.6 }));
        poly.on('mouseout', () => poly.setStyle({ fillOpacity: isPlacing ? 0.34 : 0.19, weight: isPlacing ? 2.4 : 1.7 }));
        poly.on('click', () => {
          if (isPlacing && typeof __w2d !== 'undefined' && __w2d.placingType) {
            parcelRegistry.set(pcl.id, { parcel: pcl, spec });
            window.__buyAndBuildOnParcel(pcl.id, __w2d.placingType);
          } else {
            openAnimatedParcelPopup(pcl, spec);
          }
        });
        poly.addTo(activeLotsGroup);

        L.marker(pcl.center, {
          icon: L.divIcon({
            className: '',
            html: `<div class="wni-lot-lbl ${isPlacing ? 'wni-lot-lbl-placing' : 'wni-lot-lbl-empty'}"><span class="wni-lot-lbl-code">${pcl.code}</span><span class="wni-lot-lbl-sub">${fmtShortRp(pcl.landPrice)}</span></div>`,
            iconSize: [0, 0]
          }),
          interactive: false
        }).addTo(activeLotsGroup);
      });

      // 2. Owned City Projects (Kos / Apartemen / Hotel)
      projects.forEach((pr, idx) => {
        if (!pr) return;
        const def = (typeof CITY_PROJECT_DEFS !== 'undefined' ? CITY_PROJECT_DEFS : []).find((d) => d.type === pr.type) || { left: '#f59e0b', name: pr.type };
        const isBuilding = pr.buildEndTs && Date.now() < pr.buildEndTs;
        let corners = pr.corners;
        let center = (typeof pr.lat === 'number' && typeof pr.lng === 'number') ? [pr.lat, pr.lng] : null;
        if (!corners || !center) {
          const fallback = parcels[idx % Math.max(1, parcels.length)];
          if (!fallback) return;
          corners = fallback.corners;
          center = fallback.center;
        }
        const shortTag = pr.type === 'kos' ? 'KOS' : (pr.type === 'apt' ? 'APT' : 'HTL');
        const subTxt = isBuilding ? 'PROSES' : `Lv.${pr.level || 1}`;
        const poly = L.polygon(corners, {
          color: '#ffffff',
          weight: 2.2,
          fillColor: def.left || '#f59e0b',
          fillOpacity: isBuilding ? 0.52 : 0.72
        });
        poly.on('click', () => openAnimatedProjectPopup(pr));
        poly.addTo(activeLotsGroup);

        L.marker(center, {
          icon: L.divIcon({
            className: '',
            html: `<div class="wni-lot-lbl wni-lot-lbl-proj" style="border-color:${def.left || '#f59e0b'};border-width:2px"><span class="wni-lot-lbl-code">${shortTag}</span><span class="wni-lot-lbl-sub">${subTxt}</span></div>`,
            iconSize: [0, 0]
          }),
          interactive: false
        }).addTo(activeLotsGroup);
      });

      // 3. Owned Real Estate / Raw SHM Land
      estates.forEach((re, idx) => {
        if (!re) return;
        let corners = re.corners;
        let center = (typeof re.lat === 'number' && typeof re.lng === 'number') ? [re.lat, re.lng] : null;
        if (!corners || !center) {
          const angle = (idx * 2.15) + 0.4;
          const dist = 1600 + (idx % 3) * 750;
          center = offsetLatLng(spec.center[0], spec.center[1], Math.cos(angle) * dist, Math.sin(angle) * dist, 0);
          corners = [
            offsetLatLng(center[0], center[1], -110, -85, 0),
            offsetLatLng(center[0], center[1], 110, -85, 0),
            offsetLatLng(center[0], center[1], 110, 85, 0),
            offsetLatLng(center[0], center[1], -110, 85, 0)
          ];
        }
        const poly = L.polygon(corners, {
          color: '#ddd6fe',
          weight: 2,
          fillColor: '#7c3aed',
          fillOpacity: 0.55
        });
        poly.on('click', () => {
          const rp = (v) => (typeof formatRp === 'function') ? formatRp(v) : ('Rp' + Math.round(v));
          openLotPopupHtml(`
            <div class="p-4 space-y-3">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <span class="px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase bg-violet-500 text-white">SHM / Aset Dimiliki</span>
                  <h3 class="text-base font-display font-bold text-white mt-1.5">${re.name || 'Properti'}</h3>
                  <div class="text-[11px] text-slate-300 mt-0.5">${re.district || re.city || spec.key}</div>
                </div>
                <button type="button" onclick="closeLotPopup()" class="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-slate-200 flex items-center justify-center shrink-0 cursor-pointer">
                  <svg aria-hidden="true" focusable="false" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>
                </button>
              </div>
              <div class="grid grid-cols-2 gap-2">
                <div class="rounded-xl bg-white/5 border border-white/10 p-2.5">
                  <div class="text-[9px] uppercase text-slate-400">Nilai Pasar</div>
                  <div class="text-xs font-mono-id font-bold text-white mt-0.5">${rp(re.currentValue || re.price || 0)}</div>
                </div>
                <div class="rounded-xl bg-white/5 border border-white/10 p-2.5">
                  <div class="text-[9px] uppercase text-slate-400">Status</div>
                  <div class="text-xs font-bold text-violet-300 mt-0.5">${re.rented ? 'Disewakan' : 'Lahan / Dihuni'}</div>
                </div>
              </div>
              <div class="space-y-2 pt-1">
                ${(String(re.name || '').includes('SHM') || re.cat === 'Villa/Tanah') ? `
                  <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Bangun di Atas SHM (Tanpa Beli Lahan Lagi)</div>
                  <div class="grid grid-cols-3 gap-1.5">
                    ${((typeof CITY_PROJECT_DEFS !== 'undefined' ? CITY_PROJECT_DEFS : []).map((d) => {
                      const can = (state.balance || 0) >= d.baseCost;
                      return `<button type="button" ${can ? '' : 'disabled'} onclick="window.__buildOnOwnedShm('${re.uid}','${d.type}')" class="p-2 rounded-xl border text-center cursor-pointer ${can ? 'border-emerald-400/50 bg-emerald-500/15 hover:bg-emerald-500/25 text-white' : 'border-slate-700 bg-slate-800/40 text-slate-500 cursor-not-allowed'}">
                        <div class="text-[10px] font-extrabold">${d.type === 'kos' ? 'Kos' : (d.type === 'apt' ? 'Apt' : 'Hotel')}</div>
                        <div class="text-[9px] font-mono-id text-emerald-300">${fmtShortRp(d.baseCost)}</div>
                      </button>`;
                    }).join(''))}
                  </div>
                ` : ''}
                <button type="button" onclick="window.__sellOwnedEstate('${re.uid}')" class="w-full py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/35 border border-rose-400/50 text-rose-200 font-bold text-xs cursor-pointer">
                  Jual Aset (${rp(re.currentValue || re.price || 0)})
                </button>
              </div>
            </div>`);
        });
        poly.addTo(activeLotsGroup);

        const shortTag = String(re.name || 'SHM').includes('SHM') ? 'SHM' : 'ASET';
        L.marker(center, {
          icon: L.divIcon({
            className: '',
            html: `<div class="wni-lot-lbl wni-lot-lbl-prop"><span class="wni-lot-lbl-code">${shortTag}</span><span class="wni-lot-lbl-sub">${fmtShortRp(re.currentValue || re.price || 0)}</span></div>`,
            iconSize: [0, 0]
          }),
          interactive: false
        }).addTo(activeLotsGroup);
      });

      activeLotsGroup.addTo(leafletMap);
    } catch (err) {
      console.warn('[WNI Lots]', err);
    }
  }

  function syncRealMapLots(forceShow) {
    if (forceShow === true) showLotsOnRealMap = true;
    const btnTxt = document.getElementById('btnToggleLotsTxt');
    if (btnTxt) btnTxt.textContent = showLotsOnRealMap ? 'Kavling: ON' : 'Kavling: OFF';
    if (!leafletMap || typeof L === 'undefined') return;
    populatePropertyLots(getActiveMapSpec());
  }
  window.syncRealMapLots = syncRealMapLots;

  window.toggleRealMapLots = function() {
    showLotsOnRealMap = !showLotsOnRealMap;
    syncRealMapLots();
    if (typeof showToast === 'function') {
      showToast(showLotsOnRealMap ? 'Blok & kavling jalan ditampilkan.' : 'Blok kavling disembunyikan (peta bersih).');
    }
  };

  function syncRealMap() {
    try {
      const layerEl = document.getElementById('realMapLayer');
      const toggleBtn = document.getElementById('btnToggleRealMap');
      const ov = document.getElementById('world3dOverlay');
      if (!layerEl || !ov || ov.classList.contains('hidden')) return;

      const leafletReady = (typeof L !== 'undefined' && typeof L.map === 'function');
      if (toggleBtn) {
        toggleBtn.textContent = (realMapEnabled && leafletReady) ? 'Peta Real: ON' : (leafletReady ? 'Peta Real: OFF (2D)' : 'Mode 2D Offline');
      }

      if (!realMapEnabled || !leafletReady) {
        layerEl.classList.add('hidden');
        if (typeof renderCity2D === 'function') renderCity2D();
        return;
      }

      layerEl.classList.remove('hidden');
      const spec = getActiveMapSpec();
      const mode = (typeof __w2d !== 'undefined' && __w2d.timeMode) ? __w2d.timeMode : 'day';

      if (!leafletMap) {
        leafletMap = L.map('realMapLayer', {
          zoomControl: false,
          attributionControl: true
        }).setView(spec.center, spec.zoom);
        L.control.zoom({ position: 'bottomleft' }).addTo(leafletMap);
        applyTileTheme(mode);
        populatePois(spec);
        populatePropertyLots(spec);
        currentMapKey = spec.key;
      } else {
        applyTileTheme(mode);
        if (currentMapKey !== spec.key) {
          leafletMap.setView(spec.center, spec.zoom);
          populatePois(spec);
          currentMapKey = spec.key;
        }
        populatePropertyLots(spec);
        setTimeout(() => { try { leafletMap.invalidateSize(); } catch (_) { if (window.__wniRecordSilentErr) window.__wniRecordSilentErr(_); } }, 120);
      }

      const coordEl = document.getElementById('w2dCoordLabel');
      if (coordEl) coordEl.textContent = `${spec.key.replace('Diaspora_', 'LN: ')} • Peta Real`;
    } catch (err) {
      console.warn('[WNI SyncMap]', err);
    }
  }
  window.syncRealMap = syncRealMap;

  window.toggleRealMapMode = function() {
    realMapEnabled = !realMapEnabled;
    syncRealMap();
  };

  function installRealMapHooks() {
    if (typeof window.openWorld3D === 'function' && !window.openWorld3D.__realMapHooked) {
      const orig = window.openWorld3D;
      const wrapped = function() {
        const res = orig.apply(this, arguments);
        setTimeout(syncRealMap, 90);
        return res;
      };
      wrapped.__realMapHooked = true;
      window.openWorld3D = wrapped;
    }
    if (typeof window.setWorld3DTime === 'function' && !window.setWorld3DTime.__realMapHooked) {
      const orig = window.setWorld3DTime;
      const wrapped = function(mode) {
        const res = orig.apply(this, arguments);
        setTimeout(syncRealMap, 40);
        return res;
      };
      wrapped.__realMapHooked = true;
      window.setWorld3DTime = wrapped;
    }
    if (typeof window.zoomCity2D === 'function' && !window.zoomCity2D.__realMapHooked) {
      const orig = window.zoomCity2D;
      const wrapped = function(delta) {
        if (realMapEnabled && leafletMap) {
          try { delta > 0 ? leafletMap.zoomIn() : leafletMap.zoomOut(); } catch (_) { if (window.__wniRecordSilentErr) window.__wniRecordSilentErr(_); }
          return;
        }
        return orig.apply(this, arguments);
      };
      wrapped.__realMapHooked = true;
      window.zoomCity2D = wrapped;
    }
    if (typeof window.resetWorld3DCamera === 'function' && !window.resetWorld3DCamera.__realMapHooked) {
      const orig = window.resetWorld3DCamera;
      const wrapped = function() {
        if (realMapEnabled && leafletMap) {
          try {
            const spec = getActiveMapSpec();
            leafletMap.setView(spec.center, spec.zoom, { animate: true });
          } catch (_) { if (window.__wniRecordSilentErr) window.__wniRecordSilentErr(_); }
          return;
        }
        return orig.apply(this, arguments);
      };
      wrapped.__realMapHooked = true;
      window.resetWorld3DCamera = wrapped;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(installRealMapHooks, 120));
  } else {
    setTimeout(installRealMapHooks, 120);
  }
})();
