# WNI Simulator 2027

Arsip Hidup & Simulasi Indonesia — web game statis (HTML + CSS + JS modular), tanpa framework dan tanpa server. Berjalan penuh di browser, progres tersimpan di `localStorage`.

**Live:** https://seinors.github.io/wnisims/
**Sumber asli:** disalin dari https://wnisims.web.id/ lalu dipecah, dioptimalkan, dan diperbaiki.

## Struktur

```
index.html                  shell HTML (metadata, layout, template)
privacy.html                kebijakan privasi & disclaimer
assets/css/tailwind.css     hasil kompilasi Tailwind (statis, tidak pakai CDN)
assets/css/app.css          seluruh CSS kustom + override aksesibilitas
assets/js/app-core.js       inti game (save/load, ekonomi, render) — sumber
assets/js/*.js              modul fitur (brand-mode, tutorial, bug-report, notif,
                            date-system, leaflet-map, fbm, ux-safety, cross-hooks,
                            bgm-data, bgm-genres, yt-music, discography, pwa,
                            asisten, celeb-social, studyabroad, hsbc, travel,
                            roadmap-enhance) — sumber
assets/js/*.min.js          hasil minify yang dimuat index.html & di-precache SW
assets/css/app.css          seluruh CSS kustom + override aksesibilitas — sumber
assets/css/app.min.css      hasil minify app.css yang dimuat index.html
assets/bgm/*.mp3            5 trek BGM (sebelumnya base64 di dalam HTML)
assets/sfx/*.mp3            2 efek suara (sebelumnya base64 di dalam HTML)
assets/fonts/*.woff2        font self-hosted (Plus Jakarta Sans, Space Grotesk,
                            JetBrains Mono, Sora, Fira Code — lisensi OFL)
assets/vendor/leaflet.*     Leaflet 1.9.4 (self-hosted)
assets/icons/*, favicon.*   ikon aplikasi & favicon
assets/icons/brand/*.webp   logo asli & parodi (gojek, myBCA, NGOjek, Chopee, dll.)
manifest.webmanifest, sw.js PWA + cache offline
tools/                      config Tailwind + skrip build aset ringan
_headers                    header keamanan/cache (Cloudflare Pages / Netlify)
```

## Jalankan lokal

```bash
python3 -m http.server 8080
# buka http://localhost:8080
```

Atau cukup buka `index.html` di browser (service worker butuh http/https, jadi
offline/PWA hanya aktif saat disajikan lewat http/https).

## Build ulang CSS Tailwind

Tailwind hanya dipakai saat build (bukan runtime):

```bash
bunx tailwindcss@3.4.17 -c tools/tailwind.config.cjs -i tools/tw-input.css -o assets/css/tailwind.css --minify
```

Setelah mengubah class di `index.html` atau `assets/js/*.js`, jalankan ulang perintah di atas.

## Build aset ringan (JS & CSS minify)

Halaman memuat `assets/js/*.min.js` dan `assets/css/app.min.css`, sedangkan file
tanpa `.min` tetap jadi sumber yang mudah dibaca. Setelah mengubah file sumber,
jalankan:

```bash
bun tools/build-light.mjs
```

Skrip ini men-minify semua `assets/js/*.js` ke `*.min.js` dan `assets/css/app.css`
ke `app.min.css` (pakai Bun.build bawaan, tanpa dependensi tambahan). Naikkan juga
`CACHE` di `sw.js` kalau isi file berubah supaya cache lama terhapus.

## Fitur baru (Des 2026)

- **Karier Politik aktif** — tab Pekerjaan → Politik tidak lagi terkunci: gabung 4 partai bawaan atau dirikan partai kustom (Rp25jt, elektabilitas min. 15%), aksi bulanan blusukan/debat/galang dana/lobi koalisi dengan kuota, Pemilu 6 jenjang (DPRD → Wali Kota → Gubernur → DPR RI → Menteri → Presiden), dan tunjangan jabatan bulanan Rp12jt–Rp150jt yang masuk otomatis tiap ganti bulan.
- **Kerja Luar Negeri (PMI / Diaspora)** — tab baru "Kerja LN" di aplikasi Diaspora: 10 lowongan (ART/caregiver, operator pabrik, konstruksi, agro, hotel/cruise, caregiver lansia, perawat S1, engineer, IT, dokter S2) dengan gaji lokal mengikuti kurs & pengali negara, pajak, biaya penempatan via myBCA, syarat usia/gelar/skill/dokumen, kontrak berjalan dengan gaji bersih cair tiap bulan ke bank lokal, lembur +20% (1x/bulan), perpanjangan kontrak, resign, dan riwayat kontrak.

## Fitur baru (Des 2026 — batch 2)

