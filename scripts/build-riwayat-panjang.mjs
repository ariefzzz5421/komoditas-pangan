/**
 * Merekam riwayat harga bulanan 10 tahun dari PIHPS Bank Indonesia.
 *
 * KENAPA TIDAK DIAMBIL SAAT PENGUNJUNG MEMBUKA HALAMAN: satu permintaan ke PIHPS
 * memakan ~15 detik, dan datanya cuma bertambah sebulan sekali. Jadi direkam saat
 * build, bukan saat runtime.
 *
 * KENAPA BUKAN DARI SP2KP: riwayat HNT Kemendag baru dimulai 1 Februari 2024
 * (~2,5 tahun). Untuk rentang 5 dan 10 tahun, PIHPS adalah satu-satunya sumber
 * resmi yang menyimpannya.
 *
 * PENTING — dua sumber ini TIDAK boleh disambung jadi satu garis. PIHPS mensurvei
 * pasar tradisional; SP2KP memakai Harga Nasional Tertimbang berbobot konsumsi SBH
 * 2022 dari 514 kab/kota. Angkanya beda metodologi, jadi di UI keduanya tampil
 * sebagai grafik terpisah dengan label sumber masing-masing.
 *
 * Jalankan: npm run build:riwayat
 */
import fs from 'node:fs/promises';
import path from 'node:path';

const BASE = 'https://www.bi.go.id/hargapangan/WebSite/TabelHarga';
const OUT = path.join(process.cwd(), 'src', 'data', 'riwayat-panjang.json');

const HEADERS = {
  accept: 'application/json, text/javascript, */*; q=0.01',
  'x-requested-with': 'XMLHttpRequest',
  referer: 'https://www.bi.go.id/hargapangan/TabelHarga/PasarTradisionalKomoditas',
  'user-agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
};

/**
 * Pemetaan komoditas PIHPS -> varian SP2KP.
 *
 * Beberapa bahan pokok sengaja tidak ada di sini karena memang belum ada di PIHPS:
 * Beras SPHP Bulog dan Minyakita adalah program yang baru terbit beberapa tahun
 * terakhir, jadi tidak punya riwayat 10 tahun. Untuk itu UI menampilkan keterangan,
 * bukan garis kosong.
 */
const PETA = [
  { com: 'com_3', variantId: 52, nama: 'Beras Medium' },
  { com: 'com_5', variantId: 51, nama: 'Beras Premium' },
  { com: 'com_7', variantId: 27, nama: 'Daging Ayam Ras' },
  { com: 'com_8', variantId: 19, nama: 'Daging Sapi' },
  { com: 'com_10', variantId: 25, nama: 'Telur Ayam Ras' },
  { com: 'com_11', variantId: 13, nama: 'Bawang Merah' },
  { com: 'com_12', variantId: 38, nama: 'Bawang Putih' },
  { com: 'com_13', variantId: 9, nama: 'Cabai Merah Besar' },
  { com: 'com_14', variantId: 2, nama: 'Cabai Merah Keriting' },
  { com: 'com_15', variantId: 11, nama: 'Cabai Rawit Hijau' },
  { com: 'com_16', variantId: 10, nama: 'Cabai Rawit Merah' },
  { com: 'com_17', variantId: 16, nama: 'Minyak Goreng Curah' },
  { com: 'com_18', variantId: 17, nama: 'Minyak Goreng Kemasan' },
  { com: 'com_20', variantId: 15, nama: 'Gula Pasir Premium' },
  { com: 'com_21', variantId: 14, nama: 'Gula Pasir Lokal' },
];

const BULAN = { Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06', Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12' };

/** "Aug 2016" -> "2016-08" */
function keBulanIso(kunci) {
  const cocok = /^([A-Z][a-z]{2})\s+(\d{4})$/.exec(kunci.trim());
  if (!cocok) return null;
  const bulan = BULAN[cocok[1]];
  return bulan ? `${cocok[2]}-${bulan}` : null;
}

/** PIHPS memakai koma sebagai pemisah ribuan: "14,550" -> 14550. "-" berarti kosong. */
function keAngka(nilai) {
  if (typeof nilai !== 'string') return null;
  const bersih = nilai.replace(/,/g, '').trim();
  if (!bersih || bersih === '-') return null;
  const n = Number(bersih);
  return Number.isFinite(n) && n > 0 ? Math.round(n) : null;
}

