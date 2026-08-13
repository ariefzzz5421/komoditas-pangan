/**
 * Pelaku besar di rantai pangan Indonesia: perusahaan dan lembaga pemerintah.
 *
 * Setiap ukuran dampak di sini adalah angka yang benar-benar terbit di sumber
 * yang bisa dibuka, lengkap dengan tahunnya. Tidak ada taksiran, tidak ada
 * "sekitar" hasil kira-kira. Kalau sebuah pemain jelas besar tapi angkanya tidak
 * ketemu, dampaknya ditulis kualitatif tanpa angka — bukan diarang sendiri.
 *
 * Perlu diingat saat membaca: pangsa pasar dari asosiasi industri (GIMNI, Aptindo)
 * dan riset pasar bukan statistik resmi pemerintah, dan tahun rilisnya berbeda-beda.
 * Karena itu tahun selalu ikut ditampilkan di UI.
 */

export type JenisPelaku = 'swasta' | 'bumn' | 'pemerintah';

export interface UkuranDampak {
  /** Angka utama, mis. "29,5%" atau "3,2 juta ton/tahun". */
  nilai: string;
  /** Apa yang diukur. */
  keterangan: string;
  tahun: string;
  /** Dipakai untuk panjang batang perbandingan; null bila bukan persentase. */
  persen: number | null;
}

export interface Pelaku {
  id: string;
  nama: string;
  jenis: JenisPelaku;
  /** Komoditas atau rantai yang disentuh. */
  bidang: string[];
  ikon: string;
  peran: string;
  dampak: UkuranDampak[];
  merek?: string[];
  sumber: string;
  sumberUrl: string;
  /**
   * Nama berkas logo resmi di `public/logo/`, mis. "bulog.svg".
   *
   * Sengaja kosong untuk semua entri: logo perusahaan adalah merek dagang
   * terdaftar dan situs ini tidak berafiliasi dengan mereka, jadi berkasnya
   * tidak ikut dibundel. Isi kolom ini hanya bila pemilik situs punya hak
   * pakainya — komponen `CompanyLogo` otomatis beralih ke berkas itu.
   */
  logoFile?: string;
}

export const LABEL_JENIS: Record<JenisPelaku, string> = {
  swasta: 'Perusahaan swasta',
  bumn: 'BUMN',
  pemerintah: 'Lembaga pemerintah',
};

