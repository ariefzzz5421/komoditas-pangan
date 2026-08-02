import type { HargaKomoditas } from './types';

/**
 * Beras Medium jadi baris pertama tabel bahan pokok di situs Kemendag, tetapi
 * `order_public`-nya 0 di API. Tanpa penyesuaian ini komoditas paling dicari
 * justru tidak masuk daftar utama.
 */
const URUTAN_KHUSUS: Record<number, number> = { 52: 0.5 };

const urutan = (i: HargaKomoditas) => URUTAN_KHUSUS[i.variantId] ?? i.urutanBapok;

/** Barang kebutuhan pokok versi Kemendag, urut sesuai penyajian resmi. */
export function daftarBapok(items: HargaKomoditas[]): HargaKomoditas[] {
  return items.filter((i) => urutan(i) > 0).sort((a, b) => urutan(a) - urutan(b));
}

/** Komoditas di luar daftar bahan pokok — tetap dipantau, tampil di tabel lengkap. */
export function daftarLainnya(items: HargaKomoditas[]): HargaKomoditas[] {
  return items.filter((i) => urutan(i) === 0);
}
