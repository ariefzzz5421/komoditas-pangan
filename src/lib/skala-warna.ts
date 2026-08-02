/**
 * Skala warna untuk peta dan grafik.
 *
 * Nilainya diambil dari palet data-viz yang sudah divalidasi (uji pita
 * kecerahan, lantai kroma, pemisahan buta warna, dan kontras terhadap
 * permukaan). Aturan yang dipegang:
 *
 *   - magnitudo (volume produksi)  -> sekuensial satu warna, terang ke gelap
 *   - polaritas (harga vs rata-rata nasional) -> divergen biru<->merah,
 *     titik tengah abu netral, bukan warna ketiga
 *
 * Panah naik/turun memakai warna status. Pasangan hijau/merah tidak lolos uji
 * buta warna deutan, jadi di UI keduanya WAJIB selalu tampil bersama panah dan
 * angka bertanda — warna hanya penguat, tidak pernah satu-satunya penanda.
 */

/** Ramp biru sekuensial, langkah 100 (paling terang) sampai 700 (paling gelap). */
export const RAMP_BIRU = [
  '#cde2fb', '#b7d3f6', '#9ec5f4', '#86b6ef', '#6da7ec',
  '#5598e7', '#3987e5', '#2a78d6', '#256abf', '#1c5cab',
  '#184f95', '#104281', '#0d366b',
] as const;

export const WARNA = {
  seri: '#2a78d6',
  seriGelap: '#3987e5',
  netral: '#f0efec',
  netralGelap: '#383835',
  kosong: '#e4e4e0',
  kosongGelap: '#2c2c2a',
  naik: '#d03b3b', // status "critical" — harga naik memberatkan konsumen
  turun: '#0ca30c', // status "good"
  garisBantu: '#e1e0d9',
  garisBantuGelap: '#2c2c2a',
  tinta: '#898781',
} as const;

function campur(a: string, b: string, t: number): string {
  const pecah = (h: string) => [
    parseInt(h.slice(1, 3), 16),
    parseInt(h.slice(3, 5), 16),
    parseInt(h.slice(5, 7), 16),
  ];
  const [r1, g1, b1] = pecah(a);
  const [r2, g2, b2] = pecah(b);
  const k = (x: number, y: number) => Math.round(x + (y - x) * t);
  return `#${[k(r1, r2), k(g1, g2), k(b1, b2)]
    .map((v) => v.toString(16).padStart(2, '0'))
    .join('')}`;
}

/**
 * Skala sekuensial: 0 -> langkah paling terang, 1 -> paling gelap.
 * Dipakai untuk volume produksi, di mana "nyaris nol" boleh menyatu dengan latar.
 */
export function warnaSekuensial(t: number): string {
  const posisi = Math.min(1, Math.max(0, t)) * (RAMP_BIRU.length - 1);
  const bawah = Math.floor(posisi);
  const atas = Math.min(RAMP_BIRU.length - 1, bawah + 1);
  return campur(RAMP_BIRU[bawah], RAMP_BIRU[atas], posisi - bawah);
}

/**
 * Skala divergen untuk harga relatif terhadap rata-rata nasional.
 * @param t simpangan ternormalisasi pada rentang -1 (jauh lebih murah) sampai +1 (jauh lebih mahal)
 */
export function warnaDivergen(t: number, gelap = false): string {
  const netral = gelap ? WARNA.netralGelap : WARNA.netral;
  const nilai = Math.min(1, Math.max(-1, t));
  if (nilai < 0) return campur(netral, '#184f95', Math.abs(nilai));
  return campur(netral, '#a32424', nilai);
}

/** Sebaran nilai untuk menormalkan skala; kuantil menahan pengaruh pencilan. */
export function rentangKuantil(nilai: number[], bawah = 0.05, atas = 0.95): [number, number] {
  const urut = [...nilai].sort((a, b) => a - b);
  if (!urut.length) return [0, 1];
  const ambil = (q: number) => urut[Math.min(urut.length - 1, Math.floor(q * (urut.length - 1)))];
  const lo = ambil(bawah);
  const hi = ambil(atas);
  return hi > lo ? [lo, hi] : [urut[0], urut[urut.length - 1] || urut[0] + 1];
}