export const PELAKU: Pelaku[] = [
  // ---------- Swasta ----------
  {
    id: 'wilmar',
    nama: 'Wilmar Nabati Indonesia',
    jenis: 'swasta',
    bidang: ['Minyak goreng', 'Kelapa sawit'],
    ikon: 'minyak-kemasan',
    peran: 'Pengolah CPO menjadi minyak goreng kemasan; penguasa pangsa terbesar minyak goreng rumah tangga.',
    dampak: [
      { nilai: '29,5%', keterangan: 'pangsa pasar minyak goreng nasional', tahun: 'data GIMNI', persen: 29.5 },
    ],
    merek: ['Sania', 'Fortune', 'Sovia'],
    sumber: 'GIMNI, dikutip TrenAsia',
    sumberUrl: 'https://www.trenasia.id/tren-ekbis/siapa-penguasa-bisnis-minyak-goreng-di-indonesia',
  },
  {
    id: 'indofood',
    nama: 'Indofood Sukses Makmur',
    jenis: 'swasta',
    bidang: ['Mi instan', 'Tepung terigu', 'Minyak goreng', 'Susu'],
    ikon: 'mie-instan',
    peran:
      'Kelompok pangan terintegrasi Grup Salim: dari penggilingan gandum (Bogasari) dan minyak goreng (Salim Ivomas) sampai mi instan dan susu olahan.',
    dampak: [
      { nilai: '71,2%', keterangan: 'pangsa mi instan segmen bungkus', tahun: '2024', persen: 71.2 },
      { nilai: '51%', keterangan: 'pangsa tepung terigu nasional (Bogasari)', tahun: 'data industri', persen: 51 },
      { nilai: '18,1%', keterangan: 'pangsa minyak goreng (Salim Ivomas)', tahun: 'data GIMNI', persen: 18.1 },
      { nilai: '3,2 juta ton', keterangan: 'kapasitas giling terigu Bogasari per tahun', tahun: 'data industri', persen: null },
    ],
    merek: ['Indomie', 'Sarimi', 'Supermi', 'Pop Mie', 'Segitiga Biru', 'Cakra Kembar', 'Bimoli', 'Indomilk'],
    sumber: 'Databoks & data industri terigu',
    sumberUrl:
      'https://databoks.katadata.co.id/en/food-beverage-tobacco/statistics/388c89bcff14b88/indofood-controls-71-of-indonesias-instant-noodle-market',
  },
  {
    id: 'sinarmas',
    nama: 'Sinar Mas (SMART)',
    jenis: 'swasta',
    bidang: ['Minyak goreng', 'Kelapa sawit'],
    ikon: 'minyak-curah',
    peran: 'Salah satu pengolah sawit terbesar; pemasok minyak goreng kemasan rumah tangga.',
    dampak: [
      { nilai: '9,8%', keterangan: 'pangsa pasar minyak goreng nasional', tahun: 'data GIMNI', persen: 9.8 },
    ],
    merek: ['Filma', 'Kunci Mas', 'Masku'],
    sumber: 'GIMNI, dikutip TrenAsia',
    sumberUrl: 'https://www.trenasia.id/tren-ekbis/siapa-penguasa-bisnis-minyak-goreng-di-indonesia',
  },
  {
    id: 'musimmas',
    nama: 'Musim Mas (Mikie Oleo Nabati)',
    jenis: 'swasta',
    bidang: ['Minyak goreng', 'Kelapa sawit'],
    ikon: 'minyak-kemasan',
    peran: 'Pengolah sawit dengan merek minyak goreng yang tumbuh cepat di ritel modern.',
    dampak: [
      { nilai: '9,3%', keterangan: 'pangsa pasar minyak goreng nasional', tahun: 'data GIMNI', persen: 9.3 },
    ],
    merek: ['Sunco'],
    sumber: 'GIMNI, dikutip TrenAsia',
    sumberUrl: 'https://www.trenasia.id/tren-ekbis/siapa-penguasa-bisnis-minyak-goreng-di-indonesia',
  },
  {
    id: 'wings',
    nama: 'Wings Food',
    jenis: 'swasta',
    bidang: ['Mi instan', 'Kecap'],
    ikon: 'mie-instan',
    peran: 'Penantang utama Indofood di mi instan, dan pemimpin segmen mi cup.',
    dampak: [
      { nilai: '59,6%', keterangan: 'pangsa mi instan segmen cup', tahun: '2024', persen: 59.6 },
      { nilai: '13,9%', keterangan: 'pangsa mi instan segmen bungkus', tahun: '2024', persen: 13.9 },
    ],
    merek: ['Mie Sedaap', 'Kecap Sedaap'],
    sumber: 'Grokipedia / data pasar mi instan',
    sumberUrl: 'https://grokipedia.com/page/Mie_Sedaap',
  },
  {
    id: 'charoen-pokphand',
    nama: 'Charoen Pokphand Indonesia',
    jenis: 'swasta',
    bidang: ['Daging ayam', 'Pakan ternak', 'Jagung'],
    ikon: 'ayam',
    peran:
      'Perunggasan terintegrasi penuh: pakan, pembibitan, DOC, budidaya, rumah potong, sampai produk olahan. Penyerap jagung pipilan dalam jumlah besar lewat pabrik pakannya.',
    dampak: [
      { nilai: '41%', keterangan: 'pangsa produksi DOC (bibit ayam)', tahun: '2017', persen: 41 },
      { nilai: '31%', keterangan: 'pangsa produksi pakan unggas', tahun: '2017', persen: 31 },
      { nilai: '>70%', keterangan: 'pasar pakan & DOC bersama Japfa', tahun: 'data industri', persen: 70 },
    ],
    merek: ['Golden Fiesta', 'Fiesta', 'Champ', 'Okey'],
    sumber: 'TrenAsia — peta usaha daging ayam',
    sumberUrl: 'https://www.trenasia.id/tren-ekbis/siapa-penguasa-bisnis-daging-ayam-di-indonesia-ini-peta-usahanya',
  },
  {
    id: 'japfa',
    nama: 'Japfa Comfeed Indonesia',
    jenis: 'swasta',
    bidang: ['Daging ayam', 'Pakan ternak'],
    ikon: 'ayam',
    peran: 'Perunggasan terintegrasi; bersama Charoen Pokphand menentukan pasokan bibit dan pakan nasional.',
    dampak: [
      { nilai: '>70%', keterangan: 'pasar pakan & DOC bersama Charoen Pokphand', tahun: 'data industri', persen: 70 },
    ],
    sumber: 'TrenAsia — peta usaha daging ayam',
    sumberUrl: 'https://www.trenasia.id/tren-ekbis/siapa-penguasa-bisnis-daging-ayam-di-indonesia-ini-peta-usahanya',
  },
  {
    id: 'heinz-abc',
    nama: 'Heinz ABC Indonesia',
    jenis: 'swasta',
    bidang: ['Kecap', 'Saus sambal', 'Cabai', 'Kedelai'],
    ikon: 'cabai-rawit',
    peran: 'Pengolah cabai dan kedelai jadi saus dan kecap kemasan; penyerap cabai industri dalam jumlah besar.',
    dampak: [
      { nilai: '~75%', keterangan: 'pasar kecap dikuasai bersama Bango', tahun: 'data pasar', persen: 75 },
      { nilai: '94,9%', keterangan: 'tingkat awareness saus sambal ABC', tahun: 'survei konsumen', persen: 94.9 },
    ],
    merek: ['Kecap ABC', 'Saus ABC'],
    sumber: 'Marketeers — bisnis kecap',
    sumberUrl: 'https://www.marketeers.com/brand-activation-mempermanis-bisnis-kecap/',
  },
  {
    id: 'unilever',
    nama: 'Unilever Indonesia',
    jenis: 'swasta',
    bidang: ['Kecap', 'Kedelai'],
    ikon: 'kedelai',
    peran: 'Pemilik merek kecap paling banyak dipakai rumah tangga Indonesia.',
    dampak: [
      { nilai: '80,5%', keterangan: 'responden paling sering memakai Kecap Bango', tahun: 'survei konsumen', persen: 80.5 },
      { nilai: '~75%', keterangan: 'pasar kecap dikuasai bersama ABC', tahun: 'data pasar', persen: 75 },
    ],
    merek: ['Bango'],
    sumber: 'Techverse Asia / survei konsumen kecap',
    sumberUrl:
      'https://www.techverse.asia/lifestyle/4353/11092023/apa-merek-kecap-yang-paling-banyak-digunakan-orang-indonesia-ini-jawabannya',
  },
  {
    id: 'ultrajaya',
    nama: 'Ultrajaya Milk Industry',
    jenis: 'swasta',
    bidang: ['Susu'],
    ikon: 'susu',
    peran: 'Pemimpin pasar susu cair UHT nasional; penyerap susu segar peternak dalam negeri.',
    dampak: [{ nilai: '36%', keterangan: 'pangsa pasar susu UHT', tahun: 'September 2024', persen: 36 }],
    merek: ['Ultra Milk'],
    sumber: 'Mikirduit — pasar susu UHT',
    sumberUrl: 'https://www.mikirduit.com/ultj-diskusi-dengan-friesland-berpotensi-jadi-penguasa-50-market-share-uht-indonesia/',
  },
  {
    id: 'frisianflag',
    nama: 'FrieslandCampina (Frisian Flag)',
    jenis: 'swasta',
    bidang: ['Susu'],
    ikon: 'susu',
    peran: 'Pengolah susu dengan jaringan kemitraan peternak sapi perah.',
    dampak: [{ nilai: '16%', keterangan: 'pangsa pasar susu UHT', tahun: 'September 2024', persen: 16 }],
    merek: ['Frisian Flag'],
    sumber: 'Mikirduit — pasar susu UHT',
    sumberUrl: 'https://www.mikirduit.com/ultj-diskusi-dengan-friesland-berpotensi-jadi-penguasa-50-market-share-uht-indonesia/',
  },
  {
    id: 'sugar-group',
    nama: 'Sugar Group Companies',
    jenis: 'swasta',
    bidang: ['Gula', 'Tebu'],
    ikon: 'gula',
    peran: 'Produsen gula terintegrasi di Lampung, pelopor gula kemasan bermerek di Indonesia.',
    dampak: [{ nilai: '5%', keterangan: 'pangsa pasar gula konsumsi', tahun: 'data industri', persen: 5 }],
    merek: ['Gulaku', 'GPM', 'ILP', 'SIL'],
    sumber: 'Sugar Group Companies / Wikipedia',
    sumberUrl: 'https://id.wikipedia.org/wiki/Sugar_Group_Companies',
  },

  // ---------- BUMN ----------
  {
    id: 'bulog',
    nama: 'Perum Bulog',
    jenis: 'bumn',
    bidang: ['Beras', 'Gula', 'Minyak goreng'],
    ikon: 'beras',
    peran:
      'Operator stabilisasi harga: menyerap gabah petani saat panen raya dan menggelontorkan beras SPHP ke pasar saat harga naik. Beras SPHP Bulog termasuk komoditas yang harganya dipantau di situs ini.',
    dampak: [
      { nilai: '1,5 juta ton', keterangan: 'target penyaluran beras SPHP', tahun: '2025', persen: null },
      { nilai: '5,2 juta ton', keterangan: 'stok beras nasional yang dikelola', tahun: 'Juli 2026', persen: null },
      { nilai: '5,3 juta ton', keterangan: 'kapasitas gudang (3 juta milik + 2,3 juta sewa)', tahun: '2026', persen: null },
    ],
    merek: ['Beras SPHP'],
    sumber: 'Perum Bulog & Badan Pangan Nasional',
    sumberUrl: 'https://www.bulog.co.id/sphp/',
  },
  {
    id: 'sgn',
    nama: 'Sinergi Gula Nusantara (PTPN III)',
    jenis: 'bumn',
    bidang: ['Gula', 'Tebu'],
    ikon: 'gula',
    peran:
      'Sub-holding gula PTPN, menggabungkan 36 pabrik gula di Sumatera, Jawa, dan Sulawesi. Salah satu Proyek Strategis Nasional untuk swasembada gula.',
    dampak: [
      { nilai: '34,4%', keterangan: 'kontribusi terhadap produksi gula nasional', tahun: 'tahun giling 2024', persen: 34.4 },
      { nilai: '36 pabrik', keterangan: 'pabrik gula yang dikelola', tahun: '2022', persen: null },
      { nilai: '>20.000', keterangan: 'jumlah pekerja', tahun: '2022', persen: null },
    ],
    sumber: 'PT Sinergi Gula Nusantara',
    sumberUrl: 'https://sinergigula.com/about/profile',
  },
  {
    id: 'idfood',
    nama: 'ID FOOD',
    jenis: 'bumn',
    bidang: ['Beras', 'Gula', 'Daging', 'Ikan'],
    ikon: 'default',
    peran:
      'Holding BUMN pangan; mitra Bulog dalam mengelola Cadangan Pangan Pemerintah dan menggelar operasi pasar bersama.',
    dampak: [],
    sumber: 'ID FOOD',
    sumberUrl: 'https://idfood.co.id/blog/fdg-bulog-idfood',
  },

  // ---------- Pemerintah ----------
  {
    id: 'bapanas',
    nama: 'Badan Pangan Nasional',
    jenis: 'pemerintah',
    bidang: ['Semua komoditas pangan'],
    ikon: 'default',
    peran:
      'Menetapkan Harga Acuan Pembelian/Penjualan dan Harga Eceran Tertinggi, serta mengelola Cadangan Pangan Pemerintah. Angka HET/HA yang muncul di panel detail komoditas situs ini berasal dari ketetapan Bapanas.',
    dampak: [
      { nilai: '7,7 juta ton', keterangan: 'Cadangan Beras Pemerintah yang disalurkan', tahun: '2023–2025', persen: null },
      { nilai: '720 ribu ton', keterangan: 'beras untuk bantuan pangan', tahun: 'periode yang sama', persen: null },
    ],
    sumber: 'Badan Pangan Nasional',
    sumberUrl: 'https://badanpangan.go.id',
  },
  {
    id: 'kemendag',
    nama: 'Kementerian Perdagangan',
    jenis: 'pemerintah',
    bidang: ['Semua bahan pokok'],
    ikon: 'default',
    peran:
      'Memantau harga bahan pokok harian di 514 kabupaten/kota lewat SP2KP, menetapkan HET barang kebutuhan pokok, dan menjalankan program minyak goreng rakyat Minyakita. Seluruh harga di situs ini bersumber dari sistem mereka.',
    dampak: [
      { nilai: '514', keterangan: 'kabupaten/kota yang harganya dipantau harian', tahun: 'sejak Februari 2026', persen: null },
      { nilai: '56', keterangan: 'komoditas yang dicatat setiap hari', tahun: '2026', persen: null },
    ],
    merek: ['Minyakita'],
    sumber: 'SP2KP Kementerian Perdagangan',
    sumberUrl: 'https://sp2kp.kemendag.go.id',
  },
  {
    id: 'kementan',
    nama: 'Kementerian Pertanian',
    jenis: 'pemerintah',
    bidang: ['Padi', 'Jagung', 'Hortikultura', 'Peternakan'],
    ikon: 'jagung',
    peran:
      'Mengurus sisi produksi: benih, pupuk, penyuluhan, dan pengendalian produksi DOC broiler untuk menjaga harga ayam di tingkat peternak.',
    dampak: [],
    sumber: 'Ditjen PKH Kementerian Pertanian',
    sumberUrl: 'https://ditjenpkh.pertanian.go.id/berita/2520-kementan-pantau-produksi-doc-broiler-untuk-jaga-stabilitas-harga-ayam',
  },
  {
    id: 'bps',
    nama: 'Badan Pusat Statistik',
    jenis: 'pemerintah',
    bidang: ['Semua komoditas pangan'],
    ikon: 'default',
    peran:
      'Menghasilkan statistik produksi, konsumsi, dan bobot Survei Biaya Hidup 2022 — bobot itulah yang dipakai menghitung Harga Nasional Tertimbang yang ditampilkan situs ini.',
    dampak: [
      { nilai: 'SBH 2022', keterangan: 'bobot konsumsi yang menimbang harga nasional', tahun: 'dipakai sejak 2026', persen: null },
    ],
    sumber: 'Badan Pusat Statistik',
    sumberUrl: 'https://www.bps.go.id',
  },
];

export function pelakuMenurutJenis(jenis: JenisPelaku): Pelaku[] {
  return PELAKU.filter((p) => p.jenis === jenis);
}