- **Dunia Kerja** (app "Dunia Kerja"): status kerja otomatis (Magang / PKWT / Outsourcing / Karyawan Tetap), atasan + mood bos, bar kinerja & burnout, rincian gaji kotor → PPh 21 + BPJS → bersih, aksi bulanan (lembur 3 hari, presentasi proyek, ngopi bareng bos, cuti tahunan), proyek freelance/remote 1x/bulan, ajukan karyawan tetap, event kantor acak (revisi mendadak, klaim kerjaan, gaji telat, mutasi, isu PHK, kontrak habis), bonus kinerja 10% jika kinerja ≥80, dan resign dengan pesangon sesuai status + pencairan BPJS JHT.
- **Drama WNI** (app "Drama WNI"): 13 episode drama khas Indonesia (pinjol ilegal, undangan nikah `.apk`, viral TikTok, mertua datang, arisan kabur, warisan tanah, teman pinjam uang, HP hilang, bos chat jam 22.00, gosip komplek, war tiket konser, ditanya "kapan nikah?", kamar kos kebanjiran) dengan pilihan bercabang yang mengubah uang/mood/health/smart + catatan riwayat; muncul acak tiap ganti bulan atau cari manual 1x/bulan.
- **Tetangga & Komplek** (app "Tetangga"): 8 warga komplek dengan level kepercayaan masing-masing (Pak RT, Bu Ani juru gosip, Pak Joko, Bu Rina, Mas Dedi, Mbak Sari, Kang Asep, Om Hendra), skor kerukunan, kegiatan warga bulanan (kerja bakti, ronda, arisan Rp250rb dengan peluang menang Rp2jt, kondangan, sumbangan warga, iuran kas RT, nongkrong gosip), sambang/ngobrol per tetangga, pinjam uang Rp500rb + bayar utang, dan event warga acak (tetangga sakit, kerja bakti mendadak, numpang parkir, hajatan, WA RT ribut, motor hilang, warung sepi).
- **PWA/service worker:** cache dinaikkan ke v12; `pwa.js` pakai `updateViaCache: 'none'` + `reg.update()`; precache SW pakai `cache: 'reload'` dengan URL absolut supaya update tidak nyangkut cache HTTP.

## Fitur baru (Des 2026 — batch 3)

- **Istirahat & Healing (alternatif terapi):** di menu/tab baru **Kehidupan RI → Istirahat**. 9 aksi 1x/bulan: Tidur Cukup (-8), Olahraga Pagi (-6, +4 HP, butuh burnout <80), Curhat/Meditasi (-5, +3 happy), Quality Time Keluarga/Teman (-8, +6 happy), Ngopi Rp50rb (-5), Bioskop Rp100rb (-8), Karaoke Rp150rb (-10), Spa Rp250rb (-15, +6 HP), Healing/Weekend Trip Rp1,5jt (-20, +6 HP). Ditambah pemulihan otomatis work-life balance (-2..-4) kalau bulan lalu tidak lembur.
- **Akses Istirahat:** selain tab **Kehidupan RI → Istirahat**, tersedia tile **Istirahat** di grid Layanan/beranda dan tombol pintas "Buka Tab Istirahat" di tab BPJS.
- **Kontras peta:** label proyek (`wni-lot-lbl-proj`) sekarang pakai pill gelap + border warna proyek, label kavling kosong lebih terang (`#a7f3d0`), dot POI pakai warna teks otomatis gelap/terang sesuai kontras, dan label POI/kavling lebih tegas di mode malam/dusk.
- **Perbaikan burnout Dunia Kerja:** `state.healthSys.burnout` jadi sumber utama; `getBurnout()/setBurnout()` sinkron ke worklife. Proyek freelance sekarang bisa diambil saat burnout 0 walau nilai lama di Dunia Kerja masih tinggi; pesan error beda antara kuota bulanan vs burnout tinggi.
- **Perbaikan pembayaran:** guard anti double-submit di `confirmVerifiedPayment()`, tombol bayar di-disable saat memproses, saldo dicek ulang setelah verifikasi dan dipotong tepat sekali; tidak ada lagi saldo kepotong tapi muncul "saldo tidak cukup".

## Fitur baru (Des 2026 — batch 4)

- **Olahraga & Boxing** (app/tile **Olahraga**): 6 latihan bulanan (Gym, Kelas Boxing, Muay Thai/Pencak Silat, Jogging, Renang, Futsal/Badminton) yang menaikkan **Penampilan (LK, maks +8/bulan)**, HP, Happy, fitness/stamina/strength, menurunkan burnout, dan menaikkan level skill (Boxing/Muay Thai/Renang). Ada **member tahunan** sekali bayar: gym Rp150rb & paket boxing Rp200rb — aktif selamanya, dan baru berhenti kalau tombolnya ditekan lagi untuk unsubscribe (sesi gratis + LK lebih besar), **Sparring Boxing** (usia 17+, lawan acak Lv.1–6, hadiah Rp500rb–5jt, cedera kalau stamina <25, nambah fame & membuka jalur Atlet Pro), **Turnamen Futsal/Badminton RT** (Rp50rb, menang dapat hadiah + trust tetangga + dukungan RT), fate card Body Goals / Petarung Klub / Juara RT / Atlet Serba Bisa, dan riwayat latihan.

