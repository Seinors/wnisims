  // === PARENT FINANCIAL BACKGROUND (< 15 thn coverage) ===
  window.getParentFinanceInfo = function() {
    if (!state) return { tier: 'Menengah', label: 'Keluarga Menengah', allowance: 150000, schoolCover: true };
    const raw = `${state.familyBg || ''} ${state.preset?.name || ''} ${state.preset?.desc || ''} ${state.parentBg || ''}`.toLowerCase();
    let tier = state.parentFinanceTier || '';
    if (!tier) {
      if (/konglomerat|sultan|miliarder|pengusaha besar|ceo|pejabat/.test(raw)) tier = 'Konglomerat';
      else if (/mapan|dokter|manajer|eksekutif|pns golongan iv|dosen/.test(raw)) tier = 'Mapan';
      else if (/sederhana|buruh|petani|ojol|pedagang kecil|pas-pasan|miskin/.test(raw)) tier = 'Sederhana';
      else tier = 'Menengah';
    }
    const map = {
      Sederhana:   { tier: 'Sederhana',   label: 'Ekonomi Sederhana',   allowance: 50000,   schoolNote: 'Biaya sekolah & makan ditanggung orang tua (hemat)' },
      Menengah:    { tier: 'Menengah',    label: 'Kelas Menengah',      allowance: 150000,  schoolNote: 'Biaya sekolah, buku & tagihan rumah ditanggung orang tua' },
      Mapan:       { tier: 'Mapan',       label: 'Keluarga Mapan',      allowance: 450000,  schoolNote: 'Sekolah favorit, les, dan tagihan penuh ditanggung orang tua' },
      Konglomerat: { tier: 'Konglomerat', label: 'Keluarga Konglomerat',allowance: 2000000, schoolNote: 'Pendidikan internasional & seluruh biaya ditanggung penuh orang tua' }
    };
    return { ...(map[tier] || map.Menengah), schoolCover: true };
  };

  // === INTEGRATED REAL STUDY ABROAD (S1/S2/S3 • 28 NEGARA • 84 KAMPUS ASLI • LPDP S2/S3 ONLY • BEASISWA S1 • SELEKSI • KHS/MATA KULIAH) ===
  const SA_DOCS = [
    { key: 'paspor',    label: 'Paspor RI (Ditjen Imigrasi)', cost: 350000 },
    { key: 'skck',      label: 'SKCK Mabes Polri', cost: 30000 },
    { key: 'apostille', label: 'Legalisasi / Apostille Kemenkumham', cost: 150000 },
    { key: 'mcu',       label: 'Medical Check-Up (MCU) Panel', cost: 1200000 },
    { key: 'bahasa',    label: 'Tes Bahasa Resmi (IELTS / TOEFL / JLPT / TestDaF)', cost: 3500000 },
    { key: 'loa',       label: 'LoA (Letter of Acceptance) Kampus Tujuan', cost: 500000 }
  ];

  // 84 Real Official Universities (3 per country × 28 Diaspora countries)
  const SA_UNIS_BY_COUNTRY = {
    au: [
      { name: 'The University of Melbourne', rank: 'QS #13', city: 'Melbourne', tuitionYr: 48000 },
      { name: 'Australian National University (ANU)', rank: 'QS #30', city: 'Canberra', tuitionYr: 45000 },
      { name: 'The University of Sydney', rank: 'QS #18', city: 'Sydney', tuitionYr: 50000 }
    ],
    de: [
      { name: 'Technical University of Munich (TUM)', rank: 'QS #28', city: 'Munich', tuitionYr: 6000 },
      { name: 'LMU Munich', rank: 'QS #59', city: 'Munich', tuitionYr: 1500 },
      { name: 'Heidelberg University', rank: 'QS #84', city: 'Heidelberg', tuitionYr: 3000 }
    ],
    nl: [
      { name: 'Delft University of Technology (TU Delft)', rank: 'QS #49', city: 'Delft', tuitionYr: 18500 },
      { name: 'University of Amsterdam', rank: 'QS #55', city: 'Amsterdam', tuitionYr: 16000 },
      { name: 'Leiden University', rank: 'QS #141', city: 'Leiden', tuitionYr: 14500 }
    ],
    ca: [
      { name: 'University of Toronto', rank: 'QS #25', city: 'Toronto', tuitionYr: 46000 },
      { name: 'McGill University', rank: 'QS #29', city: 'Montreal', tuitionYr: 38000 },
      { name: 'University of British Columbia (UBC)', rank: 'QS #38', city: 'Vancouver', tuitionYr: 44000 }
    ],
    nz: [
      { name: 'The University of Auckland', rank: 'QS #65', city: 'Auckland', tuitionYr: 42000 },
      { name: 'University of Otago', rank: 'QS #214', city: 'Dunedin', tuitionYr: 36000 },
      { name: 'Victoria University of Wellington', rank: 'QS #244', city: 'Wellington', tuitionYr: 34000 }
    ],
    jp: [
      { name: 'The University of Tokyo', rank: 'QS #32', city: 'Tokyo', tuitionYr: 535800 },
      { name: 'Kyoto University', rank: 'QS #50', city: 'Kyoto', tuitionYr: 535800 },
      { name: 'Tokyo Institute of Technology', rank: 'QS #84', city: 'Tokyo', tuitionYr: 635400 }
    ],
    sg: [
      { name: 'National University of Singapore (NUS)', rank: 'QS #8', city: 'Singapura', tuitionYr: 38000 },
      { name: 'Nanyang Technological University (NTU)', rank: 'QS #15', city: 'Singapura', tuitionYr: 36000 },
      { name: 'Singapore Management University (SMU)', rank: 'QS #585', city: 'Singapura', tuitionYr: 42000 }
    ],
    uk: [
      { name: 'University of Oxford', rank: 'QS #3', city: 'Oxford', tuitionYr: 39000 },
      { name: 'University of Cambridge', rank: 'QS #5', city: 'Cambridge', tuitionYr: 40000 },
      { name: 'Imperial College London', rank: 'QS #2', city: 'London', tuitionYr: 41000 }
    ],
    us: [
      { name: 'Massachusetts Institute of Technology (MIT)', rank: 'QS #1', city: 'Cambridge', tuitionYr: 62000 },
      { name: 'Stanford University', rank: 'QS #6', city: 'Stanford', tuitionYr: 65000 },
      { name: 'Harvard University', rank: 'QS #4', city: 'Cambridge', tuitionYr: 60000 }
    ],
    fr: [
      { name: 'Sorbonne University', rank: 'QS #63', city: 'Paris', tuitionYr: 3879 },
      { name: 'Sciences Po Paris', rank: 'Politik #2', city: 'Paris', tuitionYr: 14720 },
      { name: 'École Polytechnique', rank: 'QS #46', city: 'Palaiseau', tuitionYr: 15000 }
    ],
    ch: [
      { name: 'ETH Zurich', rank: 'QS #7', city: 'Zurich', tuitionYr: 1460 },
      { name: 'EPFL', rank: 'QS #26', city: 'Lausanne', tuitionYr: 1460 },
      { name: 'University of Zurich', rank: 'QS #109', city: 'Zurich', tuitionYr: 2400 }
    ],
    kr: [
      { name: 'Seoul National University (SNU)', rank: 'QS #31', city: 'Seoul', tuitionYr: 6000000 },
      { name: 'KAIST', rank: 'QS #53', city: 'Daejeon', tuitionYr: 6800000 },
      { name: 'Yonsei University', rank: 'QS #56', city: 'Seoul', tuitionYr: 9000000 }
    ],
    no: [
      { name: 'University of Oslo (UiO)', rank: 'QS #119', city: 'Oslo', tuitionYr: 120000 },
      { name: 'NTNU (Norwegian Univ. of Science & Tech)', rank: 'QS #264', city: 'Trondheim', tuitionYr: 115000 },
      { name: 'University of Bergen', rank: 'QS #291', city: 'Bergen', tuitionYr: 110000 }
    ],
    se: [
      { name: 'KTH Royal Institute of Technology', rank: 'QS #74', city: 'Stockholm', tuitionYr: 165000 },
      { name: 'Karolinska Institutet', rank: 'Med #6', city: 'Stockholm', tuitionYr: 180000 },
      { name: 'Uppsala University', rank: 'QS #93', city: 'Uppsala', tuitionYr: 145000 }
    ],
    dk: [
      { name: 'University of Copenhagen', rank: 'QS #100', city: 'Kopenhagen', tuitionYr: 115000 },
      { name: 'Technical University of Denmark (DTU)', rank: 'QS #109', city: 'Lyngby', tuitionYr: 112000 },
      { name: 'Copenhagen Business School (CBS)', rank: 'Biz Top', city: 'Kopenhagen', tuitionYr: 105000 }
    ],
    fi: [
      { name: 'University of Helsinki', rank: 'QS #117', city: 'Helsinki', tuitionYr: 15000 },
      { name: 'Aalto University', rank: 'QS #113', city: 'Espoo', tuitionYr: 15000 },
      { name: 'University of Turku', rank: 'QS #375', city: 'Turku', tuitionYr: 12000 }
    ],
    ie: [
      { name: 'Trinity College Dublin', rank: 'QS #87', city: 'Dublin', tuitionYr: 24000 },
      { name: 'University College Dublin (UCD)', rank: 'QS #126', city: 'Dublin', tuitionYr: 23000 },
      { name: 'University of Galway', rank: 'QS #273', city: 'Galway', tuitionYr: 20000 }
    ],
    it: [
      { name: 'Politecnico di Milano', rank: 'QS #111', city: 'Milan', tuitionYr: 3900 },
      { name: 'Bocconi University', rank: 'Biz #7', city: 'Milan', tuitionYr: 15500 },
      { name: 'Sapienza University of Rome', rank: 'QS #132', city: 'Roma', tuitionYr: 2924 }
    ],
    es: [
      { name: 'University of Barcelona', rank: 'QS #165', city: 'Barcelona', tuitionYr: 2800 },
      { name: 'IE University', rank: 'Biz Top', city: 'Madrid', tuitionYr: 25000 },
      { name: 'Autonomous University of Madrid', rank: 'QS #198', city: 'Madrid', tuitionYr: 2500 }
    ],
    ae: [
      { name: 'Khalifa University', rank: 'QS #202', city: 'Abu Dhabi', tuitionYr: 75000 },
      { name: 'MBZUAI (AI University)', rank: 'AI Top', city: 'Abu Dhabi', tuitionYr: 0 },
      { name: 'American University of Sharjah', rank: 'QS #332', city: 'Sharjah', tuitionYr: 102000 }
    ],
    sa: [
      { name: 'KAUST', rank: 'Research Top', city: 'Thuwal', tuitionYr: 0 },
      { name: 'King Saud University', rank: 'QS #200', city: 'Riyadh', tuitionYr: 12000 },
      { name: 'KFUPM', rank: 'QS #101', city: 'Dhahran', tuitionYr: 10000 }
    ],
    my: [
      { name: 'Universiti Malaya (UM)', rank: 'QS #60', city: 'Kuala Lumpur', tuitionYr: 22000 },
      { name: 'Universiti Kebangsaan Malaysia (UKM)', rank: 'QS #138', city: 'Bangi', tuitionYr: 18000 },
      { name: 'Monash University Malaysia', rank: 'Branch AU', city: 'Subang Jaya', tuitionYr: 46000 }
    ],
    qa: [
      { name: 'Qatar University', rank: 'QS #122', city: 'Doha', tuitionYr: 32000 },
      { name: 'Hamad Bin Khalifa University (HBKU)', rank: 'QF Campus', city: 'Doha', tuitionYr: 55000 },
      { name: 'Georgetown University in Qatar', rank: 'QF Campus', city: 'Doha', tuitionYr: 220000 }
    ],
    th: [
      { name: 'Chulalongkorn University', rank: 'QS #229', city: 'Bangkok', tuitionYr: 180000 },
      { name: 'Mahidol University', rank: 'QS #368', city: 'Bangkok', tuitionYr: 160000 },
      { name: 'Thammasat University', rank: 'Top TH', city: 'Bangkok', tuitionYr: 130000 }
    ],
    vn: [
      { name: 'Vietnam National University, Hanoi', rank: 'QS #851', city: 'Hanoi', tuitionYr: 38000000 },
      { name: 'VNU Ho Chi Minh City', rank: 'QS #901', city: 'Ho Chi Minh', tuitionYr: 35000000 },
      { name: 'RMIT University Vietnam', rank: 'Branch AU', city: 'Ho Chi Minh', tuitionYr: 320000000 }
    ],
    tw: [
      { name: 'National Taiwan University (NTU)', rank: 'QS #68', city: 'Taipei', tuitionYr: 110000 },
      { name: 'National Tsing Hua University', rank: 'QS #210', city: 'Hsinchu', tuitionYr: 98000 },
      { name: 'National Cheng Kung University', rank: 'QS #215', city: 'Tainan', tuitionYr: 95000 }
    ],
    hk: [
      { name: 'The University of Hong Kong (HKU)', rank: 'QS #17', city: 'Hong Kong', tuitionYr: 182000 },
      { name: 'HKUST', rank: 'QS #47', city: 'Hong Kong', tuitionYr: 170000 },
      { name: 'The Chinese University of Hong Kong (CUHK)', rank: 'QS #36', city: 'Hong Kong', tuitionYr: 145000 }
    ],
    tr: [
      { name: 'Middle East Technical University (METU)', rank: 'QS #285', city: 'Ankara', tuitionYr: 28000 },
      { name: 'Koç University', rank: 'QS #401', city: 'Istanbul', tuitionYr: 520000 },
      { name: 'Boğaziçi University', rank: 'Top TR', city: 'Istanbul', tuitionYr: 24000 }
    ]
  };
  window.SA_UNIS_BY_COUNTRY = SA_UNIS_BY_COUNTRY;

  // Real Official S1 Scholarships (only if eligible!)
  const SA_S1_SCHOLARSHIPS = {
    jp: { name: 'MEXT Gakubu (Pemerintah Jepang)', minSmart: 85, bondReturn: false },
    kr: { name: 'GKS Undergraduate (Pemerintah Korea Selatan)', minSmart: 84, bondReturn: false },
    sg: { name: 'ASEAN Undergraduate Scholarship (NUS/NTU)', minSmart: 86, bondReturn: false },
    ca: { name: 'Lester B. Pearson International Scholarship', minSmart: 88, bondReturn: false },
    uk: { name: 'Reach Oxford / Cambridge Trust Undergraduate', minSmart: 90, bondReturn: false },
    us: { name: 'Need-Based / Beasiswa Indonesia Maju (BIM S1)', minSmart: 88, bondReturn: true },
    au: { name: 'Melbourne International Undergraduate Scholarship', minSmart: 84, bondReturn: false },
    de: { name: 'DAAD / Tuition-Free Public University Track', minSmart: 80, bondReturn: false },
    tr: { name: 'Türkiye Bursları (Pemerintah Turki)', minSmart: 80, bondReturn: false },
    tw: { name: 'TaiwanICDF / MOE Taiwan Scholarship', minSmart: 80, bondReturn: false },
    hk: { name: 'HKU / HKUST Belt & Road Scholarship', minSmart: 85, bondReturn: false },
    nl: { name: 'NL Scholarship (ex-Holland Scholarship)', minSmart: 82, bondReturn: false }
  };

  // Real Official International Degree Titles per Major & Level (S1 / S2 / S3)
  const SA_REAL_DEGREES = {
    if:   { S1: ['B.Sc.', 'Bachelor of Science in Computer Science'],           S2: ['M.Sc.', 'Master of Science in Computer Science'],           S3: ['Ph.D.', 'Doctor of Philosophy in Computer Science'] },
    fk:   { S1: ['M.B.B.S.', 'Bachelor of Medicine, Bachelor of Surgery'],      S2: ['M.Med.', 'Master of Medicine'],                             S3: ['M.D. / Ph.D.', 'Doctor of Medicine & Philosophy'] },
    fh:   { S1: ['LL.B.', 'Bachelor of Laws'],                                  S2: ['LL.M.', 'Master of Laws'],                                  S3: ['S.J.D.', 'Doctor of Juridical Science'] },
    mnj:  { S1: ['B.B.A.', 'Bachelor of Business Administration'],              S2: ['M.B.A.', 'Master of Business Administration'],              S3: ['D.B.A.', 'Doctor of Business Administration'] },
    akt:  { S1: ['B.Acc.', 'Bachelor of Accountancy'],                          S2: ['M.Acc.', 'Master of Accountancy'],                          S3: ['Ph.D.', 'Doctor of Philosophy in Accounting'] },
    ikom: { S1: ['B.A.', 'Bachelor of Arts in Communication'],                  S2: ['M.A.', 'Master of Arts in Communication'],                  S3: ['Ph.D.', 'Doctor of Philosophy in Media & Communication'] },
    psi:  { S1: ['B.Sc.', 'Bachelor of Science in Psychology'],                 S2: ['M.Sc.', 'Master of Science in Psychology'],                 S3: ['Psy.D.', 'Doctor of Psychology'] },
    ts:   { S1: ['B.Eng.', 'Bachelor of Engineering in Civil Engineering'],     S2: ['M.Eng.', 'Master of Engineering in Civil Engineering'],     S3: ['Ph.D.', 'Doctor of Philosophy in Civil Engineering'] }
  };
  window.SA_REAL_DEGREES = SA_REAL_DEGREES;

  function getRealDegreeMeta(majorId, lvl) {
    const row = SA_REAL_DEGREES[majorId] || SA_REAL_DEGREES.if;
    const pair = row[lvl] || row.S1;
    return { code: pair[0], full: pair[1] };
  }

  // Real Official Study Duration Requirements per Level
  function getStudyReq(lvl) {
    if (lvl === 'S3') return { reqSem: 6, reqSks: 48, yearsLabel: '3 Tahun (6 Semester)', thesisLabel: 'Disertasi' };
    if (lvl === 'S2') return { reqSem: 4, reqSks: 42, yearsLabel: '2 Tahun (4 Semester)', thesisLabel: 'Tesis' };
    return { reqSem: 8, reqSks: 144, yearsLabel: '4 Tahun (8 Semester)', thesisLabel: 'Skripsi' };
  }

  function isSaGradReady() {
    const sa = state && state.studyAbroad;
    const col = state && state.college;
    if (!sa || !sa.active || !col) return false;
    const req = getStudyReq(sa.level || col.degreeLevel || 'S1');
    return (Number(col.semester) || 0) >= req.reqSem && (Number(col.sks) || 0) >= req.reqSks && (Number(col.skripsi) || 0) >= 100;
  }
  window.isSaGradReady = isSaGradReady;

  function getS1ScholarshipFor(cid) {
    return SA_S1_SCHOLARSHIPS[cid] || { name: 'Beasiswa Indonesia Maju (BIM) / Merit Kampus', minSmart: 86, bondReturn: false };
  }

  function hasS1Degree() {
    if (!state) return false;
    return Boolean(state.degree || (state.degrees && state.degrees.s1) || (state.college && state.college.graduated && (!state.college.degreeLevel || state.college.degreeLevel === 'S1')));
  }

  function hasS2Degree() {
    if (!state) return false;
    return Boolean((state.degrees && state.degrees.s2) || (state.college && state.college.graduated && state.college.degreeLevel === 'S2'));
  }

  // Generated 15-Question LPDP Selection Bank (5 Tes Skolastik + 5 Wawancara + 5 Esai Dinamis)
  // Each question has 4 choices scored 1..4 (total raw max = 60, normalized to 0..100). Passing score >= 90 (raw >= 54/60).
  function buildLpdpQuestions(uniName, countryName, majorName, lvl) {
    return [
      // === BAGIAN A: TES BAKAT SKOLASTIK (1–5) ===
      { id: 1, cat: 'Tes Skolastik', q: 'Jika semua peneliti unggul menulis jurnal bereputasi dan sebagian penerima LPDP adalah peneliti unggul, kesimpulan yang pasti benar adalah:', opts: [
        ['Sebagian penerima LPDP menulis jurnal bereputasi', 4],
        ['Semua penerima LPDP menulis jurnal bereputasi', 2],
        ['Tidak ada penerima LPDP yang menulis jurnal', 1],
        ['Hanya penerima LPDP yang bisa meneliti', 1]
      ]},
      { id: 2, cat: 'Tes Skolastik', q: 'Anggaran riset naik dari Rp800 juta menjadi Rp1 miliar. Berapa persen kenaikan anggarannya?', opts: [
        ['25%', 4], ['20%', 2], ['15%', 1], ['30%', 1]
      ]},
      { id: 3, cat: 'Tes Skolastik', q: 'Deret angka: 3, 6, 12, 24, ... Angka berikutnya adalah:', opts: [
        ['48', 4], ['36', 2], ['42', 2], ['30', 1]
      ]},
      { id: 4, cat: 'Tes Skolastik', q: 'Data menunjukkan 70% inovasi daerah berhasil saat melibatkan kampus & pemerintah. Langkah paling rasional adalah:', opts: [
        ['Memperkuat kolaborasi riset triple-helix (kampus, pemerintah, industri)', 4],
        ['Menyerahkan seluruh proyek ke pihak swasta tanpa pengawasan', 1],
        ['Menghentikan riset karena biayanya besar', 1],
        ['Menunggu teknologi dari luar negeri saja', 2]
      ]},
      { id: 5, cat: 'Tes Skolastik', q: `Untuk menyelesaikan riset ${lvl} bidang ${majorName} tepat waktu, pendekatan metodologi terbaik adalah:`, opts: [
        ['Perumusan masalah terukur, tinjauan literatur sistematis, dan validasi data empiris', 4],
        ['Mengumpulkan opini media sosial tanpa verifikasi', 1],
        ['Meniru langsung kesimpulan penelitian lama', 1],
        ['Menulis kesimpulan sebelum mengolah data', 1]
      ]},

      // === BAGIAN B: WAWANCARA PANEL LPDP (6–10) ===
      { id: 6, cat: 'Wawancara', q: `Mengapa kamu memilih ${uniName} di ${countryName} untuk studi ${lvl} ${majorName}?`, opts: [
        [`Kurikulum, laboratorium riset, dan jejaring pakar ${majorName} di ${uniName} paling selaras dengan kebutuhan riset Indonesia`, 4],
        ['Karena kotanya terkenal untuk wisata dan liburan', 1],
        ['Karena teman-teman banyak yang mendaftar ke sana', 2],
        ['Karena ingin cepat menetap permanen di luar negeri', 1]
      ]},
      { id: 7, cat: 'Wawancara', q: 'Jika selama studi kamu menerima tawaran kerja tetap bergaji besar di luar negeri setelah lulus, apa sikapmu?', opts: [
        ['Tetap pulang ke Indonesia sesuai kontrak pengabdian LPDP dan membangun kolaborasi dari dalam negeri', 4],
        ['Menunda pulang tanpa izin resmi dari LPDP', 1],
        ['Mengutamakan gaji pribadi dibanding komitmen negara', 1],
        ['Menunggu sanksi baru mempertimbangkan kembali', 1]
      ]},
      { id: 8, cat: 'Wawancara', q: 'Bagaimana cara kamu menghadapi kendala akademik atau perbedaan budaya di lingkungan kampus internasional?', opts: [
        ['Adaptif, proaktif berkonsultasi dengan supervisor akademik, serta tetap menjaga integritas dan identitas WNI', 4],
        ['Menghindar dari diskusi kelas dan bekerja sendirian', 2],
        ['Langsung mengajukan pindah negara di bulan pertama', 1],
        ['Menyalahkan sistem kampus setempat', 1]
      ]},
      { id: 9, cat: 'Wawancara', q: 'Apa bukti kepemimpinan atau rekam jejak nyata yang membuatmu layak dibiayai dana abadi pendidikan RI?', opts: [
        ['Pengalaman memimpin proyek berdampak nyata, publikasi/portofolio terukur, serta komitmen pemberdayaan masyarakat', 4],
        ['Nilai ujian cukup baik meski belum pernah berkontribusi di organisasi atau komunitas', 2],
        ['Keinginan pribadi untuk meningkatkan gengsi gelar', 1],
        ['Hanya mengandalkan rekomendasi tanpa bukti karya', 1]
      ]},
      { id: 10, cat: 'Wawancara', q: 'Bagaimana kamu menjaga etika akademik dan anti-plagiarisme selama menempuh studi?', opts: [
        ['Mematuhi penuh kode etik riset, sitasi transparan, orisinalitas data, dan prinsip integritas', 4],
        ['Menggunakan karya orang lain selama tidak ketahuan', 1],
        ['Menganggap sitasi tidak terlalu penting', 1],
        ['Menyerahkan penulisan tesis sepenuhnya ke pihak ketiga', 1]
      ]},

      // === BAGIAN C: ESAI RENCANA STUDI & KONTRIBUSI KEMBALI KE INDONESIA (11–15) ===
      { id: 11, cat: 'Esai', q: `Esai 1 — Apa pengetahuan dan keunggulan utama dari ${countryName} yang ingin kamu bawa ke Indonesia di bidang ${majorName}?`, opts: [
        [`Standar riset global, praktik terbaik industri, dan inovasi terapan ${majorName} dari ${uniName} yang dapat diadaptasi untuk konteks Indonesia`, 4],
        ['Gaya hidup modern dan tren hiburan luar negeri', 1],
        ['Teori umum yang sebenarnya sudah tersedia di buku lokal', 2],
        ['Tidak ada target spesifik, mengikuti arus kuliah saja', 1]
      ]},
      { id: 12, cat: 'Esai', q: `Esai 2 — Masalah strategis apa di Indonesia yang ingin kamu selesaikan lewat kepakaran ${majorName}?`, opts: [
        [`Meningkatkan kualitas layanan, efisiensi kebijakan, dan daya saing nasional di sektor ${majorName} berbasis riset dan data`, 4],
        ['Masalah pribadi agar mudah mendapat promosi jabatan', 2],
        ['Isu yang tidak ada kaitannya dengan Indonesia', 1],
        ['Belum memiliki gambaran masalah yang jelas', 1]
      ]},
      { id: 13, cat: 'Esai', q: `Esai 3 — Apa rencana kontribusi nyata jangka pendek (1–2 tahun setelah kembali ke RI) sesuai jurusan ${majorName}?`, opts: [
        [`Mengimplementasikan proyek percontohan, riset kebijakan, atau pengembangan sistem ${majorName} di instansi/kampus/industri RI`, 4],
        ['Beristirahat selama dua tahun tanpa aktivitas produktif', 1],
        ['Kembali bekerja di perusahaan luar negeri secara penuh waktu', 1],
        ['Hanya menjadi pengamat di media sosial', 1]
      ]},
      { id: 14, cat: 'Esai', q: `Esai 4 — Apa visi jangka panjang (5–10 tahun) kamu membangun ekosistem ${majorName} di Indonesia?`, opts: [
        [`Membangun pusat unggulan/jejaring kolaborasi ${majorName} antara ${uniName} dan lembaga RI yang mencetak talenta lokal berdaya saing global`, 4],
        ['Pindah permanen ke luar negeri setelah kontrak selesai', 1],
        ['Bekerja rutin tanpa target inovasi maupun regenerasi talenta', 2],
        ['Fokus mengejar keuntungan pribadi semata', 1]
      ]},
      { id: 15, cat: 'Esai', q: `Esai 5 — Mengapa ilmu ${lvl} ${majorName} ini mendesak bagi visi Indonesia Emas dan tidak cukup hanya dari teori tanpa studi lanjut?`, opts: [
        [`Transformasi nasional membutuhkan pakar ${majorName} berstandar internasional yang menguasai riset mutakhir dan siap menerapkannya demi kemandirian bangsa`, 4],
        ['Agar gelar akademik di nama terlihat lebih panjang', 1],
        ['Sekadar mengisi waktu luang sebelum menikah', 1],
        ['Karena biaya hidup ditanggung beasiswa', 1]
      ]}
    ];
  }

  window.__saRt = window.__saRt || { level: 'S1', mode: 'mandiri', countryId: 'au', uniIdx: 0, majorId: 'if', step: 'setup', lpdpAnswers: {}, lpdpResult: null };

  function ensureStudyAbroadState() {
    if (!state) return null;
    const dp = (typeof window.ensureMigrationState === 'function') ? window.ensureMigrationState() : (state.diaspora || {});
    if (!dp.documents) dp.documents = {};
    if (!state.studyAbroad || typeof state.studyAbroad !== 'object') {
      state.studyAbroad = {
        active: false, level: 'S1', mode: 'mandiri', scholarshipName: '',
        countryId: null, university: '', majorId: 'if', majorName: '',
        degreeCode: '', degreeFull: '', startAge: 0, graduated: false, decided: false,
        lpdpScore: null,
        stages: { admin: false, test: false, interview: false, loa: false, visa: false }
      };
    }
    if (!state.studyAbroad.stages) {
      state.studyAbroad.stages = { admin: false, test: false, interview: false, loa: false, visa: false };
    }
    return state.studyAbroad;
  }

  function getSaList() { return Array.isArray(window.DIASPORA_REG_DB) ? window.DIASPORA_REG_DB : []; }
  function getSaCountry(cid) {
    const list = getSaList();
    return (typeof window.getMigCountry === 'function')
      ? (window.getMigCountry(cid) || list[0] || null)
      : (list.find((x) => x.id === cid) || list[0] || null);
  }
  function getSaMajors() {
    return Array.isArray(window.COLLEGE_MAJORS) && window.COLLEGE_MAJORS.length
      ? window.COLLEGE_MAJORS
      : [{ id: 'if', name: 'Teknik Informatika', courses: [['IF101', 'Algorithms & Programming', 4], ['IF102', 'Linear Algebra', 3], ['IF201', 'Data Structures', 4], ['IF301', 'Operating Systems', 3]] }];
  }
  function getSaUniOptions(cid) {
    return SA_UNIS_BY_COUNTRY[cid] || [{ name: 'University of ' + (getSaCountry(cid)?.city || 'Global'), rank: 'Global', city: getSaCountry(cid)?.city || '', tuitionYr: 18000 }];
  }
  function formatSaMoney(amount, cur, fx) {
    const n = Math.round(Number(amount) || 0);
    if (n <= 0) return 'Gratis / Rp0';
    if (typeof window.formatForeignCur === 'function' && cur && fx) return `${window.formatForeignCur(n, cur)} (~${formatRp(n * fx)})`;
    return `${cur || 'USD'} ${n.toLocaleString('id-ID')} (~${formatRp(n * (fx || 16000))})`;
  }

  window.saSetLevel = (lvl) => {
    if (lvl === 'S2' && !hasS1Degree()) return showToast('Jenjang S2 wajib punya ijazah S1 terlebih dahulu!');
    if (lvl === 'S3' && !hasS2Degree()) return showToast('Jenjang S3 wajib punya ijazah S2 terlebih dahulu!');
    window.__saRt.level = lvl;
    window.__saRt.lpdpResult = null;
    if (lvl === 'S1' && window.__saRt.mode === 'lpdp') {
      window.__saRt.mode = 'mandiri';
      showToast('LPDP hanya untuk S2 & S3! Untuk S1 otomatis dialihkan ke Mandiri / Beasiswa S1.');
    }
    if ((lvl === 'S2' || lvl === 'S3') && window.__saRt.mode === 's1_schol') window.__saRt.mode = 'lpdp';
    window.openStudyAbroadHub();
  };

  window.saSetMode = (m) => {
    const lvl = window.__saRt.level || 'S1';
    if (m === 'lpdp' && lvl === 'S1') return showToast('LPDP Kemenkeu RI HANYA untuk S2 & S3! S1 gunakan Mandiri atau Beasiswa S1.');
    if (m === 's1_schol' && lvl !== 'S1') return showToast('Beasiswa S1 khusus jenjang S1. Untuk S2/S3 gunakan LPDP atau Mandiri.');
    window.__saRt.mode = m;
    window.__saRt.lpdpResult = null;
    window.openStudyAbroadHub();
  };

  window.saSetCountry = (cid) => { window.__saRt.countryId = cid; window.__saRt.uniIdx = 0; window.__saRt.lpdpResult = null; window.openStudyAbroadHub(); };
  window.saSetUni = (idx) => { window.__saRt.uniIdx = Number(idx) || 0; window.__saRt.lpdpResult = null; window.openStudyAbroadHub(); };
  window.saSetMajor = (mid) => { window.__saRt.majorId = mid; window.__saRt.lpdpResult = null; window.openStudyAbroadHub(); };
  window.saSetStep = (step) => { window.__saRt.step = step; window.openStudyAbroadHub(); };

  window.saSelectLpdpAns = (qId, score) => {
    if (!window.__saRt.lpdpAnswers) window.__saRt.lpdpAnswers = {};
    window.__saRt.lpdpAnswers[qId] = Number(score) || 1;
    window.openStudyAbroadHub();
  };

  window.saResetLpdpExam = () => {
    window.__saRt.lpdpAnswers = {};
    window.__saRt.lpdpResult = null;
    window.__saRt.step = 'lpdp';
    window.openStudyAbroadHub();
  };

  window.saIssueDoc = (key, label, cost) => {
    const dp = (typeof window.ensureMigrationState === 'function') ? window.ensureMigrationState() : state.diaspora;
    if (!dp) return;
    if ((state.balance || 0) < cost && (state.age || 0) >= 15) return showToast(`Saldo kurang (${formatRp(cost)}) untuk mengurus ${label}!`);
    if ((state.age || 0) >= 15) {
      state.balance -= cost;
      if (typeof addMutasi === 'function') addMutasi(`Dokumen Kuliah LN: ${label}`, cost, 'debit');
    }
    dp.documents[key] = { owned: true, issuedAge: state.age };
    saveState();
    showToast(`${label} selesai & terverifikasi!`);
    window.openStudyAbroadHub();
  };

  function finalizeEnrollment(c, uni, major, lvl, mode, scholLabel, lpdpScore) {
    const sa = ensureStudyAbroadState();
    const dp = (typeof window.ensureMigrationState === 'function') ? window.ensureMigrationState() : state.diaspora;
    const req = getStudyReq(lvl);
    const deg = getRealDegreeMeta(major.id, lvl);
    const tuitionLocal = Number(uni.tuitionYr) || 0;
    const tuitionIdr = (mode === 'mandiri') ? Math.round(tuitionLocal * (c.fx || 16000)) : 0;

    if (tuitionIdr > 0) {
      state.balance -= tuitionIdr;
      if (typeof addMutasi === 'function') addMutasi(`Tuition Thn 1 ${uni.name} (${c.cur})`, tuitionIdr, 'debit');
    }

    dp.active = true;
    dp.countryId = c.id;
    dp.country = c.name;
    dp.city = uni.city || c.city;
    dp.visaType = mode === 'lpdp' ? `Student Visa (Awardee LPDP ${lvl})` : (mode === 's1_schol' ? `Student Visa (${scholLabel})` : `Student Visa (${lvl} Mandiri)`);
    dp.status = `Mahasiswa ${lvl} — ${uni.name} (${dp.city})`;
    dp.yearsAbroad = Math.max(dp.yearsAbroad || 0, 0);

    sa.active = true;
    sa.level = lvl;
    sa.mode = mode;
    sa.scholarshipName = scholLabel;
    sa.countryId = c.id;
    sa.university = uni.name;
    sa.majorId = major.id;
    sa.majorName = major.name;
    sa.degreeCode = deg.code;
    sa.degreeFull = deg.full;
    sa.startAge = state.age;
    sa.graduated = false;
    sa.decided = false;
    sa.lpdpScore = lpdpScore;
    sa.stages = { admin: true, test: true, interview: true, loa: true, visa: true };

    const transcript = (typeof window.generateMajorTranscript === 'function')
      ? window.generateMajorTranscript(major)
      : (major.courses || []).slice(0, 6).map(([code, name, sks]) => ({ code, name, sks, grade: 'A-' }));

    state.college = {
      uniId: `sa_${c.id}_${window.__saRt.uniIdx}`,
      uniName: uni.name,
      region: 'LN',
      countryId: c.id,
      countryName: c.name,
      degreeLevel: lvl,
      level: lvl,
      thesisTitle: `${lvl === 'S3' ? 'Disertasi' : lvl === 'S2' ? 'Tesis' : 'Skripsi'} LN — ${major.name}`,
      degreeCode: deg.code,
      degreeFull: deg.full,
      majorId: major.id,
      majorName: major.name,
      admissionPath: scholLabel,
      ipiPaid: tuitionIdr,
      uktPerYear: tuitionIdr,
      tuitionLocal,
      tuitionCur: c.cur,
      semester: 1,
      sks: Math.min(24, req.reqSks),
      reqSem: req.reqSem,
      reqSks: req.reqSks,
      skripsi: 0,
      graduated: false,
      uktDebt: 0,
      cutiCount: 0,
      transcript
    };

    addLog('Kuliah LN', `Diterima di ${uni.name} (${c.name}), ${lvl} ${major.name} (${deg.code}) via ${scholLabel}${lpdpScore !== null ? ` • Skor LPDP ${lpdpScore}/100` : ''}.`);
    saveState();
    showToast(`Selamat! Resmi terdaftar di ${uni.name} (${lvl} • ${deg.code})!`);
    window.openStudyAbroadHub();
  }

  window.saSubmitLpdpExam = () => {
    const c = getSaCountry(window.__saRt.countryId);
    const lvl = window.__saRt.level || 'S2';
    const unis = getSaUniOptions(c.id);
    const uni = unis[window.__saRt.uniIdx] || unis[0];
    const majors = getSaMajors();
    const major = majors.find((m) => m.id === window.__saRt.majorId) || majors[0];
    const qs = buildLpdpQuestions(uni.name, c.name, major.name, lvl);
    const ans = window.__saRt.lpdpAnswers || {};

    const unanswered = qs.filter((q) => !ans[q.id]);
    if (unanswered.length > 0) {
      return showToast(`Jawab semua 15 pertanyaan dulu! Masih tersisa ${unanswered.length} pertanyaan.`);
    }

    let rawTotal = 0, rawSch = 0, rawInt = 0, rawEss = 0;
    qs.forEach((q) => {
      const sc = Number(ans[q.id]) || 1;
      rawTotal += sc;
      if (q.cat === 'Tes Skolastik') rawSch += sc;
      else if (q.cat === 'Wawancara') rawInt += sc;
      else rawEss += sc;
    });
    const totalScore = Math.round((rawTotal / 60) * 100);
    const schScore = Math.round((rawSch / 20) * 100);
    const intScore = Math.round((rawInt / 20) * 100);
    const essScore = Math.round((rawEss / 20) * 100);

    window.__saRt.lpdpResult = { totalScore, schScore, intScore, essScore, passed: totalScore >= 90 };

    if (totalScore >= 90) {
      finalizeEnrollment(c, uni, major, lvl, 'lpdp', `Beasiswa LPDP (${lvl})`, totalScore);
    } else {
      showToast(`Belum lolos LPDP! Skor kamu ${totalScore}/100 (minimal 90). Coba perbaiki jawaban.`);
      window.openStudyAbroadHub();
    }
  };

  window.saRunSelectionAndDepart = () => {
    const dp = (typeof window.ensureMigrationState === 'function') ? window.ensureMigrationState() : state.diaspora;
    const c = getSaCountry(window.__saRt.countryId);
    if (!c || !dp) return showToast('Data negara tujuan Diaspora belum siap.');
    const lvl = window.__saRt.level || 'S1';
    if (lvl === 'S2' && !hasS1Degree()) return showToast('Wajib lulus S1 dulu untuk daftar S2!');
    if (lvl === 'S3' && !hasS2Degree()) return showToast('Wajib lulus S2 dulu untuk daftar S3!');
    const mode = (lvl === 'S1' && window.__saRt.mode === 'lpdp') ? 'mandiri' : window.__saRt.mode;

    const missing = SA_DOCS.filter((d) => !(dp.documents[d.key] && dp.documents[d.key].owned));
    if (missing.length > 0) {
      window.__saRt.step = 'docs';
      showToast(`Lengkapi dulu ${missing.length} dokumen di checklist sebelum lanjut!`);
      return window.openStudyAbroadHub();
    }

    // LPDP MUST pass 15-question selection (Tes Skolastik + Wawancara + Esai) with score >= 90!
    if (mode === 'lpdp') {
      window.__saRt.step = 'lpdp';
      return window.openStudyAbroadHub();
    }

    const unis = getSaUniOptions(c.id);
    const uni = unis[window.__saRt.uniIdx] || unis[0];
    const majors = getSaMajors();
    const major = majors.find((m) => m.id === window.__saRt.majorId) || majors[0];
    const smart = Number((state.stats && state.stats.smart) || 60);
    const s1Schol = getS1ScholarshipFor(c.id);
    const tuitionLocal = Number(uni.tuitionYr) || 0;
    const tuitionIdr = (mode === 'mandiri') ? Math.round(tuitionLocal * (c.fx || 16000)) : 0;

    if (mode === 's1_schol' && smart < s1Schol.minSmart) {
      return showToast(`Tidak eligible untuk ${s1Schol.name}! Butuh skor min. ${s1Schol.minSmart} (saat ini ${smart}).`);
    }
    if (mode === 'mandiri' && tuitionIdr > 0 && (state.balance || 0) < tuitionIdr) {
      return showToast(`Saldo kurang untuk tuition tahun ke-1 ${uni.name}: ${formatSaMoney(tuitionLocal, c.cur, c.fx)}`);
    }

    const scholLabel = mode === 's1_schol' ? s1Schol.name : 'Jalur Mandiri';
    finalizeEnrollment(c, uni, major, lvl, mode, scholLabel, null);
  };

  window.saAdvanceThesis = () => {
    const sa = ensureStudyAbroadState();
    const col = state.college;
    if (!sa.active || !col) return;
    const req = getStudyReq(sa.level || 'S1');
    if ((col.skripsi || 0) >= 100) return showToast(`${req.thesisLabel} sudah selesai 100%!`);
    const inc = sa.level === 'S3' ? 20 : (sa.level === 'S2' ? 25 : 20);
    col.skripsi = Math.min(100, (col.skripsi || 0) + inc);
    const _cl = (typeof window.clamp === 'function') ? window.clamp : ((v) => Math.max(0, Math.min(100, v)));
    state.stats.smart = _cl((state.stats.smart || 60) + 1);
    saveState();
    showToast(`Progres ${req.thesisLabel} naik jadi ${col.skripsi}%!`);
    window.openStudyAbroadHub();
  };

  window.saAdvanceSemester = () => {
    const sa = ensureStudyAbroadState();
    const col = state.college;
    if (!sa.active || !col) return;
    const req = getStudyReq(sa.level || 'S1');
    if ((col.semester || 1) >= req.reqSem && (col.sks || 0) >= req.reqSks) {
      return showToast(`Semua ${req.reqSem} semester & ${req.reqSks} SKS sudah ditempuh! Selesaikan ${req.thesisLabel} untuk lulus.`);
    }
    col.level = sa.level || col.level || 'S1';
    col.semester = Math.min(req.reqSem, (col.semester || 1) + 1);
    const sksGain = Math.ceil(req.reqSks / req.reqSem);
    col.sks = Math.min(req.reqSks, (col.sks || 0) + sksGain);
    if (col.tuitionLocal > 0 && sa.mode === 'mandiri' && col.semester % 2 === 1) {
      const yrCost = col.uktPerYear || 0;
      if (yrCost > 0) {
        if ((state.balance || 0) >= yrCost) {
          state.balance -= yrCost;
          if (typeof addMutasi === 'function') addMutasi(`Tuition Tahunan ${col.uniName}`, yrCost, 'debit');
        } else {
          col.uktDebt = (col.uktDebt || 0) + yrCost;
        }
      }
    }
    const _cl = (typeof window.clamp === 'function') ? window.clamp : ((v) => Math.max(0, Math.min(100, v)));
    state.stats.smart = _cl((state.stats.smart || 60) + 2);
    // Advance in-game time by 6 months (1 real semester)
    if (typeof state.month === 'number') {
      state.month += 6;
      if (state.month > 12) {
        state.month -= 12;
        state.age = (state.age || 18) + 1;
        state.currentYear = (state.currentYear || 2026) + 1;
      }
      if (typeof window.ensureGameDateState === 'function') window.ensureGameDateState();
    }
    addLog('Kuliah LN', `Naik ke Semester ${col.semester}/${req.reqSem} di ${col.uniName} (${col.sks}/${req.reqSks} SKS).`);
    saveState();
    showToast(`Semester ${col.semester}/${req.reqSem} selesai (+6 bulan in-game)!`);
    window.openStudyAbroadHub();
  };

  window.saGraduateDecision = (decision) => {
    const sa = ensureStudyAbroadState();
    const dp = (typeof window.ensureMigrationState === 'function') ? window.ensureMigrationState() : state.diaspora;
    const c = getSaCountry(sa.countryId || dp.countryId);
    if (!c || !sa.active) return;

    // STRICTLY LOCK graduation & LPDP return tab until full duration + SKS + Thesis are complete!
    if (!isSaGradReady()) {
      const col = state.college || {};
      const req = getStudyReq(sa.level || 'S1');
      return showToast(`Belum lulus! Selesaikan dulu ${req.reqSem} semester (${col.semester||1}/${req.reqSem}), ${req.reqSks} SKS (${col.sks||0}/${req.reqSks}), & ${req.thesisLabel} (${col.skripsi||0}%).`);
    }

    const s1Schol = getS1ScholarshipFor(c.id);
    const mustReturn = (sa.mode === 'lpdp') || (sa.mode === 's1_schol' && s1Schol.bondReturn);
    if (mustReturn && decision === 'stay') {
      return showToast(`${sa.scholarshipName} mewajibkan alumni kembali ke Indonesia untuk pengabdian!`);
    }
    if (typeof window.ensureDegreesState === 'function') window.ensureDegreesState();
    if (!state.degrees || typeof state.degrees !== 'object') state.degrees = {};

    const lvl = sa.level || 'S1';
    const deg = getRealDegreeMeta(sa.majorId, lvl);
    if (lvl === 'S1') {
      state.degree = `${deg.code} — ${deg.full} (${sa.university})`;
      state.degrees.s1 = { code: deg.code, full: deg.full, uni: sa.university, majorId: sa.majorId, majorName: sa.majorName, title: `Graduated at ${c.city}, ${c.name}` };
    } else if (lvl === 'S2') {
      state.degrees.s2 = { code: deg.code, full: deg.full, uni: sa.university, majorId: sa.majorId, majorName: sa.majorName, title: `Graduated at ${c.city}, ${c.name}` };
    } else {
      state.degrees.s3 = { code: deg.code, full: deg.full, uni: sa.university, majorId: sa.majorId, majorName: sa.majorName, title: `Graduated at ${c.city}, ${c.name}` };
    }
    if (state.college) { state.college.graduated = true; state.college.level = lvl; }
    if (typeof window.ensureDegreesState === 'function') window.ensureDegreesState();

    const _cl = (typeof window.clamp === 'function') ? window.clamp : ((v) => Math.max(0, Math.min(100, v)));
    state.stats.smart = _cl((state.stats.smart || 60) + (lvl === 'S3' ? 14 : 10));

    if (decision === 'stay') {
      dp.active = true; dp.countryId = c.id; dp.visaType = c.visaName;
      dp.status = `Pemegang ${c.visaName} (${c.city})`;
      sa.active = false; sa.graduated = true; sa.decided = true;
      addLog('Diaspora', `LULUS ${deg.code} (${deg.full}) dari ${sa.university}! Visa otomatis berubah ke ${c.visaName}.`);
      saveState();
      showToast(`Lulus ${deg.code}! Visa berubah jadi ${c.visaName}.`);
      closeModal(); openApp('diaspora');
    } else {
      dp.active = false; dp.countryId = null; dp.visaType = 'WNI (Domisili Indonesia)';
      dp.status = sa.mode === 'lpdp' ? `Alumni LPDP ${deg.code} (Pengabdian RI)` : `Alumni ${sa.university} (${deg.code})`;
      sa.active = false; sa.graduated = true; sa.decided = true;
      addLog('Alumni LN', `LULUS ${deg.code} (${deg.full}) dari ${sa.university} & kembali ke Indonesia.`);
      saveState();
      showToast(`Selamat lulus ${deg.code} & kembali ke Indonesia!`);
      closeModal(); openApp('karir');
    }
  };

  window.openStudyAbroadHub = function() {
    if (!state) return;
    if ((state.age || 0) < 15) return showToast('Kuliah di Luar Negeri baru terbuka pada usia 15+ tahun.');
    const sa = ensureStudyAbroadState();
    const dp = (typeof window.ensureMigrationState === 'function') ? window.ensureMigrationState() : state.diaspora;
    const list = getSaList();
    if (!list.length) return showToast('Data negara tujuan Diaspora belum siap. Coba muat ulang!');

    // === ACTIVE ABROAD STUDY VIEW ===
    if (sa.active) {
      const selC = getSaCountry(sa.countryId);
      const col = state.college || {};
      const lvl = sa.level || col.degreeLevel || 'S1';
      const req = getStudyReq(lvl);
      const deg = getRealDegreeMeta(sa.majorId || col.majorId, lvl);
      const gradReady = isSaGradReady();
      const gpa = (typeof window.computeCollegeGpa === 'function' && col.transcript) ? window.computeCollegeGpa(col) : '3.82';
      const s1Schol = getS1ScholarshipFor(selC.id);
      const mustReturn = (sa.mode === 'lpdp') || (sa.mode === 's1_schol' && s1Schol.bondReturn);
      const courses = Array.isArray(col.transcript) ? col.transcript : [];
      const semPct = Math.min(100, Math.round(((col.semester || 1) / req.reqSem) * 100));
      const sksPct = Math.min(100, Math.round(((col.sks || 0) / req.reqSks) * 100));
      const thPct = Math.min(100, Number(col.skripsi) || 0);

      openModal(`${sa.university} (${selC.name})`, `
        <div class="space-y-2.5 text-xs max-h-[72vh] overflow-y-auto pr-0.5">
          <div class="rounded-2xl p-3 bg-gradient-to-br from-[#0f2942] to-[#1e3a8a] text-white space-y-1">
            <div class="font-mono-id text-[9px] text-amber-300 uppercase">${lvl} • ${sa.scholarshipName || sa.mode}${sa.lpdpScore ? ` • Skor ${sa.lpdpScore}/100` : ''}</div>
            <div class="font-extrabold text-sm">${sa.university}</div>
            <div class="text-[10.5px] text-sky-100">${sa.majorName || col.majorName} &rarr; Gelar: <strong>${deg.code}</strong> (${deg.full})</div>
            <div class="pt-1 flex flex-wrap gap-1 text-[9px] font-mono-id">
              <span class="px-2 py-0.5 rounded bg-white/15">Visa: ${dp.visaType}</span>
              <span class="px-2 py-0.5 rounded bg-amber-300 text-slate-950 font-extrabold">IPK ${gpa}</span>
              <span class="px-2 py-0.5 rounded bg-white/15">${req.yearsLabel}</span>
            </div>
          </div>

          <div class="bg-white rounded-xl p-2.5 border border-slate-200 space-y-2">
            <div class="text-[10px] font-extrabold text-slate-900 uppercase">Progres Kuliah (${gradReady ? 'SIAP LULUS' : 'SEDANG BERJALAN'})</div>
            <div class="space-y-1.5 text-[9.5px] font-mono-id">
              <div>
                <div class="flex justify-between"><span>Semester</span><strong>${col.semester || 1}/${req.reqSem}</strong></div>
                <div class="h-1.5 bg-slate-200 rounded-full overflow-hidden"><div class="h-full bg-[#0f2942]" style="width:${semPct}%"></div></div>
              </div>
              <div>
                <div class="flex justify-between"><span>SKS Tempuh</span><strong>${col.sks || 0}/${req.reqSks}</strong></div>
                <div class="h-1.5 bg-slate-200 rounded-full overflow-hidden"><div class="h-full bg-sky-600" style="width:${sksPct}%"></div></div>
              </div>
              <div>
                <div class="flex justify-between"><span>${req.thesisLabel}</span><strong>${thPct}%</strong></div>
                <div class="h-1.5 bg-slate-200 rounded-full overflow-hidden"><div class="h-full bg-emerald-600" style="width:${thPct}%"></div></div>
              </div>
            </div>
            ${!gradReady ? `
              <div class="grid grid-cols-2 gap-1.5 pt-1">
                <button type="button" onclick="window.saAdvanceSemester()" ${(col.semester||1)>=req.reqSem?'disabled':''} class="py-1.5 rounded-lg font-extrabold text-[10px] ${(col.semester||1)>=req.reqSem?'bg-slate-200 text-slate-400 cursor-not-allowed':'bg-[#0f2942] text-amber-300 cursor-pointer'}">+1 Semester (6 bln)</button>
                <button type="button" onclick="window.saAdvanceThesis()" ${thPct>=100?'disabled':''} class="py-1.5 rounded-lg font-extrabold text-[10px] ${thPct>=100?'bg-slate-200 text-slate-400 cursor-not-allowed':'bg-emerald-700 text-white cursor-pointer'}">Bimbingan ${req.thesisLabel}</button>
              </div>
            ` : ''}
          </div>

          <div class="bg-white rounded-xl p-2.5 border border-slate-200 space-y-1">
            <div class="text-[10px] font-extrabold text-slate-900 uppercase">Mata Kuliah &amp; Transkrip (KHS)</div>
            ${courses.length ? courses.map((mk) => `
              <div class="flex justify-between items-center text-[10px] border-b border-slate-100 py-1">
                <span class="truncate pr-2"><strong class="font-mono-id text-slate-600">${mk.code}</strong> ${mk.name} (${mk.sks} SKS)</span>
                <span class="px-1.5 rounded bg-emerald-100 text-emerald-800 font-mono-id font-bold shrink-0">${mk.grade}</span>
              </div>
            `).join('') : '<div class="text-[10px] text-slate-500">Mata kuliah semester berjalan sedang diproses.</div>'}
          </div>

          <div class="bg-white rounded-xl p-2.5 border ${gradReady?'border-emerald-300 bg-emerald-50/60':'border-slate-200 bg-slate-50'} space-y-1.5">
            <div class="text-[10px] font-extrabold text-slate-900">${gradReady ? `Kelulusan &amp; Gelar Resmi (${deg.code})` : '🔒 Kelulusan &amp; Kembali ke Indonesia (Terkunci)'}</div>
            ${!gradReady ? `
              <div class="text-[9.5px] text-slate-600 leading-relaxed">
                ${mustReturn ? 'Tab <strong>Kembali ke Indonesia (LPDP)</strong> baru terbuka setelah kamu menyelesaikan seluruh masa studi' : 'Opsi <strong>Lulus &amp; Kembali / Tinggal</strong> baru terbuka setelah lulus'}: <strong>${req.reqSem} Semester</strong>, <strong>${req.reqSks} SKS</strong>, dan <strong>${req.thesisLabel} 100%</strong>.
              </div>
              <button type="button" disabled class="w-full py-2 rounded-xl bg-slate-200 text-slate-500 font-extrabold text-[10.5px] cursor-not-allowed">🔒 Belum Lulus (${col.semester||1}/${req.reqSem} Sem • ${thPct}% ${req.thesisLabel})</button>
            ` : (mustReturn ? `
              <button type="button" onclick="window.saGraduateDecision('return')" class="btn-ui w-full py-2.5 rounded-xl bg-[#0f2942] text-amber-300 font-extrabold">Lulus (${deg.code}) &amp; Kembali ke Indonesia (Wajib LPDP)</button>
            ` : `
              <button type="button" onclick="window.saGraduateDecision('stay')" class="btn-ui w-full py-2.5 rounded-xl bg-emerald-700 text-white font-extrabold">Lulus (${deg.code}) &amp; Tinggal di ${selC.name} (Visa Kerja)</button>
              <button type="button" onclick="window.saGraduateDecision('return')" class="btn-ui w-full py-2.5 rounded-xl bg-[#0f2942] text-amber-300 font-extrabold">Lulus (${deg.code}) &amp; Kembali ke Indonesia</button>
            `)}
          </div>
        </div>
      `);
      return;
    }

    // === PRE-DEPARTURE SETUP + CHECKLIST + 15-QUESTION LPDP SELECTION ===
    const lvl = window.__saRt.level || 'S1';
    if (lvl === 'S1' && window.__saRt.mode === 'lpdp') window.__saRt.mode = 'mandiri';
    const mode = window.__saRt.mode || (lvl === 'S1' ? 'mandiri' : 'lpdp');
    const selC = getSaCountry(window.__saRt.countryId);
    const unis = getSaUniOptions(selC.id);
    if (window.__saRt.uniIdx >= unis.length) window.__saRt.uniIdx = 0;
    const selUni = unis[window.__saRt.uniIdx];
    const majors = getSaMajors();
    const selMajor = majors.find((m) => m.id === window.__saRt.majorId) || majors[0];
    const deg = getRealDegreeMeta(selMajor.id, lvl);
    const req = getStudyReq(lvl);
    const s1Schol = getS1ScholarshipFor(selC.id);
    const doneCount = SA_DOCS.filter((d) => dp.documents[d.key] && dp.documents[d.key].owned).length;
    const allDone = doneCount === SA_DOCS.length;
    const smart = Number((state.stats && state.stats.smart) || 60);
    const tuitionLocal = Number(selUni.tuitionYr) || 0;
    const step = window.__saRt.step || 'setup';

    const lpdpQs = (mode === 'lpdp') ? buildLpdpQuestions(selUni.name, selC.name, selMajor.name, lvl) : [];
    const ans = window.__saRt.lpdpAnswers || {};
    const ansCount = lpdpQs.filter((q) => Boolean(ans[q.id])).length;
    const lpdpRes = window.__saRt.lpdpResult;

    openModal('Kuliah di Luar Negeri — Admisi Resmi', `
      <div class="space-y-2.5 text-xs max-h-[72vh] overflow-y-auto pr-0.5">
        <div class="grid ${mode==='lpdp'?'grid-cols-3':'grid-cols-2'} gap-1">
          <button type="button" onclick="window.saSetStep('setup')" class="py-1.5 rounded-xl font-extrabold text-[10px] cursor-pointer ${step==='setup'?'bg-[#0f2942] text-amber-300':'bg-slate-100 text-slate-600'}">1. Kampus</button>
          <button type="button" onclick="window.saSetStep('docs')" class="py-1.5 rounded-xl font-extrabold text-[10px] cursor-pointer ${step==='docs'?'bg-[#0f2942] text-amber-300':'bg-slate-100 text-slate-600'}">2. Dok (${doneCount}/6)</button>
          ${mode==='lpdp' ? `<button type="button" onclick="window.saSetStep('lpdp')" class="py-1.5 rounded-xl font-extrabold text-[10px] cursor-pointer ${step==='lpdp'?'bg-[#0f2942] text-amber-300':'bg-slate-100 text-slate-600'}">3. Seleksi (${ansCount}/15)</button>` : ''}
        </div>

        ${step === 'setup' ? `
          <div class="space-y-1">
            <div class="text-[10px] font-bold text-slate-500">Jenjang Studi</div>
            <div class="grid grid-cols-3 gap-1.5">
              ${['S1', 'S2', 'S3'].map((l) => {
                const locked = (l === 'S2' && !hasS1Degree()) || (l === 'S3' && !hasS2Degree());
                return `<button type="button" onclick="window.saSetLevel('${l}')" class="py-1.5 rounded-xl font-extrabold text-[10.5px] cursor-pointer ${lvl===l?'bg-[#0f2942] text-amber-300':(locked?'bg-slate-100 text-slate-400 border border-dashed border-slate-300':'bg-slate-100 text-slate-700')}">${locked?'🔒 ':''}${l}</button>`;
              }).join('')}
            </div>
          </div>

          <div class="space-y-1">
            <div class="text-[10px] font-bold text-slate-500">Jalur Pendanaan ${lvl==='S1'?'(LPDP khusus S2 &amp; S3)':''}</div>
            ${lvl === 'S1' ? `
              <div class="grid grid-cols-2 gap-1.5">
                <button type="button" onclick="window.saSetMode('mandiri')" class="py-2 px-1 rounded-xl font-extrabold text-[10px] cursor-pointer ${mode==='mandiri'?'bg-emerald-700 text-white':'bg-slate-100 text-slate-700'}">Mandiri (Pribadi)</button>
                <button type="button" onclick="window.saSetMode('s1_schol')" class="py-2 px-1 rounded-xl font-extrabold text-[10px] cursor-pointer ${mode==='s1_schol'?'bg-[#1e40af] text-amber-200':'bg-slate-100 text-slate-700'}">Beasiswa S1 ${smart>=s1Schol.minSmart?'(Eligible)':'(Cek Syarat)'}</button>
              </div>
              <div class="text-[9.5px] p-2 rounded-lg bg-amber-50 border border-amber-200 text-amber-900">
                <strong>Info Resmi:</strong> LPDP Kemenkeu RI <u>tidak dibuka untuk S1</u>. Beasiswa S1 untuk ${selC.name}: <strong>${s1Schol.name}</strong> (min. Cerdas ${s1Schol.minSmart}, skor kamu ${smart}).
              </div>
            ` : `
              <div class="grid grid-cols-2 gap-1.5">
                <button type="button" onclick="window.saSetMode('lpdp')" class="py-2 rounded-xl font-extrabold text-[10px] cursor-pointer ${mode==='lpdp'?'bg-[#0f2942] text-amber-300':'bg-slate-100 text-slate-700'}">Beasiswa LPDP (${lvl})</button>
                <button type="button" onclick="window.saSetMode('mandiri')" class="py-2 rounded-xl font-extrabold text-[10px] cursor-pointer ${mode==='mandiri'?'bg-emerald-700 text-white':'bg-slate-100 text-slate-700'}">Mandiri (${lvl})</button>
              </div>
            `}
          </div>

          <div class="space-y-1">
            <div class="text-[10px] font-bold text-slate-500">Negara Tujuan (${list.length} Negara Diaspora)</div>
            <select onchange="window.saSetCountry(this.value)" class="w-full p-2 rounded-xl border border-slate-300 bg-white font-bold text-[10.5px]">
              ${list.map((c) => `<option value="${c.id}" ${c.id===selC.id?'selected':''}>${c.name} — ${c.city} (${c.cur})</option>`).join('')}
            </select>
          </div>

          <div class="space-y-1">
            <div class="text-[10px] font-bold text-slate-500">Universitas Resmi (${selC.name})</div>
            <select onchange="window.saSetUni(this.value)" class="w-full p-2 rounded-xl border border-slate-300 bg-white font-bold text-[10.5px]">
              ${unis.map((u, idx) => `<option value="${idx}" ${idx===window.__saRt.uniIdx?'selected':''}>${u.name} (${u.rank} • ${u.city})</option>`).join('')}
            </select>
          </div>

          <div class="space-y-1">
            <div class="text-[10px] font-bold text-slate-500">Jurusan / Program Studi</div>
            <select onchange="window.saSetMajor(this.value)" class="w-full p-2 rounded-xl border border-slate-300 bg-white font-bold text-[10.5px]">
              ${majors.map((m) => `<option value="${m.id}" ${m.id===selMajor.id?'selected':''}>${m.name}</option>`).join('')}
            </select>
          </div>

          <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[10px] space-y-0.5">
            <div><strong>Gelar Resmi:</strong> ${deg.code} — ${deg.full}</div>
            <div><strong>Masa Studi:</strong> ${req.yearsLabel} (${req.reqSks} SKS + ${req.thesisLabel})</div>
            <div><strong>Tuition / thn:</strong> ${mode==='mandiri' ? formatSaMoney(tuitionLocal, selC.cur, selC.fx) : 'Rp0 (Beasiswa Penuh)'}</div>
            <div><strong>Aturan Lulus:</strong> ${(mode==='lpdp' || (mode==='s1_schol' && s1Schol.bondReturn)) ? 'WAJIB kembali ke Indonesia (setelah lulus)' : 'Bebas pilih tinggal (Visa Kerja) atau pulang'}</div>
          </div>

          <button type="button" onclick="window.saSetStep('docs')" class="w-full py-2.5 rounded-xl font-extrabold text-[11px] bg-[#0f2942] text-amber-300 cursor-pointer">Lanjut ke Checklist Dokumen (${doneCount}/6) &rarr;</button>
        ` : step === 'docs' ? `
          <div class="p-2 rounded-xl bg-slate-50 border border-slate-200 text-[10px]">
            <strong>${selUni.name}</strong> • ${lvl} ${selMajor.name} (${deg.code})
          </div>
          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-[10.5px] font-extrabold text-slate-900">
              <span>Checklist 6 Dokumen Wajib</span>
              <span class="font-mono-id ${allDone?'text-emerald-700':'text-rose-700'}">${doneCount}/6 Lengkap</span>
            </div>
            ${SA_DOCS.map((d) => {
              const ok = Boolean(dp.documents[d.key] && dp.documents[d.key].owned);
              return `<div class="flex items-center justify-between gap-2 p-2 rounded-xl border ${ok?'bg-emerald-50 border-emerald-200':'bg-white border-slate-200'} text-[10px]">
                <div class="min-w-0"><div class="font-bold truncate">${ok ? '✅' : '⬜'} ${d.label}</div><div class="text-slate-500">${ok ? 'Lengkap &amp; Terverifikasi' : formatRp(d.cost)}</div></div>
                ${ok ? `<span class="text-emerald-700 font-black shrink-0">OK</span>` : `<button type="button" onclick="window.saIssueDoc('${d.key}','${d.label}',${d.cost})" class="shrink-0 px-2.5 py-1 rounded-lg bg-[#0f2942] text-amber-300 font-bold cursor-pointer">Urus</button>`}
              </div>`;
            }).join('')}
          </div>
          <button type="button" ${allDone?'':'disabled'} onclick="window.saRunSelectionAndDepart()" class="w-full py-2.5 rounded-xl font-extrabold text-[11px] ${allDone?'bg-emerald-700 text-white cursor-pointer':'bg-slate-200 text-slate-500 cursor-not-allowed'}">${allDone ? (mode==='lpdp' ? 'Lanjut ke Seleksi LPDP (15 Soal • Min. 90) →' : `Daftar &amp; Berangkat ke ${selUni.name} →`) : `Lengkapi Semua Dokumen (${doneCount}/6)`}</button>
        ` : `
          <div class="rounded-xl p-2.5 bg-[#0f2942] text-white space-y-0.5 text-[10px]">
            <div class="font-extrabold text-amber-300">SELEKSI RESMI LPDP — ${lvl} ${selMajor.name}</div>
            <div>Kampus: <strong>${selUni.name}</strong> (${selC.name}) • Target: <strong>Skor Min. 90 / 100</strong></div>
            <div class="font-mono-id text-[9px] text-sky-200">5 Tes Skolastik + 5 Wawancara + 5 Esai Kontribusi RI • Terjawab: ${ansCount}/15</div>
          </div>

          ${lpdpRes && !lpdpRes.passed ? `
            <div class="p-2.5 rounded-xl bg-rose-50 border border-rose-300 text-rose-900 text-[10px] space-y-1">
              <div class="font-extrabold">BELUM LOLOS — Skor: ${lpdpRes.totalScore}/100 (Min. 90)</div>
              <div class="font-mono-id text-[9.5px]">Skolastik: ${lpdpRes.schScore} • Wawancara: ${lpdpRes.intScore} • Esai: ${lpdpRes.essScore}</div>
              <button type="button" onclick="window.saResetLpdpExam()" class="px-2.5 py-1 rounded-lg bg-rose-700 text-white font-bold text-[9.5px] cursor-pointer">Ulangi Seleksi LPDP</button>
            </div>
          ` : ''}

          <div class="space-y-2.5">
            ${lpdpQs.map((q) => `
              <div class="bg-white rounded-xl p-2.5 border ${ans[q.id]?'border-emerald-300':'border-slate-200'} space-y-1.5">
                <div class="flex items-center justify-between text-[9px] font-mono-id">
                  <span class="font-extrabold uppercase ${q.cat==='Esai'?'text-purple-700':q.cat==='Wawancara'?'text-sky-700':'text-amber-700'}">${q.cat}</span>
                  <span>#${q.id}/15</span>
                </div>
                <div class="font-bold text-[10px] text-slate-900 leading-snug">${q.q}</div>
                <div class="space-y-1">
                  ${q.opts.map(([txt, sc]) => {
                    const picked = ans[q.id] === sc && window.__saRt['lpdpPick_' + q.id] === txt;
                    return `<button type="button" onclick="window.__saRt['lpdpPick_${q.id}']=${JSON.stringify(txt).replace(/"/g, '&quot;')};window.saSelectLpdpAns(${q.id},${sc})" class="w-full text-left p-1.5 rounded-lg border text-[9.5px] leading-snug cursor-pointer ${picked?'bg-[#0f2942] text-amber-200 border-[#0f2942] font-bold':'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'}">${txt}</button>`;
                  }).join('')}
                </div>
              </div>
            `).join('')}
          </div>

          <button type="button" ${ansCount<15?'disabled':''} onclick="window.saSubmitLpdpExam()" class="w-full py-2.5 rounded-xl font-extrabold text-[11px] ${ansCount===15?'bg-emerald-700 text-white cursor-pointer':'bg-slate-200 text-slate-500 cursor-not-allowed'}">${ansCount===15 ? 'Kirim 15 Jawaban &amp; Umumkan Hasil LPDP →' : `Jawab Semua Pertanyaan (${ansCount}/15)`}</button>
        `}
      </div>
    `);
  };
