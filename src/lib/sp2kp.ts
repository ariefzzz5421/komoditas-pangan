/**
 * Klien untuk API publik SP2KP (Sistem Pemantauan Pasar dan Kebutuhan Pokok),
 * Kementerian Perdagangan RI — https://sp2kp.kemendag.go.id
 *
 * Endpoint di bawah ini terbuka tanpa autentikasi dan mengirim
 * `Access-Control-Allow-Origin: *`. Header `referer` wajib dikirim: tanpa itu
 * WAF Kemendag membalas halaman "Request Rejected", bukan JSON.
 *
 * Angka harga yang dipakai adalah HNT (Harga Nasional Tertimbang) dengan bobot
 * konsumsi SBH 2022 BPS, agregasi dari 514 kabupaten/kota. Sejak Februari 2026
 * inilah indikator resmi yang ditampilkan Kemendag.
 */
import 'server-only';
import snapshot from '@/data/snapshot.json';
import { pickIcon } from '@/data/commodity-meta';
import type {
  HargaKomoditas,
  HargaProvinsi,
  PetaHarga,
  ReferensiHarga,
  RingkasanHarga,
  RiwayatHarga,
} from './types';

/**
 * Riwayat mentah dari SP2KP. Bidang sumber, granularitas, dan perubahan
 * ditambahkan di `lib/riwayat.ts`, yang tahu rentang mana memakai sumber mana.
 */
type RiwayatHarian = Omit<RiwayatHarga, 'granularitas' | 'sumber' | 'sumberUrl' | 'perubahan'>;

const BASE = process.env.SP2KP_BASE_URL ?? 'https://api-sp2kp.kemendag.go.id';

const HEADERS = {
  accept: 'application/json, text/plain, */*',
  'accept-language': 'id-ID,id;q=0.9,en;q=0.8',
  referer: 'https://sp2kp.kemendag.go.id/',
  'user-agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
};

/** Harga bergerak harian, jadi satu jam sudah cukup segar dan hemat kuota upstream. */
const REVALIDATE = 60 * 60;

/**
 * Longgar karena endpoint riwayat mengembalikan ~1 MB per komoditas dan koneksi
 * pertama ke Kemendag (handshake TLS + kueri dingin) bisa memakan beberapa detik.
 * Panggilan berikutnya biasanya di bawah 300 ms.
 */
const TIMEOUT_MS = 25_000;

/** Jumlah percobaan; koneksi ke Kemendag kadang gagal handshake secara acak. */
const PERCOBAAN = 3;

class UpstreamError extends Error {
  /** Galat permanen (4xx) tidak perlu diulang. */
  constructor(pesan: string, readonly finalMi = false) {
    super(pesan);
  }
}

async function sekaliAmbil<T>(path: string, revalidate: number): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`${BASE}${path}`, {
      headers: HEADERS,
      signal: controller.signal,
      next: { revalidate },
    });
    if (!res.ok) {
      throw new UpstreamError(`${path} -> HTTP ${res.status}`, res.status >= 400 && res.status < 500);
    }

    // WAF Kemendag membalas 200 + HTML saat memblokir, jadi status saja tidak cukup.
    const teks = await res.text();
    if (!teks.trimStart().startsWith('{')) {
      throw new UpstreamError(`${path} -> balasan bukan JSON (kemungkinan diblokir WAF)`);
    }
    return JSON.parse(teks) as T;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Upstream sesekali menolak handshake TLS (`UND_ERR_CONNECT_TIMEOUT`) meski
 * layanannya sehat. Tanpa pengulangan, satu kedipan jaringan tampil ke pengunjung
 * sebagai "data tidak tersedia" — padahal datanya ada.
 */
async function ambil<T>(path: string, revalidate = REVALIDATE): Promise<T> {
  let terakhir: unknown;
  for (let percobaan = 0; percobaan < PERCOBAAN; percobaan++) {
    try {
      return await sekaliAmbil<T>(path, revalidate);
    } catch (err) {
      terakhir = err;
      if (err instanceof UpstreamError && err.finalMi) break;
      if (percobaan < PERCOBAAN - 1) {
        await new Promise((lanjut) => setTimeout(lanjut, 600 * 2 ** percobaan));
      }
    }
  }
  throw terakhir;
}

interface HntRow {
  tanggal: string;
  variant_id: number;
  komoditas: { nama: string };
  variant: {
    nama: string;
    satuan: { display: string } | null;
    order_public: number;
  };
  hnt_sbh: number;
}

interface Amplop<T> {
  status: string;
  message: string;
  data: T;
}

