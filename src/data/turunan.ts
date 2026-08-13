/**
 * Produk jadi dari tiap komoditas setelah diolah.
 *
 * Ini data rujukan, bukan statistik: rantai pengolahan agroindustri yang sudah
 * mapan dan bisa diperiksa di publikasi Kementerian Perindustrian, Kementerian
 * Pertanian, dan buku teknologi pangan. Tidak ada angka produksi atau pangsa
 * pasar di sini — yang seperti itu butuh sumber statistik tersendiri, dan
 * menaruh angka tanpa sumber justru merusak kepercayaan bagian lain situs ini.
 *
 * Dipakai untuk menjawab satu pertanyaan: sekarung komoditas ini berubah jadi
 * apa saja sebelum sampai ke rak toko.
 */

export type KategoriTurunan = 'pangan' | 'bumbu' | 'industri' | 'pakan' | 'energi';

export const LABEL_KATEGORI: Record<KategoriTurunan, string> = {
  pangan: 'Pangan olahan',
  bumbu: 'Bumbu & penyedap',
  industri: 'Produk industri',
  pakan: 'Pakan ternak',
  energi: 'Energi & bahan bakar',
};

/**
 * Merek yang beredar di pasar Indonesia, beserta pemiliknya.
 *
 * Hanya dicantumkan bila SUMBER MEREK DAN PEMILIKNYA sama-sama terverifikasi.
 * Merek terkenal yang kepemilikannya tidak sempat diperiksa sengaja tidak
 * dimasukkan — lebih baik daftarnya pendek tapi benar.
 */
export interface Merek {
  nama: string;
  perusahaan: string;
}

export interface ProdukTurunan {
  nama: string;
  kategori: KategoriTurunan;
  /** Penjelasan singkat; muncul sebagai keterangan di bawah nama produk. */
  catatan?: string;
  merek?: Merek[];
}

export interface RantaiOlahan {
  id: string;
  komoditas: string;
  ikon: string;
  /** Bentuk mentah yang masuk pabrik/penggilingan. */
  bahanMentah: string;
  /**
   * Varian SP2KP yang berkaitan, supaya panel detail komoditas bisa menampilkan
   * rantai ini. Satu rantai bisa menyangkut beberapa varian (mis. semua jenis beras).
   */
  variantIds: number[];
  produk: ProdukTurunan[];
}