## Fitur baru (Des 2026 — batch 5)

- **Coretax default login (ala myBCA):** app Pajak/Coretax sekarang langsung masuk dashboard tanpa registrasi/aktivasi akun, kata sandi, atau verifikasi robot — akun Wajib Pajak default otomatis dibuat dari NIK/nama (NPWP 16 digit), akun lama tetap dipertahankan; tombol Keluar di header kembali ke Beranda. Hook `ctLogout()` diarahkan ke `returnHome()`.
- **Digital & Kreator** (app/tile **Digital**): tab **Kreator** — pilih platform TikTok/YouTube, 8 niche konten (Komedi, Mukbang/Kuliner, Gaming, Edukasi, Review Produk, Dance, Vlog, Otomotif), 3 tingkat kualitas (Hemat Rp0 1GB, Normal Rp50rb 2GB, Premium Rp150rb 4GB), upload 1x/bulan dengan peluang viral, konten klik bait (views ×1,85 tapi cancel risk +22; cancel risk ≥80 memicu cancel & followers turun), live streaming (500 followers, 3GB, tips + burnout +8), kolab kreator (Rp150rb), tawaran endorse (produk Bagus/Biasa/Jepek), dan monetisasi iklan (min. 1.000 followers, pendapatan cair tiap ganti bulan). Tab **Kuota & HP** — paket data harian/mingguan/bulanan/unlimited, WiFi rumah Rp150rb/bln auto-debit, dan blokir/lapor spam (cancel risk −10, happy +2). Fate card: Konten Pertama, Viral Pertama, 10rb/100rb Followers, Kreator Berpenghasilan, Kena Cancel. Integrasi `state.celeb` (fame & jalur Selebritas/Kreator).

## Fitur baru (Des 2026 — batch 6)

- **Politik realistis:** jenjang 5 tingkat sesuai praktik Indonesia — Anggota DPRD Kabupaten/Kota → Anggota DPRD Provinsi → Anggota DPR RI (Pemilu, min. usia 21, pendidikan SMA/SMK) → Menteri Kabinet (diangkat Presiden, bukan Pemilu; butuh S1, usia 30+, koalisi ≥65%, integritas ≥60) → Presiden RI (Pilpres, min. usia 40, ambang batas koalisi ≥55%, kampanye Rp1M). Gaji jabatan disesuaikan: DPRD Kab/Kota Rp12jt, DPRD Provinsi Rp22jt, DPR RI Rp40jt, Menteri Rp45jt, Presiden Rp62jt per bulan (dibayar lewat hook bulanan yang sama).
- **Lowongan kerja diperluas & dirotasi:** katalog baru ±65 lowongan dengan nama perusahaan nyata (Indomaret, Alfamart, Starbucks Indonesia, KFC, JNE, J&T Express, Pos Indonesia, Astra Honda Motor, Toyota Motor Manufacturing Indonesia, Unilever Indonesia, Kalbe Farma, Bio Farma, PLN, Telkom Akses, Blue Bird, Mayora, Wings Group, Prudential, Mandiri, Telkom, Nestlé, Hutama Karya, Wika, Pertamina, Adaro, GoTo, Traveloka, Shopee, Grab, BCA, BRI, Kimia Farma, Siloam, Hermina, Labschool, Sekolah Pelita Harapan, Kompas, Tempo, Visinema, Narasi, Universitas Indonesia, ITB, BRIN, Kementerian Keuangan, Kementerian Perhubungan, RS Pondok Indah, RSUPN Cipto Mangunkusumo, UGM, IPB University, McKinsey & Company Indonesia, dll) pada jenjang **SMA/SMK, S1, S2, S3** dengan persyaratan pendidikan dicek saat melamar (`getPlayerEduFlags`, `meetsEduRequirement`) dan gaji berjenjang sesuai pendidikan (pengali UMP kota: SMA/SMK ±0,9–1,3×; S1 ±1,5–2,5×; S2 ±2,9–3,8×; S3 ±4,5–5,4×). Daftar lowongan **di-refresh otomatis tiap ganti bulan/tahun** (`getActiveJobs`, 32–37 lowongan aktif per edisi, label edisi bulan/tahun + REFRESH BULANAN); lamaran ke lowongan yang sudah tutup ditolak.

## Fitur baru (Des 2026 — batch 7)

- **KPR per kota (randomized):** katalog KPR tidak lagi statis Jakarta; `getKprCatalog()` membangkitkan 20 perumahan acak yang stabil per kota/domisili/generasi untuk 7 kota (Jakarta per wilayah, Bandung, Surabaya, Medan, Makassar, Balikpapan, Kupang) dengan toponim lokal masing-masing (mis. Bandung → Dago, Braga, Cibiru, Buahbatu, Gedebage; Surabaya → Darmo, Rungkut, MERR, Wiyung), nama perumahan random (Rusunami/Cluster/Griya/Taman + toponim + Asri/Permai/Regency), harga berjenjang sesuai kota (Ekonomis–Super Eksklusif), DP, bunga fixed & tenor. Wilayah domisili diprioritaskan di urutan atas; filter wilayah & tombol Lihat Semua memakai jumlah katalog dinamis; `applyKpr` membaca katalog kota aktif dan properti tercatat di kota domisili; kota di luar daftar memakai fallback wilayah domisili/kota.