function keHargaKomoditas(row: HntRow): HargaKomoditas {
  const komoditas = row.komoditas?.nama ?? '';
  const varian = row.variant?.nama ?? '';
  return {
    variantId: row.variant_id,
    komoditas,
    varian,
    label: varian || komoditas,
    satuan: row.variant?.satuan?.display ?? '',
    harga: Math.round(row.hnt_sbh ?? 0),
    hargaSebelumnya: null,
    perubahanPct: null,
    urutanBapok: row.variant?.order_public ?? 0,
    ikon: pickIcon(row.variant_id, komoditas),
  };
}

/**
 * Snapshot sengaja disimpan tanpa nama ikon supaya `commodity-meta` tetap satu-satunya
 * sumber pemetaan ikon — file JSON-nya tidak ikut basi saat ikon ditambah.
 */
function dariSnapshot(): RingkasanHarga {
  const { tanggal, tanggalPembanding, items } = snapshot.ringkasan;
  return {
    tanggal,
    tanggalPembanding,
    items: items.map((item) => ({ ...item, ikon: pickIcon(item.variantId, item.komoditas) })),
    offline: true,
  };
}

/** Tanggal data terakhir yang tersedia di SP2KP beserta tanggal pembandingnya. */
export async function ambilTanggalTerakhir(): Promise<{ tanggal: string; pembanding: string | null }> {
  const res = await ambil<Amplop<{ tanggal: string; tanggal_pembanding: string | null }>>(
    '/report/api/latest-price-dates',
  );
  return { tanggal: res.data.tanggal, pembanding: res.data.tanggal_pembanding };
}

async function ambilHntTanggal(tanggal: string): Promise<HntRow[]> {
  const res = await ambil<Amplop<HntRow[]>>(`/report/api/hnt?tanggal=${tanggal}`);
  return res.data ?? [];
}

/**
 * Harga seluruh komoditas pada tanggal terakhir, lengkap dengan perubahan
 * terhadap hari pembanding. Komoditas tanpa harga (nilai 0 di upstream) dibuang
 * supaya tidak muncul kartu "Rp 0".
 */
export async function ambilRingkasanHarga(): Promise<RingkasanHarga> {
  try {
    const { tanggal, pembanding } = await ambilTanggalTerakhir();

    const [hariIni, hariSebelum] = await Promise.all([
      ambilHntTanggal(tanggal),
      pembanding ? ambilHntTanggal(pembanding).catch(() => [] as HntRow[]) : Promise.resolve([] as HntRow[]),
    ]);

    const sebelumnya = new Map(hariSebelum.map((r) => [r.variant_id, Math.round(r.hnt_sbh ?? 0)]));

    const items = hariIni
      .map(keHargaKomoditas)
      .filter((item) => item.harga > 0)
      .map((item) => {
        const lalu = sebelumnya.get(item.variantId) ?? null;
        const perubahan =
          lalu && lalu > 0 ? Number((((item.harga - lalu) / lalu) * 100).toFixed(2)) : null;
        return { ...item, hargaSebelumnya: lalu, perubahanPct: perubahan };
      })
      .sort((a, b) => {
        // Barang kebutuhan pokok resmi dulu (urutan Kemendag), sisanya alfabetis.
        const ba = a.urutanBapok || Number.MAX_SAFE_INTEGER;
        const bb = b.urutanBapok || Number.MAX_SAFE_INTEGER;
        if (ba !== bb) return ba - bb;
        return a.label.localeCompare(b.label, 'id');
      });

    if (!items.length) throw new UpstreamError('tidak ada komoditas berharga pada tanggal terakhir');

    return { tanggal, tanggalPembanding: pembanding, items, offline: false };
  } catch (err) {
    console.error('[sp2kp] ringkasan harga gagal, memakai snapshot lokal:', err);
    return dariSnapshot();
  }
}

interface ProvinsiRow {
  kode_provinsi: string;
  nama_provinsi: string;
  harga: number | null;
  harga_sebelumnya: number | null;
  disparitas_pct: number | null;
}

