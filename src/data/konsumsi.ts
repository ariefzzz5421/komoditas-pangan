/**
 * Konsumsi pangan per kapita penduduk Indonesia.
 *
 * Sumber: Badan Pangan Nasional, "Rata-rata Konsumsi per Jenis Pangan Penduduk
 * Indonesia Nasional" tahun 2024 — turunan Susenas BPS.
 * https://data.badanpangan.go.id/datasetpublications/o5x/konsumsi_nasional
 *
 * KENAPA INI, BUKAN DATA PENJUALAN. Angka penjualan ritel bahan pokok Indonesia
 * tidak terbuka untuk publik — yang ada hanya riset pasar berbayar (Nielsen dan
 * sejenisnya). Konsumsi per kapita adalah ukuran resmi terdekat untuk "bahan
 * pokok yang paling banyak dibeli rumah tangga", dan datanya bisa dirujuk siapa
 * saja.
 *
 * Nilai belanja dihitung di aplikasi: konsumsi x harga live SP2KP. Itu taksiran
 * turunan, bukan angka resmi, dan di UI selalu ditulis begitu berikut rumusnya.
 */

export interface KonsumsiPangan {
  id: string;
  nama: string;
  kelompok: string;
  ikon: string;
  /** Kilogram per kapita per tahun. */
  kgPerKapita: number;
  /**
   * Varian SP2KP yang harganya dipakai untuk menaksir belanja.
   * null berarti tidak ada harga sepadan — barisnya tetap tampil di peringkat
   * volume, tapi tidak ikut peringkat belanja.
   */
  variantIdHarga: number | null;
  /** Catatan bila harga yang dipakai hanya mewakili, bukan padanan persis. */
  catatanHarga?: string;
}

export const TAHUN_KONSUMSI = 2024;

/** SUPAS 2025 BPS, dirilis Mei 2026. */
export const PENDUDUK = 284_670_000;
export const SUMBER_PENDUDUK = 'BPS — SUPAS 2025';

export const SUMBER_KONSUMSI = 'Badan Pangan Nasional (turunan Susenas BPS), 2024';
export const SUMBER_KONSUMSI_URL =
  'https://data.badanpangan.go.id/datasetpublications/o5x/konsumsi_nasional';

/**
 * Hanya komoditas tunggal yang dimasukkan. Baris agregat pada sumbernya
 * ("Padi-padian", "Pangan Hewani", "Sayuran dan buah", "Bumbu-Bumbuan") sengaja
 * dilewati supaya tidak dihitung dua kali dan tidak dibandingkan dengan barang
 * tunggal seolah setara.
 */
export const KONSUMSI: KonsumsiPangan[] = [
  { id: 'beras', nama: 'Beras', kelompok: 'Padi-padian', ikon: 'beras', kgPerKapita: 92.1, variantIdHarga: 52 },
  { id: 'ikan', nama: 'Ikan', kelompok: 'Pangan Hewani', ikon: 'ikan', kgPerKapita: 22.5, variantIdHarga: 30, catatanHarga: 'harga ikan kembung dipakai mewakili seluruh jenis ikan' },
  { id: 'terigu', nama: 'Terigu', kelompok: 'Padi-padian', ikon: 'terigu', kgPerKapita: 16.1, variantIdHarga: 26 },
  { id: 'daging-unggas', nama: 'Daging Unggas', kelompok: 'Pangan Hewani', ikon: 'ayam', kgPerKapita: 9.9, variantIdHarga: 27 },
  { id: 'minyak-sawit', nama: 'Minyak Sawit', kelompok: 'Minyak dan Lemak', ikon: 'minyak-curah', kgPerKapita: 9.5, variantIdHarga: 16 },
  { id: 'kedelai', nama: 'Kedelai', kelompok: 'Kacang-kacangan', ikon: 'kedelai', kgPerKapita: 9.1, variantIdHarga: 48, catatanHarga: 'termasuk yang dikonsumsi sebagai tahu dan tempe' },
  { id: 'singkong', nama: 'Singkong', kelompok: 'Umbi-umbian', ikon: 'ketela', kgPerKapita: 8.5, variantIdHarga: 47 },
  { id: 'telur', nama: 'Telur', kelompok: 'Pangan Hewani', ikon: 'telur', kgPerKapita: 7.2, variantIdHarga: 25 },
  { id: 'gula-pasir', nama: 'Gula Pasir', kelompok: 'Gula', ikon: 'gula', kgPerKapita: 5.5, variantIdHarga: 14 },
  { id: 'daging-ruminansia', nama: 'Daging Sapi & Kerbau', kelompok: 'Pangan Hewani', ikon: 'daging-sapi', kgPerKapita: 3.3, variantIdHarga: 19 },
  { id: 'ubi-jalar', nama: 'Ubi Jalar', kelompok: 'Umbi-umbian', ikon: 'ketela', kgPerKapita: 3.1, variantIdHarga: null },
  { id: 'susu', nama: 'Susu', kelompok: 'Pangan Hewani', ikon: 'susu', kgPerKapita: 2.6, variantIdHarga: null, catatanHarga: 'satuan susu di SP2KP per kemasan, tidak sepadan dengan kg' },
  { id: 'kentang', nama: 'Kentang', kelompok: 'Umbi-umbian', ikon: 'kentang', kgPerKapita: 2.5, variantIdHarga: 57 },
  { id: 'jagung', nama: 'Jagung', kelompok: 'Padi-padian', ikon: 'jagung', kgPerKapita: 1.5, variantIdHarga: 34 },
  { id: 'kelapa', nama: 'Kelapa', kelompok: 'Buah/biji berminyak', ikon: 'default', kgPerKapita: 1.0, variantIdHarga: null },
  { id: 'sagu', nama: 'Sagu', kelompok: 'Umbi-umbian', ikon: 'default', kgPerKapita: 0.6, variantIdHarga: null },
  { id: 'kacang-hijau', nama: 'Kacang Hijau', kelompok: 'Kacang-kacangan', ikon: 'kacang-hijau', kgPerKapita: 0.4, variantIdHarga: 46 },
  { id: 'minyak-kelapa', nama: 'Minyak Kelapa', kelompok: 'Minyak dan Lemak', ikon: 'minyak-curah', kgPerKapita: 0.4, variantIdHarga: null },
  { id: 'kacang-tanah', nama: 'Kacang Tanah', kelompok: 'Kacang-kacangan', ikon: 'kacang-tanah', kgPerKapita: 0.3, variantIdHarga: 45 },
  { id: 'kemiri', nama: 'Kemiri', kelompok: 'Buah/biji berminyak', ikon: 'default', kgPerKapita: 0.2, variantIdHarga: null },
];