## Fitur baru (Des 2026 — batch 8)

- **Sinkronisasi LPDP ↔ Pendidikan:** lolos wawancara LPDP S2 sekarang otomatis set `state.degree` gelar S2 resmi, membuat record `state.college` lulus S2 (level S2, universitas luar negeri, IPK, transkrip, `graduatedVia: LPDP`) sehingga menu Pendidikan menampilkan gelar S2 & opsi lanjut S3; `ensureDegreesState()` memigrasikan `state.degree` lama (S1/S2/S3) ke `state.degrees` dan selalu menyamakan `state.degree` dengan gelar tertinggi; tab LPDP di Arsip menampilkan status S1/S2/S3, mengunci tombol jika sudah lulus S2/S3 atau sedang kuliah S2, plus info gelar tersinkron. LPDP S2 menolak pendaftaran ulang jika sudah S2/S3.

## Audit & optimasi (Des 2026 — batch 9)

- **Perbaikan service worker:** navigasi ke halaman lain (mis. `privacy.html`) tidak lagi menimpa cache `./index.html`; hanya navigasi app shell (`/` atau `/index.html`) yang di-cache sebagai index. Cache dinaikkan ke `v51`; precache memakai JS/CSS `.min`, ikon brand `.webp`, dan hanya font latin (latin-ext tetap ada untuk fallback on-demand).
- **Diaspora/PR:** progres tahunan otomatis (`yearsAbroad`) sekarang jalan baik lewat `+1 Bulan` (rollover Des→Jan) maupun `+1 Tahun`; jumlah tahun PR mengikuti `prYears` negara di `DIASPORA_REG_DB` (sebelumnya selalu fallback 5 tahun karena referensi `COUNTRIES` yang tidak ada), dan status PR otomatis mengisi `diaspora.pr` + hak kerja penuh.
- **Keamanan (XSS):** teks log Beranda, Kartu Nasib, data KTP (`ttl`), dan log dari save impor sekarang di-escape (`wniEsc`); nama pemain & partai kustom sudah disanitasi sejak awal. Error JSON impor menampilkan pesan ramah, bukan pesan mentah parser.
- **Cross-hooks hidup lagi:** strip pintasan Beranda, tautan cepat Profil, dan bar Marketplace di Garasi sekarang benar-benar disuntik lewat hook `window.__wniAfterRender` dari `renderActiveApp`/`renderHome` (sebelumnya wrapper `window.render*` tidak pernah terpanggil, dan elemen ditempel di luar kontainer scroll).
- **Brand mode lebih ringan:** logo parodi dipindah dari base64 di JS ke `assets/icons/brand/*.webp`; `applyBrandMode` tidak lagi dipanggil tiap frame di mode parodi (sebelumnya ~45×/detik di Beranda, ~124 ms per sapuan di Spotify) — observer sekarang hanya menulis ulang subtree yang berubah dan men-cache hasil rewrite teks.
- **Bersih-bersih:** hapus data KPR statis yang tak terpakai, handler Instagram mati (`toggleLike`/`postIg`), sistem diaspora lama (`DIASPORA_CITIES`, `applyWorkVisa`, `sendRemittance`, `repatriateToId`, `doUmrah`, `doHajj`) dan UI-nya yang sudah di-redirect.
- **Sinkronisasi antar-fitur:** e-KTP & SIM sekarang membaca gender `Perempuan` dengan benar; label pekerjaan di e-KTP mengikuti kuliah aktif (`MAHASISWA`) atau jabatan politik; properti yang masih terikat KPR tidak bisa dijual sebelum KPR dilunasi; skor SLIK disatukan lewat `getSlikScore()`/`setSlikScore()` sehingga KPR, kartu kredit, tagihan, gugatan, visa, profil, album, dan app SLIK memakai satu angka yang sama; e-TLE bulanan mengecek SIM sesuai jenis kendaraan (SIM C untuk motor, SIM A untuk mobil).
- **Alur penuh antar-fitur:** PPh 21 & BPJS dicatat per tahun (`pphPaidByAge`/`bpjsPaidByAge`; `totalPph21`/`totalBpjs` tetap akumulatif) — Coretax menampilkan PPh 21 & BPJS terpotong tahun berjalan, PPN belanja tercatat, dan kurang bayar dihitung per tahun; PPh Final dividen dipisah ke `totalPphFinal` agar tidak mengurangi kredit PPh 21. Gaji bulanan/tahunan (`+1 Bulan`/`+1 Tahun`), THR, batas biaya hidup, Dunia Kerja, dan tampilan lowongan memakai satu rumus `calcJobGross()` (UMP × pengali jabatan × pengalaman × bonus skill: +3%/level, +6% bersertifikat); skill juga menambah peluang diterima kerja. Kontrak Kerja LN yang selesai menambah `workExp`, dan penghasilan LN neto tampil di SPT sebagai info (dipajaki di negara tujuan). Followers Digital/Kreator tersinkron dengan `state.ig.followers` (dipakai Album & cerita sekolah), dan 120 followers lama dimigrasikan menjadi followers awal TikTok.
- **Ukuran lebih ringan:** JS aplikasi 2.279 KB → 1.802 KB (sumber tetap ada; yang dimuat `.min.js`), `app.css` 30,5 KB → 24 KB, logo base64 31,7 KB → 8 file WebP total 14,9 KB, precache tanpa font latin-ext.
- **Dokumentasi:** jumlah episode Drama WNI (13) dan aksi Istirahat (9) disesuaikan dengan kode.

