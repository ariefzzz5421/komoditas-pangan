/**
 * Pemetaan varian SP2KP -> ikon dan slug.
 *
 * Kunci utamanya `variant_id` karena stabil di API; nama varian sesekali berubah
 * ejaannya. `iconByKomoditas` menangani varian baru yang belum terdaftar supaya
 * tidak pernah muncul kartu tanpa ikon.
 */

export const ICON_BY_VARIANT: Record<number, string> = {
  1: 'beras', // Beras SPHP Bulog
  52: 'beras', // Beras Medium
  51: 'beras', // Beras Premium
  29: 'beras', // Beras Khusus
  14: 'gula', // Gula Pasir Curah
  15: 'gula', // Gula Pasir Kemasan
  16: 'minyak-curah', // Minyak Goreng Sawit Curah
  17: 'minyak-kemasan', // Minyak Goreng Sawit Kemasan Premium
  18: 'minyakita', // Minyakita
  19: 'daging-sapi', // Daging Sapi Paha Belakang
  21: 'daging-sapi', // Sandung Lamur
  22: 'daging-sapi', // Tetelan
  50: 'daging-sapi', // Sapi Impor Beku
  53: 'daging-sapi', // Paha Depan
  49: 'daging-kerbau',
  103: 'daging-babi',
  27: 'ayam', // Daging Ayam Ras
  43: 'ayam-kampung',
  25: 'telur', // Telur Ayam Ras
  44: 'telur-kampung',
  26: 'terigu',
  48: 'kedelai', // Kedelai Impor
  28: 'kedelai', // Kedelai Lokal
  35: 'tahu',
  36: 'tempe',
  2: 'cabai-keriting',
  9: 'cabai-besar',
  10: 'cabai-rawit',
  11: 'cabai-rawit-hijau',
  13: 'bawang-merah',
  38: 'bawang-putih',
  39: 'bawang-putih',
  37: 'bawang-bombai',
  34: 'jagung',
  20: 'ikan',
  23: 'ikan',
  24: 'ikan',
  30: 'ikan',
  40: 'udang',
  41: 'garam',
  42: 'mie-instan',
  31: 'susu',
  32: 'susu',
  33: 'susu',
  45: 'kacang-tanah',
  46: 'kacang-hijau',
  47: 'ketela',
  54: 'pisang',
  55: 'jeruk',
  56: 'tomat',
  57: 'kentang',
  58: 'kangkung',
  5: 'sawi',
  4: 'kacang-panjang',
  3: 'ketimun',
  102: 'buncis',
};

/** Cadangan berbasis nama komoditas untuk varian yang belum dipetakan. */
export const ICON_BY_KOMODITAS: Record<string, string> = {
  Beras: 'beras',
  Gula: 'gula',
  'Minyak Sawit': 'minyak-kemasan',
  'Daging Ruminansia': 'daging-sapi',
  'Daging Ayam': 'ayam',
  'Daging Babi': 'daging-babi',
  'Telur Ayam': 'telur',
  'Tepung Terigu': 'terigu',
  Kedelai: 'kedelai',
  Cabai: 'cabai-rawit',
  Bawang: 'bawang-merah',
  Jagung: 'jagung',
  Ikan: 'ikan',
  Udang: 'udang',
  Garam: 'garam',
  'Mie Instan': 'mie-instan',
  Susu: 'susu',
  'Kacang-Kacangan': 'kacang-tanah',
  'Ketela Pohon': 'ketela',
  Pisang: 'pisang',
  Jeruk: 'jeruk',
  Tomat: 'tomat',
  Kentang: 'kentang',
  Kangkung: 'kangkung',
  'Sawi Hijau': 'sawi',
  'Kacang Panjang': 'kacang-panjang',
  Ketimun: 'ketimun',
  Buncis: 'buncis',
};

export function pickIcon(variantId: number, komoditas: string): string {
  return ICON_BY_VARIANT[variantId] ?? ICON_BY_KOMODITAS[komoditas] ?? 'default';
}

/**
 * Kelompok besar untuk filter dan pewarnaan. Diurutkan dari yang paling spesifik
 * karena pencocokannya memakai `find`.
 */
export const KATEGORI: { id: string; label: string; komoditas: string[] }[] = [
  { id: 'beras', label: 'Beras & Serealia', komoditas: ['Beras', 'Jagung', 'Tepung Terigu', 'Ketela Pohon', 'Mie Instan'] },
  { id: 'protein', label: 'Protein Hewani', komoditas: ['Daging Ruminansia', 'Daging Ayam', 'Daging Babi', 'Telur Ayam', 'Ikan', 'Udang', 'Susu'] },
  { id: 'bumbu', label: 'Bumbu & Hortikultura', komoditas: ['Cabai', 'Bawang', 'Tomat', 'Kentang', 'Kangkung', 'Sawi Hijau', 'Kacang Panjang', 'Ketimun', 'Buncis', 'Pisang', 'Jeruk'] },
  { id: 'dapur', label: 'Kebutuhan Dapur', komoditas: ['Minyak Sawit', 'Gula', 'Garam', 'Kedelai', 'Kacang-Kacangan'] },
];

export function pickKategori(komoditas: string): string {
  return KATEGORI.find((k) => k.komoditas.includes(komoditas))?.id ?? 'dapur';
}
