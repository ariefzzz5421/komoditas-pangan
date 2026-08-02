/**
 * Volume produksi komoditas pangan nasional dan sebaran provinsinya.
 *
 * BERBEDA DENGAN DATA HARGA. Harga di situs ini live dari API SP2KP Kemendag;
 * angka produksi di bawah ini adalah statistik TAHUNAN yang memang hanya terbit
 * setahun sekali, dan BPS tidak menyediakan API terbuka tanpa kunci. Jadi angka
 * ini dikurasi manual dari publikasi resmi, setiap entri membawa sumbernya
 * sendiri, dan tahunnya selalu ditampilkan ke pengunjung.
 *
 * Aturan yang dipegang saat menyusun berkas ini: hanya angka yang benar-benar
 * ada di publikasi resmi yang dimasukkan. Provinsi yang tidak terverifikasi
 * dibiarkan kosong dan digambar sebagai "tanpa data" di peta — bukan ditebak.
 */

export interface SebaranProvinsi {
  provinsi: string;
  /** Ton per tahun. */
  volume: number;
}

export interface ProduksiKomoditas {
  id: string;
  nama: string;
  /** Bentuk hasil yang diukur, mis. "gabah kering giling" — penting agar angka tidak salah baca. */
  bentuk: string;
  ikon: string;
  /** Produksi nasional dalam ton. */
  volumeNasional: number;
  tahun: number;
  sumber: string;
  sumberUrl: string;
  /** Catatan bila angkanya turunan/perkiraan, bukan kutipan langsung. */
  catatan?: string;
  /**
   * Provinsi produsen terverifikasi, urut dari terbesar. Sengaja tidak selalu 38
   * provinsi — hanya yang angkanya ada di publikasi.
   */
  sentra: SebaranProvinsi[];
  /** true bila `sentra` mencakup seluruh 38 provinsi. */
  sentraLengkap: boolean;
}

export const TAHUN_PRODUKSI = 2024;

