import { NextResponse } from 'next/server';
import { ambilReferensiHarga } from '@/lib/sp2kp';
import { ambilRiwayatRentang, punyaRiwayatPanjang, rentangValid } from '@/lib/riwayat';

/**
 * Riwayat harga + harga acuan pemerintah untuk satu komoditas.
 *
 * `rentang` menentukan sumbernya: 30h/90h/1t/2t dari HNT harian Kemendag,
 * 5t/10t dari rata-rata bulanan PIHPS Bank Indonesia.
 */
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const variantId = Number(params.get('variantId'));
  const rentang = params.get('rentang');
  const satuan = params.get('satuan') ?? '';

  if (!Number.isInteger(variantId) || variantId <= 0) {
    return NextResponse.json({ error: 'Parameter variantId wajib berupa bilangan bulat positif.' }, { status: 400 });
  }
  if (!rentangValid(rentang)) {
    return NextResponse.json({ error: 'Parameter rentang tidak dikenal.' }, { status: 400 });
  }

  const [riwayat, referensi] = await Promise.all([
    ambilRiwayatRentang(variantId, rentang, satuan),
    ambilReferensiHarga(variantId),
  ]);

  return NextResponse.json(
    { ...riwayat, referensi, adaRiwayatPanjang: punyaRiwayatPanjang(variantId) },
    { headers: { 'cache-control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400' } },
  );
}