async function ambilKomoditas(com, mulai, selesai) {
  const q = new URLSearchParams({
    price_type_id: '1',
    comcat_id: com,
    province_id: '',
    regency_id: '',
    market_id: '',
    tipe_laporan: '3', // 3 = rekap bulanan
    start_date: mulai,
    end_date: selesai,
  });

  for (let percobaan = 0; percobaan < 3; percobaan++) {
    try {
      const res = await fetch(`${BASE}/GetGridDataKomoditas?${q}`, {
        headers: HEADERS,
        signal: AbortSignal.timeout(120_000),
      });
      const teks = await res.text();
      if (!teks.trimStart().startsWith('{')) throw new Error('balasan bukan JSON');
      const data = JSON.parse(teks).data ?? [];

      // Baris pertama ("Semua Provinsi") adalah rata-rata nasional.
      const nasional = data.find((r) => r.level === 0) ?? data[0];
      if (!nasional) throw new Error('baris nasional tidak ditemukan');

      const titik = [];
      for (const [kunci, nilai] of Object.entries(nasional)) {
        if (['no', 'name', 'level'].includes(kunci)) continue;
        const bulan = keBulanIso(kunci);
        const harga = keAngka(nilai);
        if (bulan && harga !== null) titik.push({ bulan, harga });
      }
      titik.sort((a, b) => a.bulan.localeCompare(b.bulan));
      return titik;
    } catch (err) {
      if (percobaan === 2) throw err;
      await new Promise((lanjut) => setTimeout(lanjut, 3000 * (percobaan + 1)));
    }
  }
  return [];
}

async function main() {
  const kini = new Date();
  const selesai = `${kini.getFullYear()}-${String(kini.getMonth() + 1).padStart(2, '0')}-28`;
  const mulai = `${kini.getFullYear() - 10}-${String(kini.getMonth() + 1).padStart(2, '0')}-01`;

  process.stdout.write(`Mengambil riwayat bulanan PIHPS ${mulai} .. ${selesai}\n`);
  process.stdout.write(`${PETA.length} komoditas, ~15 detik per komoditas — sabar ya.\n\n`);

  const seri = {};
  let gagal = 0;

  for (const [i, m] of PETA.entries()) {
    const t0 = Date.now();
    try {
      const titik = await ambilKomoditas(m.com, mulai, selesai);
      if (!titik.length) throw new Error('kosong');
      seri[m.variantId] = { nama: m.nama, sumberId: m.com, titik };
      process.stdout.write(
        `[${i + 1}/${PETA.length}] ${m.nama.padEnd(24)} ${String(titik.length).padStart(3)} bulan ` +
          `(${titik[0].bulan} .. ${titik[titik.length - 1].bulan}) ${Date.now() - t0}ms\n`,
      );
    } catch (err) {
      gagal++;
      process.stdout.write(`[${i + 1}/${PETA.length}] ${m.nama.padEnd(24)} GAGAL: ${err.message}\n`);
    }
  }

  if (!Object.keys(seri).length) throw new Error('Semua komoditas gagal — berkas tidak ditulis.');

  const payload = {
    _catatan:
      'Dibuat otomatis oleh scripts/build-riwayat-panjang.mjs. Rata-rata bulanan pasar tradisional dari PIHPS Bank Indonesia. Metodologinya BERBEDA dari harga harian SP2KP Kemendag — jangan disambung jadi satu garis. Jangan disunting manual.',
    sumber: 'PIHPS Bank Indonesia — survei harga pasar tradisional',
    sumberUrl: 'https://www.bi.go.id/hargapangan',
    direkamPada: new Date().toISOString(),
    seri,
  };

  // Ditulis rapat: berkas generate yang ikut dibundel, indentasinya menggandakan
  // ukuran tanpa manfaat karena tidak pernah dibaca atau disunting tangan.
  await fs.mkdir(path.dirname(OUT), { recursive: true });
  await fs.writeFile(OUT, `${JSON.stringify(payload)}\n`);
  process.stdout.write(
    `\nSelesai: ${Object.keys(seri).length} komoditas tersimpan${gagal ? `, ${gagal} gagal` : ''} -> ${path.relative(process.cwd(), OUT)}\n`,
  );
}

main().catch((err) => {
  process.stderr.write(`${err.stack}\n`);
  process.exit(1);
});