export const PRODUKSI: ProduksiKomoditas[] = [
  {
    id: 'padi',
    nama: 'Padi',
    bentuk: 'gabah kering giling (GKG)',
    ikon: 'beras',
    volumeNasional: 53_140_000,
    tahun: 2024,
    sumber: 'BPS, Berita Resmi Statistik (Angka Tetap) Februari 2025',
    sumberUrl:
      'https://www.bps.go.id/en/pressrelease/2025/02/03/2414/pada-2024--luas-panen-padi-mencapai-sekitar-10-05-juta-hektare-dengan-produksi-padi-sebanyak-53-14-juta-ton-gabah-kering-giling--gkg--.html',
    sentra: [
      { provinsi: 'Jawa Timur', volume: 9_270_000 },
      { provinsi: 'Jawa Tengah', volume: 8_890_000 },
      { provinsi: 'Jawa Barat', volume: 8_630_000 },
    ],
    sentraLengkap: false,
  },
  {
    id: 'kelapa-sawit',
    nama: 'Kelapa Sawit',
    bentuk: 'minyak sawit mentah (CPO)',
    ikon: 'minyak-kemasan',
    volumeNasional: 45_440_000,
    tahun: 2024,
    sumber: 'Kementerian Pertanian — Outlook Kelapa Sawit',
    sumberUrl: 'https://satudata.pertanian.go.id/details/publikasi/696',
    catatan: 'Bahan baku minyak goreng sawit, termasuk Minyakita.',
    sentra: [],
    sentraLengkap: false,
  },
  {
    id: 'tebu',
    nama: 'Tebu',
    bentuk: 'tebu digiling',
    ikon: 'gula',
    volumeNasional: 33_216_613,
    tahun: 2024,
    sumber: 'Industri gula nasional, tahun giling 2024',
    sumberUrl: 'https://lingkarinews.id/berita/read/perkembangan-industri-gula-tahun-2020-hingga-2025',
    sentra: [],
    sentraLengkap: false,
  },
  {
    id: 'jagung',
    nama: 'Jagung',
    bentuk: 'pipilan kering',
    ikon: 'jagung',
    volumeNasional: 15_207_141,
    tahun: 2024,
    sumber: 'BPS — Luas Panen dan Produksi Jagung di Indonesia 2024',
    sumberUrl:
      'https://www.bps.go.id/en/publication/2025/08/15/2bb49a0af17ec89ac16971de/luas-panen-dan-produksi-jagung-di-indonesia-2024.html',
    sentra: [
      { provinsi: 'Jawa Timur', volume: 4_494_969 },
      { provinsi: 'Jawa Tengah', volume: 2_586_896 },
      { provinsi: 'Sumatera Utara', volume: 1_370_961 },
      { provinsi: 'Nusa Tenggara Barat', volume: 1_153_426 },
      { provinsi: 'Sulawesi Selatan', volume: 1_128_088 },
    ],
    sentraLengkap: false,
  },
  {
    id: 'telur-ayam',
    nama: 'Telur Ayam Ras',
    bentuk: 'telur',
    ikon: 'telur',
    volumeNasional: 6_340_000,
    tahun: 2024,
    sumber: 'BPS — Peternakan Dalam Angka',
    sumberUrl:
      'https://www.bps.go.id/id/publication/2024/12/20/522e07b24c7bbeb1c19b0a4e/livestock-in-figures-2024.html',
    sentra: [],
    sentraLengkap: false,
  },
  {
    id: 'daging-ayam',
    nama: 'Daging Ayam Ras',
    bentuk: 'karkas ayam pedaging',
    ikon: 'ayam',
    volumeNasional: 3_830_000,
    tahun: 2024,
    sumber: 'BPS — Peternakan Dalam Angka',
    sumberUrl:
      'https://www.bps.go.id/id/publication/2024/12/20/522e07b24c7bbeb1c19b0a4e/livestock-in-figures-2024.html',
    catatan:
      'Sentra populasi ayam pedaging terkonsentrasi di Jawa Barat (22,7%), Jawa Tengah (19,6%), Jawa Timur (13,3%) dan Banten (5,9%).',
    sentra: [],
    sentraLengkap: false,
  },
  {
    id: 'gula',
    nama: 'Gula Kristal Putih',
    bentuk: 'gula konsumsi',
    ikon: 'gula',
    volumeNasional: 2_465_739,
    tahun: 2024,
    sumber: 'Industri gula nasional, tahun giling 2024',
    sumberUrl: 'https://lingkarinews.id/berita/read/perkembangan-industri-gula-tahun-2020-hingga-2025',
    sentra: [],
    sentraLengkap: false,
  },
  {
    id: 'bawang-merah',
    nama: 'Bawang Merah',
    bentuk: 'umbi basah',
    ikon: 'bawang-merah',
    volumeNasional: 2_085_979,
    tahun: 2024,
    sumber: 'BPS — Statistik Indonesia 2025',
    sumberUrl: 'https://www.bps.go.id',
    sentra: [
      { provinsi: 'Jawa Tengah', volume: 608_351 },
      { provinsi: 'Jawa Timur', volume: 476_660 },
      { provinsi: 'Sulawesi Selatan', volume: 235_102 },
      { provinsi: 'Sumatera Barat', volume: 230_718 },
      { provinsi: 'Jawa Barat', volume: 199_892 },
      { provinsi: 'Nusa Tenggara Barat', volume: 159_885 },
      { provinsi: 'Sumatera Utara', volume: 58_070 },
      { provinsi: 'Bali', volume: 35_099 },
      { provinsi: 'Daerah Istimewa Yogyakarta', volume: 33_312 },
      { provinsi: 'Aceh', volume: 13_174 },
    ],
    sentraLengkap: false,
  },
  {
    id: 'cabai-rawit',
    nama: 'Cabai Rawit',
    bentuk: 'cabai segar',
    ikon: 'cabai-rawit',
    volumeNasional: 1_564_975,
    tahun: 2024,
    sumber: 'BPS — Produksi Tanaman Sayuran menurut Provinsi 2024',
    sumberUrl:
      'https://www.bps.go.id/en/statistics-table/3/ZUhFd1JtZzJWVVpqWTJsV05XTllhVmhRSzFoNFFUMDkjMw==/produksi-tanaman-sayuran-menurut-provinsi-dan-jenis-tanaman.html',
    sentra: [
      { provinsi: 'Jawa Timur', volume: 568_975 },
      { provinsi: 'Jawa Tengah', volume: 248_080 },
      { provinsi: 'Jawa Barat', volume: 163_756 },
      { provinsi: 'Nusa Tenggara Barat', volume: 94_155 },
      { provinsi: 'Sumatera Utara', volume: 83_583 },
      { provinsi: 'Aceh', volume: 64_092 },
      { provinsi: 'Jambi', volume: 43_579 },
      { provinsi: 'Sulawesi Selatan', volume: 36_128 },
      { provinsi: 'Sumatera Barat', volume: 27_921 },
      { provinsi: 'Bengkulu', volume: 24_208 },
    ],
    sentraLengkap: false,
  },
  {
    id: 'cabai-besar',
    nama: 'Cabai Besar',
    bentuk: 'cabai segar',
    ikon: 'cabai-besar',
    volumeNasional: 1_469_100,
    tahun: 2024,
    sumber: 'BPS — Produksi Tanaman Sayuran menurut Provinsi 2024',
    sumberUrl:
      'https://www.bps.go.id/en/statistics-table/3/ZUhFd1JtZzJWVVpqWTJsV05XTllhVmhRSzFoNFFUMDkjMw==/produksi-tanaman-sayuran-menurut-provinsi-dan-jenis-tanaman.html',
    catatan:
      'Total nasional diturunkan dari pangsa Jawa Barat (324,23 ribu ton = 22,07% produksi nasional), bukan kutipan angka langsung.',
    sentra: [
      { provinsi: 'Jawa Barat', volume: 324_230 },
      { provinsi: 'Jawa Tengah', volume: 201_810 },
    ],
    sentraLengkap: false,
  },
  {
    id: 'daging-sapi',
    nama: 'Daging Sapi & Kerbau',
    bentuk: 'karkas',
    ikon: 'daging-sapi',
    volumeNasional: 488_217,
    tahun: 2024,
    sumber: 'Kementerian Pertanian / BPS',
    sumberUrl: 'https://www.bps.go.id/id/statistics-table/2/NDgwIzI=/produksi-daging-sapi-menurut-provinsi.html',
    sentra: [],
    sentraLengkap: false,
  },
];

/** Sepuluh besar untuk papan peringkat, sudah urut dari volume terbesar. */
export const TOP_10 = [...PRODUKSI].sort((a, b) => b.volumeNasional - a.volumeNasional).slice(0, 10);

/**
 * Komoditas yang punya sebaran provinsi — hanya ini yang bisa digambar di peta
 * produksi. Diurutkan dari cakupan provinsi terbanyak supaya pilihan bawaan peta
 * adalah yang petanya paling berisi, bukan yang paling banyak kotak abu.
 */
export const PRODUKSI_BERPETA = PRODUKSI.filter((p) => p.sentra.length > 0).sort(
  (a, b) => b.sentra.length - a.sentra.length || b.volumeNasional - a.volumeNasional,
);

export function cariProduksi(id: string): ProduksiKomoditas | undefined {
  return PRODUKSI.find((p) => p.id === id);
}
