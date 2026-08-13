# Komoditas Pangan

Pemantau harga dan produksi komoditas pangan Indonesia: harga harian bahan pokok
di 38 provinsi, papan peringkat komoditas menurut volume produksi nasional, dan
peta sebaran interaktif — harga per provinsi maupun daerah asal produksinya.

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

```bash
npm run build && npm start   # produksi
npm run lint                 # eslint
npx tsc --noEmit             # typecheck
```

## Dari mana datanya

Situs ini memakai dua jenis data dengan sifat yang berbeda, dan perbedaan itu
ditampilkan terus terang ke pengunjung.

### 1. Harga — live, harian

Sumber: **API publik SP2KP Kementerian Perdagangan**
(`https://api-sp2kp.kemendag.go.id`). Terbuka tanpa autentikasi.

| Endpoint | Dipakai untuk |
|---|---|
| `/report/api/latest-price-dates` | tanggal data terakhir + tanggal pembanding |
| `/report/api/hnt?tanggal=…` | harga seluruh komoditas pada satu tanggal |
| `/report/api/hnt?variant_id=…` | riwayat harga satu komoditas (grafik tren) |
| `/report/api/average-price/province-comparison?tanggal=…&variant_id=…` | sebaran harga 38 provinsi (peta) |
| `/report/api/het-ha/latest?variant_id=…` | harga acuan pemerintah (HET/HA) |
| `/master/api/wilayah/provinsi` | daftar nama & kode provinsi |

Angka yang ditampilkan adalah **HNT (Harga Nasional Tertimbang)** dengan bobot
konsumsi SBH 2022 BPS, agregasi dari 514 kabupaten/kota — indikator resmi yang
dipakai Kemendag sejak Februari 2026.

Catatan teknis yang perlu diketahui saat menyentuh `src/lib/sp2kp.ts`:

- **Header `referer` wajib.** Tanpa itu WAF Kemendag membalas halaman HTML
  "Request Rejected" dengan status 200 — bukan JSON. Karena itu isi balasannya
  diperiksa, bukan cuma status kodenya.
- **Parameter rentang tanggal diabaikan** pada `/report/api/hnt`. Hanya
  `tanggal` dan `variant_id` yang dihormati; pemotongan rentang dilakukan di sisi
  aplikasi.
- **Koneksi kadang gagal handshake** (`UND_ERR_CONNECT_TIMEOUT`) meski layanannya
  sehat, jadi tiap permintaan diulang sampai tiga kali dengan jeda menanjak.
- Balasan dibungkus cache Next selama satu jam; harga upstream hanya berubah
  harian.

Kalau upstream tetap tak terjangkau, halaman jatuh ke `src/data/snapshot.json`
dan memasang label **"Mode cadangan"** lengkap dengan tanggal rekamannya —
pengunjung tidak pernah melihat angka lama tanpa keterangan.

> Panel Harga Bapanas (`panelharga.badanpangan.go.id`) sempat jadi kandidat
> sumber, tetapi sedang dalam pemeliharaan dan API-nya membalas 401 untuk semua
> endpoint.

### 2. Riwayat panjang (5 & 10 tahun) — PIHPS Bank Indonesia

Riwayat HNT Kemendag **baru dimulai 1 Februari 2024** (~2,5 tahun), jadi rentang
5 dan 10 tahun tidak bisa datang dari sana. Untuk itu dipakai **PIHPS Bank
Indonesia** (`bi.go.id/hargapangan`), yang menyimpan survei harga pasar
tradisional sejak Maret 2017 — 113 titik bulanan untuk 15 komoditas.

Direkam saat build oleh `scripts/build-riwayat-panjang.mjs` ke
`src/data/riwayat-panjang.json`, bukan diambil saat pengunjung membuka halaman:
satu permintaan ke PIHPS memakan ~15 detik dan datanya cuma bertambah sebulan
sekali.

> **Kedua sumber harga tidak pernah disambung jadi satu garis.** PIHPS mensurvei
> pasar tradisional; HNT menimbang 514 kab/kota dengan bobot konsumsi SBH 2022.
> Menyambungnya akan memunculkan lompatan yang terbaca sebagai gejolak harga
> padahal cuma pergantian metodologi. UI selalu menampilkan sumber mana yang
> sedang digambar.

Komoditas yang tidak ada di PIHPS — Beras SPHP Bulog, Minyakita, Tepung Terigu,
Kedelai Impor — tombol 5/10 tahunnya diredupkan dengan keterangan sebabnya,
bukan menampilkan grafik kosong tanpa penjelasan.

### 3. Belanja bahan pokok — konsumsi resmi × harga live

Peringkat "bahan pokok yang paling banyak dibeli" berdiri di atas **konsumsi per
kapita** Badan Pangan Nasional 2024 (turunan Susenas BPS), bukan data penjualan.

> **Kenapa bukan data penjualan.** Angka penjualan ritel bahan pokok Indonesia
> tidak terbuka untuk publik — yang tersedia hanya riset pasar berbayar. Konsumsi
> per kapita adalah ukuran resmi terdekat, dan sumbernya bisa diperiksa siapa saja.

