const rupiah = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
});

const angka = new Intl.NumberFormat('id-ID');

export const formatRupiah = (n: number) => rupiah.format(n);
export const formatAngka = (n: number) => angka.format(n);

/** Ubah ton menjadi label ringkas: 53.140.000 -> "53,14 juta ton". */
export function formatTon(ton: number): string {
  if (ton >= 1_000_000) {
    return `${angka.format(Number((ton / 1_000_000).toFixed(2)))} juta ton`;
  }
  if (ton >= 1_000) {
    return `${angka.format(Number((ton / 1_000).toFixed(1)))} ribu ton`;
  }
  return `${angka.format(ton)} ton`;
}

export function formatPersen(n: number | null, digit = 2): string {
  if (n === null || Number.isNaN(n)) return '–';
  const nilai = angka.format(Number(Math.abs(n).toFixed(digit)));
  if (n > 0) return `+${nilai}%`;
  if (n < 0) return `−${nilai}%`;
  return `0%`;
}

const NAMA_BULAN = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

/** "2026-07-31" -> "31 Juli 2026". Sengaja tanpa `new Date` agar bebas zona waktu. */
export function formatTanggal(iso: string | null | undefined): string {
  if (!iso) return '–';
  const [tahun, bulan, hari] = iso.slice(0, 10).split('-');
  const namaBulan = NAMA_BULAN[Number(bulan) - 1];
  if (!namaBulan) return iso;
  return `${Number(hari)} ${namaBulan} ${tahun}`;
}

/** Versi pendek untuk sumbu grafik: "31 Jul". */
export function formatTanggalPendek(iso: string): string {
  const [, bulan, hari] = iso.slice(0, 10).split('-');
  const namaBulan = NAMA_BULAN[Number(bulan) - 1];
  return namaBulan ? `${Number(hari)} ${namaBulan.slice(0, 3)}` : iso;
}

/** Untuk titik bulanan: "Mar 2017". Tanggalnya tidak bermakna, jadi dibuang. */
export function formatBulanPendek(iso: string): string {
  const [tahun, bulan] = iso.slice(0, 10).split('-');
  const namaBulan = NAMA_BULAN[Number(bulan) - 1];
  return namaBulan ? `${namaBulan.slice(0, 3)} ${tahun}` : iso;
}

/** "Maret 2017" — dipakai di tooltip dan label perubahan rentang. */
export function formatBulan(iso: string): string {
  const [tahun, bulan] = iso.slice(0, 10).split('-');
  const namaBulan = NAMA_BULAN[Number(bulan) - 1];
  return namaBulan ? `${namaBulan} ${tahun}` : iso;
}

/** Arah pergerakan harga, dipakai untuk warna dan ikon panah. */
export function arah(pct: number | null): 'naik' | 'turun' | 'tetap' {
  if (pct === null || Math.abs(pct) < 0.005) return 'tetap';
  return pct > 0 ? 'naik' : 'turun';
}
