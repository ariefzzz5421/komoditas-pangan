import { NextResponse } from 'next/server';
import { ambilPetaHarga, ambilTanggalTerakhir } from '@/lib/sp2kp';

/**
 * Sebaran harga satu komoditas di 38 provinsi.
 *
 * Dipanggil peta saat pengunjung berganti komoditas. `tanggal` opsional; kalau
 * kosong dipakai tanggal terakhir yang tersedia di SP2KP.
 */
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const variantId = Number(params.get('variantId'));

  if (!Number.isInteger(variantId) || variantId <= 0) {
    return NextResponse.json({ error: 'Parameter variantId wajib berupa bilangan bulat positif.' }, { status: 400 });
  }

  let tanggal = params.get('tanggal');
  if (!tanggal || !/^\d{4}-\d{2}-\d{2}$/.test(tanggal)) {
    try {
      tanggal = (await ambilTanggalTerakhir()).tanggal;
    } catch {
      return NextResponse.json({ error: 'Tanggal data terakhir tidak dapat diambil.' }, { status: 503 });
    }
  }

  const peta = await ambilPetaHarga(variantId, tanggal);
  return NextResponse.json(peta, {
    headers: { 'cache-control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400' },
  });
}