Nilai belanjanya dihitung di aplikasi: `konsumsi per kapita × harga HNT hari ini`.
Itu **taksiran turunan**, bukan angka resmi — rumusnya ditulis apa adanya di bawah
tabel, dan angkanya ikut bergerak setiap harga berubah. Volume nasional memakai
penduduk SUPAS 2025 BPS (284,67 juta).

Komoditas yang harganya tidak terdata di SP2KP hari itu (nilainya 0, bukan gratis)
dikeluarkan dari peringkat belanja dan disebut namanya satu per satu, tapi tetap
muncul di tab volume konsumsi.

### 4. Produk turunan & merek pasar — data rujukan

`src/data/turunan.ts` memetakan 18 komoditas ke produk jadinya setelah diolah,
dikelompokkan jadi pangan, bumbu, produk industri, pakan, dan energi — lengkap
dengan **merek yang benar-benar beredar di pasar** (Bimoli, Sunco, Sania, Filma,
Indomie, Mie Sedaap, Segitiga Biru, Bango, ABC, Gulaku, Ultra Milk, Fiesta, …).

Aturannya: merek hanya dicantumkan bila **nama dan perusahaan pemiliknya
sama-sama terverifikasi**. Merek terkenal yang kepemilikannya tidak sempat
diperiksa sengaja tidak dimasukkan — lebih baik daftarnya pendek tapi benar.

Rantai pengolahannya sendiri **tanpa angka produksi per produk**: data seperti
itu butuh sumber statistik tersendiri.

### 5. Pelaku rantai pangan — perusahaan & pemerintah

`src/data/pelaku.ts` memuat 19 pelaku: 12 perusahaan swasta, 3 BUMN, dan 4
lembaga pemerintah, masing-masing dengan ukuran dampak yang bisa dikutip.

Contoh: Wilmar 29,5% pangsa minyak goreng (GIMNI), Indofood 71,2% mi instan
segmen bungkus (2024) dan 51% terigu lewat Bogasari, Charoen Pokphand 41% DOC,
Bulog 5,2 juta ton stok beras nasional (Juli 2026), Bapanas 7,7 juta ton CBP
disalurkan 2023–2025, Kemendag memantau 514 kab/kota lewat SP2KP.

Dua hal yang dijaga berkas ini:

- **Setiap angka membawa tahun dan sumbernya**, karena pangsa pasar dari asosiasi
  industri dan riset pasar bukan statistik resmi dan tanggal rilisnya berbeda-beda.
- Pelaku yang jelas besar tapi angkanya tidak ketemu ditulis **tanpa angka**, dan
  UI menyatakan itu terang-terangan — bukan ditaksir sendiri.

### 6. Produksi — tahunan, dikurasi manual

Statistik produksi hanya terbit setahun sekali dan BPS tidak menyediakan API
terbuka tanpa kunci, jadi angkanya dikurasi di `src/data/produksi.ts`. Aturan
yang dipegang berkas itu:

- setiap komoditas membawa **sumber dan tahunnya sendiri**, ditampilkan di UI;
- angka turunan (bukan kutipan langsung) diberi tanda lewat kolom `catatan`;
- provinsi yang angkanya tidak ada di publikasi resmi **dibiarkan kosong** dan
  digambar sebagai "tanpa data" di peta — tidak ditebak atau diinterpolasi.

Sumber utama: publikasi BPS dan Kementerian Pertanian tahun 2024.

## Skrip data

```bash
npm run build:geo        # unduh + sederhanakan GeoJSON 38 provinsi (1,2 MB -> 173 KB)
npm run build:snapshot   # rekam ulang harga terakhir sebagai cadangan offline
npm run build:riwayat    # rekam ulang riwayat bulanan 10 tahun dari PIHPS (~4 menit)
npm run refresh:data     # ketiganya
```

`build:geo` menyederhanakan garis pantai dengan Douglas-Peucker dan membuang
pulau mikro yang tidak terlihat pada zoom nasional. Jalankan ulang kalau ada
pemekaran provinsi.

## Struktur

```
src/
  app/
    page.tsx              # susunan halaman (server component)
    api/peta/             # proksi sebaran harga per provinsi
    api/riwayat/          # proksi riwayat harga + harga acuan
  lib/
    sp2kp.ts              # klien upstream: retry, cache, fallback snapshot
    riwayat.ts            # pemilih sumber per rentang + hitung perubahan
    skala-warna.ts        # skala sekuensial & divergen untuk peta/grafik
    format.ts             # format rupiah, ton, tanggal Indonesia
  data/
    produksi.ts           # dataset produksi terkurasi + sumbernya
    konsumsi.ts           # konsumsi per kapita + padanan harga per komoditas
    turunan.ts            # produk jadi tiap komoditas + merek pasar
    pelaku.ts             # perusahaan, BUMN, lembaga pemerintah + dampaknya
    commodity-meta.ts     # pemetaan varian -> ikon & kelompok
    snapshot.json         # dibuat otomatis; jangan disunting manual
    riwayat-panjang.json  # dibuat otomatis; riwayat bulanan PIHPS
  components/
    IndonesiaMap.tsx      # choropleth SVG, pan/zoom, tanpa dependensi peta
    CommodityIcon.tsx     # ~35 ikon vektor buatan sendiri
    Logo.tsx              # logo: batang harga menanjak + bulir padi
    TrendChart.tsx        # grafik garis, harian & bulanan
    AngkaBerjalan.tsx     # angka menghitung naik saat muncul
    SaatTampil.tsx        # pemunculan saat tergulir (IntersectionObserver)
```