## Pembaruan (Des 2026 — batch 10)

- **Olahraga — member tahunan:** `sportBuyPass()` sekarang langganan sekali bayar (`gymMember`/`boxingMember`, gym Rp150rb, boxing Rp200rb). Sekali berlangganan aktif terus lintas bulan; menekan tombolnya lagi = unsubscribe (tanpa refund), setelah itu latihan gym/boxing bayar per sesi lagi. Data pass bulanan lama otomatis dimigrasikan jadi member aktif.
- **Bisnis perusahaan — pengelolaan terarah & realistis:**
  - **Satu rumus P&L** (`calcBizMonthlyPlan`) dipakai untuk proyeksi UI dan tick bulanan nyata: omzet × efek strategi harga (Hemat: volume +1,0%/bln & margin −8%; Normal; Premium: margin +8% & volume −0,4%/bln), gaji staf (Rp5,2jt/orang), gaji talenta/spesialis (kini benar-benar dibayar bulanan), payroll eksekutif (CFO/CTO/HRD/Legal, kini penuh 1× gaji/bulan dan masuk P&L perusahaan), sewa & ops (3% modal awal), marketing (% omzet), bunga utang 1,2%/bln, cadangan insiden, dan PPh Badan 22% (20% jika punya CFO).
  - **Konsisten di semua jalur:** efek manajemen (harga, marketing, payroll, bunga utang) dihitung di `tickForbesAndBiz`, jadi `+1 Bulan` dari Beranda dan tombol "Jalankan 1 Bulan" di Business OS menghasilkan angka yang sama (tidak ada lagi biaya marketing/bunga yang cuma kena kalau maju lewat Biz OS).
  - **Laporan aktual bulan lalu** (`company.lastReport`) tersimpan tiap tick & ditampilkan di tab Keu/IPO, berdampingan dengan proyeksi, margin, titik impas (BEP), dan runway kas.
  - **Arahan Manajemen** di Beranda Biz OS: maksimal 3 prioritas bulan ini yang dihitung dari kondisi nyata (kas kritis/runway, bunga utang, margin negatif, marketing terlalu berat/kosong, morale/reputasi rendah, quest belum selesai, belum ada talenta, syarat IPO terpenuhi) + tombol aksi langsung ke tab terkait.
  - **Eksekutif:** definisi `EXEC_ROLES` yang hilang dikembalikan (sebelumnya tab Ekspansi → Tim & Drama error saat punya perusahaan). Peran nyata: CFO (PPh Badan −2%, risiko & biaya insiden −35%), CTO (+0,6% pertumbuhan omzet/bln), HRD (+2 morale/bln), Legal (+22% peluang menang sidang). Saat perusahaan dijual/dilikuidasi/pailit, jajaran eksekutif otomatis dibubarkan.
  - **Tim & Strategi:** kartu kandidat/roster menampilkan gaji bulanan; ringkasan total beban gaji (staf + talenta + eksekutif) di tab Tim/HRD; tombol harga & marketing menampilkan efek/estimasi biaya per bulan; tombol "Jalankan 1 Bulan" menampilkan proyeksi laba.

## Pembaruan (Des 2026 — batch 11)

Sinkronisasi fitur baru dari situs asli (wnisims.web.id) + penggabungan dengan fitur yang sudah ada:

- **Asisten & Butler** (app/tile **Asisten**): 4 paket asisten (Junior Rp850rb s.d. VVIP Rp25jt / 6 bulan) dengan 4 otomatisasi — auto-servis armada 6 bulanan (diskon per paket), pantau STNK/pajak progresif, auto-lunasi tagihan PayLater/SPinjam, dan perawatan makam keluarga (Butler/VVIP). Siklus 6 bulanan jalan otomatis lewat hook waktu (`__wniAfterTime`) dan bisa dijalankan manual. Karena repo ini pakai 4 skema paylater (`gopaylater`, `spaylater`, `bankPaylater`, `spinjam`), pelunasan otomatis digabung ke semuanya; auto Coretax memakai `calcCoretaxTaxBreakdown().totalDue` + `ctMarkBillPaid('all')`.
- **Coretax — Bayar Semua & PKB:** `ctMarkBillPaid` dipisah sebagai satu pintu pencatatan (PPh 21 → `recordPph21`, UMKM per tahun `umkmPaidByAge`, PBB, PKB semua kendaraan) dipakai tombol satuan maupun **Bayar Semua**; tagihan PKB seluruh kendaraan ikut masuk daftar billing + total tagihan tahunan.
- **Celeb/Kreator media sosial** (Ekspansi → Seleb, digabung): platform Instagram / TikTok / YouTube dengan follower terpisah, 3 tugas konten per platform per bulan (maks. 3 posting/bulan), streak bulanan, dan pertumbuhan follower 20–40%/tahun bila konsisten. Path Atlet Pro / Pro Player E-Sports / turnamen / sponsor / PR tetap dipertahankan; posting menghitung burnout.
- **Study Abroad Hub** (tile **Study Abroad** + tombol di Arsip → LPDP & pilihan setelah SMA): S1/S2/S3, 28 negara & 84 kampus asli, dokumen (paspor, SKCK, apostille, MCU, tes bahasa, LoA), jalur Mandiri / Beasiswa S1 / **LPDP S2 & S3** dengan ujian seleksi 15 soal (skolastik, wawancara, esai, lulus ≥90), progres semester/SKS/thesis, IPK dari transkrip, dan wisuda yang menyinkronkan `state.degree`, `state.degrees`, serta `state.college`. Terhubung ke `DIASPORA_REG_DB`, `COLLEGE_MAJORS`, dan data orang tua (<15 thn).
- **HSBC Global Money** (app/tile **HSBC**): rekening multi-currency mengikuti negara Diaspora (mode preview USD untuk yang masih di RI), transfer ke kontak (`relations`/`familyMembers`), konversi wallet, kartu & freeze, analitik pengeluaran, dan mutasi tersimpan di `state.hsbc`.
- **Travel / Tiket Pesawat** (tile **Tiket Pesawat**): 1.060+ bandara, pencarian multi-tanggal + harga kalender, filter, kursi/pax, bagasi, proteksi, pembayaran (termasuk PayLater → `spaylater.used`), e-ticket + PNR (bisa dicetak, tersimpan `state.etickets`). Otomatis mengambil alih `migBookFlight` sehingga tombol pesan tiket di app Diaspora membuka aplikasi travel.
- **BYD Official Jakarta** (+ Denza di MULTI_DEALERS): situs dealer BYD resmi (`openBydOfficial` → `bydofficialjakarta.id`) lengkap dengan home/model/promo/galeri/detail, varian & harga/spec per varian (`varPrices`/`varSpecs`), simulasi DP/tenor, dan pembelian yang langsung masuk garasi. `buyMultiUnit` sekarang memakai harga varian aktif; logo SVG BYD/Denza & kartu dealer hub ditambahkan.
- **YTM Music**: modul `yt-music.js` disinkronkan ke versi terbaru — queue (tambah/hapus/urut/shuffle/clear), sleep timer (akhir lagu / 15–60 menit), kecepatan putar, seek, autoplay, dan repeat.
- **Roadmap enhancements** (`roadmap-enhance.js`): fallback gambar eksternal offline (SVG placeholder, skip YTM), **3 slot karakter** (`getActiveSaveSlot`, `renderSaveSlotsHtml`, `switchSaveSlot`) tampil di modal JSON, dan pengingat garasi tahunan via WhatsApp SIGNAL (STNK progresif + tips EV vs bensin) yang dipicu hook waktu.
- **Perbaikan & jembatan modul:** helper internal dibuka ke window (`renderAset`, `getActiveApp`, `getCurMonthKey`, `ensureImmersiveState`, `getMigCountry`, `DIASPORA_REG_DB`, `COLLEGE_MAJORS`, `ensureDegreesState`, `computeCollegeGpa`, `generateMajorTranscript`, `formatForeignCur`, `clamp`, `calcNetWorth`, `addFateCard`, `captureBranch`, `addTimelineMilestone`, `checkWniAchievements`, `calcPph21Annual`, `getThesisReq`), hook `__wniAfterTime` dipanggil di `monthUp`/`ageUp`, CSS Travel/E-Ticket/Asisten ditambahkan ke `app.css`, dan SW cache dibump ke `wnisims-v52`.

## Pembaruan (Des 2026 — batch 12)

