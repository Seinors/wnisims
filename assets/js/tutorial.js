
(function() {
  const TUTORIAL_ITEMS = [
    {
      id: 'dasar', cat: 'dasar', badge: 'PEMULA', color: '#0ea5e9',
      title: '1. Dasar Game & Statistik Karakter',
      subtitle: 'Alur waktu, 4 statistik, Mode Parodi/Realism & Save JSON',
      icon: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      where: 'Layar Awal (Buat Karakter) → Beranda Utama (HP WNI) → Tombol Lanjut Bulan / Tahun',
      req: 'Pilih Nama, Gender, Kota Asal, dan salah satu Preset Latar Belakang sebelum tombol "Mulai Perjalanan WNI" aktif.',
      steps: [
        'Sebelum mulai, pilih <strong>Mode Nama Aplikasi</strong>: <em>Versi Parodi</em> (NGOjek, Chopee, myMCB, WassUp) atau <em>Versi Realism</em> (Gojek, Shopee, myBCA, WhatsApp).',
        'Isi biodata di tab <strong>Buat Karakter</strong>, pilih preset (pengaruh modal awal &amp; latar), lalu klik <strong>Mulai Perjalanan WNI</strong>.',
        'Di dalam game, navigasi semua fitur lewat ikon aplikasi di <strong>Beranda</strong>. Gunakan tombol <strong>+1 Bulan / +1 Tahun</strong> untuk memajukan waktu.',
        'Untuk backup/pindah perangkat, klik tombol <strong>JSON</strong> di pojok kanan atas → Ekspor/Impor data save.'
      ],
      mech: [
        '<strong>4 Statistik Utama:</strong> <em>HP</em> (kesehatan), <em>MD</em> (kebahagiaan), <em>IQ</em> (kecerdasan), dan <em>Penampilan</em>. Jika HP terlalu rendah, risiko sakit &amp; kematian meningkat.',
        '<strong>Perlindungan Pemula:</strong> Karakter pengangguran atau bersaldo rendah punya proteksi biaya hidup agar tidak langsung minus/bangkrut di awal permainan.',
        '<strong>Indeks Hidup &amp; Kartu Nasib:</strong> Dirangkum otomatis di profil dan Arsip berdasarkan kesehatan, finansial, pendidikan, dan pencapaian.'
      ],
      tip: 'Kalau baru pertama main, biasakan save JSON setiap 5–10 tahun game sebelum mengambil keputusan besar (misalnya buka bisnis atau pindah ke luar negeri).'
    },
    {
      id: 'identitas', cat: 'dasar', badge: 'DOKUMEN', color: '#6366f1',
      title: '2. Pendidikan, e-KTP, SIM & Beasiswa LPDP',
      subtitle: 'Cara urus KTP/SIM, jenjang sekolah–S3 & kuliah luar negeri',
      icon: '<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
      where: 'Beranda → Ikon Dokumen (e-KTP & SIM) | Ikon Karir / Arsip → Tab LPDP',
      req: 'e-KTP: usia minimal 17 tahun. SIM: usia memenuhi syarat & biaya administrasi. Kuliah S1/S2/S3: lulus jenjang sebelumnya. LPDP: IPK/IQ bagus & status lulus S1 (untuk S2) atau S2 (untuk S3).',
      steps: [
        '<strong>Urus e-KTP:</strong> Buka aplikasi <strong>Dokumen</strong> → pilih menu <strong>e-KTP</strong> → ajukan penerbitan saat sudah berusia 17 tahun.',
        '<strong>Urus SIM:</strong> Di aplikasi <strong>Dokumen</strong> → pilih kategori <strong>SIM</strong> (motor/mobil) → bayar biaya &amp; selesaikan ujian untuk mendapat nomor SIM aktif.',
        '<strong>Lanjut Sekolah &amp; Kuliah:</strong> Ikuti jenjang SD → SMP → SMA/SMK → Kuliah S1 (kerjakan <em>Skripsi</em>), S2 (<em>Tesis</em>), atau S3 (<em>Disertasi</em>).',
        '<strong>Daftar Beasiswa LPDP:</strong> Buka <strong>Arsip</strong> → tab <strong>LPDP</strong> (atau menu pendidikan) → pilih kampus tujuan luar negeri dan penuhi syarat akademik.'
      ],
      mech: [
        'Ijazah tinggi (S1/S2/S3) langsung membuka lowongan kerja bergaji lebih besar serta mempermudah syarat <em>pendidikan &amp; keterampilan</em> saat mengajukan visa luar negeri.',
        'Tanpa e-KTP &amp; SIM resmi, beberapa urusan administratif, berkendara, atau pembelian aset bisa terhambat.'
      ],
      tip: 'Fokus naikkan IQ saat masa sekolah/kuliah—IQ tinggi mempercepat kelulusan dan memperbesar peluang lolos beasiswa LPDP.'
    },
    {
      id: 'karier', cat: 'dasar', badge: 'KERJA', color: '#10b981',
      title: '3. Karier, Side Hustle & Ekspansi Karier',
      subtitle: 'Melamar kerja, promosi, kuota 3/3 sampingan & jalur ekspansi',
      icon: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>',
      where: 'Beranda → Ikon Kerja (Lamaran & Side Hustle) | Ikon Karir / Ekspansi (Skill, Riset, Seleb/Atlet, Tim & Drama)',
      req: 'Pekerjaan tetap: usia kerja & ijazah/skill sesuai posisi yang dilamar. Ekspansi Karier: level skill/modal sesuai jalur yang dipilih.',
      steps: [
        '<strong>Melamar Kerja:</strong> Buka aplikasi <strong>Kerja</strong> → lihat daftar lowongan yang cocok dengan ijazahmu → klik <strong>Lamar</strong> → ikuti proses penerimaan.',
        '<strong>Naik Gaji / Promosi:</strong> Jaga statistik HP &amp; MD, tingkatkan performa kerja, dan naikkan level skill di menu <strong>Ekspansi</strong>.',
        '<strong>Ambil Side Hustle:</strong> Di menu <strong>Kerja</strong>, jalankan pekerjaan sampingan untuk uang tambahan cepat.',
        '<strong>Ekspansi Karier:</strong> Buka ikon <strong>Ekspansi</strong> untuk memilih tab <em>Skill</em>, <em>Riset</em>, <em>Seleb/Atlet</em>, atau <em>Tim &amp; Drama</em>. (Fitur <em>Diaspora</em> sudah dipindah ke tab mandiri.)'
      ],
      mech: [
        '<strong>Kuota Side Hustle:</strong> Maksimal <strong>3 kali per bulan (3/3)</strong> dan otomatis terisi ulang setiap pergantian bulan.',
        '<strong>Gaji &amp; Pajak Otomatis:</strong> Setiap gaji bulanan cair, PPh 21 dipotong otomatis sesuai ketentuan, saldo masuk ke <em>myBCA/myMCB</em>, dan notifikasi masuk ke WhatsApp.',
        'Jalur <em>Seleb/Atlet</em> serta <em>Riset</em> memberi bonus reputasi dan membuka peluang penghasilan di luar gaji kantoran.'
      ],
      tip: 'Di awal karier, habiskan kuota Side Hustle 3/3 tiap bulan supaya dana darurat cepat terkumpul sebelum ambil KPR atau kendaraan.'
    },
    {
      id: 'keuangan', cat: 'uang', badge: 'BANK & IDX', color: '#0284c7',
      title: '4. myBCA / myMCB, Deposito, Pinjaman & Saham',
      subtitle: 'Cara setor deposito, hitung tenor pinjaman, IDX & e-Wallet',
      icon: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
      where: 'Beranda → myBCA/myMCB (Saldo, Deposito, Pinjaman) | Stonkbeat/Stockbit (Saham/RDPU) | NGOpay/ChopeePay',
      req: 'Setor Deposito: saldo rekening cukup untuk nominal preset (+Rp1jt / +Rp10jt). Pinjaman BCA: lolos kelayakan batas pinjaman. Saham/RDPU: saldo investasi tersedia.',
      steps: [
        '<strong>Setor Deposito:</strong> Buka <strong>myBCA/myMCB</strong> → pilih tab/menu <strong>Deposito</strong> → tekan tombol nominal (+Rp1jt, +Rp10jt, dst.) → konfirmasi penempatan dana.',
        '<strong>Ambil Pinjaman BCA:</strong> Di <strong>myBCA/myMCB</strong> → menu <strong>Pinjaman</strong> → cek nominal, <strong>tenor (bulan)</strong>, dan estimasi autodebit bulanan → klik ajukan bila mampu mencicil.',
        '<strong>Main Saham / RDPU:</strong> Buka aplikasi <strong>Stonkbeat/Stockbit (IDX)</strong> → pilih emiten/reksa dana → tekan Beli atau Jual sesuai tren.',
        '<strong>Top Up e-Wallet:</strong> Pindahkan dana ke <em>NGOpay/ChopeePay</em> untuk pembayaran instan dan QRIS.'
      ],
      mech: [
        '<strong>Bunga Deposito:</strong> Memberikan bunga <strong>4,25% p.a.</strong> dikurangi <strong>PPh Final 20%</strong>. Bunga cair otomatis ke rekening dan tercatat di notifikasi WA <em>myBCA Notifikasi</em>.',
        '<strong>Cicilan Pinjaman:</strong> Autodebit memotong saldo setiap bulan dengan <em>sisa tenor</em> yang berkurang transparan sampai lunas (tidak pernah nyangkut tanpa akhir).',
        'Semua mutasi penting (gaji, bunga deposito, cicilan, dividen) langsung terintegrasi ke histori keuangan.'
      ],
      tip: 'Deposito lebih aman untuk dana darurat dibanding saham. Hindari menekan Pinjaman kalau belum punya penghasilan tetap bulanan.'
    },
    {
      id: 'bisnis', cat: 'uang', badge: 'KORPORASI', color: '#f59e0b',
      title: '5. Perusahaan, Valuasi Live & Pencairan Resmi',
      subtitle: 'Cara dirikan usaha, rekrut staf & cairkan uang ke rekening pribadi',
      icon: '<path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 9h1M14 9h1M9 13h1M14 13h1"/>',
      where: 'Beranda → Menu Usaha / Perusahaan (Dashboard Bisnis, Staf & Pencairan Dana)',
      req: 'Modal awal pendirian perusahaan dari saldo rekening pribadi & kelayakan karakter. Pencairan dana membutuhkan kas perusahaan positif.',
      steps: [
        '<strong>Dirikan / Kelola Usaha:</strong> Buka menu <strong>Perusahaan</strong> → pilih sektor bisnis &amp; setor modal awal.',
        '<strong>Rekrut Staf:</strong> Masuk ke menu <strong>Rekrutmen</strong> → tekan tombol <strong>Hire</strong> untuk menambah staf baru sesuai kebutuhan dan budget gaji.',
        '<strong>Pantau Valuasi:</strong> Lihat pergerakan angka valuasi perusahaan secara real-time tiap 2 detik di dashboard usaha.',
        '<strong>Cairkan ke Rekening Pribadi (Alur Resmi):</strong> Pilih salah satu mekanisme resmi: <strong>Dividen RUPS</strong> atau <strong>Gaji Direktur</strong> → konfirmasi pajak → dana bersih masuk ke <em>myBCA/myMCB</em>.'
      ],
      mech: [
        '<strong>Pertumbuhan Realistis:</strong> Laju pertumbuhan kas/bisnis berjalan perlahan setiap bulan di kisaran <strong>-2,5% s.d. +2,2%/bln</strong> (tidak lagi spam instan jadi triliuner).',
        '<strong>Ticker 2 Detik:</strong> Valuasi perusahaan tetap berfluktuasi hidup setiap <strong>2 detik</strong> sehingga kamu bisa membaca momentum pasar.',
        '<strong>Pajak Pencairan Resmi:</strong> <em>Dividen RUPS</em> dikenakan <strong>PPh Final 10%</strong>, sedangkan <em>Gaji Direktur</em> dikenakan <strong>PPh 21 sebesar 5%</strong>. Bukti otomatis masuk WA <em>myBCA</em> &amp; <em>Coretax DJP</em>.'
      ],
      tip: 'Jangan spam tombol +1 bulan tanpa melihat arus kas—biarkan staf bekerja dan cairkan dividen secara berkala setelah kas perusahaan sehat.'
    },
    {
      id: 'properti', cat: 'uang', badge: 'KPR & ASET', color: '#14b8a6',
      title: '6. Properti, Aset & KPR WNISims+',
      subtitle: 'Cara beli rumah/KPR, pantau sisa tenor, sewakan & jual aset',
      icon: '<path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/>',
      where: 'Beranda → Ikon WNISims+ (KPR & Listing Properti) | Ikon Aset (Kelola Sewa & Jual)',
      req: 'Pembelian tunai: saldo cukup. KPR: saldo cukup untuk uang muka (DP) & kemampuan bayar cicilan bulanan.',
      steps: [
        '<strong>Ambil Rumah / KPR:</strong> Buka <strong>WNISims+</strong> → pilih properti → pilih bayar <em>Tunai</em> atau ajukan <strong>KPR</strong> → cek sisa tenor dan nominal cicilan bulanan.',
        '<strong>Sewakan Properti:</strong> Buka aplikasi <strong>Aset</strong> → pilih properti milikmu → klik tombol <strong>Sewakan</strong> (atau <strong>Stop Sewa</strong> bila ingin dihentikan).',
        '<strong>Jual Properti:</strong> Di menu <strong>Aset</strong> → pilih properti → klik <strong>Jual</strong> untuk mencairkan nilai aset ke rekening pribadi.'
      ],
      mech: [
        '<strong>Sisa Tenor Transparan:</strong> Menu KPR di WNISims+ menampilkan sisa bulan cicilan yang terus berkurang otomatis setiap autodebit.',
        '<strong>Notifikasi Otomatis:</strong> Setiap pembayaran KPR dikirim lewat kontak WhatsApp <strong>KPR WNISims+</strong>.',
        '<strong>Integrasi Trofi:</strong> Memiliki minimal 1 properti/KPR aktif otomatis membuka trofi <em>Punya Rumah</em> di menu Arsip.'
      ],
      tip: 'Menyewakan properti kedua adalah cara efektif menghasilkan passive income untuk membantu menutup cicilan KPR properti utama.'
    },
    {
      id: 'kendaraan', cat: 'kendaraan', badge: '26 DEALER', color: '#dc2626',
      title: '7. Garasi, 26 Dealer Resmi & Servis 6 Komponen',
      subtitle: 'Cara beli mobil/motor di web dealer, rawat 6 part & baca STNK/BPKB',
      icon: '<path d="M5 17h14M6 12l2-5h8l2 5"/><rect x="3" y="12" width="18" height="5" rx="2"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="16.5" cy="17.5" r="1.5"/>',
      where: 'Beranda → Ikon Garasi (Dealer Resmi, Daftar Kendaraan, Servis, Tombol STNK & BPKB)',
      req: 'Saldo rekening cukup untuk harga OTR kendaraan. Untuk mengemudi legal, pastikan punya SIM yang sesuai di aplikasi Dokumen.',
      steps: [
        '<strong>Beli Kendaraan:</strong> Buka <strong>Garasi</strong> → pilih salah satu dari <strong>26 website dealer resmi</strong> (dengan foto asli) → pilih unit &amp; bayar.',
        '<strong>Cek Kondisi &amp; Servis:</strong> Di kartu kendaraan Garasi, pantau 6 komponen kondisi. Kalau turun atau muncul chat dari <em>CS Bengkel Resmi</em> di WhatsApp, lakukan servis berkala.',
        '<strong>Lihat Dokumen Resmi:</strong> Langsung klik tombol cepat <strong>STNK</strong> atau <strong>BPKB</strong> pada kartu kendaraan di Garasi (terhubung ke SIGNAL).',
        '<strong>Jual Kendaraan:</strong> Tekan jual di Garasi → sistem otomatis menyinkronkan status <strong>Blokir STNK / Lapor Jual</strong> ke SIGNAL dan mengirim notifikasi WA.'
      ],
      mech: [
        '<strong>Keausan Realistis 6 Bagian:</strong> Kendaraan yang <em>jarang dipakai</em> aus <strong>7–18%/tahun</strong>; yang <em>sering dipakai</em> aus <strong>30–80%/tahun</strong>.',
        '<strong>Auto-Reminder Bengkel:</strong> Sekitar <strong>6 bulan</strong> setelah pembelian, CS bengkel resmi merek terkait otomatis mengirim pesan servis ke WhatsApp.',
        'Setiap kendaraan baru otomatis memperoleh plat nomor, nomor rangka, tahun beli, dan jadwal pajak 5 tahunan.'
      ],
      tip: 'Selalu ingat melakukan servis saat CS bengkel menghubungi lewat WA agar performa kendaraan terjaga dan harga jual tidak anjlok.'
    },
    {
      id: 'signal', cat: 'kendaraan', badge: 'SAMSAT RI', color: '#0b4da2',
      title: '8. SIGNAL (Samsat Digital Nasional v3.0.22)',
      subtitle: 'Cara bayar pajak tahunan & 5 tahunan, cetak STNK/e-BPKB & Lapor Jual',
      icon: '<path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z"/><path d="M9 12l2 2 4-4"/>',
      where: 'Beranda → Ikon SIGNAL (Tab: Beranda | Transaksi | Kendaraan | Profil) atau pintasan dari Garasi / Coretax DJP',
      req: 'Memiliki minimal 1 kendaraan terdaftar di Garasi dan saldo myBCA/myMCB cukup untuk total tagihan pajak.',
      steps: [
        '<strong>Cek Pajak:</strong> Buka <strong>SIGNAL</strong> → pilih menu <strong>Cek Pajak</strong> atau <strong>Cek Ranmor</strong> → lihat status jatuh tempo kendaraanmu.',
        '<strong>Bayar Pajak Tahunan / 5 Tahunan:</strong> Masuk ke <strong>Bayar Pajak</strong> atau tab <strong>Kendaraan</strong> → pilih kendaraan → tekan tombol <strong>Bayar</strong> → tagihan lunas terintegrasi ke saldo &amp; riwayat Coretax.',
        '<strong>Buka Dokumen Digital:</strong> Di Beranda SIGNAL → bagian <strong>E-Dokumen</strong>, buka <em>STNK Resmi + SKKP/Notice Pajak</em>, <em>e-BPKB Resmi</em>, atau <em>E-KD Jasa Raharja</em>.',
        '<strong>Lapor Jual / Blokir STNK:</strong> Jika kendaraan sudah dijual, buka menu <strong>Lapor Jual</strong> di SIGNAL agar kendaraan terblokir resmi dari kepemilikanmu.'
      ],
      mech: [
        '<strong>Rincian Pajak Asli:</strong> Menghitung <em>PKB Pokok</em>, <em>Opsen PKB</em> (UU HKPD), <em>SWDKLLJ</em>, serta tambahan <strong>PNBP STNK &amp; TNKB</strong> (PP No. 76/2020) saat jatuh tempo <strong>5 Tahunan</strong>.',
        '<strong>Satu Pintu (Anti Duplikat):</strong> Semua urusan pajak kendaraan sudah <em>dipindahkan dari Coretax DJP</em> ke SIGNAL, namun histori pembayarannya tetap tercatat di log terpadu <code>Coretax</code>.',
        'Tersedia info promo <strong>Pemutihan Bebas Denda 2026</strong> dan pengingat jatuh tempo otomatis melalui kontak WA <em>SIGNAL Samsat Digital</em>.'
      ],
      tip: 'Kalau habis jual motor atau mobil, pastikan status Blokir STNK aktif supaya tidak ikut kena beban pajak progresif.'
    },
    {
      id: 'pajak', cat: 'kendaraan', badge: 'DJP RI', color: '#0f172a',
      title: '9. Coretax DJP & Perpajakan Terpadu',
      subtitle: 'Lapor SPT, pantau riwayat bayar NTPN & redirect PKB ke SIGNAL',
      icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
      where: 'Beranda → Ikon Coretax DJP (Pajak)',
      req: 'Berlaku untuk wajib pajak dengan penghasilan, deposito, dividen usaha, atau transaksi resmi lainnya.',
      steps: [
        'Buka aplikasi <strong>Coretax DJP</strong> dari Beranda.',
        'Pantau seluruh riwayat potongan pajak (PPh 21 gaji, PPh Final Deposito 20%, PPh Final Dividen 10%, serta log pembayaran PKB dari SIGNAL).',
        'Selesaikan kewajiban pelaporan/pembayaran pajak bila ada tagihan aktif hingga terbit bukti <strong>NTPN</strong>.',
        'Untuk pajak kendaraan bermotor, klik kartu pengalihan di Coretax agar langsung diarahkan ke aplikasi <strong>SIGNAL</strong>.'
      ],
      mech: [
        'Semua pembayaran pajak resmi otomatis mengirim bukti nomor <strong>NTPN</strong> ke WhatsApp melalui kontak <em>Coretax DJP</em>.',
        'Riwayat pajak yang bersih membantu menjaga skor kepatuhan saat mengajukan <strong>visa luar negeri</strong> maupun <strong>Permanent Residency (PR)</strong>.'
      ],
      tip: 'Jangan bingung kalau daftar PKB tidak ada lagi di Coretax—semuanya sudah dipusatkan di aplikasi SIGNAL.'
    },
    {
      id: 'whatsapp', cat: 'sosial', badge: 'iOS 26 UI', color: '#22c55e',
      title: '10. WhatsApp / WassUp, AI Asisten & 5 Kontak Resmi',
      subtitle: 'Cara pakai AI Servis, baca pesan bengkel & tombol aksi langsung',
      icon: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
      where: 'Beranda → Ikon WhatsApp / WassUp (Tampilan penuh Dark Liquid Glass, 5 tab + sub-halaman)',
      req: 'Tersedia sejak awal permainan. Notifikasi resmi muncul otomatis begitu fitur terkait berjalan.',
      steps: [
        'Buka <strong>WhatsApp / WassUp</strong> → cek daftar chat terbaru untuk notifikasi dari 5 kontak resmi dan 26 CS bengkel.',
        'Masuk ke ruang chat <strong>AI Asisten Servis &amp; WNI</strong> untuk menanyakan panduan seputar fitur, pajak, atau perawatan kendaraan.',
        'Jika sebuah pesan resmi memiliki tombol tautan aplikasi, klik langsung tombol tersebut untuk melompat ke aplikasi tujuan (SIGNAL, myBCA, dll.).'
      ],
      mech: [
        '<strong>5 Kontak Resmi Otomatis:</strong> <em>myBCA Notifikasi</em> (gaji, deposito, pinjaman, dividen), <em>Coretax DJP</em> (NTPN), <em>KPR WNISims+</em> (cicilan KPR), <em>SIGNAL Samsat Digital</em> (pengingat PKB tahunan/5 tahunan &amp; blokir), dan <em>KJRI &amp; Imigrasi RI</em> (status diaspora/PR).',
        '<strong>26 CS Bengkel Resmi:</strong> Mengirim pesan pengingat servis otomatis ~6 bulan setelah kendaraan dibeli di Garasi.'
      ],
      tip: 'Anggap WhatsApp sebagai pusat log penting—setiap uang masuk, pajak lunas, hingga servis kendaraan selalu tercatat di sini.'
    },
    {
      id: 'relasi', cat: 'sosial', badge: 'RELASI V2', color: '#ec4899',
      title: '11. Relasi v2, Pernikahan Adat & Anak',
      subtitle: 'Cara kenalan, pacaran, nikah adat + prenup & punya anak',
      icon: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/>',
      where: 'Beranda → Ikon Relasi (3 Tab: Pasangan | Keluarga | Teman)',
      req: 'Nikah: sudah memiliki pasangan & cukup umur/biaya acara. Anak: hanya tersedia bagi karakter yang berstatus sudah menikah resmi.',
      steps: [
        '<strong>Cari Kenalan / Pasangan:</strong> Buka <strong>Relasi</strong> → tab <strong>Teman</strong> atau <strong>Pasangan</strong> → lakukan interaksi sosial.',
        '<strong>Menikah (Adat &amp; Prenup):</strong> Saat hubungan siap, ajukan lamaran/pernikahan. Kamu bisa memilih <strong>Nikah Adat</strong> dan mengaktifkan <strong>Perjanjian Pranikah (Prenup)</strong> untuk proteksi harta.',
        '<strong>Mengurus Anak:</strong> Setelah menikah, akses status dan interaksi anak langsung di dalam tab <strong>Keluarga</strong> (sudah digabung, tidak terpisah lagi).'
      ],
      mech: [
        '<strong>Batas 2 Interaksi/Bulan:</strong> Setiap orang maksimal bisa diajak berinteraksi <strong>2 kali per bulan</strong>. Bila kuota habis, akan muncul pengingat untuk keluar bertemu orang baru.',
        '<strong>Proteksi Prenup:</strong> Jika terjadi perceraian dengan <em>prenup</em> aktif, pembagian harta mengikuti perjanjian yang disepakati.',
        'Punya minimal 1 anak langsung membuka trofi <em>Pahlawan Keluarga</em> di Arsip.'
      ],
      tip: 'Selalu pertimbangkan opsi Prenup sebelum menikah kalau karaktermu sudah punya properti besar atau perusahaan bernilai tinggi.'
    },
    {
      id: 'diaspora', cat: 'global', badge: '28 NEGARA', color: '#1d4ed8',
      title: '12. Diaspora & Migrasi Internasional',
      subtitle: 'Alur lengkap: Birokrasi RI → Visa → PR → Naturalisasi UU 12/2006',
      icon: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
      where: 'Beranda → Ikon Mandiri DIASPORA & MIGRASI INTERNASIONAL (7 Tab: Dasbor | Negara | Visa | RI & Dok | PR/WN | Hidup LN | Terbang)',
      req: 'Syarat berbeda di tiap negara & jalur (pendidikan, pengalaman kerja, bahasa, dana resmi, catatan kriminal). Data yang belum terverifikasi dari portal resmi pemerintah ditandai jujur.',
      steps: [
        '<strong>Langkah 1 — Pilih Negara &amp; Jalur:</strong> Buka tab <strong>Negara</strong> → bandingkan 28 negara &amp; 10 jalur migrasi (Kerja, Pendidikan, Pasangan, Keluarga, Skill, Bisnis/Investasi, Riset, Pensiun, Kemanusiaan, Mandiri).',
        '<strong>Langkah 2 — Urus Birokrasi RI:</strong> Buka tab <strong>RI &amp; Dok</strong> → ajukan <em>Paspor</em> (Ditjen Imigrasi), <em>SKPLN</em> (Disdukcapil), dan setelah tiba lakukan <em>Lapor Diri Peduli WNI</em> (KBRI/KJRI).',
        '<strong>Langkah 3 — Ajukan Visa:</strong> Buka tab <strong>Visa</strong> → cek kelayakan karakter → siapkan dokumen → isi formulir → bayar biaya resmi → tunggu keputusan.',
        '<strong>Langkah 4 — Jalani Hidup LN:</strong> Setelah disetujui, buka tab <strong>Hidup LN</strong> untuk kerja dalam mata uang lokal, sewa hunian, bayar pajak negara tujuan, dan kirim <strong>remitansi</strong> ke myBCA.',
        '<strong>Langkah 5 — Ajukan PR / Naturalisasi:</strong> Di tab <strong>PR/WN</strong>, cek syarat masa tinggal &amp; kelayakan PR. Setelah PR memenuhi masa tunggu &amp; tes bahasa/kewarganegaraan, baru bisa mengajukan Naturalisasi.'
      ],
      mech: [
        '<strong>Status Pengajuan Visa:</strong> <em>Approved</em>, <em>Pending</em>, <em>Rejected</em> (disertai alasan &amp; opsi lanjutan), <em>Request for Additional Documents</em>, atau <em>Withdrawn</em>.',
        '<strong>Beda Lapor Diri, Visa, PR &amp; Kewarganegaraan:</strong> Lapor diri ke KBRI/KJRI <em>bukan pengganti visa</em>. Memegang visa atau PR <em>tidak otomatis mengubah kewarganegaraan</em>.',
        '<strong>UU No. 12 Tahun 2006:</strong> Indonesia menganut asas kewarganegaraan tunggal (dwi-kewarganegaraan terbatas hanya untuk anak kategori tertentu s.d. 18 thn + 3 thn).',
        'Gunakan tab <strong>Terbang</strong> untuk perjalanan internasional, pulang sementara, atau kepulangan permanen ke Indonesia.'
      ],
      tip: 'Cek syarat PR tiap negara di tab Negara sebelum pindah—misalnya Jerman (EU Blue Card), Belanda (IND), Singapura (MOM), atau AS (USCIS) punya aturan masa tinggal & biaya yang sangat berbeda.'
    },
    {
      id: 'hidup', cat: 'sosial', badge: 'LIFESTYLE', color: '#a855f7',
      title: '13. Kesehatan, Hiburan, Belanja & Haji/Umrah',
      subtitle: 'Jaga HP/MD, aplikasi lifestyle & daftar Haji/Umrah sesuai domisili',
      icon: '<path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"/>',
      where: 'Beranda → Medis | Postify/Spotify | Notflex/Netflix | Chopee/Shopee | Kehidupan (Haji & Umrah)',
      req: 'Saldo cukup sesuai tarif layanan/belanja/paket ibadah.',
      steps: [
        '<strong>Rawat Kesehatan:</strong> Saat HP turun, segera buka aplikasi <strong>Medis</strong> untuk berobat atau pemeriksaan.',
        '<strong>Pulihkan Kebahagiaan:</strong> Gunakan <strong>Postify/Spotify</strong>, <strong>Notflex/Netflix</strong>, atau belanja di <strong>Chopee/Shopee</strong> untuk menaikkan MD secara terukur.',
        '<strong>Daftar Haji &amp; Umrah:</strong> Buka menu <strong>Kehidupan</strong> / bagian Haji &amp; Umrah (juga muncul di Diaspora bila tinggal di luar negeri) → pilih paket sesuai domisili aktif.'
      ],
      mech: [
        'Paket dan regulasi <strong>Haji &amp; Umrah</strong> otomatis menyesuaikan negara tempat tinggalmu (domisili Indonesia vs Diaspora luar negeri).',
        'Menjaga keseimbangan pengeluaran hiburan mencegah defisit bulanan sambil mempertahankan produktivitas kerja.'
      ],
      tip: 'Kalau baru merintis karier, pilih hiburan hemat dulu untuk menjaga MD tanpa menggerus tabungan pokok.'
    },
    {
      id: 'arsip', cat: 'global', badge: 'LEGACY', color: '#d97706',
      title: '14. Arsip, Trofi, Legacy Mode & Rute Main Cepat',
      subtitle: 'Cara buka trofi WNI Global/PR, Percabangan Tersimpan & Generasi 2+',
      icon: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/>',
      where: 'Beranda → Ikon Arsip (Tab: Cabang | Kartu | LPDP & Daftar Trofi WNI)',
      req: 'Trofi terbuka otomatis sesuai syarat hidup (auto-backfill aktif saat Arsip dibuka). Generasi 2+ (Legacy Mode) aktif setelah meneruskan ke anak.',
      steps: [
        'Buka aplikasi <strong>Arsip</strong> secara berkala untuk memantau daftar <strong>Trofi &amp; Prestasi WNI</strong> (termasuk <em>Pahlawan Keluarga</em>, <em>Punya Rumah</em>, <em>WNI Global</em>, dan <em>Permanent Resident</em> +Rp15jt).',
        'Gunakan fitur <strong>Percabangan Tersimpan (Snapshot Hidup)</strong> untuk menyimpan titik hidup penting sehingga kamu bisa mencoba jalan hidup lain tanpa menghapus cabang sebelumnya.',
        'Saat siap meneruskan dinasti keluarga, lanjutkan lewat <strong>Legacy Mode (Generasi 2+)</strong>.'
      ],
      mech: [
        '<strong>Rute Sukses Pemula (Disarankan):</strong> (1) Lulus sekolah/kuliah &amp; urus e-KTP/SIM → (2) Lamar kerja tetap &amp; habiskan Side Hustle 3/3 → (3) Simpan dana di Deposito 4,25% → (4) Beli kendaraan &amp; bayar pajak di SIGNAL → (5) Ambil KPR WNISims+ &amp; sewakan → (6) Bangun perusahaan (cairkan Dividen RUPS) atau kejar Diaspora &amp; PR!'
      ],
      tip: 'Kalau dulu sudah pernah pindah luar negeri atau jadi PR, cukup buka tab Arsip—sistem akan otomatis mengecek & membuka trofi yang memenuhi syarat.'
    }
  ];

  let activeTutorialCat = 'semua';

  function renderTutorialCards(forceOpenId) {
    const container = document.getElementById('tutorialCardsContainer');
    const emptyEl = document.getElementById('tutorialEmptyState');
    const countEl = document.getElementById('tutorialCountLabel');
    const searchEl = document.getElementById('tutorialSearchInput');
    if (!container) return;

    const q = (searchEl && searchEl.value ? searchEl.value : '').trim().toLowerCase();
    const filtered = TUTORIAL_ITEMS.filter(item => {
      const catOk = activeTutorialCat === 'semua' || item.cat === activeTutorialCat;
      if (!catOk) return false;
      if (!q) return true;
      const blob = [
        item.title, item.subtitle, item.badge,
        item.where, item.req,
        item.steps.join(' '), item.mech.join(' '), item.tip
      ].join(' ').toLowerCase();
      return blob.includes(q);
    });

    if (countEl) countEl.textContent = 'Menampilkan ' + filtered.length + ' dari ' + TUTORIAL_ITEMS.length + ' modul';
    if (emptyEl) emptyEl.classList.toggle('hidden', filtered.length > 0);

    container.innerHTML = filtered.map((item, idx) => {
      const isOpen = forceOpenId ? item.id === forceOpenId : ((idx === 0 && !q && activeTutorialCat === 'semua') || !!q);
      return `
        <article class="tut-card ${isOpen ? 'open' : ''} rounded-2xl border-2 border-[#0b1220] bg-white shadow-[0_3px_0_#0b1220] overflow-hidden transition-all" data-tut-id="${item.id}">
          <button type="button" onclick="toggleTutorialCard('${item.id}')" class="w-full p-3 flex items-center gap-2.5 text-left cursor-pointer hover:bg-slate-50 transition-colors">
            <div class="w-9 h-9 rounded-xl shrink-0 flex items-center justify-center text-white" style="background:${item.color}">
              <svg aria-hidden="true" focusable="false" class="wni-ico wni-ico-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${item.icon}</svg>
            </div>
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="font-display font-extrabold text-[12.5px] leading-snug text-slate-900">${item.title}</span>
                <span class="font-mono-id text-[8.5px] font-black px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">${item.badge}</span>
              </div>
              <div class="text-[10.5px] text-slate-500 truncate mt-0.5">${item.subtitle}</div>
            </div>
            <svg aria-hidden="true" focusable="false" class="tut-chevron w-4 h-4 shrink-0 text-slate-500 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg>
          </button>
          <div class="tut-card-body px-3.5 pb-3.5 pt-2 border-t border-slate-100 space-y-2.5 text-[11px] leading-relaxed text-slate-700">
            <div class="rounded-xl bg-slate-900 text-white p-2.5 space-y-1">
              <div class="font-mono-id text-[8.5px] font-black uppercase tracking-wider text-amber-300">Ke Mana / Lokasi Menu</div>
              <div class="text-[10.5px] text-slate-100 leading-snug">${item.where}</div>
            </div>

            <div class="rounded-xl bg-sky-50 border border-sky-200 p-2.5 space-y-0.5">
              <div class="font-mono-id text-[8.5px] font-black uppercase tracking-wider text-sky-800">Syarat &amp; Persiapan</div>
              <div class="text-[10.5px] text-sky-950 leading-snug">${item.req}</div>
            </div>

            <div class="space-y-1">
              <div class="font-mono-id text-[9px] font-black uppercase tracking-wider text-emerald-800">Langkah Mengurus (Urutan Aksi)</div>
              <ol class="space-y-1 list-decimal pl-4 text-[10.8px] text-slate-800">
                ${item.steps.map(s => `<li>${s}</li>`).join('')}
              </ol>
            </div>

            <div class="rounded-xl bg-slate-50 border border-slate-200 p-2.5 space-y-1">
              <div class="font-mono-id text-[8.5px] font-black uppercase tracking-wider text-slate-700">Mekanisme &amp; Aturan Sistem</div>
              <ul class="space-y-1 list-disc pl-4 text-[10.5px] text-slate-700">
                ${item.mech.map(m => `<li>${m}</li>`).join('')}
              </ul>
            </div>

            <div class="rounded-xl px-3 py-2 bg-amber-50 border border-amber-200 text-[10.5px] text-amber-950 leading-snug">
              <span class="font-mono-id font-black uppercase text-[9px] text-amber-700 mr-1">TIPS:</span>${item.tip}
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  window.setPreGameTab = function(tab) {
    const isTut = tab === 'tutorial';
    const createPanel = document.getElementById('preGameCreatePanel');
    const tutPanel = document.getElementById('preGameTutorialPanel');
    const btnCreate = document.getElementById('preTabCreateBtn');
    const btnTut = document.getElementById('preTabTutorialBtn');

    if (createPanel) createPanel.classList.toggle('hidden', isTut);
    if (tutPanel) tutPanel.classList.toggle('hidden', !isTut);

    if (btnCreate) {
      btnCreate.setAttribute('aria-selected', String(!isTut));
      btnCreate.className = !isTut
        ? 'rounded-xl py-2.5 px-3 font-display font-extrabold text-xs inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer bg-[#0b1220] text-white shadow-sm'
        : 'rounded-xl py-2.5 px-3 font-display font-extrabold text-xs inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer bg-white/80 text-slate-800 hover:bg-white';
    }
    if (btnTut) {
      btnTut.setAttribute('aria-selected', String(isTut));
      btnTut.className = isTut
        ? 'rounded-xl py-2.5 px-3 font-display font-extrabold text-xs inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer bg-[#0b1220] text-white shadow-sm'
        : 'rounded-xl py-2.5 px-3 font-display font-extrabold text-xs inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer bg-white/80 text-slate-800 hover:bg-white';
    }

    if (isTut) {
      renderTutorialCards();
      const sc = document.getElementById('createScreen');
      if (sc) sc.scrollTop = 0;
    }
  };

  window.setTutorialCategory = function(cat) {
    activeTutorialCat = cat || 'semua';
    document.querySelectorAll('.tut-cat-btn').forEach(btn => {
      const active = btn.getAttribute('data-tut-cat') === activeTutorialCat;
      btn.className = active
        ? 'tut-cat-btn shrink-0 px-2.5 py-1 rounded-full text-[10px] font-mono-id font-bold border-2 border-[#0b1220] bg-[#0b1220] text-amber-300 cursor-pointer'
        : 'tut-cat-btn shrink-0 px-2.5 py-1 rounded-full text-[10px] font-mono-id font-bold border border-slate-300 bg-white text-slate-700 cursor-pointer';
    });
    renderTutorialCards();
  };

  window.filterTutorialCards = function() {
    renderTutorialCards();
  };

  window.jumpToTutorial = function(id) {
    activeTutorialCat = 'semua';
    const searchEl = document.getElementById('tutorialSearchInput');
    if (searchEl) searchEl.value = '';
    document.querySelectorAll('.tut-cat-btn').forEach(btn => {
      const active = btn.getAttribute('data-tut-cat') === 'semua';
      btn.className = active
        ? 'tut-cat-btn shrink-0 px-2.5 py-1 rounded-full text-[10px] font-mono-id font-bold border-2 border-[#0b1220] bg-[#0b1220] text-amber-300 cursor-pointer'
        : 'tut-cat-btn shrink-0 px-2.5 py-1 rounded-full text-[10px] font-mono-id font-bold border border-slate-300 bg-white text-slate-700 cursor-pointer';
    });
    renderTutorialCards(id);
    const el = document.querySelector(`.tut-card[data-tut-id="${id}"]`);
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  window.toggleTutorialCard = function(id) {
    const el = document.querySelector(`.tut-card[data-tut-id="${id}"]`);
    if (el) el.classList.toggle('open');
  };

  window.toggleAllTutorialCards = function(open) {
    document.querySelectorAll('#tutorialCardsContainer .tut-card').forEach(el => {
      el.classList.toggle('open', !!open);
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderTutorialCards);
  } else {
    renderTutorialCards();
  }
})();