## Catatan desain

**Ikon** semuanya vektor buatan sendiri di kanvas 24×24, bukan raster: tajam di
layar retina, tanpa permintaan jaringan tambahan, dan warnanya konsisten di mode
terang maupun gelap.

**Peta** digambar langsung dari GeoJSON sebagai SVG, tanpa Leaflet/MapLibre dan
tanpa tile server eksternal — jadi tidak ada dependensi jaringan pihak ketiga.
Indonesia melintang di khatulistiwa sehingga proyeksi ekuirektangular polos sudah
cukup akurat (distorsi di bawah 2% pada lintang terjauh).

**Logo** menggabungkan dua hal yang dilacak situs ini: tiga batang menanjak
berujung bulat — bentuk kapsulnya mengingatkan pada bulir padi sekaligus terbaca
sebagai grafik harga — dengan batang tertinggi berwarna emas panen yang
menumbuhkan daun. Digambar tebal di kanvas 32×32 supaya tetap terbaca sebagai
favicon 16 px, dengan garis tren tipis menghubungkan puncak batang.

**Logo perusahaan tidak dibundel.** Logo Indofood, Unilever, Nestlé, Wilmar,
Bulog dan lainnya adalah merek dagang terdaftar, dan situs ini tidak berafiliasi
dengan mereka — menaruh berkasnya ke repo publik akan memindahkan risiko hukum
ke pemilik situs. Yang dipakai adalah monogram buatan sendiri: inisial di atas
warna yang diturunkan dari nama (bukan dari warna merek asli), sehingga seluruh
kartu terlihat satu keluarga tanpa meniru identitas siapa pun.

Kalau Anda punya hak pakainya, isi `logoFile` pada entri di `src/data/pelaku.ts`
dan taruh berkasnya di `public/logo/` — `CompanyLogo` otomatis memakainya.

**Animasi** semuanya di bawah 420 ms dan punya alasan: kartu masuk berurutan
untuk mengarahkan pandangan, batang leaderboard tumbuh dari nol untuk menegaskan
bahwa panjangnya yang dibandingkan, garis grafik menggambar dirinya sendiri saat
rentang diganti, dan angka besar menghitung naik agar mata tertarik ke nilai yang
baru berubah. Semuanya menghormati `prefers-reduced-motion` — dan elemen yang
beranimasi masuk tetap **terlihat** saat gerak dimatikan, bukan ikut hilang.

Pemunculan saat digulir (`SaatTampil`) punya dua jaring pengaman supaya isi tidak
pernah tersembunyi permanen: blok `<noscript>` di layout mengembalikan opacity
bila JavaScript mati, dan penghitung waktu 1,5 detik memunculkan paksa bila
IntersectionObserver tak kunjung memicu.

**Tata letak** memakai satu pembungkus `Seksi` untuk semua bagian, sehingga jarak
vertikalnya dijamin seragam 64 px — sebelumnya sebagian seksi dibungkus dan
sebagian tidak, menghasilkan jarak 48–80 px. Isi yang sudah berupa kumpulan kartu
dirender tanpa panel berbingkai (`panel={false}`) agar tidak muncul kotak di dalam
kotak.

**Warna** mengikuti palet data-viz yang sudah divalidasi: sekuensial satu warna
untuk magnitudo (volume produksi), divergen biru↔merah dengan titik tengah abu
untuk polaritas (harga terhadap median nasional). Panah naik/turun **selalu**
disertai bentuk dan angka bertanda — pasangan hijau/merah tidak terbedakan oleh
mata deutan, jadi warna tidak pernah jadi satu-satunya penanda.

## Batasan

- Situs ini bukan situs resmi pemerintah. Untuk keperluan resmi, rujuk langsung
  ke sumbernya.
- Sebaran produksi per provinsi belum lengkap untuk semua komoditas; cakupannya
  ditampilkan apa adanya ("N dari 38 provinsi terverifikasi").
- Harga adalah agregat nasional/provinsi, bukan harga di pasar tertentu.
- Nilai belanja bahan pokok adalah taksiran (konsumsi × harga), bukan angka
  penjualan. Data penjualan ritel Indonesia tidak terbuka untuk publik.
- Daftar produk turunan bersifat rujukan dan tidak memuat angka produksi.
- Pangsa pasar perusahaan berasal dari asosiasi industri dan riset pasar, bukan
  statistik resmi pemerintah, dengan tahun rilis yang berbeda-beda.
- Daftar pelaku tidak lengkap: hanya yang ukuran dampaknya bisa dikutip dari
  sumber terbuka. Merek hanya dicantumkan bila pemiliknya terverifikasi.