export const RANTAI: RantaiOlahan[] = [
  {
    id: 'padi',
    komoditas: 'Padi',
    ikon: 'beras',
    bahanMentah: 'gabah kering giling',
    variantIds: [1, 29, 51, 52],
    produk: [
      {
        nama: 'Beras giling',
        kategori: 'pangan',
        catatan: 'hasil utama penggilingan',
        merek: [{ nama: 'Beras SPHP', perusahaan: 'Perum Bulog' }],
      },
      {
        nama: 'Tepung beras',
        kategori: 'pangan',
        catatan: 'bahan kue basah, bihun, rempeyek',
        merek: [{ nama: 'Rose Brand', perusahaan: 'Budi Starch & Sweetener' }],
      },
      { nama: 'Bihun & kwetiau', kategori: 'pangan' },
      { nama: 'Beras pecah kulit', kategori: 'pangan', catatan: 'beras merah, dedak masih menempel' },
      { nama: 'Bekatul', kategori: 'pakan', catatan: 'lapisan dedak, juga jadi minyak bekatul' },
      { nama: 'Sekam', kategori: 'energi', catatan: 'bahan bakar tungku, arang sekam, media tanam' },
    ],
  },
  {
    id: 'jagung',
    komoditas: 'Jagung',
    ikon: 'jagung',
    bahanMentah: 'jagung pipilan kering',
    variantIds: [34],
    produk: [
      { nama: 'Pakan ternak', kategori: 'pakan', catatan: 'penyerap terbesar jagung nasional' },
      { nama: 'Tepung maizena', kategori: 'pangan', catatan: 'pati jagung, pengental masakan' },
      { nama: 'Tepung jagung', kategori: 'pangan' },
      { nama: 'Minyak jagung', kategori: 'pangan' },
      { nama: 'Sirup fruktosa (HFS)', kategori: 'industri', catatan: 'pemanis minuman kemasan' },
      { nama: 'Bioetanol', kategori: 'energi' },
    ],
  },
  {
    id: 'kelapa-sawit',
    komoditas: 'Kelapa Sawit',
    ikon: 'minyak-kemasan',
    bahanMentah: 'tandan buah segar (TBS)',
    variantIds: [16, 17, 18],
    produk: [
      {
        nama: 'Minyak goreng sawit',
        kategori: 'pangan',
        catatan: 'curah maupun kemasan',
        merek: [
          { nama: 'Sania', perusahaan: 'Wilmar Nabati Indonesia' },
          { nama: 'Fortune', perusahaan: 'Wilmar Nabati Indonesia' },
          { nama: 'Sovia', perusahaan: 'Wilmar Nabati Indonesia' },
          { nama: 'Bimoli', perusahaan: 'Salim Ivomas Pratama (Grup Salim)' },
          { nama: 'Filma', perusahaan: 'SMART — Sinar Mas' },
          { nama: 'Kunci Mas', perusahaan: 'SMART — Sinar Mas' },
          { nama: 'Sunco', perusahaan: 'Mikie Oleo Nabati — Musim Mas' },
        ],
      },
      {
        nama: 'Minyakita',
        kategori: 'pangan',
        catatan: 'merek minyak goreng rakyat program Kementerian Perdagangan, diisi banyak produsen',
      },
      { nama: 'Margarin & shortening', kategori: 'pangan' },
      { nama: 'Lemak cokelat tiruan', kategori: 'pangan', catatan: 'pengganti lemak kakao di industri cokelat' },
      { nama: 'Sabun & deterjen', kategori: 'industri', catatan: 'dari minyak inti sawit' },
      { nama: 'Oleokimia', kategori: 'industri', catatan: 'bahan kosmetik, lilin, pelumas' },
      { nama: 'Biodiesel (FAME)', kategori: 'energi', catatan: 'campuran solar program B40' },
      { nama: 'Bungkil inti sawit', kategori: 'pakan' },
    ],
  },
  {
    id: 'tebu',
    komoditas: 'Tebu',
    ikon: 'gula',
    bahanMentah: 'batang tebu',
    variantIds: [14, 15],
    produk: [
      {
        nama: 'Gula kristal putih',
        kategori: 'pangan',
        catatan: 'gula konsumsi rumah tangga',
        merek: [
          { nama: 'Gulaku', perusahaan: 'Sugar Group Companies' },
          { nama: 'GPM · ILP · SIL', perusahaan: 'Sugar Group Companies' },
          { nama: 'Rose Brand', perusahaan: 'Budi Starch & Sweetener' },
        ],
      },
      { nama: 'Gula rafinasi', kategori: 'industri', catatan: 'untuk pabrik makanan & minuman' },
      { nama: 'Molase (tetes tebu)', kategori: 'industri', catatan: 'bahan MSG, ragi, alkohol' },
      { nama: 'Bioetanol', kategori: 'energi' },
      { nama: 'Ampas (bagasse)', kategori: 'energi', catatan: 'bahan bakar boiler pabrik & bahan kertas' },
      { nama: 'Blotong', kategori: 'pakan', catatan: 'endapan nira, jadi pupuk organik' },
    ],
  },
  {
    id: 'kedelai',
    komoditas: 'Kedelai',
    ikon: 'kedelai',
    bahanMentah: 'kedelai biji kering',
    variantIds: [28, 48, 35, 36],
    produk: [
      { nama: 'Tahu', kategori: 'pangan' },
      { nama: 'Tempe', kategori: 'pangan', catatan: 'fermentasi dengan ragi Rhizopus' },
      {
        nama: 'Kecap',
        kategori: 'bumbu',
        catatan: 'manis maupun asin',
        merek: [
          { nama: 'Bango', perusahaan: 'Unilever Indonesia' },
          { nama: 'ABC', perusahaan: 'Heinz ABC Indonesia' },
          { nama: 'Sedaap', perusahaan: 'Wings Food' },
          { nama: 'Indofood', perusahaan: 'Indofood Sukses Makmur' },
        ],
      },
      { nama: 'Tauco', kategori: 'bumbu' },
      { nama: 'Susu kedelai', kategori: 'pangan' },
      { nama: 'Minyak kedelai', kategori: 'pangan' },
      { nama: 'Bungkil kedelai', kategori: 'pakan', catatan: 'sisa perasan minyak, protein pakan unggas' },
    ],
  },
  {
    id: 'singkong',
    komoditas: 'Singkong',
    ikon: 'ketela',
    bahanMentah: 'umbi singkong segar',
    variantIds: [47],
    produk: [
      { nama: 'Tepung tapioka', kategori: 'pangan', catatan: 'pati singkong, bahan bakso dan cilok' },
      { nama: 'Mocaf', kategori: 'pangan', catatan: 'tepung singkong terfermentasi, pengganti terigu' },
      { nama: 'Keripik singkong', kategori: 'pangan' },
      { nama: 'Kerupuk', kategori: 'pangan' },
      { nama: 'Gaplek', kategori: 'pangan', catatan: 'singkong dikeringkan, tahan simpan' },
      { nama: 'Sorbitol & dekstrin', kategori: 'industri' },
      { nama: 'Bioetanol', kategori: 'energi' },
    ],
  },
  {
    id: 'cabai',
    komoditas: 'Cabai',
    ikon: 'cabai-rawit',
    bahanMentah: 'cabai segar',
    variantIds: [2, 9, 10, 11],
    produk: [
      {
        nama: 'Saus sambal',
        kategori: 'bumbu',
        merek: [
          { nama: 'ABC', perusahaan: 'Heinz ABC Indonesia' },
          { nama: 'Indofood', perusahaan: 'Indofood Sukses Makmur' },
          { nama: 'Sasa', perusahaan: 'Sasa Inti' },
        ],
      },
      { nama: 'Sambal kemasan', kategori: 'bumbu' },
      { nama: 'Cabai bubuk', kategori: 'bumbu' },
      { nama: 'Cabai kering', kategori: 'bumbu', catatan: 'cara awet klasik saat panen melimpah' },
      { nama: 'Cabai blok beku', kategori: 'bumbu', catatan: 'dipakai industri mi instan & katering' },
      { nama: 'Oleoresin capsicum', kategori: 'industri', catatan: 'ekstrak pedas untuk pangan & farmasi' },
    ],
  },
  {
    id: 'bawang-merah',
    komoditas: 'Bawang Merah',
    ikon: 'bawang-merah',
    bahanMentah: 'umbi bawang merah',
    variantIds: [13],
    produk: [
      { nama: 'Bawang goreng', kategori: 'bumbu' },
      { nama: 'Bawang merah bubuk', kategori: 'bumbu' },
      { nama: 'Pasta bawang', kategori: 'bumbu', catatan: 'bumbu dasar industri katering' },
      { nama: 'Bawang irisan kering', kategori: 'bumbu', catatan: 'bumbu mi instan' },
      { nama: 'Minyak atsiri bawang', kategori: 'industri' },
    ],
  },
  {
    id: 'bawang-putih',
    komoditas: 'Bawang Putih',
    ikon: 'bawang-putih',
    bahanMentah: 'umbi bawang putih',
    variantIds: [38, 39],
    produk: [
      { nama: 'Bawang putih bubuk', kategori: 'bumbu' },
      { nama: 'Pasta bawang putih', kategori: 'bumbu' },
      { nama: 'Bawang hitam', kategori: 'pangan', catatan: 'difermentasi lambat pada suhu hangat' },
      { nama: 'Ekstrak bawang putih', kategori: 'industri', catatan: 'bahan suplemen' },
    ],
  },
  {
    id: 'daging-ayam',
    komoditas: 'Daging Ayam',
    ikon: 'ayam',
    bahanMentah: 'ayam ras hidup',
    variantIds: [27, 43],
    produk: [
      { nama: 'Karkas & potongan', kategori: 'pangan' },
      {
        nama: 'Nugget',
        kategori: 'pangan',
        merek: [
          { nama: 'Golden Fiesta', perusahaan: 'Charoen Pokphand Indonesia' },
          { nama: 'Fiesta', perusahaan: 'Charoen Pokphand Indonesia' },
          { nama: 'Champ', perusahaan: 'Charoen Pokphand Indonesia' },
          { nama: 'Okey', perusahaan: 'Charoen Pokphand Indonesia' },
        ],
      },
      { nama: 'Sosis ayam', kategori: 'pangan' },
      { nama: 'Bakso ayam', kategori: 'pangan' },
      { nama: 'Abon ayam', kategori: 'pangan' },
      { nama: 'Tepung tulang & bulu', kategori: 'pakan' },
    ],
  },
  {
    id: 'daging-sapi',
    komoditas: 'Daging Sapi',
    ikon: 'daging-sapi',
    bahanMentah: 'karkas sapi',
    variantIds: [19, 21, 22, 49, 50, 53],
    produk: [
      { nama: 'Daging segar & beku', kategori: 'pangan' },
      { nama: 'Kornet', kategori: 'pangan' },
      { nama: 'Sosis & bakso sapi', kategori: 'pangan' },
      { nama: 'Dendeng', kategori: 'pangan' },
      { nama: 'Abon sapi', kategori: 'pangan' },
      { nama: 'Gelatin', kategori: 'industri', catatan: 'dari kulit dan tulang' },
      { nama: 'Kulit samak', kategori: 'industri', catatan: 'bahan sepatu dan tas' },
    ],
  },
  {
    id: 'telur',
    komoditas: 'Telur Ayam',
    ikon: 'telur',
    bahanMentah: 'telur ayam segar',
    variantIds: [25, 44],
    produk: [
      { nama: 'Telur asin', kategori: 'pangan' },
      { nama: 'Mayones', kategori: 'bumbu' },
      { nama: 'Tepung telur', kategori: 'industri', catatan: 'bahan roti & kue skala pabrik' },
      { nama: 'Roti & kue', kategori: 'pangan' },
      { nama: 'Cangkang telur giling', kategori: 'pakan', catatan: 'sumber kalsium pakan' },
    ],
  },
  {
    id: 'ikan',
    komoditas: 'Ikan',
    ikon: 'ikan',
    bahanMentah: 'ikan segar hasil tangkap & budidaya',
    variantIds: [20, 23, 24, 30],
    produk: [
      { nama: 'Ikan segar & beku', kategori: 'pangan' },
      { nama: 'Ikan asin', kategori: 'pangan' },
      { nama: 'Pindang', kategori: 'pangan' },
      { nama: 'Bakso & otak-otak ikan', kategori: 'pangan' },
      { nama: 'Kerupuk ikan', kategori: 'pangan' },
      { nama: 'Abon ikan', kategori: 'pangan' },
      { nama: 'Ikan kaleng', kategori: 'pangan' },
      { nama: 'Tepung ikan', kategori: 'pakan', catatan: 'protein pakan unggas & ikan budidaya' },
    ],
  },
  {
    id: 'kelapa',
    komoditas: 'Kelapa',
    ikon: 'default',
    bahanMentah: 'buah kelapa',
    variantIds: [],
    produk: [
      { nama: 'Santan', kategori: 'pangan', catatan: 'segar maupun kemasan' },
      { nama: 'Minyak kelapa & VCO', kategori: 'pangan' },
      { nama: 'Kopra', kategori: 'industri', catatan: 'daging kelapa dikeringkan, bahan baku minyak' },
      { nama: 'Nata de coco', kategori: 'pangan', catatan: 'fermentasi air kelapa' },
      { nama: 'Gula kelapa', kategori: 'pangan' },
      { nama: 'Sabut & arang tempurung', kategori: 'industri', catatan: 'keset, jok, karbon aktif' },
    ],
  },
  {
    id: 'terigu',
    komoditas: 'Tepung Terigu',
    ikon: 'terigu',
    bahanMentah: 'gandum impor',
    variantIds: [26],
    produk: [
      {
        nama: 'Mi instan',
        kategori: 'pangan',
        catatan: 'penyerap terigu terbesar di Indonesia — 14,68 miliar porsi pada 2024',
        merek: [
          { nama: 'Indomie', perusahaan: 'Indofood Sukses Makmur' },
          { nama: 'Sarimi', perusahaan: 'Indofood Sukses Makmur' },
          { nama: 'Supermi', perusahaan: 'Indofood Sukses Makmur' },
          { nama: 'Pop Mie', perusahaan: 'Indofood Sukses Makmur' },
          { nama: 'Mie Sedaap', perusahaan: 'Wings Food' },
        ],
      },
      {
        nama: 'Tepung terigu kemasan',
        kategori: 'pangan',
        merek: [
          { nama: 'Segitiga Biru', perusahaan: 'Bogasari — Indofood' },
          { nama: 'Cakra Kembar', perusahaan: 'Bogasari — Indofood' },
          { nama: 'Kunci Biru', perusahaan: 'Bogasari — Indofood' },
          { nama: 'Lencana Merah', perusahaan: 'Bogasari — Indofood' },
        ],
      },
      { nama: 'Roti & kue', kategori: 'pangan' },
      { nama: 'Biskuit', kategori: 'pangan' },
      { nama: 'Gorengan & tepung bumbu', kategori: 'pangan' },
      { nama: 'Bran & pollard', kategori: 'pakan', catatan: 'sisa penggilingan gandum' },
    ],
  },
  {
    id: 'kentang',
    komoditas: 'Kentang',
    ikon: 'kentang',
    bahanMentah: 'umbi kentang',
    variantIds: [57],
    produk: [
      { nama: 'Keripik kentang', kategori: 'pangan' },
      { nama: 'Kentang goreng beku', kategori: 'pangan' },
      { nama: 'Tepung & pati kentang', kategori: 'pangan' },
      { nama: 'Kentang tumbuk instan', kategori: 'pangan' },
    ],
  },
  {
    id: 'kacang-tanah',
    komoditas: 'Kacang Tanah',
    ikon: 'kacang-tanah',
    bahanMentah: 'kacang tanah biji',
    variantIds: [45],
    produk: [
      { nama: 'Kacang goreng & sangrai', kategori: 'pangan' },
      { nama: 'Selai kacang', kategori: 'pangan' },
      { nama: 'Bumbu pecel & gado-gado', kategori: 'bumbu' },
      { nama: 'Minyak kacang', kategori: 'pangan' },
      { nama: 'Bungkil kacang', kategori: 'pakan' },
    ],
  },
  {
    id: 'susu',
    komoditas: 'Susu',
    ikon: 'susu',
    bahanMentah: 'susu segar',
    variantIds: [31, 32, 33],
    produk: [
      {
        nama: 'Susu cair & UHT',
        kategori: 'pangan',
        merek: [
          { nama: 'Ultra Milk', perusahaan: 'Ultrajaya Milk Industry' },
          { nama: 'Frisian Flag', perusahaan: 'FrieslandCampina' },
          { nama: 'Indomilk', perusahaan: 'Indolakto — Indofood' },
        ],
      },
      { nama: 'Susu bubuk', kategori: 'pangan' },
      {
        nama: 'Susu kental manis',
        kategori: 'pangan',
        merek: [
          { nama: 'Frisian Flag', perusahaan: 'FrieslandCampina' },
          { nama: 'Indomilk', perusahaan: 'Indolakto — Indofood' },
          { nama: 'Carnation', perusahaan: 'Nestlé' },
        ],
      },
      { nama: 'Keju', kategori: 'pangan' },
      { nama: 'Yogurt', kategori: 'pangan' },
      { nama: 'Mentega', kategori: 'pangan' },
      { nama: 'Es krim', kategori: 'pangan' },
    ],
  },
];

/** Rantai olahan yang menyangkut satu varian SP2KP, untuk panel detail komoditas. */
export function cariRantai(variantId: number): RantaiOlahan | undefined {
  return RANTAI.find((r) => r.variantIds.includes(variantId));
}