/** Sebaran harga satu komoditas di 38 provinsi — sumber data peta choropleth. */
export async function ambilPetaHarga(variantId: number, tanggal: string): Promise<PetaHarga> {
  try {
    const res = await ambil<
      Amplop<{
        tanggal: string;
        tanggal_sebelumnya: string | null;
        variant_id: number;
        variant_nama: string;
        items: ProvinsiRow[];
      }>
    >(`/report/api/average-price/province-comparison?tanggal=${tanggal}&variant_id=${variantId}`);

    const items: HargaProvinsi[] = (res.data.items ?? []).map((row) => ({
      kodeProvinsi: row.kode_provinsi,
      namaProvinsi: row.nama_provinsi,
      harga: row.harga && row.harga > 0 ? Math.round(row.harga) : null,
      hargaSebelumnya:
        row.harga_sebelumnya && row.harga_sebelumnya > 0 ? Math.round(row.harga_sebelumnya) : null,
      disparitasPct: row.disparitas_pct ?? null,
    }));

    return {
      variantId: res.data.variant_id,
      variantNama: res.data.variant_nama,
      tanggal: res.data.tanggal,
      tanggalSebelumnya: res.data.tanggal_sebelumnya,
      items,
      offline: false,
    };
  } catch (err) {
    console.error(`[sp2kp] peta harga varian ${variantId} gagal:`, err);
    return {
      variantId,
      variantNama: '',
      tanggal,
      tanggalSebelumnya: null,
      items: [],
      offline: true,
    };
  }
}

/**
 * Riwayat harga satu komoditas.
 *
 * Catatan API: `/report/api/hnt` mengabaikan parameter rentang tanggal — hanya
 * `variant_id` yang dihormati — jadi kita ambil seluruh riwayat lalu potong di
 * sini. Untuk satu varian jumlahnya ratusan baris, masih murah.
 */
export async function ambilRiwayat(variantId: number, jumlahHari = 90): Promise<RiwayatHarian> {
  try {
    const res = await ambil<Amplop<HntRow[]>>(`/report/api/hnt?variant_id=${variantId}`);
    const baris = res.data ?? [];

    // Hasil kosong bukan kegagalan: komoditas baru memang belum punya riwayat.
    // `offline` hanya untuk kasus permintaannya sendiri yang gagal.
    if (!baris.length) return { variantId, label: '', satuan: '', titik: [], offline: false };

    const titik = baris
      .filter((r) => (r.hnt_sbh ?? 0) > 0)
      .map((r) => ({ tanggal: r.tanggal.slice(0, 10), harga: Math.round(r.hnt_sbh) }))
      .sort((a, b) => a.tanggal.localeCompare(b.tanggal))
      .slice(-jumlahHari);

    const contoh = baris[baris.length - 1];
    return {
      variantId,
      label: contoh.variant?.nama ?? '',
      satuan: contoh.variant?.satuan?.display ?? '',
      titik,
      offline: false,
    };
  } catch (err) {
    console.error(`[sp2kp] riwayat varian ${variantId} gagal:`, err);
    return { variantId, label: '', satuan: '', titik: [], offline: true };
  }
}

/**
 * Harga acuan pemerintah (HET/HA), kalau komoditasnya diatur.
 *
 * Sebagian komoditas punya satu angka nasional, sebagian lagi hanya diatur per
 * zona (Region A/B/C) tanpa angka nasional sama sekali — keduanya dikembalikan
 * apa adanya, tanpa merata-ratakan zona menjadi angka nasional palsu.
 */
export async function ambilReferensiHarga(variantId: number): Promise<ReferensiHarga> {
  const kosong: ReferensiHarga = { tipe: null, tanggal: null, nasional: null, wilayah: [] };
  try {
    const res = await ambil<
      Amplop<{
        tipe: string;
        tanggal_het_ha: string | null;
        items: { group_wilayah: string; harga: number }[];
      }>
    >(`/report/api/het-ha/latest?variant_id=${variantId}`, 60 * 60 * 24);

    const items = res.data.items ?? [];
    const nasional = items.find((i) => i.group_wilayah === 'Nasional');

    // Satu baris per zona; upstream mengulang angka yang sama untuk tiap provinsi.
    const wilayah: { grup: string; harga: number }[] = [];
    for (const i of items) {
      if (!i.group_wilayah || i.group_wilayah === 'Nasional') continue;
      if (!wilayah.some((w) => w.grup === i.group_wilayah)) {
        wilayah.push({ grup: i.group_wilayah, harga: i.harga });
      }
    }
    wilayah.sort((a, b) => a.grup.localeCompare(b.grup, 'id'));

    return {
      tipe: res.data.tipe === 'HET' || res.data.tipe === 'HA' ? res.data.tipe : null,
      tanggal: res.data.tanggal_het_ha,
      nasional: nasional?.harga ?? null,
      wilayah,
    };
  } catch {
    // Banyak komoditas memang tidak diatur HET/HA; ini bukan kondisi error.
    return kosong;
  }
}