- **Seleb & Digital disatukan:** tab **Seleb/Atlet** dipindah dari Ekspansi ke app **Seleb & Digital** (tile `Digital` di Beranda, header "Digital & Seleb") dengan tiga tab: **🎬 Kreator** (konten, niche, kualitas, live, kolab, endorse, monetisasi), **⭐ Seleb/Atlet** (jalur Atlet Pro / Pro Player E-Sports / Selebritas-Kreator, 3 platform sosmed dengan 3 posting/bulan, turnamen, sponsor, PR), dan **📶 Kuota & HP** (paket data, WiFi, keamanan digital). `setEkspansiTab('seleb')` otomatis diarahkan ke app ini; Ekspansi kini hanya Skill, Riset, dan Tim & Drama.
- **Satu ekosistem follower:** `state.digital` dan `state.celeb.platforms` saling sinkron untuk TikTok, YouTube, dan **Instagram** (`followersTikTok`, `followersYT`, `followersIG`). Posting di tab Seleb menambah follower di tab Kreator, begitu juga sebaliknya; cancel penalty, endorse, live, kolab, dan pendapatan iklan bulanan memakai angka gabungan ketiganya. Data lama otomatis dimigrasi (nilai tertinggi dipertahankan).

## Pembaruan (Des 2026 — batch 13)

- **Sinkronisasi Pekerjaan Luar Negeri:** saat `state.diaspora.active`, app **Pekerjaan** (`renderKerjaJobBoard`) otomatis menampilkan kartu **Pekerjaan Aktif Luar Negeri** (posisi, sponsor, sisa kontrak, gaji bersih + estimasi IDR/bln, saldo bank lokal, pajak negara; tombol **Ambil Lembur +20%**, **Akhiri Kontrak**, dan tautan ke tab Kerja LN) serta daftar **10 lowongan luar negeri** dari `OVERSEAS_JOBS` dengan gaji lokal/IDR, durasi kontrak, biaya penempatan, syarat dokumen, dan cek kelayakan (`migWorkCheck`) — lamar langsung dari Pekerjaan memakai `migApplyOverseasJob` yang sama dengan Diaspora. Lowongan domestik disembunyikan selama di luar negeri; status selesai kontrak menampilkan tombol **Perpanjang Kontrak**. Header app dan label pekerjaan di e-KTP ikut memakai jabatan luar negeri aktif, dan aksi lembur/resign/perpanjang/lamar langsung me-refresh app Pekerjaan.

## Pembaruan (Des 2026 — batch 14)

- **Kekayaan bersih menyatu lintas fitur:** `calcNetWorth()` dan `calcNetEstate()` sekarang ikut menghitung **kas luar negeri** lewat helper baru `getAbroadLiquidIdr()` — saldo **HSBC Global Money Wallet** (semua mata uang, dikonversi ke IDR) + **saldo bank lokal Diaspora** (`localBankBalance` × kurs negara). Sebelumnya uang yang sudah dikonversi ke wallet HSBC atau terkumpul di rekening luar negeri "hilang" dari kekayaan bersih & warisan.
- **Profil & Beranda ikut sinkron:** Profil menampilkan baris **Kas Luar Negeri (HSBC + Bank Lokal)** bila ada, baris **Pekerjaan Saat Ini** memakai jabatan/sponsor kontrak luar negeri aktif, dan debt `bankPaylater` ikut dihitung di Total Utang Aktif. Beranda (`profMeta`) menampilkan jabatan luar negeri aktif alih-alih status sekolah/kerja domestik.
- **8 prestasi baru** untuk fitur-fitur baru (total 24): Bos Berasisten, Butler VVIP, Global Banker (HSBC wallet terisi), Terbang Tinggi (e-ticket pesawat), Pekerja Global (kontrak LN aktif), Kreator Berpenghasilan (monetisasi digital), Pionir EV (kendaraan listrik di garasi), Mahasiswa Global (Study Abroad aktif/lulus).

## Pembaruan (Des 2026 — batch 15)

- **Tema antarmuka ala situs asli (`ui-theme.js`):** dua gaya tampilan — **Kaca Cair (Liquid Glass)** sebagai default (dock bawah melayang dengan lensa kaca, slider droplet, ripple saat tab ditekan, lensa geser di navigasi bawah Beranda, efek scroll compact/lift) dan **Klasik Arsip** (flat). Preferensi tersimpan di `localStorage` (`wni_ui_theme_v1`), plus pengaturan **Gerak Animasi** Halus/Lincah (`wni_glass_motion_v1`).
- **Settings modal disamakan dengan asli:** kartu **Gaya Antarmuka** (switch Klasik Arsip / Kaca Cair + Gerak Animasi) dan kartu **Slot Karakter (3 slot)** ditambahkan ke modal Settings; kartu slot dihapus dari modal JSON supaya tidak dobel. Urutan & tampilan mengikuti situs asli: Gaya Antarmuka → Slot Karakter → Preferensi Game → Perangkat & Kompatibilitas → Lapor Bug.
- **Markup & CSS:** `<nav>` Beranda diberi `id="homeBottomNav"` (target lensa kaca), CSS Liquid Glass (±27 KB) digabung ke `app.css`, `ui-theme.min.js` dimuat & di-precache, SW cache bump ke `wnisims-v58` (ditambah `ui-theme.min.js`).
- **Perbaikan kecil:** `tailwind.css` di-rebuild setelah perubahan markup settings.

## Pembaruan (Des 2026 — batch 16)

