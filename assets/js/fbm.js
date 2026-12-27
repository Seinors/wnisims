
(function() {
  // Verified real official dealer vehicles (58 models extracted directly from game catalogs)
  const VERIFIED_DEALERS = [{"name": "NMAX ", "price": 32700000, "photo": "https://imgcdn.oto.com/large/gallery/exterior/84/2967/yamaha-nmax-turbo-right-side-viewfull-image-331101.jpg", "kind": "motor"}, {"name": "AEROX ALPHA", "price": 29900000, "photo": "https://imgd.aeplcdn.com/642x361/n/cw/ec/194491/aerox-155-right-side-view.png?isig=0&q=75", "kind": "motor"}, {"name": "XMAX 250 Connected", "price": 66450000, "photo": "https://imgcdn.oto.com/large/gallery/exterior/84/2688/yamaha-xmax-connected-slant-rear-view-full-image-524004.jpg", "kind": "motor"}, {"name": "Fazzio Hybrid", "price": 21500000, "photo": "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/MTA-179007029/yamaha_yamaha_fazzio_hybrid_full01_e8qj3g4h.jpg", "kind": "motor"}, {"name": "Grand Filano Hybrid", "price": 27050000, "photo": "https://www.yamaha-banjarnegara.com/wp-content/uploads/2023/01/filano-kuning.png", "kind": "motor"}, {"name": "R15M Connected/ABS", "price": 44525000, "photo": "https://akcdn.detik.net.id/visual/2021/12/01/yamaha-r15m-rilis-di-indonesia-2_169.jpeg?w=1200", "kind": "motor"}, {"name": "MT-25", "price": 57225000, "photo": "https://yamaha-motor.id/wp-content/uploads/2023/04/MT25-2-600x400.png", "kind": "motor"}, {"name": "XSR 155", "price": 38075000, "photo": "https://imgcdn.oto.com/large/gallery/exterior/84/2261/yamaha-xsr-155-right-side-viewfull-image-479861.jpg", "kind": "motor"}, {"name": "Panigale V4", "price": 998000000, "photo": "https://www.socalmotorcycles.com/oem/ducati/panigale/variants/panigale-v4-1100.webp", "kind": "motor"}, {"name": "Streetfighter V4", "price": 869000000, "photo": "https://www.socalmotorcycles.com/oem/ducati/streetfighter/streetfighter-ducati-red-01-1100.webp", "kind": "motor"}, {"name": "Monster", "price": 479000000, "photo": "https://www.socalmotorcycles.com/oem/ducati/monster/variants/monster-monster-plus-640.webp", "kind": "motor"}, {"name": "Multistrada V4", "price": 829000000, "photo": "https://www.socalmotorcycles.com/oem/ducati/multistrada/multistrada-ducati-red-01-1100.webp", "kind": "motor"}, {"name": "Diavel V4", "price": 990000000, "photo": "https://ducatiasiapacific.com/indonesia/wp-content/uploads/sites/17/2023/06/Diavel-V4-Rd-MY23-Model-Preview-1050x650-1.webp", "kind": "motor"}, {"name": "Scrambler Icon", "price": 379000000, "photo": "https://www.socalmotorcycles.com/oem/ducati/scrambler/variants/scrambler-icon-640.webp", "kind": "motor"}, {"name": "All New Avanza", "price": 242900000, "photo": "https://toyotanuevaecija.com.ph/wp-content/uploads/2026/05/White-2-2.webp", "kind": "mobil"}, {"name": "Innova Zenix HEV", "price": 477600000, "photo": "https://imgcdn.oto.com/large/gallery/exterior/38/2685/toyota-innova-zenix-front-angle-low-view-880505.jpg", "kind": "mobil"}, {"name": "Fortuner GR Sport", "price": 761700000, "photo": "https://d1g6w7sntckt92.cloudfront.net/public/images/car_gallery_images/G5gY7s2i5O0yKrzskoEx0QDv0yX5vpHtfp1iiPWz.jpg", "kind": "mobil"}, {"name": "Alphard Hybrid EV", "price": 1710800000, "photo": "https://newtpm.s3-ap-southeast-1.amazonaws.com/vehicles/colors/img_32_191_platinum_white_pearl.png", "kind": "mobil"}, {"name": "Yaris Cross Hybrid", "price": 440600000, "photo": "https://www.toyotamlg.com/ss/pm/toyotamalang08u6io3Cn9im181205gfa0e96a.webp", "kind": "mobil"}, {"name": "New Brio RS", "price": 243100000, "photo": "https://hondamakassar.net/wp-content/uploads/2023/06/Honda-Brio-RS-Facelift.jpg", "kind": "mobil"}, {"name": "HR-V e:HEV RS", "price": 488000000, "photo": "https://hondamakassar.net/wp-content/uploads/2024/10/Honda-HR-V-e-HEV-Segera-Mengaspal-di-Indonesia.jpg", "kind": "mobil"}, {"name": "CR-V RS e:HEV", "price": 814400000, "photo": "https://imgcdn.oto.com/large/gallery/color/14/2790/honda-cr-v-2023-color-361415.jpg", "kind": "mobil"}, {"name": "Civic RS e:HEV", "price": 699000000, "photo": "https://imgcdn.oto.com/large/gallery/color/14/2482/honda-civic-rs-color-401515.jpg", "kind": "mobil"}, {"name": "Civic Type R", "price": 1445500000, "photo": "https://www.hondamitra.com/media/products/2026-02/Civic_Type_R_Rallye_Red.png", "kind": "mobil"}, {"name": "IONIQ 5", "price": 782000000, "photo": "https://www.hyundai.com/content/dam/hyundai/id/id/images/local/ioniq5/id/hightlight/ioniq5-banner-d-1920X1080.jpg", "kind": "mobil"}, {"name": "IONIQ 6", "price": 1220000000, "photo": "https://hyundaimobil.co.id/vehicle/assets/images/ioniq-6/colors/exterior/gravity-gold-matte.png", "kind": "mobil"}, {"name": "CRETA Alpha", "price": 421800000, "photo": "https://imgd.aeplcdn.com/664x374/n/koc98cb_1711083.jpg?q=80", "kind": "mobil"}, {"name": "PALISADE Hybrid", "price": 1090000000, "photo": "https://cdn-jk01.kabaroto.com/media/85/e2/44/85e2449a469e486f8e846b5461026309.JPG", "kind": "mobil"}, {"name": "STARGAZER X", "price": 335800000, "photo": "https://imgcdn.oto.com/large/gallery/exterior/15/2613/hyundai-stargazer-side-view-122455.jpg", "kind": "mobil"}, {"name": "Suzuki GSX-R150", "price": 35800000, "photo": "https://suzukicdn.com/uploads/news/Suzuki_GSX-R150_----_Brilliant_White-CW_Vigor_Blue1.webp", "kind": "motor"}, {"name": "Suzuki Nex II", "price": 19950000, "photo": "https://motoblast.org/wp-content/uploads/2018/04/Suzuki-NEX-II-Elegant-Accessories-Mat-Stellar-Blue-.png", "kind": "motor"}, {"name": "BMW S 1000 RR", "price": 850000000, "photo": "https://imgcdn.oto.com/large/gallery/color/67/936/bmw-s-1000-rr-color-164958.jpg", "kind": "motor"}, {"name": "BMW R 18 Transcontinental", "price": 1120000000, "photo": "https://i0.wp.com/www.motorcyclecruiser.com/wp-content/uploads/2026/10/11-bmw-r18-trans.jpg?resize=1024%2C768&ssl=1", "kind": "motor"}, {"name": "Lexus LM 350h", "price": 2150000000, "photo": "https://www.lexus.co.id/content/dam/lexus-v3-blueprint/models/mpv/lm/lm-350/my20/masthead/exterior/070-white-pearl-crystal-shine/31.png", "kind": "mobil"}, {"name": "Lexus RX 350h", "price": 1745000000, "photo": "https://imgcdn.oto.com/large/gallery/color/22/1374/lexus-rx-color-365641.jpg", "kind": "mobil"}, {"name": "Mercedes-Benz GLS 450 4MATIC", "price": 2980000000, "photo": "https://imgcdn.oto.com/large/gallery/color/25/1511/mercedes-benz-gls-class-color-162123.jpg", "kind": "mobil"}, {"name": "Mercedes-Benz EQB 250", "price": 1690000000, "photo": "https://www.topgear.com/sites/default/files/2024/04/1-Mercedes-EQB-2024-review.jpg", "kind": "mobil"}, {"name": "Volvo XC90 Recharge T8", "price": 1850000000, "photo": "https://wizz.volvocars.com/images/2026/256/exterior/studio/threeQuartersFrontLeft/transparent_exterior-studio-threeQuartersFrontLeft_7D07C60E9D8FE66018731DF830CD06ABAC9A8696.png?client=apecbi&bg=fafafa&w=3840", "kind": "mobil"}, {"name": "Volvo FH16 750", "price": 3200000000, "photo": "https://imgcdn.oto.com/large/gallery/exterior/122/2087/volvo-fh16-front-angle-low-view-228552.jpg", "kind": "niaga"}, {"name": "Porsche 911 Carrera 4 GTS", "price": 5400000000, "photo": "https://images.squarespace-cdn.com/content/643a279725f59d354cf04397/6a917fec-bf3f-441e-a072-24ea204d5d8e/2026-porsche-911-carrera-4-gts-xpel-stealth-front-three-quarter-irvine.jpg", "kind": "mobil"}, {"name": "Porsche Taycan GTS", "price": 4200000000, "photo": "https://images.vertar.com/for-sale/porsche-taycan-gts-2027-24d2pk_1-1ee5f9a5_gallery.webp", "kind": "mobil"}, {"name": "Ferrari 296 GTB", "price": 11800000000, "photo": "https://nathansdetailing.com/wp-content/uploads/2026/03/red-ferrari-shining-ceramic-ppf-tint-in-studio-3.webp", "kind": "mobil"}, {"name": "Ferrari SF90 Stradale", "price": 19500000000, "photo": "https://www.classiccarphotographer.co.uk/wp-content/uploads/sites/3/2021/12/Ferrari-SF90-A1-for-canvasweb.jpg", "kind": "mobil"}, {"name": "Lamborghini Revuelto", "price": 24500000000, "photo": "https://www.autocar.co.uk/sites/autocar.co.uk/files/images/car-reviews/first-drives/legacy/lamborghini-revuelto-front-three-quarter-studio.jpg", "kind": "mobil"}, {"name": "Lamborghini Huracán Tecnica", "price": 14200000000, "photo": "https://cdn-s3.autocarindia.com/legacy/cdni/Galleries/20220412064241_96_lamborghini_huracan_technica_2022_official_reveal_studio.jpg?w=728&q=75&fm=auto", "kind": "mobil"}, {"name": "Hino Ranger FM 340", "price": 1380000000, "photo": "https://imgcdn.oto.com/medium/gallery/exterior/120/2658/hino-ranger-dump-fm-340-73699.jpg", "kind": "niaga"}, {"name": "Hino Dutro 136 HD", "price": 465000000, "photo": "https://hino.id/wp-content/uploads/2022/04/HDL-PUTIH.png", "kind": "niaga"}, {"name": "Isuzu Elf NLR", "price": 415000000, "photo": "https://cdn.prod.website-files.com/60debe5ee0fe74c62dd2a66f/6280b6f43afd940203990a0c_2022_NLR%20_EURO4_Box%20Aluminium.png", "kind": "niaga"}, {"name": "Isuzu Giga FVR", "price": 895000000, "photo": "https://imgcdn.oto.com/medium/gallery/exterior/128/2176/isuzu-giga-4x2-rigid-6-cyl-49016.jpg", "kind": "niaga"}, {"name": "Cessna Citation CJ4 Gen2", "price": 175000000000, "photo": "https://9d34f34766b82f91ce87-fa905c8c11750b1ef1f5c9ae1c86dbf6.ssl.cf2.rackcdn.com/6848/PJySNeutzCZDrJZ5ohxl52ejX7B74o1yd2mjTpzZk0boy.jpg", "kind": "lux"}, {"name": "Gulfstream G650ER", "price": 1120000000000, "photo": "https://jethunter.aero/wp-content/uploads/2026/09/gulfstream-g650er-exterior-1.webp", "kind": "lux"}, {"name": "Bombardier Global 7500", "price": 1210000000000, "photo": "https://globaljet.aero/sites/default/files/2024-01/Bombardier%20Global%207500_Exterior%201_updated%20%5B1600x1200%5D.jpg", "kind": "lux"}, {"name": "Airbus H145", "price": 155000000000, "photo": "https://airstreamjets.com/wp-content/uploads/2020/04/airbus-h145_exterior.jpg", "kind": "lux"}, {"name": "Bell 505 Jet Ranger X", "price": 32500000000, "photo": "https://assets.helitrader.com/wp-content/uploads/2026/11/1-6.jpeg", "kind": "lux"}, {"name": "Sikorsky S-76D", "price": 215000000000, "photo": "https://transworldjets.com/images/aircraft/sikorsky-s-76d.jpg", "kind": "lux"}, {"name": "Azimut Flybridge 53", "price": 34000000000, "photo": "https://i0.wp.com/yachtstyle.co/wp-content/uploads/2021/01/1-Azimut-53-External-View.jpg?ssl=1", "kind": "lux"}, {"name": "Sunseeker Manhattan 68", "price": 58000000000, "photo": "https://587-sunseeker-sanity-assets.b-cdn.net/images/6clvyfvy/production/83512c44ec17c6a74282964d0c8aff59c3fa3b7d-5272x3948.jpg?w=3202&q=100&auto=format", "kind": "lux"}, {"name": "Ferretti Yachts 720", "price": 76000000000, "photo": "https://www.ferrettigroup.com/Upload/NewsEvents/N-2524/img-N-2524-20251218142356.jpg", "kind": "lux"}];

  // Verified real product catalog from Marketplace searches (16 exact 1-to-1 photo/item pairs)
  const VERIFIED_PRODUCTS = [
    { name: 'Honda Vario 150 eSP', cat: 'Kendaraan', kind: 'motor', basePrice: 19500000, photo: 'https://imgcdn.oto.com/large/gallery/color/73/1525/honda-vario-150-esp-color-714847.jpg', desc: 'Matic harian irit, mesin eSP halus, siap pakai dalam kota.' },
    { name: 'Toyota Avanza G 2019', cat: 'Kendaraan', kind: 'mobil', basePrice: 175000000, photo: 'https://imgcdnblog.carbay.com/wp-content/uploads/2019/01/15120525/new-avanza-17-500x333.jpg', desc: 'MPV keluarga tangguh, AC double blower dingin, irit BBM.' },
    { name: 'Honda Rebel 500', cat: 'Kendaraan', kind: 'motor', basePrice: 198000000, photo: 'https://www.astra-honda.com/hondabigbike/media/1064/1.png', desc: 'Cruiser santai twin-cylinder 471cc, servis rutin Big Wing.' },
    { name: 'Yamaha XSR 155 Cafe Racer', cat: 'Kendaraan', kind: 'motor', basePrice: 39000000, photo: 'https://asset.kompas.com/crops/DOXI0G6D8lqvtiSPnpUWAWNbw1Q=/0x0:6000x4000/1200x800/data/photo/2021/10/18/616cc50c5f72d.jpg', desc: 'Custom cafe racer rapi, fairing & kaki-kaki siap nongkrong.' },
    { name: 'Harley-Davidson Sportster S', cat: 'Moge No Paper', kind: 'motor', basePrice: 235000000, photo: 'https://cdn.room58.com/2022/12/22/e61df60dee251e41df7523863458d026_02c9dea98cb54e54.png', desc: 'Unit hobi import NO PAPER / tanpa BPKB. Khusus kolektor paham risiko.' },
    { name: 'Ducati Monster Red', cat: 'Moge No Paper', kind: 'motor', basePrice: 165000000, photo: 'https://imgcdn.oto.com/large/gallery/color/69/954/ducati-monster-color-926625.jpg', desc: 'Ducati Monster STNK Only, mesin Desmo sehat siap gass.' },
    { name: 'Mesin V-Twin 1200cc Air-Cooled', cat: 'Mesin', kind: 'engine', basePrice: 44000000, photo: 'https://media.istockphoto.com/id/539976006/photo/detail-of-air-cooled-twin-cam-103-engine.jpg?s=612x612&w=0&k=20&c=n_oCUe_F7botYbBv2-0F2XoSHgHFbKiJojNfoGZb4AI=', desc: 'Copotan Twin Cam V-Twin 1200cc, kompresi padat siap naik rangka custom.' },
    { name: 'Mesin Inline-4 1000cc Balap', cat: 'Mesin', kind: 'engine', basePrice: 49000000, photo: 'https://motorepublic.com/wp-content/uploads/2021/04/Four.jpg', desc: '4 silinder segaris siap proyek swap, tenaga atas ngejambak.' },
    { name: 'Mesin Boxer 1250cc Eks Touring', cat: 'Mesin', kind: 'engine', basePrice: 68000000, photo: 'https://ridermagazine.com/wp-content/uploads/2019/03/BMW-R1250GS-detail-engine.jpg', desc: 'Mesin Boxer 1250cc torsi badak eks motor touring Eropa.' },
    { name: 'Mesin Single 250cc 4-Tak', cat: 'Mesin', kind: 'engine', basePrice: 11500000, photo: 'https://image.made-in-china.com/202f0j00ocQbFhRMbikz/for-Bajaj-Zongshen-250cc-Engine-Single-Cylinder-4-Stroke-Accesorios-De-Moto-CB250r-Engine.webp', desc: 'Silinder tunggal 250cc lengkap kabel body & kick starter.' },
    { name: 'iPhone 15 Pro Natural Titanium', cat: 'Gadget', kind: 'gadget', basePrice: 16800000, photo: 'https://files.eci.id/documents/product/best/webiphone15pt512tt/1697696205-1.webp', desc: 'Unit ex iBox mulus tanpa dent, Face ID & kamera 100% normal.' },
    { name: 'MacBook Air M3', cat: 'Gadget', kind: 'gadget', basePrice: 18200000, photo: 'https://www.apple.com/newsroom/images/2024/03/apple-unveils-the-new-13-and-15-inch-macbook-air-with-the-powerful-m3-chip/tile/Apple-MacBook-Air-2-up-hero-240304-lp.jpg.og.jpg?202608191806', desc: 'Chip Apple M3 super ringan, baterai awet dipakai kerja & kuliah.' },
    { name: 'Bangunan Kos Modern Dekat MRT', cat: 'Properti', kind: 'properti', basePrice: 950000000, photo: 'https://static-2026.dezeen.com/uploads/2021/08/ismail-solehudin-architecture-stack-by-step-red-zone-boarding-house-indonesia_dezeen_2364_col_1-925x1024.jpg', desc: 'Kos siap huni desain arsitektur modern, okupansi stabil.' },
    { name: 'Rumah Kontrakan 2 Pintu', cat: 'Properti', kind: 'properti', basePrice: 480000000, photo: 'https://r-xx.bstatic.com/xdata/images/hotel/608x352/521378480.webp?k=066de7487b99975bff4c7c3e8685e1efecc0ad4d9ed0af0faa434325d73f3d1c&o=', desc: 'Kontrakan asri 2 pintu bebas banjir, halaman luas siap disewakan.' },
    { name: 'Kipas Angin Berdiri 16" Remote', cat: 'Barang Aneh', kind: 'barang', basePrice: 320000, photo: 'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/0163acef47b74f18a420c50c594a7e50~tplv-aphluv4xwc-resize-jpeg:700:0.jpeg', desc: 'Stand fan 16 inch dengan remote kontrol, angin kencang muter kiri unik.' },
    { name: 'Cincin Batu Akik Moss Agate', cat: 'Barang Aneh', kind: 'barang', basePrice: 950000, photo: 'https://mollyjewelryus.com/wp-content/uploads/2024/04/Hexagon-Cut-Moss-Agate-Botanic-Engagement-Ring-Nature-Inspired-Promise-Ring-1.jpg', desc: 'Potongan heksagon moss agate alami, koleksi langka buat pecinta akik.' }
  ];

  const COLORS = ['Hitam Metalik', 'Putih Mutiara', 'Abu-abu Titanium', 'Merah Corsa', 'Biru Midnight', 'Silver Metallic', 'Hijau Army', 'Kuning Racing'];
  const GADGET_VARIANTS = ['128GB', '256GB', '512GB', '1TB'];
  const SELLERS = ['Syahputra', 'Rafly Pratama', 'Budi Santoso', 'Rizky Hidayat', 'Hendra Wijaya', 'Dina Permata', 'Agus Setiawan', 'Fajar Nugroho', 'Arief Maulana', 'Dewi Lestari', 'Bagus Saputra', 'Taufik Rahman'];
  const AREAS = ['Kemang', 'Tebet', 'Menteng', 'SCBD', 'Kelapa Gading', 'Dago', 'Braga', 'Tunjungan', 'Pakuwon', 'Kesawan', 'Losari', 'Panakkukang', 'Klandasan'];
  const MINUS_MOTOR = ['Pajak hidup panjang, tangan pertama.', 'Pajak off 1 thn, mesin halus siap jalan.', 'Lecet pemakaian wajar di spakbor.', 'Servis rutin bengkel resmi, ban masih tebal.', 'Knalpot racing bonus standar pabrik.'];
  const MINUS_MOBIL = ['Low KM, servis record resmi lengkap.', 'Interior wangi bebas rokok, kaki-kaki senyap.', 'Tangan pertama atas nama pribadi, STNK panjang.', 'Cat orisinil pabrik, siap inspeksi mekanik.', 'Minus baret halus bumper belakang.'];

  // Build 540+ unique realistic listings with 100% matched verified real photos!
  let FBM_CATALOG = [];
  function buildCatalog() {
    if (FBM_CATALOG.length >= 520) return FBM_CATALOG;
    const out = [];
    let idSeq = 1;

    // A. Expand all 58 verified official dealer vehicles across 7 realistic variants each = 406 listings
    VERIFIED_DEALERS.forEach((v, vi) => {
      const copies = 7;
      for (let k = 0; k < copies; k++) {
        const year = 2018 + ((vi + k) % 9); // 2018..2026
        const color = COLORS[(vi + k * 2) % COLORS.length];
        const ageFactor = Math.max(0.42, 0.96 - (2026 - year) * 0.065);
        const cond = k === 0 ? 'Mulus' : (k % 5 === 0 ? 'BU' : 'Second');
        const np = (v.kind === 'motor' && k === 6 && v.price >= 120000000);
        const price = Math.round((v.price * ageFactor * (np ? 0.62 : 1.0) * (cond === 'BU' ? 0.88 : 1.0)) / 100000) * 100000;
        const km = (2026 - year) * 9500 + ((vi * 1700 + k * 3200) % 14000) + 1200;
        const seller = SELLERS[(vi + k) % SELLERS.length];
        const area = AREAS[(vi * 2 + k) % AREAS.length];
        const cat = np ? 'Moge No Paper' : 'Kendaraan';
        const note = v.kind === 'motor' ? MINUS_MOTOR[(vi + k) % MINUS_MOTOR.length] : MINUS_MOBIL[(vi + k) % MINUS_MOBIL.length];
        out.push({
          id: `cat_${idSeq++}`,
          title: `${year} ${v.name} ${color}${np ? ' (NP)' : ''}`,
          baseName: `${year} ${v.name}`,
          cat,
          kind: v.kind,
          year,
          color,
          km,
          cond: np ? 'No Paper' : cond,
          noPaper: np,
          price: Math.max(5000000, price),
          origPrice: Math.max(5000000, price),
          photo: v.photo,
          seller,
          area,
          dist: `${(0.9 + ((vi + k * 3) % 18) * 0.8).toFixed(1).replace('.', ',')} km`,
          justListed: k === 0 && vi % 2 === 0,
          desc: `${year} ${v.name} warna ${color}. Odometer ${km.toLocaleString('id-ID')} km • ${np ? 'NO PAPER (tanpa BPKB), khusus paham risiko.' : 'Surat lengkap STNK & BPKB.'} ${note}`
        });
      }
    });

    // B. Expand all 16 verified Marketplace products across 9 realistic variants each = 144 listings
    VERIFIED_PRODUCTS.forEach((p, pi) => {
      const copies = 9;
      for (let k = 0; k < copies; k++) {
        const isVeh = p.kind === 'motor' || p.kind === 'mobil';
        const year = isVeh ? (2017 + ((pi + k) % 9)) : 2024 + (k % 3);
        const variant = p.cat === 'Gadget' ? GADGET_VARIANTS[(pi + k) % GADGET_VARIANTS.length]
          : (isVeh ? COLORS[(pi + k) % COLORS.length] : (k % 2 === 0 ? 'Siap Pakai' : 'Koleksi'));
        const cond = p.cat === 'Moge No Paper' ? 'No Paper' : (p.cat === 'Mesin' ? 'Copotan' : (k === 0 ? 'BNIB' : (k % 4 === 0 ? 'BU' : 'Second')));
        const mult = cond === 'BNIB' ? 1.0 : (cond === 'BU' ? 0.78 : (0.72 + ((pi + k) % 5) * 0.06));
        const price = Math.max(150000, Math.round((p.basePrice * mult) / 50000) * 50000);
        const seller = SELLERS[(pi * 3 + k) % SELLERS.length];
        const area = AREAS[(pi + k * 2) % AREAS.length];
        const km = isVeh ? ((2026 - year) * 8500 + k * 2100 + 800) : 0;
        out.push({
          id: `cat_${idSeq++}`,
          title: isVeh ? `${year} ${p.name} ${variant}` : `${p.name} (${variant})`,
          baseName: p.name,
          cat: p.cat,
          kind: p.kind,
          year,
          color: isVeh ? variant : '',
          km,
          cond,
          noPaper: p.cat === 'Moge No Paper',
          isEngine: p.kind === 'engine',
          price,
          origPrice: price,
          photo: p.photo,
          seller,
          area,
          dist: `${(0.7 + ((pi + k * 2) % 15) * 0.9).toFixed(1).replace('.', ',')} km`,
          justListed: k === 0,
          desc: isVeh
            ? `${p.desc} Tahun ${year}, warna ${variant}, odometer ${km.toLocaleString('id-ID')} km. Kondisi ${cond}.`
            : `${p.desc} Varian: ${variant}. Kondisi ${cond}. Lokasi ${area}.`
        });
      }
    });

    // Fisher-Yates seeded shuffle so brands & types are thoroughly mixed in Explore/Local
    let seed = 20270519;
    const rng = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = out[i]; out[i] = out[j]; out[j] = tmp;
    }
    FBM_CATALOG = out;
    return FBM_CATALOG;
  }

  // Persistent real Marketplace state inside window.state.fbmData (ZERO fake chats/listings!)
  function ensureFbmState() {
    if (!window.state) return { buyChats: [], sellListings: [], sellChats: [] };
    if (!window.state.fbmData || typeof window.state.fbmData !== 'object') {
      window.state.fbmData = { buyChats: [], sellListings: [], sellChats: [] };
    }
    if (!Array.isArray(window.state.fbmData.buyChats)) window.state.fbmData.buyChats = [];
    if (!Array.isArray(window.state.fbmData.sellListings)) window.state.fbmData.sellListings = [];
    if (!Array.isArray(window.state.fbmData.sellChats)) window.state.fbmData.sellChats = [];
    if (!Array.isArray(window.state.fbmData.receipts)) window.state.fbmData.receipts = [];
    if (!Array.isArray(window.state.inventory)) window.state.inventory = [];
    if (!Array.isArray(window.state.engineInventory)) window.state.engineInventory = [];
    if (!Array.isArray(window.state.garage)) window.state.garage = [];
    if (!Array.isArray(window.state.realEstate)) window.state.realEstate = [];
    return window.state.fbmData;
  }

  // UI state
  let fbmPage = 'explore'; // 'explore' | 'sell' | 'local' | 'categories' | 'inbox' | 'listings' | 'chat_buy' | 'chat_sell' | 'inventory'
  let fbmInboxTab = 'buy'; // 'buy' (Pembelian) | 'sell' (Penjualan)
  let fbmActiveId = null;
  let fbmActiveCat = 'Semua';
  let fbmSearchOpen = false;
  let fbmSearchQuery = '';
  let fbmShowCount = 40;

  function fmtIdrDot(v) {
    const n = Math.max(0, Math.round(Number(v) || 0));
    return 'Rp' + n.toString().replace(/\\B(?=(\\d{3})+(?!\\d))/g, '.');
  }

  function genRandomPlate() {
    const pref = (typeof window.getPlatePrefixForCity === 'function') ? window.getPlatePrefixForCity() : 'B';
    const num = 1000 + Math.floor(Math.random() * 8999);
    const l1 = 'ABCDEFGHJKLMNPRSTUVWXYZ'[Math.floor(Math.random() * 23)];
    const l2 = 'ABCDEFGHJKLMNPRSTUVWXYZ'[Math.floor(Math.random() * 23)];
    const l3 = 'ABCDEFGHJKLMNPRSTUVWXYZ'[Math.floor(Math.random() * 23)];
    return `${pref} ${num} ${l1}${l2}${l3}`;
  }

  function renderBottomNav() {
    const fbd = ensureFbmState();
    const unreadCount = fbd.buyChats.filter((c) => c.unread).length + fbd.sellChats.filter((c) => c.unread).length;
    const profLetter = (window.state && window.state.name) ? window.state.name.slice(0, 1).toUpperCase() : 'W';
    return `
      <div class="shrink-0 px-3 pb-2.5 pt-1 bg-white/80 backdrop-blur-md">
        <div class="bg-white/95 border border-slate-200/90 shadow-[0_8px_24px_rgba(15,23,42,0.12)] rounded-full h-12 px-2 flex items-center justify-around">
          <button type="button" onclick="if(typeof openApp==='function')openApp('home')" class="w-10 h-9 rounded-full flex items-center justify-center text-slate-800 hover:bg-slate-100 cursor-pointer" title="Beranda Game">
            <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z"/></svg>
          </button>
          <button type="button" onclick="window.__fbmGo('sell')" class="w-10 h-9 rounded-full flex items-center justify-center ${fbmPage === 'sell' ? 'text-[#0866ff] bg-[#e7f3ff]' : 'text-slate-800 hover:bg-slate-100'} cursor-pointer" title="Selling">
            <svg aria-hidden="true" focusable="false" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1.5" fill="currentColor"/></svg>
          </button>
          <button type="button" onclick="window.__fbmGo('inventory')" class="w-10 h-9 rounded-full flex items-center justify-center ${fbmPage === 'inventory' ? 'text-[#0866ff] bg-[#e7f3ff]' : 'text-slate-800 hover:bg-slate-100'} cursor-pointer" title="Inventaris Saya">
            <svg aria-hidden="true" focusable="false" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
          </button>
          <button type="button" onclick="window.__fbmGo('explore')" class="w-12 h-9 rounded-full ${fbmPage === 'explore' || fbmPage === 'local' ? 'bg-[#e7f3ff] text-[#0866ff]' : 'text-slate-800 hover:bg-slate-100'} flex items-center justify-center cursor-pointer" title="Marketplace">
            <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M4 4h16l1 5a3 3 0 0 1-3 3c-1.1 0-2-.6-2.5-1.4A3 3 0 0 1 13 12c-1.1 0-2-.6-2.5-1.4A3 3 0 0 1 8 12a3 3 0 0 1-2.5-1.4A3 3 0 0 1 3 12a3 3 0 0 1-3-3l1-5h3zm1 9.8V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-6.2c-.3.1-.7.2-1 .2a4.3 4.3 0 0 1-2.5-.8A4.3 4.3 0 0 1 13 14a4.3 4.3 0 0 1-2.5-.8A4.3 4.3 0 0 1 8 14a4.3 4.3 0 0 1-2.5-.8c-.2.2-.3.4-.5.6z"/></svg>
          </button>
          <button type="button" onclick="window.__fbmGo('inbox')" class="relative w-10 h-9 rounded-full flex items-center justify-center ${fbmPage === 'inbox' ? 'text-[#0866ff] bg-[#e7f3ff]' : 'text-slate-800 hover:bg-slate-100'} cursor-pointer" title="Inbox">
            <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            ${unreadCount > 0 ? `<span class="absolute top-1 right-1.5 min-w-[14px] h-[14px] px-1 rounded-full bg-rose-600 text-white text-[9px] font-black flex items-center justify-center">${unreadCount}</span>` : ''}
          </button>
          <button type="button" onclick="window.__fbmGo('listings')" class="w-8 h-8 rounded-full bg-slate-900 text-white text-xs font-extrabold flex items-center justify-center cursor-pointer border-2 border-slate-200" title="Your listings">${profLetter}</button>
        </div>
      </div>`;
  }

  function renderMainHeader() {
    const total = buildCatalog().length;
    return `
      <div class="shrink-0 bg-white px-3.5 pt-2.5 pb-1.5 flex items-center justify-between">
        <div class="flex items-center gap-2.5">
          <button type="button" onclick="if(typeof openApp==='function')openApp('home')" class="p-1 text-slate-900 hover:bg-slate-100 rounded-full cursor-pointer">
            <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
          </button>
          <span class="text-[22px] font-black tracking-tight text-slate-900 leading-none">Marketplace</span>
        </div>
        <div class="flex items-center gap-1.5">
          <span class="text-[10px] font-bold text-slate-400 mr-1">${total}+</span>
          <button type="button" onclick="window.__fbmToggleSearch()" class="w-8 h-8 rounded-full flex items-center justify-center text-slate-900 hover:bg-slate-100 cursor-pointer">
            <svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          </button>
        </div>
      </div>
      ${fbmSearchOpen ? `
        <div class="px-3.5 pb-2 bg-white">
          <input type="text" value="${fbmSearchQuery.replace(/"/g, '&quot;')}" oninput="window.__fbmSetSearch(this.value)" placeholder="Cari 540+ motor, mobil, mesin, iPhone..." class="w-full px-3.5 py-2 rounded-full bg-[#f0f2f5] text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0866ff]/40"/>
        </div>` : ''}
      <div class="shrink-0 bg-white px-3 pb-2.5 flex items-center gap-2 overflow-x-auto border-b border-slate-100">
        ${[
          ['sell', 'Sell'],
          ['explore', 'Explore'],
          ['local', 'Local'],
          ['categories', 'Categories']
        ].map(([id, lbl]) => `
          <button type="button" onclick="window.__fbmGo('${id}')" class="px-3.5 py-1.5 rounded-full text-[13px] font-bold shrink-0 cursor-pointer transition ${fbmPage === id ? 'bg-[#e7f3ff] text-[#0866ff]' : 'text-slate-900 hover:bg-slate-100'}">${lbl}</button>
        `).join('')}
      </div>`;
  }

  function getFilteredCatalog() {
    const all = buildCatalog();
    const q = fbmSearchQuery.trim().toLowerCase();
    return all.filter((it) => {
      if (fbmActiveCat !== 'Semua' && it.cat !== fbmActiveCat) return false;
      if (q && !(`${it.title} ${it.cat} ${it.desc} ${it.area}`.toLowerCase().includes(q))) return false;
      return true;
    });
  }

  function renderExplorePage(isLocal) {
    const filtered = getFilteredCatalog();
    const shown = filtered.slice(0, fbmShowCount);
    const cityName = (window.state && window.state.city && window.state.city.name) ? window.state.city.name : 'Jakarta';
    return `
      ${renderMainHeader()}
      <div class="flex-1 overflow-y-auto custom-scroll bg-white">
        ${isLocal ? `<div class="px-3.5 py-2 flex items-center justify-between text-xs border-b border-slate-100"><span class="font-extrabold text-slate-900">Sekitar ${cityName} (${filtered.length} barang)</span><span class="text-[#0866ff] font-bold">Radius 15 km</span></div>` : ''}
        ${fbmActiveCat !== 'Semua' ? `<div class="px-3.5 py-2 flex items-center justify-between text-xs bg-slate-50 border-b border-slate-100"><span class="font-bold text-slate-800">Kategori: ${fbmActiveCat} (${filtered.length})</span><button type="button" onclick="window.__fbmFilterCat('Semua')" class="text-[#0866ff] font-bold cursor-pointer">Semua</button></div>` : ''}
        ${shown.length ? `
          <div class="grid grid-cols-2 gap-1.5 pt-1 pb-2">
            ${shown.map((it) => `
              <div onclick="window.__fbmOpenBuyChat('${it.id}')" class="bg-white cursor-pointer group">
                <div class="relative aspect-square bg-slate-100 overflow-hidden">
                  <img src="${it.photo}" alt="${it.title}" class="w-full h-full object-cover group-hover:scale-[1.03] transition" loading="lazy" onerror="this.onerror=null;this.style.opacity='0.2';" decoding="async"/>
                  ${it.justListed ? `<span class="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-white/95 text-slate-900 text-[10px] font-bold shadow-sm">Just listed</span>` : ''}
                </div>
                <div class="px-2 pt-1.5 pb-2">
                  <div class="text-[12.5px] font-extrabold text-slate-900 leading-tight truncate">${fmtIdrDot(it.price)} &middot; ${it.title}</div>
                </div>
              </div>
            `).join('')}
          </div>
          ${filtered.length > shown.length ? `
            <div class="px-3 pb-4">
              <button type="button" onclick="window.__fbmLoadMore()" class="w-full py-2.5 rounded-xl bg-[#f0f2f5] hover:bg-slate-200 text-slate-900 text-xs font-extrabold cursor-pointer">Muat Lagi (+40 dari ${filtered.length - shown.length} tersisa)</button>
            </div>` : ''}
        ` : `<div class="p-10 text-center text-slate-500 text-xs">Tidak ada barang yang cocok.</div>`}
      </div>
      ${renderBottomNav()}`;
  }

  function renderSellPage() {
    const fbd = ensureFbmState();
    const activeListings = fbd.sellListings.filter((x) => x.status === 'Available').length;
    const chatsToAnswer = fbd.sellChats.length;
    const profLetter = (window.state && window.state.name) ? window.state.name.slice(0, 1).toUpperCase() : 'W';
    return `
      <div class="shrink-0 bg-white px-3.5 py-2.5 flex items-center justify-between border-b border-slate-100">
        <button type="button" onclick="window.__fbmGo('explore')" class="p-1 text-slate-900 cursor-pointer"><svg aria-hidden="true" focusable="false" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M15 18l-6-6 6-6"/></svg></button>
        <span class="text-[17px] font-extrabold text-slate-900">Selling</span>
        <button type="button" onclick="window.__fbmOpenCreateModal()" class="p-1 text-slate-900 cursor-pointer"><svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button>
      </div>
      <div class="flex-1 overflow-y-auto custom-scroll bg-white p-3.5 space-y-4">
        <div class="flex items-center gap-2 overflow-x-auto pb-0.5">
          <button type="button" onclick="window.__fbmOpenInboxTab('sell')" class="px-3.5 py-1.5 rounded-full bg-[#e4e6eb] text-slate-900 text-[13px] font-bold shrink-0 cursor-pointer">Inbox Penjualan (${chatsToAnswer})</button>
          <button type="button" onclick="window.__fbmGo('listings')" class="px-3.5 py-1.5 rounded-full bg-[#e4e6eb] text-slate-900 text-[13px] font-bold shrink-0 cursor-pointer">Your listings (${activeListings})</button>
        </div>
        <div class="flex items-center gap-2.5">
          <div class="w-9 h-9 rounded-full bg-slate-900 text-white font-extrabold text-sm flex items-center justify-center shrink-0">${profLetter}</div>
          <button type="button" onclick="window.__fbmOpenCreateModal()" class="flex-1 py-2.5 rounded-xl bg-[#0866ff] hover:bg-blue-600 text-white text-sm font-extrabold cursor-pointer">+ Create listing</button>
        </div>
        <div>
          <div class="text-[18px] font-black text-slate-900 mb-2">Overview</div>
          <div class="grid grid-cols-2 gap-2.5">
            <div onclick="window.__fbmOpenInboxTab('sell')" class="rounded-2xl border border-slate-200 p-3 cursor-pointer hover:bg-slate-50">
              <div class="text-2xl font-black text-slate-900">${chatsToAnswer}</div>
              <div class="text-[13px] font-extrabold text-slate-900 mt-1">Chats to answer</div>
              <div class="text-[11px] text-slate-500">Pembeli masuk</div>
            </div>
            <div onclick="window.__fbmGo('listings')" class="rounded-2xl border border-slate-200 p-3 cursor-pointer hover:bg-slate-50">
              <div class="text-2xl font-black text-slate-900">${activeListings}</div>
              <div class="text-[13px] font-extrabold text-slate-900 mt-1">Active listings</div>
              <div class="text-[11px] text-slate-500">Sedang dijual</div>
            </div>
          </div>
        </div>
      </div>
      ${renderBottomNav()}`;
  }

  function renderCategoriesPage() {
    const all = buildCatalog();
    const row = (lbl, catFilter) => {
      const cnt = catFilter === 'Semua' ? all.length : all.filter((x) => x.cat === catFilter).length;
      return `<button type="button" onclick="window.__fbmFilterCat('${catFilter}')" class="w-full px-3.5 py-2.5 flex items-center justify-between hover:bg-slate-50 cursor-pointer text-left">
        <span class="text-[15px] font-extrabold text-slate-900">${lbl}</span>
        <span class="text-xs font-bold text-slate-400">${cnt}</span>
      </button>`;
    };
    return `
      ${renderMainHeader()}
      <div class="flex-1 overflow-y-auto custom-scroll bg-white pb-4">
        <div class="px-3.5 pt-3 pb-1 text-[17px] font-black text-slate-900">Top categories</div>
        ${row('Semua Barang', 'Semua')}
        ${row('Kendaraan (Motor, Mobil, Truk)', 'Kendaraan')}
        ${row('Moge No Paper', 'Moge No Paper')}
        ${row('Auto Parts & Mesin Copotan', 'Mesin')}
        ${row('Gadget & Electronics', 'Gadget')}
        ${row('Properti & Kos', 'Properti')}
        ${row('Barang Aneh & Collectibles', 'Barang Aneh')}
      </div>
      ${renderBottomNav()}`;
  }

  // STRICT SPLIT INBOX: Pembelian (we are buying) vs Penjualan (we are selling) — ZERO fake threads!
  function renderInboxPage() {
    const fbd = ensureFbmState();
    const list = fbmInboxTab === 'buy' ? fbd.buyChats : fbd.sellChats;
    return `
      <div class="shrink-0 bg-white px-3.5 py-2.5 flex items-center justify-between border-b border-slate-100">
        <button type="button" onclick="window.__fbmGo('explore')" class="p-1 text-slate-900 cursor-pointer"><svg aria-hidden="true" focusable="false" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M15 18l-6-6 6-6"/></svg></button>
        <span class="text-[17px] font-extrabold text-slate-900">Inbox Marketplace</span>
        <span class="w-6"></span>
      </div>
      <div class="shrink-0 bg-white px-3.5 py-2 grid grid-cols-2 gap-2 border-b border-slate-100">
        <button type="button" onclick="window.__fbmOpenInboxTab('buy')" class="py-1.5 rounded-full text-xs font-extrabold cursor-pointer ${fbmInboxTab === 'buy' ? 'bg-[#e7f3ff] text-[#0866ff]' : 'bg-[#f0f2f5] text-slate-700'}">Pembelian (${fbd.buyChats.length})</button>
        <button type="button" onclick="window.__fbmOpenInboxTab('sell')" class="py-1.5 rounded-full text-xs font-extrabold cursor-pointer ${fbmInboxTab === 'sell' ? 'bg-[#e7f3ff] text-[#0866ff]' : 'bg-[#f0f2f5] text-slate-700'}">Penjualan (${fbd.sellChats.length})</button>
      </div>
      <div class="flex-1 overflow-y-auto custom-scroll bg-white p-3 space-y-2">
        ${list.length ? list.map((th) => `
          <div onclick="window.__fbmOpenThread('${fbmInboxTab}', '${th.id}')" class="flex items-center gap-3 py-2 px-1.5 hover:bg-slate-50 rounded-xl cursor-pointer">
            <div class="relative shrink-0">
              ${th.unread ? '<span class="absolute -left-1.5 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#0866ff]"></span>' : ''}
              <img src="${th.photo}" alt="${th.title}" class="w-12 h-12 rounded-full object-cover bg-slate-100" onerror="this.onerror=null;this.style.opacity='0.2';" loading="lazy" decoding="async" referrerpolicy="no-referrer"/>
            </div>
            <div class="flex-1 min-w-0">
              <div class="text-[14px] font-extrabold text-slate-900 truncate">${th.partner} &middot; ${th.title}</div>
              <div class="text-[12px] text-slate-600 truncate">${(th.msgs && th.msgs.length ? th.msgs[th.msgs.length - 1].text : '')}</div>
            </div>
            <span class="text-[10px] font-bold text-[#0866ff] shrink-0">${fmtIdrDot(th.price)}</span>
          </div>
        `).join('') : `
          <div class="p-8 text-center text-xs text-slate-500 bg-slate-50 rounded-2xl space-y-1.5 mt-4">
            <div class="font-extrabold text-slate-800">${fbmInboxTab === 'buy' ? 'Belum ada chat pembelian' : 'Belum ada chat penjualan'}</div>
            <div>${fbmInboxTab === 'buy' ? 'Ketuk barang di tab Explore untuk mulai chat / nego ke penjual.' : 'Pasang listing dulu dari tombol + Create listing supaya ada pembeli masuk.'}</div>
          </div>`}
      </div>
      ${renderBottomNav()}`;
  }

  function renderListingsPage() {
    const fbd = ensureFbmState();
    const list = fbd.sellListings;
    return `
      <div class="shrink-0 bg-white px-3.5 py-2.5 flex items-center justify-between border-b border-slate-100">
        <button type="button" onclick="window.__fbmGo('sell')" class="p-1 text-slate-900 cursor-pointer"><svg aria-hidden="true" focusable="false" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M15 18l-6-6 6-6"/></svg></button>
        <span class="text-[17px] font-extrabold text-slate-900">Your listings</span>
        <button type="button" onclick="window.__fbmOpenCreateModal()" class="p-1 text-slate-900 cursor-pointer font-bold">+</button>
      </div>
      <div class="flex-1 overflow-y-auto custom-scroll bg-white p-3.5 space-y-3">
        <button type="button" onclick="window.__fbmOpenCreateModal()" class="w-full py-2.5 rounded-xl bg-[#0866ff] text-white text-sm font-extrabold cursor-pointer">+ Create listing</button>
        ${list.length ? list.map((it) => `
          <div class="flex gap-3 py-2 border-b border-slate-100">
            <img src="${it.photo}" alt="${it.title}" class="w-16 h-16 rounded-xl object-cover bg-slate-100 shrink-0" onerror="this.onerror=null;this.style.opacity='0.2';" loading="lazy" decoding="async" referrerpolicy="no-referrer"/>
            <div class="flex-1 min-w-0 space-y-1">
              <div class="text-[14px] font-extrabold text-slate-900 leading-tight">${it.title}</div>
              <div class="text-[12px] text-slate-600">${fmtIdrDot(it.price)} &middot; <span class="font-bold">${it.status}</span></div>
              ${it.status === 'Available' ? `
                <button type="button" onclick="window.__fbmAcceptSell('${it.id}')" class="w-full py-1.5 rounded-lg bg-[#e7f3ff] text-[#0866ff] text-xs font-extrabold cursor-pointer">Mark as sold &amp; Cairkan</button>` : ''}
            </div>
          </div>
        `).join('') : `<div class="p-8 text-center text-xs text-slate-500 bg-slate-50 rounded-2xl">Belum ada barang yang kamu jual. Klik <strong>+ Create listing</strong> untuk menjual kendaraan dari Garasi, barang Inventaris, Mesin, atau Properti!</div>`}
      </div>
      ${renderBottomNav()}`;
  }

  function renderInventoryPage() {
    ensureFbmState();
    const inv = window.state.inventory || [];
    const eng = window.state.engineInventory || [];
    const gar = window.state.garage || [];
    return `
      <div class="shrink-0 bg-white px-3.5 py-2.5 flex items-center justify-between border-b border-slate-100">
        <button type="button" onclick="window.__fbmGo('explore')" class="p-1 text-slate-900 cursor-pointer"><svg aria-hidden="true" focusable="false" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M15 18l-6-6 6-6"/></svg></button>
        <span class="text-[17px] font-extrabold text-slate-900">Inventaris &amp; Garasi</span>
        <span class="w-6"></span>
      </div>
      <div class="flex-1 overflow-y-auto custom-scroll bg-white p-3.5 space-y-4 text-xs">
        <div>
          <div class="flex items-center justify-between mb-1.5">
            <span class="font-black text-sm text-slate-900">Garasi Kendaraan (${gar.length})</span>
            <button type="button" onclick="if(typeof openApp==='function')openApp('garage')" class="text-[#0866ff] font-bold cursor-pointer">Buka Garasi</button>
          </div>
          ${gar.length ? `<div class="space-y-2">${gar.slice(0, 6).map((v) => `<div class="p-2.5 rounded-xl border border-slate-200 flex items-center justify-between gap-2"><div class="min-w-0"><div class="font-bold truncate">${v.name || 'Kendaraan'}</div><div class="text-[10px] text-slate-500">${v.plate || 'NO PAPER'} &bull; ${fmtIdrDot(v.currentValue || v.price || 0)}</div></div><button type="button" onclick="window.__fbmQuickListFromAsset('garage','${v.id || v.uid || v.name}')" class="px-2.5 py-1 rounded-lg bg-[#e7f3ff] text-[#0866ff] font-bold text-[10px] cursor-pointer shrink-0">Jual</button></div>`).join('')}</div>` : `<div class="p-3 rounded-xl bg-slate-50 text-slate-500">Belum ada kendaraan di Garasi.</div>`}
        </div>
        <div>
          <div class="font-black text-sm text-slate-900 mb-1.5">Barang Inventaris (${inv.length})</div>
          ${inv.length ? `<div class="space-y-2">${inv.map((it) => `<div class="p-2.5 rounded-xl border border-slate-200 flex items-center gap-2.5">${it.photo ? `<img alt="" src="${it.photo}" class="w-11 h-11 rounded-lg object-cover bg-slate-100 shrink-0" loading="lazy" decoding="async" referrerpolicy="no-referrer"/>` : ''}<div class="flex-1 min-w-0"><div class="font-bold truncate">${it.name}</div><div class="text-[10px] text-slate-500">${it.cat} &bull; ${fmtIdrDot(it.price || 0)}</div></div><button type="button" onclick="window.__fbmQuickListFromAsset('inventory','${it.id}')" class="px-2.5 py-1 rounded-lg bg-[#e7f3ff] text-[#0866ff] font-bold text-[10px] cursor-pointer shrink-0">Jual</button></div>`).join('')}</div>` : `<div class="p-3 rounded-xl bg-slate-50 text-slate-500">Belum ada gadget / barang unik. Beli di Marketplace untuk masuk ke sini!</div>`}
        </div>
        <div>
          <div class="font-black text-sm text-slate-900 mb-1.5">Riwayat Struk myBCA</div>
          ${renderReceiptsSection()}
        </div>
        <div>
          <div class="font-black text-sm text-slate-900 mb-1.5">Inventori Mesin (${eng.length})</div>
          ${eng.length ? `<div class="space-y-2">${eng.map((m, i) => `<div class="p-2.5 rounded-xl border border-slate-200 flex items-center justify-between"><div class="min-w-0"><div class="font-bold truncate">${m.title || m.name}</div><div class="text-[10px] text-slate-500">${fmtIdrDot(m.price || 0)}</div></div><button type="button" onclick="window.__fbmQuickListFromAsset('engine','${i}')" class="px-2.5 py-1 rounded-lg bg-[#e7f3ff] text-[#0866ff] font-bold text-[10px] cursor-pointer shrink-0">Jual</button></div>`).join('')}</div>` : `<div class="p-3 rounded-xl bg-slate-50 text-slate-500">Belum ada mesin copotan.</div>`}
        </div>
      </div>
      ${renderBottomNav()}`;
  }

  function renderChatRoom(mode) {
    const fbd = ensureFbmState();
    const list = mode === 'buy' ? fbd.buyChats : fbd.sellChats;
    const th = list.find((x) => x.id === fbmActiveId);
    if (!th) { fbmPage = 'inbox'; return renderInboxPage(); }
    th.unread = false;
    const bal = (window.state && window.state.balance) || 0;
    const canBuy = bal >= th.price;

    return `
      <div class="shrink-0 bg-white px-2.5 py-2 flex items-center gap-2 border-b border-slate-100">
        <button type="button" onclick="window.__fbmOpenInboxTab('${mode}')" class="p-1 text-[#0866ff] cursor-pointer"><svg aria-hidden="true" focusable="false" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M15 18l-6-6 6-6"/></svg></button>
        <img src="${th.photo}" alt="${th.title}" class="w-9 h-9 rounded-full object-cover bg-slate-100 shrink-0" loading="lazy" decoding="async" referrerpolicy="no-referrer"/>
        <div class="text-[14px] font-extrabold text-slate-900 truncate flex-1">${th.partner} &middot; ${th.title}</div>
      </div>
      <div class="shrink-0 bg-[#f8fafc] px-3 py-2 border-b border-slate-200 space-y-2">
        <div class="text-[11px] font-bold text-slate-800 truncate">${fmtIdrDot(th.price)} - ${th.title} (${mode === 'buy' ? 'Pembelian' : 'Penjualan'})</div>
        ${mode === 'buy' ? `
          <div class="grid grid-cols-2 gap-2">
            <button type="button" ${canBuy ? '' : 'disabled'} onclick="window.__fbmFinalizeBuy('${th.id}', true)" class="py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${canBuy ? 'bg-[#e7f3ff] text-[#0866ff]' : 'bg-slate-200 text-slate-400'}">COD Ketemuan</button>
            <button type="button" ${canBuy ? '' : 'disabled'} onclick="window.__fbmFinalizeBuy('${th.id}', false)" class="py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${canBuy ? 'bg-[#0866ff] text-white' : 'bg-slate-200 text-slate-400'}">Beli Langsung</button>
          </div>` : `
          <button type="button" onclick="window.__fbmAcceptSell('${th.listingId}')" class="w-full py-1.5 rounded-lg bg-[#0866ff] text-white text-xs font-extrabold cursor-pointer">Deal &amp; Mark as sold (${fmtIdrDot(th.price)})</button>`}
      </div>
      <div class="flex-1 overflow-y-auto custom-scroll bg-white p-3.5 space-y-3">
        <div class="flex flex-col items-center text-center pt-1 pb-2 space-y-1.5">
          <img alt="" src="${th.photo}" class="w-24 h-24 rounded-2xl object-cover bg-slate-100 border border-slate-200" loading="lazy" decoding="async" referrerpolicy="no-referrer"/>
          <div class="text-[15px] font-black text-slate-900 leading-tight px-3">${th.title}</div>
          <div class="text-[11px] text-slate-600 max-w-[300px] leading-snug">${th.desc || ''}</div>
        </div>
        <div class="space-y-2">
          ${(th.msgs || []).map((m) => `<div class="flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}"><div class="max-w-[82%] px-3.5 py-2 rounded-2xl text-[13px] font-medium ${m.from === 'me' ? 'bg-[#0866ff] text-white' : 'bg-[#f0f2f5] text-slate-900'}">${m.text}</div></div>`).join('')}
        </div>
      </div>
      ${mode === 'buy' ? `
        <div class="shrink-0 bg-white border-t border-slate-100 px-3 py-2 flex items-center gap-1.5 overflow-x-auto">
          <button type="button" ${th.dealt || th.locked ? 'disabled' : ''} onclick="window.__fbmOffer('${th.id}', 10)" class="px-3 py-1.5 rounded-full border border-slate-200 text-xs font-bold shrink-0 cursor-pointer">Tawar -10%</button>
          <button type="button" ${th.dealt || th.locked ? 'disabled' : ''} onclick="window.__fbmOffer('${th.id}', 20)" class="px-3 py-1.5 rounded-full border border-slate-200 text-xs font-bold shrink-0 cursor-pointer">Tawar -20%</button>
          <button type="button" ${th.dealt || th.locked ? 'disabled' : ''} onclick="window.__fbmOffer('${th.id}', 30)" class="px-3 py-1.5 rounded-full border border-slate-200 text-xs font-bold shrink-0 cursor-pointer">Sadis -30%</button>
        </div>` : ''}`;
  }

  function renderFbmRoot() {
    const el = document.getElementById('view-fbmarket');
    if (!el) return;
    if (fbmPage === 'sell') el.innerHTML = renderSellPage();
    else if (fbmPage === 'local') el.innerHTML = renderExplorePage(true);
    else if (fbmPage === 'categories') el.innerHTML = renderCategoriesPage();
    else if (fbmPage === 'inbox') el.innerHTML = renderInboxPage();
    else if (fbmPage === 'listings') el.innerHTML = renderListingsPage();
    else if (fbmPage === 'inventory') el.innerHTML = renderInventoryPage();
    else if (fbmPage === 'chat_buy') el.innerHTML = renderChatRoom('buy');
    else if (fbmPage === 'chat_sell') el.innerHTML = renderChatRoom('sell');
    else el.innerHTML = renderExplorePage(false);
  }

  // Authentic myBCA mobile transfer receipt (inspired by classic Indonesian bank transfer slips)
  function makeRefNo() {
    let s = '';
    for (let i = 0; i < 16; i++) s += Math.floor(Math.random() * 10);
    return s;
  }

  function formatMymcbIdr(v) {
    const n = Math.max(0, Math.round(Number(v) || 0));
    return 'IDR ' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '.00';
  }

  function formatReceiptDate() {
    const dStr = (typeof window.getGameDateStr === 'function') ? window.getGameDateStr() : '25 Des 2026';
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    return `${dStr} ${hh}:${mm}:${ss}`;
  }

  function createAndShowReceipt(opts) {
    const fbd = ensureFbmState();
    const rec = {
      id: 'rcpt_' + Date.now(),
      ref: makeRefNo(),
      dateStr: formatReceiptDate(),
      kind: opts.kind || 'Pembelian', // 'Pembelian' | 'Penjualan'
      counterparty: String(opts.counterparty || 'PENGGUNA MARKETPLACE').toUpperCase(),
      toAcct: `${100 + Math.floor(Math.random() * 899)} - ${100 + Math.floor(Math.random() * 899)} - ${1000 + Math.floor(Math.random() * 8999)}`,
      fromAcct: '084 - 0** - **97',
      amount: Math.round(Number(opts.amount || 0)),
      fee: 0,
      note: opts.note || 'Marketplace WNI',
      method: opts.method || 'm-Transfer: BI-FAST'
    };
    fbd.receipts.unshift(rec);
    if (fbd.receipts.length > 50) fbd.receipts = fbd.receipts.slice(0, 50);
    showMymcbReceiptModal(rec);
    return rec;
  }

  function showMymcbReceiptModal(rec) {
    if (!rec || typeof window.openModal !== 'function') return;
    window.__lastMymcbReceiptText = [
      ((window.getBrandMode && window.getBrandMode()==='realism') ? 'myBCA mobile' : 'myMCB mobile') + ' - Bukti Transaksi',
      `Status: Transfer Berhasil (${rec.kind})`,
      `Tanggal: ${rec.dateStr}`,
      `NO REF: ${rec.ref}`,
      `${rec.kind === 'Penjualan' ? 'Pengirim' : 'Nama Penerima'}: ${rec.counterparty}`,
      `Rekening Tujuan: ${rec.toAcct}`,
      `Dari Rekening: ${rec.fromAcct}`,
      `Nominal: ${formatMymcbIdr(rec.amount)}`,
      `Biaya: IDR 0.00`,
      `Jenis Transfer: ${rec.method}`,
      `Berita: ${rec.note}`
    ].join('\n');

    const html = `
      <div class="mymcb-receipt-bg rounded-2xl border border-slate-200 p-4 text-left text-slate-800 shadow-inner space-y-3">
        <div class="text-center space-y-1">
          <div class="inline-flex items-center gap-1.5 text-[#005baa] font-black text-lg tracking-tight">
            <svg aria-hidden="true" focusable="false" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20"/></svg>
            <span>myBCA</span>
          </div>
          <div class="border-t border-dashed border-slate-300 my-1.5"></div>
          <div class="w-11 h-11 rounded-full border-[3px] border-[#009b90] bg-[#e6f7f5] text-[#009b90] flex items-center justify-center mx-auto my-2">
            <svg aria-hidden="true" focusable="false" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
          </div>
          <div class="text-[#005baa] font-extrabold text-sm">Transfer Berhasil</div>
          <div class="text-slate-900 font-black text-lg font-mono-id">${formatMymcbIdr(rec.amount)}</div>
          <div class="border-t border-dashed border-slate-300 my-1.5"></div>
        </div>
        <div class="text-[11px] space-y-1.5">
          <div class="text-[#005baa] font-extrabold text-xs mb-1">Detail Transaksi (${rec.kind})</div>
          <div class="flex justify-between gap-2"><span class="text-slate-500">Tanggal Transaksi</span><span class="font-bold text-slate-900 text-right">${rec.dateStr}</span></div>
          <div class="flex justify-between gap-2"><span class="text-slate-500">NO REF</span><span class="font-mono-id font-bold text-slate-900 text-right">${rec.ref}</span></div>
          <div class="flex justify-between gap-2"><span class="text-slate-500">${rec.kind === 'Penjualan' ? 'Nama Pengirim' : 'Nama Penerima'}</span><span class="font-extrabold text-slate-900 text-right">${rec.counterparty}</span></div>
          <div class="flex justify-between gap-2"><span class="text-slate-500">Rekening Tujuan</span><span class="font-mono-id font-bold text-slate-900 text-right">${rec.toAcct}</span></div>
          <div class="flex justify-between gap-2"><span class="text-slate-500">Dari Rekening</span><span class="font-mono-id font-bold text-slate-900 text-right">${rec.fromAcct}</span></div>
          <div class="flex justify-between gap-2"><span class="text-slate-500">Nominal</span><span class="font-mono-id font-extrabold text-slate-900 text-right">${formatMymcbIdr(rec.amount)}</span></div>
          <div class="flex justify-between gap-2"><span class="text-slate-500">Biaya</span><span class="font-mono-id font-bold text-slate-900 text-right">IDR 0.00</span></div>
          <div class="flex justify-between gap-2"><span class="text-slate-500">Jenis Transfer</span><span class="font-bold text-slate-900 text-right">${rec.method}</span></div>
          <div class="flex justify-between gap-2"><span class="text-slate-500">Berita</span><span class="font-bold text-slate-900 text-right truncate max-w-[190px]">${rec.note}</span></div>
        </div>
        <div class="text-[9.5px] text-slate-500 pt-1 border-t border-slate-200 leading-snug">
          Bukti transaksi sah <strong>myBCA mobile</strong> • Tercatat otomatis di mutasi rekening pemain.
        </div>
        <div class="grid grid-cols-2 gap-2 pt-1">
          <button type="button" onclick="if(navigator.clipboard)navigator.clipboard.writeText(window.__lastMymcbReceiptText||'');if(typeof showToast==='function')showToast('Bukti transaksi myBCA disalin!');" class="py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#005baa] text-xs font-extrabold cursor-pointer">Salin Bukti</button>
          <button type="button" onclick="if(typeof closeModal==='function')closeModal();" class="py-2 rounded-xl bg-[#005baa] hover:bg-blue-800 text-white text-xs font-extrabold cursor-pointer">OK</button>
        </div>
      </div>`;
    window.openModal('Struk myBCA mobile', html);
  }
  window.__showMymcbReceiptById = function(id) {
    const fbd = ensureFbmState();
    const rec = fbd.receipts.find((x) => x.id === id);
    if (rec) showMymcbReceiptModal(rec);
  };

  // Organic Monthly Buyer Offers: 10 chances per month × 5% probability each per active listing!
  window.tickFbmMonthlyOffers = function(months) {
    const fbd = ensureFbmState();
    const mCount = Math.max(1, Number(months || 1));
    const active = fbd.sellListings.filter((l) => l && l.status === 'Available');
    if (!active.length) return 0;
    let totalNew = 0;
    active.forEach((l) => {
      const checks = 10 * mCount;
      for (let i = 0; i < checks; i++) {
        if (Math.random() < 0.05) {
          const buyer = SELLERS[Math.floor(Math.random() * SELLERS.length)];
          const pct = 0.78 + Math.random() * 0.2; // 78%..98%
          const offerP = Math.max(50000, Math.round((l.price * pct) / 50000) * 50000);
          fbd.sellChats.unshift({
            id: 'sc_' + Date.now() + '_' + Math.floor(Math.random() * 9999),
            listingId: l.id,
            partner: buyer,
            title: l.title,
            photo: l.photo,
            desc: l.desc || '',
            price: offerP,
            unread: true,
            msgs: [{ from: 'buyer', text: `Halo kak, ${l.title} masih ada? Saya tawar ${fmtIdrDot(offerP)} lewat myBCA ya.` }]
          });
          totalNew++;
          // Cap max 8 pending chats per listing to stay tidy
          if (fbd.sellChats.filter((c) => c.listingId === l.id).length >= 8) break;
        }
      }
    });
    if (totalNew > 0) {
      if (typeof window.addLog === 'function') window.addLog('FBM', `${totalNew} tawaran pembeli baru masuk ke Inbox Penjualan Marketplace!`);
      if (typeof window.showToast === 'function') window.showToast(`${totalNew} tawaran baru masuk ke Marketplace!`);
      if (typeof window.saveState === 'function') window.saveState();
    }
    return totalNew;
  };

  function renderReceiptsSection() {
    const fbd = ensureFbmState();
    if (!fbd.receipts.length) return `<div class="p-3 rounded-xl bg-slate-50 text-slate-500 text-xs">Belum ada struk transaksi myBCA dari Marketplace.</div>`;
    return `<div class="space-y-2">${fbd.receipts.slice(0, 15).map((r) => `
      <button type="button" onclick="window.__showMymcbReceiptById('${r.id}')" class="w-full text-left p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-blue-50 flex items-center justify-between gap-2 cursor-pointer">
        <div class="min-w-0">
          <div class="font-bold text-xs text-slate-900 truncate">${r.kind}: ${r.note}</div>
          <div class="text-[10px] text-slate-500 font-mono-id">${r.dateStr} &bull; ${r.ref.slice(-6)}</div>
        </div>
        <span class="font-mono-id font-extrabold text-[11px] ${r.kind === 'Penjualan' ? 'text-emerald-600' : 'text-[#005baa]'} shrink-0">${r.kind === 'Penjualan' ? '+' : '-'}${fmtIdrDot(r.amount)}</span>
      </button>`).join('')}</div>`;
  }

  // Handlers
  window.__fbmGo = (p) => { fbmPage = p; renderFbmRoot(); };
  window.__fbmOpenInboxTab = (tab) => { fbmInboxTab = tab; fbmPage = 'inbox'; renderFbmRoot(); };
  window.__fbmOpenThread = (mode, id) => { fbmActiveId = id; fbmPage = mode === 'buy' ? 'chat_buy' : 'chat_sell'; renderFbmRoot(); };
  window.__fbmToggleSearch = () => { fbmSearchOpen = !fbmSearchOpen; renderFbmRoot(); };
  window.__fbmSetSearch = (v) => { fbmSearchQuery = String(v || ''); fbmShowCount = 40; renderFbmRoot(); };
  window.__fbmFilterCat = (c) => { fbmActiveCat = c; fbmShowCount = 40; fbmPage = 'explore'; renderFbmRoot(); };
  window.__fbmLoadMore = () => { fbmShowCount += 40; renderFbmRoot(); };

  window.__fbmOpenBuyChat = (catId) => {
    const fbd = ensureFbmState();
    const it = buildCatalog().find((x) => x.id === catId);
    if (!it) return;
    let th = fbd.buyChats.find((x) => x.catId === catId);
    if (!th) {
      th = {
        id: 'buy_' + Date.now() + '_' + Math.floor(Math.random() * 999),
        catId: it.id,
        partner: it.seller,
        title: it.title,
        cat: it.cat,
        kind: it.kind,
        cond: it.cond,
        noPaper: it.noPaper,
        year: it.year,
        color: it.color,
        km: it.km,
        photo: it.photo,
        desc: it.desc,
        price: it.price,
        origPrice: it.origPrice,
        unread: false,
        dealt: false,
        locked: false,
        msgs: [
          { from: 'me', text: 'Halo, apakah barang ini masih ada?' },
          { from: 'seller', text: `Masih ada kak! Lokasi di ${it.area} (${it.dist}). Bisa nego tipis atau langsung COD.` }
        ]
      };
      fbd.buyChats.unshift(th);
      if (typeof window.saveState === 'function') window.saveState();
    }
    fbmActiveId = th.id;
    fbmPage = 'chat_buy';
    renderFbmRoot();
  };

  window.__fbmOffer = (threadId, pct) => {
    const fbd = ensureFbmState();
    const th = fbd.buyChats.find((x) => x.id === threadId);
    if (!th || th.dealt || th.locked) return;
    const offerP = Math.round((th.origPrice * (100 - pct) / 100) / 50000) * 50000;
    th.msgs.push({ from: 'me', text: `Bisa ${fmtIdrDot(offerP)} (-${pct}%)?` });
    const chance = pct === 10 ? 0.8 : (pct === 20 ? 0.45 : 0.16);
    if (Math.random() < chance) {
      th.price = offerP; th.dealt = true;
      th.msgs.push({ from: 'seller', text: `Gas deal ${fmtIdrDot(offerP)}! Silakan pilih COD atau Beli Langsung.` });
    } else if (pct === 30) {
      th.locked = true;
      th.msgs.push({ from: 'seller', text: 'Jauh banget bos, belum bisa segitu.' });
    } else {
      const counter = Math.round((th.origPrice * (100 - Math.max(5, pct - 7)) / 100) / 50000) * 50000;
      th.price = counter;
      th.msgs.push({ from: 'seller', text: `Belum masuk kak, mentok ${fmtIdrDot(counter)} gimana?` });
    }
    if (typeof window.saveState === 'function') window.saveState();
    renderFbmRoot();
  };

  // REAL INTEGRATION: Vehicle -> Garasi, Mesin -> engineInventory, Properti -> realEstate, Gadget/Barang -> inventory!
  window.__fbmFinalizeBuy = (threadId, isCod) => {
    const fbd = ensureFbmState();
    const idx = fbd.buyChats.findIndex((x) => x.id === threadId);
    if (idx === -1 || !window.state) return;
    const th = fbd.buyChats[idx];
    if ((window.state.balance || 0) < th.price) return typeof window.showToast === 'function' && window.showToast('Saldo kurang!');

    if (isCod && th.noPaper && Math.random() < 0.2) {
      const fine = Math.min(window.state.balance, 2500000);
      window.state.balance -= fine;
      if (typeof window.addLog === 'function') window.addLog('FBM', `COD ${th.title} batal (unit bermasalah). Rugi ${fmtIdrDot(fine)}.`);
      if (typeof window.showToast === 'function') window.showToast(`COD gagal (-${fmtIdrDot(fine)}).`);
      fbd.buyChats.splice(idx, 1);
      if (typeof window.saveState === 'function') window.saveState();
      fbmPage = 'explore'; renderFbmRoot(); return;
    }

    window.state.balance -= th.price;
    let destMsg = '';

    if (th.cat === 'Kendaraan' || th.cat === 'Moge No Paper') {
      const rawVeh = {
        id: 'veh_fbm_' + Date.now() + '_' + Math.floor(Math.random() * 999),
        name: th.title,
        brand: th.title.split(' ')[1] || 'Used',
        category: th.kind === 'motor' ? 'motor' : 'mobil',
        plate: th.noPaper ? 'NO PAPER' : genRandomPlate(),
        price: th.price,
        currentValue: Math.round(th.price * 0.94),
        year: th.year || 2022,
        color: th.color || 'Hitam',
        km: th.km || 15000,
        photo: th.photo,
        noPaper: !!th.noPaper,
        condition: 82
      };
      const norm = (typeof window.normalizeVehicleRecord === 'function') ? window.normalizeVehicleRecord(rawVeh) : rawVeh;
      window.state.garage.push(norm);
      destMsg = 'masuk ke Garasi!';
    } else if (th.cat === 'Mesin') {
      window.state.engineInventory.push({ id: 'eng_' + Date.now(), title: th.title, price: th.price, photo: th.photo, cond: th.cond, desc: th.desc });
      destMsg = 'masuk ke Inventori Mesin!';
    } else if (th.cat === 'Properti') {
      window.state.realEstate.push({ uid: 're_fbm_' + Date.now(), name: th.title, cat: 'Komersial', city: window.state.city ? window.state.city.name : 'Jakarta', price: th.price, currentValue: th.price, rent: Math.round(th.price * 0.008), rented: true });
      destMsg = 'masuk ke Properti / Aset!';
    } else {
      window.state.inventory.push({ id: 'inv_' + Date.now(), name: th.title, cat: th.cat, price: th.price, photo: th.photo, cond: th.cond, desc: th.desc });
      destMsg = 'masuk ke Inventaris!';
    }

    fbd.buyChats.splice(idx, 1);
    if (typeof window.addMutasi === 'function') window.addMutasi(`FBM ${isCod ? 'COD' : 'Beli'}: ${th.title}`, th.price, 'out');
    if (typeof window.addLog === 'function') window.addLog('FBM', `${isCod ? 'COD' : 'Beli'} ${th.title} (${fmtIdrDot(th.price)}) — ${destMsg}`);
    if (typeof window.saveState === 'function') window.saveState();
    if (typeof window.renderHome === 'function') window.renderHome();
    if (typeof window.showToast === 'function') window.showToast(`${th.title} ${destMsg} (myBCA)`);
    fbmPage = 'inventory';
    renderFbmRoot();
    createAndShowReceipt({ kind: 'Pembelian', counterparty: th.partner || 'Penjual Marketplace', amount: th.price, note: `Beli ${th.title}`, method: isCod ? 'myBCA m-Transfer (COD)' : 'myBCA BI-FAST' });
  };

  window.__fbmOpenCreateModal = () => {
    if (typeof window.openModal !== 'function') return;
    ensureFbmState();
    const gar = window.state.garage || [];
    const inv = window.state.inventory || [];
    const eng = window.state.engineInventory || [];
    const est = window.state.realEstate || [];
    const optHtml = [
      ...gar.map((v, i) => `<option value="garage:${i}">[Garasi] ${v.name} — ${fmtIdrDot(v.currentValue || v.price || 0)}</option>`),
      ...inv.map((it, i) => `<option value="inventory:${i}">[Inventaris${it.source ? ' • ' + it.source : ''}] ${it.name} — ${fmtIdrDot(it.price || 0)}</option>`),
      ...eng.map((m, i) => `<option value="engine:${i}">[Mesin] ${m.title || m.name} — ${fmtIdrDot(m.price || 0)}</option>`),
      ...est.map((re, i) => `<option value="estate:${i}">[Properti] ${re.name} — ${fmtIdrDot(re.currentValue || re.price || 0)}</option>`)
    ].join('');
    if (!optHtml) {
      return window.openModal('Tidak Ada Barang', `<div class="text-xs text-slate-700 space-y-2 text-left"><p>Kamu wajib <strong>memiliki barangnya dulu</strong> sebelum bisa menjual di Marketplace.</p><p>Beli barang di <strong>Chopee</strong>, beli kendaraan di <strong>Dealer / Marketplace</strong>, atau beli <strong>Kavling SHM</strong> di Peta Kota.</p></div>`);
    }
    window.openModal('Pasang Listing Penjualan', `
      <div class="space-y-2.5 text-left text-xs text-slate-800">
        <div>
          <label class="font-bold text-[10px] text-slate-500 uppercase">Barang Milik Kamu (Wajib Punya)</label>
          <select id="fbmSellSrc" class="w-full mt-1 px-2.5 py-2 rounded-xl border border-slate-300 bg-white">${optHtml}</select>
        </div>
        <div>
          <label class="font-bold text-[10px] text-slate-500 uppercase">Kategori Barang</label>
          <select id="fbmSellCat" class="w-full mt-1 px-2.5 py-2 rounded-xl border border-slate-300 bg-white">
            <option value="Kendaraan">Kendaraan</option>
            <option value="Moge No Paper">Moge No Paper</option>
            <option value="Mesin">Mesin</option>
            <option value="Gadget">Gadget</option>
            <option value="Properti">Properti</option>
            <option value="Barang Aneh">Barang Aneh</option>
          </select>
        </div>
        <div>
          <label class="font-bold text-[10px] text-slate-500 uppercase">Deskripsi Lengkap</label>
          <textarea id="fbmSellDesc" rows="2" placeholder="Tulis kondisi, minus, kelengkapan surat/dus..." class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-300"></textarea>
        </div>
        <div>
          <label class="font-bold text-[10px] text-slate-500 uppercase">Harga Jual via myBCA (Rp)</label>
          <input id="fbmSellPrice" type="number" placeholder="Contoh: 25000000" class="w-full mt-1 px-3 py-2 rounded-xl border border-slate-300"/>
        </div>
        <div class="text-[10px] text-slate-500 bg-blue-50 border border-blue-200 rounded-lg p-2">
          Penawaran pembeli akan masuk organik tiap bulan (<strong>10x peluang / bulan, chance 5%</strong>). Pembayaran cair ke rekening <strong>myBCA</strong> + struk resmi.
        </div>
        <button type="button" onclick="window.__fbmPublishListing()" class="w-full py-2.5 rounded-xl bg-[#0866ff] text-white font-extrabold cursor-pointer">Publish ke Marketplace</button>
      </div>`);
  };

  window.__fbmPublishListing = () => {
    const fbd = ensureFbmState();
    const srcSel = document.getElementById('fbmSellSrc')?.value || '';
    const cat = document.getElementById('fbmSellCat')?.value || 'Gadget';
    const desc = (document.getElementById('fbmSellDesc')?.value || '').trim();
    let customPrice = Number(document.getElementById('fbmSellPrice')?.value || 0);
    if (!srcSel) return typeof window.showToast === 'function' && window.showToast('Wajib pilih barang yang kamu miliki!');
    if (!desc) return typeof window.showToast === 'function' && window.showToast('Tulis deskripsi barang dulu!');

    const [tp, idxStr] = srcSel.split(':');
    const idx = Number(idxStr);
    const ensureUid = (obj, prefix) => {
      if (!obj) return '';
      if (!obj.uid && !obj.id) obj._fbmUid = prefix + '_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
      return String(obj.uid || obj.id || obj._fbmUid);
    };
    let title = '', photo = VERIFIED_PRODUCTS[10].photo, sourceType = tp, sourceRef = idx, sourceUid = '';

    if (tp === 'garage' && window.state.garage[idx]) {
      const v = window.state.garage[idx];
      sourceUid = ensureUid(v, 'gar');
      title = v.name; photo = v.photo || VERIFIED_PRODUCTS[0].photo;
      if (!customPrice) customPrice = v.currentValue || v.price || 15000000;
    } else if (tp === 'inventory' && window.state.inventory[idx]) {
      const it = window.state.inventory[idx];
      sourceUid = ensureUid(it, 'inv');
      title = it.name; photo = it.photo || VERIFIED_PRODUCTS[10].photo;
      if (!customPrice) customPrice = it.price || 1000000;
    } else if (tp === 'engine' && window.state.engineInventory[idx]) {
      const m = window.state.engineInventory[idx];
      sourceUid = ensureUid(m, 'eng');
      title = m.title || m.name; photo = m.photo || VERIFIED_PRODUCTS[6].photo;
      if (!customPrice) customPrice = m.price || 15000000;
    } else if (tp === 'estate' && window.state.realEstate[idx]) {
      const re = window.state.realEstate[idx];
      sourceUid = ensureUid(re, 'est');
      title = re.name; photo = VERIFIED_PRODUCTS[12].photo;
      if (!customPrice) customPrice = re.currentValue || re.price || 350000000;
    } else {
      return typeof window.showToast === 'function' && window.showToast('Barang tidak ditemukan di inventaris!');
    }
    if (customPrice <= 0) return typeof window.showToast === 'function' && window.showToast('Isi harga jual yang valid!');
    if (typeof window.closeModal === 'function') window.closeModal();

    fbd.sellListings.unshift({
      id: 'sl_' + Date.now(), title, cat, desc, price: customPrice, photo, status: 'Available', sourceType, sourceRef, sourceUid
    });
    if (typeof window.saveState === 'function') window.saveState();
    fbmPage = 'listings';
    renderFbmRoot();
    if (typeof window.showToast === 'function') window.showToast('Listing tayang! Tunggu penawaran pembeli tiap bulan (10x/bln, chance 5%).');
  };

  window.__fbmQuickListFromAsset = (tp, idOrIdx) => {
    const fbd = ensureFbmState();
    const ensureUid = (obj, prefix) => {
      if (!obj) return '';
      if (!obj.uid && !obj.id) obj._fbmUid = prefix + '_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
      return String(obj.uid || obj.id || obj._fbmUid);
    };
    let title = '', price = 1000000, photo = VERIFIED_PRODUCTS[0].photo, sourceRef = -1, sourceUid = '';
    if (tp === 'garage') {
      const idx = window.state.garage.findIndex((v) => String(v.id || v.uid || v.name) === String(idOrIdx));
      if (idx === -1) return;
      const v = window.state.garage[idx];
      sourceUid = ensureUid(v, 'gar');
      title = v.name; price = v.currentValue || v.price || 15000000; photo = v.photo || photo; sourceRef = idx;
    } else if (tp === 'inventory') {
      const idx = window.state.inventory.findIndex((it) => String(it.id) === String(idOrIdx));
      if (idx === -1) return;
      const it = window.state.inventory[idx];
      sourceUid = ensureUid(it, 'inv');
      title = it.name; price = it.price || 1000000; photo = it.photo || photo; sourceRef = idx;
    } else if (tp === 'engine') {
      const idx = Number(idOrIdx);
      const m = window.state.engineInventory[idx];
      if (!m) return;
      sourceUid = ensureUid(m, 'eng');
      title = m.title || m.name; price = m.price || 15000000; photo = m.photo || VERIFIED_PRODUCTS[6].photo; sourceRef = idx;
    }
    const lid = 'sl_' + Date.now();
    fbd.sellListings.unshift({ id: lid, title, price, photo, status: 'Available', sourceType: tp, sourceRef, sourceUid });
    if (typeof window.saveState === 'function') window.saveState();
    fbmPage = 'listings'; renderFbmRoot();
    if (typeof window.showToast === 'function') window.showToast(`${title} tayang! Tunggu tawaran masuk tiap bulan.`);
  };

  window.__fbmAcceptSell = (listingId) => {
    const fbd = ensureFbmState();
    const l = fbd.sellListings.find((x) => x.id === listingId);
    if (!l || l.status === 'Sold') return;
    l.status = 'Sold';
    window.state.balance = (window.state.balance || 0) + l.price;
    const __rmByUid = (arr, uid, fallbackTitle, fallbackIdx) => {
      if (!Array.isArray(arr) || !arr.length) return false;
      if (uid) {
        const i = arr.findIndex((x) => x && String(x.uid || x.id || x._fbmUid || '') === String(uid));
        if (i !== -1) { arr.splice(i, 1); return true; }
      }
      if (fallbackTitle) {
        const j = arr.findIndex((x) => x && String(x.name || x.title || '') === String(fallbackTitle));
        if (j !== -1) { arr.splice(j, 1); return true; }
      }
      if (typeof fallbackIdx === 'number' && fallbackIdx >= 0 && arr[fallbackIdx]) {
        arr.splice(fallbackIdx, 1); return true;
      }
      return false;
    };
    if (l.sourceType === 'garage') __rmByUid(window.state.garage, l.sourceUid, l.title, l.sourceRef);
    if (l.sourceType === 'inventory') __rmByUid(window.state.inventory, l.sourceUid, l.title, l.sourceRef);
    if (l.sourceType === 'engine') __rmByUid(window.state.engineInventory, l.sourceUid, l.title, l.sourceRef);
    if (l.sourceType === 'estate') __rmByUid(window.state.realEstate, l.sourceUid, l.title, l.sourceRef);
    const buyerName = (fbd.sellChats.find((c) => c.listingId === listingId) || {}).partner || 'Pembeli Marketplace';
    fbd.sellChats = fbd.sellChats.filter((c) => c.listingId !== listingId);
    if (typeof window.addMutasi === 'function') window.addMutasi(`Jual FBM via myBCA: ${l.title}`, l.price, 'in');
    if (typeof window.addLog === 'function') window.addLog('FBM', `Berhasil menjual ${l.title} seharga ${fmtIdrDot(l.price)} via myBCA.`);
    if (typeof window.saveState === 'function') window.saveState();
    if (typeof window.renderHome === 'function') window.renderHome();
    if (typeof window.showToast === 'function') window.showToast(`Terjual! +${fmtIdrDot(l.price)} masuk myBCA.`);
    fbmPage = 'listings'; renderFbmRoot();
    createAndShowReceipt({ kind: 'Penjualan', counterparty: buyerName, amount: l.price, note: `Jual ${l.title}`, method: 'myBCA BI-FAST' });
  };

  window.__fbmSyncListings = function() {};
  window.__fbmCatalogCount = () => buildCatalog().length;
  renderFbmRoot.__fbmUpgraded = true;
  window.renderFBMarket = renderFbmRoot;
})();
