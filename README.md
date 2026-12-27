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
assets/js/app-core.js       inti game (save/load, ekonomi, render)
assets/js/*.js              modul fitur (brand-mode, tutorial, bug-report, notif,
                            date-system, leaflet-map, fbm, ux-safety, cross-hooks,
                            bgm-data, bgm-genres, yt-music, discography, pwa)
assets/bgm/*.mp3            5 trek BGM (sebelumnya base64 di dalam HTML)
assets/sfx/*.mp3            2 efek suara (sebelumnya base64 di dalam HTML)
assets/fonts/*.woff2        font self-hosted (Plus Jakarta Sans, Space Grotesk,
                            JetBrains Mono, Sora, Fira Code — lisensi OFL)
assets/vendor/leaflet.*     Leaflet 1.9.4 (self-hosted)
assets/icons/*, favicon.*   ikon aplikasi & favicon
manifest.webmanifest, sw.js PWA + cache offline
tools/                      konfigurasi sumber Tailwind untuk build ulang CSS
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

## Fitur baru (Des 2026)

- **Karier Politik aktif** — tab Pekerjaan → Politik tidak lagi terkunci: gabung 4 partai bawaan atau dirikan partai kustom (Rp25jt, elektabilitas min. 15%), aksi bulanan blusukan/debat/galang dana/lobi koalisi dengan kuota, Pemilu 6 jenjang (DPRD → Wali Kota → Gubernur → DPR RI → Menteri → Presiden), dan tunjangan jabatan bulanan Rp12jt–Rp150jt yang masuk otomatis tiap ganti bulan.
- **Kerja Luar Negeri (PMI / Diaspora)** — tab baru "Kerja LN" di aplikasi Diaspora: 10 lowongan (ART/caregiver, operator pabrik, konstruksi, agro, hotel/cruise, caregiver lansia, perawat S1, engineer, IT, dokter S2) dengan gaji lokal mengikuti kurs & pengali negara, pajak, biaya penempatan via myBCA, syarat usia/gelar/skill/dokumen, kontrak berjalan dengan gaji bersih cair tiap bulan ke bank lokal, lembur +20% (1x/bulan), perpanjangan kontrak, resign, dan riwayat kontrak.

## Perbaikan dibanding versi single-file awal

- **Performa:** HTML 4,17 MB → ~115 KB; JS inti tidak lagi memblokir render (`defer`); BGM & SFX jadi file `.mp3` terpisah; Tailwind, font, dan Leaflet tidak lagi memuat dari CDN; splash intro hanya tampil sekali per sesi.
- **Keamanan:** kode owner tidak lagi tersimpan plaintext di sumber (dicocokkan via hash SHA-256 di WebCrypto); input nama pemain & impor save disanitasi; `escJs` meng-escape kutip/tag; meta CSP diterapkan; tidak ada skrip pihak ketiga.
- **Aksesibilitas & UX:** viewport bisa di-zoom; semua `<img>` punya `alt`, `loading="lazy"`, `decoding="async"`, `referrerpolicy="no-referrer"`; ikon SVG dekoratif `aria-hidden`; satu `<h1>` per halaman; teks mikro (<10px) dinaikkan; fokus keyboard terlihat; dukungan `prefers-reduced-motion`; banner status kosong tidak lagi tampil; pesan error internal tidak lagi muncul mentah di UI; disclaimer + halaman Kebijakan Privasi.
- **SEO & PWA:** meta description, Open Graph, Twitter Card, canonical, JSON-LD, favicon, `manifest.webmanifest`, `robots.txt`, `sitemap.xml`, halaman 404, service worker offline.
- **Konten pihak ketiga:** gambar kendaraan/ilustrasi masih hotlink dari sumber aslinya (dengan `referrerpolicy="no-referrer"`); iTunes/Deezer/YouTube/OpenStreetMap dipanggil hanya saat fiturnya dipakai.

## Catatan hosting

- Header di `_headers` (CSP, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Cache-Control`) otomatis berlaku di Cloudflare Pages/Netlify. GitHub Pages mengabaikan `_headers`; CSP setara sudah dipasang lewat `<meta http-equiv="Content-Security-Policy">` di `index.html`.
- Redirect HTTP→HTTPS dan HSTS perlu diatur di level hosting/Cloudflare (mis. "Always Use HTTPS" untuk custom domain `wnisims.web.id`).
- Proyek ini parodi/simulasi untuk hiburan, bukan layanan resmi. Semua merek milik pemiliknya masing-masing.
