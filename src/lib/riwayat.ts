import 'server-only';
import panjang from '@/data/riwayat-panjang.json';
import { ambilRiwayat as ambilRiwayatHarian } from './sp2kp';
import type { PerubahanRentang, RiwayatHarga, TitikRiwayat } from './types';

/**
 * Riwayat harga dengan dua regime sumber.
 *
 * Rentang pendek (<= 2 tahun) memakai HNT harian Kemendag. Rentang panjang
 * memakai rata-rata bulanan PIHPS Bank Indonesia, karena riwayat HNT baru
 * dimulai Februari 2024.
 *
 * Keduanya TIDAK pernah disambung jadi satu garis: PIHPS mensurvei pasar
 * tradisional, HNT menimbang 514 kab/kota dengan bobot konsumsi SBH 2022.
 * Menyambungnya akan memunculkan lompatan yang terbaca sebagai gejolak harga
 * padahal cuma pergantian metodologi.
 */

export const RENTANG = {
  '30h': { hari: 30, label: '30 hari', panjang: false },
  '90h': { hari: 90, label: '90 hari', panjang: false },
  '1t': { hari: 365, label: '1 tahun', panjang: false },
  '2t': { hari: 730, label: '2 tahun', panjang: false },
  '5t': { bulan: 60, label: '5 tahun', panjang: true },
  '10t': { bulan: 999, label: '10 tahun', panjang: true },
} as const;

export type KunciRentang = keyof typeof RENTANG;

export const URUTAN_RENTANG: KunciRentang[] = ['30h', '90h', '1t', '2t', '5t', '10t'];

export function rentangValid(nilai: string | null): nilai is KunciRentang {
  return !!nilai && nilai in RENTANG;
}

const SUMBER_HARIAN = {
  nama: 'SP2KP Kementerian Perdagangan — Harga Nasional Tertimbang',
  url: 'https://sp2kp.kemendag.go.id',
};

function hitungPerubahan(titik: TitikRiwayat[]): PerubahanRentang | null {
  if (titik.length < 2) return null;
  const awal = titik[0];
  const akhir = titik[titik.length - 1];
  if (!awal.harga) return null;
  return {
    awal: awal.harga,
    akhir: akhir.harga,
    tanggalAwal: awal.tanggal,
    tanggalAkhir: akhir.tanggal,
    selisih: akhir.harga - awal.harga,
    persen: Number((((akhir.harga - awal.harga) / awal.harga) * 100).toFixed(2)),
  };
}

interface SeriPanjang {
  nama: string;
  sumberId: string;
  titik: { bulan: string; harga: number }[];
}

const SERI_PANJANG = panjang.seri as unknown as Record<string, SeriPanjang>;

/** Komoditas yang punya riwayat panjang — sisanya tidak menampilkan tombol 5/10 tahun. */
export function punyaRiwayatPanjang(variantId: number): boolean {
  return Boolean(SERI_PANJANG[String(variantId)]?.titik?.length);
}

function ambilPanjang(variantId: number, jumlahBulan: number, satuan: string): RiwayatHarga {
  const seri = SERI_PANJANG[String(variantId)];
  const titik: TitikRiwayat[] = (seri?.titik ?? [])
    .slice(-jumlahBulan)
    .map((t) => ({ tanggal: `${t.bulan}-01`, harga: t.harga }));

  return {
    variantId,
    label: seri?.nama ?? '',
    satuan,
    titik,
    granularitas: 'bulanan',
    sumber: panjang.sumber,
    sumberUrl: panjang.sumberUrl,
    perubahan: hitungPerubahan(titik),
    // Berkas statis dibundel saat build; tidak ada permintaan jaringan yang bisa gagal.
    offline: false,
  };
}

export async function ambilRiwayatRentang(
  variantId: number,
  rentang: KunciRentang,
  satuan = '',
): Promise<RiwayatHarga> {
  const def = RENTANG[rentang];

  if (def.panjang) {
    if (punyaRiwayatPanjang(variantId)) return ambilPanjang(variantId, def.bulan, satuan);
    // Tidak ada riwayat panjang: kembalikan kosong, UI menjelaskan sebabnya.
    return {
      variantId,
      label: '',
      satuan,
      titik: [],
      granularitas: 'bulanan',
      sumber: panjang.sumber,
      sumberUrl: panjang.sumberUrl,
      perubahan: null,
      offline: false,
    };
  }

  const harian = await ambilRiwayatHarian(variantId, def.hari);
  return {
    ...harian,
    granularitas: 'harian',
    sumber: SUMBER_HARIAN.nama,
    sumberUrl: SUMBER_HARIAN.url,
    perubahan: hitungPerubahan(harian.titik),
  };
}