Sinkronisasi pembaruan terbaru dari situs asli (wnisims.web.id, 29 Des 2026):

- **Editorial Dossier UI + Hero 3D (`ui-craft.js`, `ui-hero3d.js` + CSS asli):** sistem tampilan arsitektural/institusional baru — hero banner 3D animatif (canvas) di bagian atas tiap app (Pendidikan, Karier, Aset, Politik, Dokumen, Pajak, SIGNAL, Medis, Kehidupan, Relasi, Diaspora, Arsip, Garasi, Profil, Marketplace, Asisten) dengan efek tilt perspektif, tanggal & emblem; kartu hero gelap mendapat **security guilloche canvas** hidup, ripple klik global, animasi masuk panel tab, dan sub-tab strip editorial.
- **iOS AirDrop / Proximity Morph Notification (`ui-airdrop.js` + CSS):** setiap toast & pusat notifikasi kini tampil sebagai kapsul AirDrop gaya iOS dengan morph, optical warp/blur sinematik, bloom, dan antrean notifikasi (`showIosAirDropNotif`, `demoIosAirDropNotif`, `playNotifCenterAirDropFx`).
- **Dealer Viktor Motorhaus (`viktor-motorhaus.js` + CSS + logo):** dealer moge premium baru di hub Dealer (kartu pertama di featured): 291 unit New/Used 1950–2027 (Superbike, Cruiser, Touring, FXR/Custom, Classic), filter merek/era/sort/pencarian, halaman detail + simulasi DP/tenor, blueprint SVG fallback, pembelian langsung masuk garasi (OTR/kredit).
- **Transisi Generasi (`gen-transition.js` + CSS asli):** overlay babak baru bergaya arsip amplop saat waris generasi (`playGenTransition`) — dipakai di `continueAsHeir` dan `continueAsChild` (waris WNI Life+) dengan animasi buka-tutup amplop, stamp "BABAK BARU", dan glitch counter.
- **CSS asli lain:** blok Editorial Craft, Diaspora Craft, AirDrop, Viktor, dan Gen Transition digabung ke `app.css` sesuai urutan aslinya; semua modul baru diminify, dimuat `index.html`, dan di-precache SW (`wnisims-v59`, termasuk `assets/img/logo_viktor_motorhaus.webp`).

## Perbaikan dibanding versi single-file awal

- **Performa:** HTML 4,17 MB → ~115 KB; JS inti tidak lagi memblokir render (`defer`); BGM & SFX jadi file `.mp3` terpisah; Tailwind, font, dan Leaflet tidak lagi memuat dari CDN; splash intro hanya tampil sekali per sesi.
- **Keamanan:** kode owner tidak lagi tersimpan plaintext di sumber (dicocokkan via hash SHA-256 di WebCrypto); input nama pemain & impor save disanitasi; `escJs` meng-escape kutip/tag; meta CSP diterapkan; tidak ada skrip pihak ketiga.
- **Aksesibilitas & UX:** viewport bisa di-zoom; semua `<img>` punya `alt`, `loading="lazy"`, `decoding="async"`, `referrerpolicy="no-referrer"`; ikon SVG dekoratif `aria-hidden`; satu `<h1>` per halaman; teks mikro (<10px) dinaikkan; fokus keyboard terlihat; dukungan `prefers-reduced-motion`; banner status kosong tidak lagi tampil; pesan error internal tidak lagi muncul mentah di UI; disclaimer + halaman Kebijakan Privasi.
- **SEO & PWA:** meta description, Open Graph, Twitter Card, canonical, JSON-LD, favicon, `manifest.webmanifest`, `robots.txt`, `sitemap.xml`, halaman 404, service worker offline.
- **Avatar ikut nama:** tombol **Acak Nama** di layar buat karakter sekarang otomatis menyesuaikan avatar — gender nama → gaya rambut (pria: pendek/belah tengah/buzz/curly; wanita: bob/panjang/pony), nama bernuansa islami → peluang hijab tinggi, marga Siregar → rambut curly & kulit lebih sawo matang, plus warna kulit, kacamata, ekspresi, pakaian, dan latar diacak senada.
- **Konten pihak ketiga:** gambar kendaraan/ilustrasi masih hotlink dari sumber aslinya (dengan `referrerpolicy="no-referrer"`); iTunes/Deezer/YouTube/OpenStreetMap dipanggil hanya saat fiturnya dipakai.

## Catatan hosting

- Header di `_headers` (CSP, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Cache-Control`) otomatis berlaku di Cloudflare Pages/Netlify. GitHub Pages mengabaikan `_headers`; CSP setara sudah dipasang lewat `<meta http-equiv="Content-Security-Policy">` di `index.html`.
- Redirect HTTP→HTTPS dan HSTS perlu diatur di level hosting/Cloudflare (mis. "Always Use HTTPS" untuk custom domain `wnisims.web.id`).
- Proyek ini parodi/simulasi untuk hiburan, bukan layanan resmi. Semua merek milik pemiliknya masing-masing.
