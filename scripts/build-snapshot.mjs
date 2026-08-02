/**
 * Merekam kondisi harga terakhir dari SP2KP ke src/data/snapshot.json.
 *
 * Snapshot ini dipakai sebagai cadangan saat API Kemendag tidak bisa dihubungi
 * (pemeliharaan, WAF, jaringan) supaya halaman tetap tampil dengan data nyata —
 * lengkap dengan tanggalnya, jadi pengunjung tahu persis data kapan yang dilihat.
 *
 * Jalankan: npm run build:snapshot
 */
import fs from 'node:fs/promises';
import path from 'node:path';

const BASE = 'https://api-sp2kp.kemendag.go.id';
const OUT = path.join(process.cwd(), 'src', 'data', 'snapshot.json');

const HEADERS = {
  accept: 'application/json, text/plain, */*',
  referer: 'https://sp2kp.kemendag.go.id/',
  'user-agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
};

async function ambil(path_) {
  const res = await fetch(`${BASE}${path_}`, { headers: HEADERS });
  if (!res.ok) throw new Error(`${path_} -> HTTP ${res.status}`);
  const teks = await res.text();
  if (!teks.trimStart().startsWith('{')) throw new Error(`${path_} -> balasan bukan JSON`);
  return JSON.parse(teks);
}

async function main() {
  const tanggalRes = await ambil('/report/api/latest-price-dates');
  const tanggal = tanggalRes.data.tanggal;
  const pembanding = tanggalRes.data.tanggal_pembanding ?? null;
  process.stdout.write(`Tanggal data: ${tanggal} (pembanding ${pembanding ?? '-'})\n`);

  const [hariIni, hariSebelum] = await Promise.all([
    ambil(`/report/api/hnt?tanggal=${tanggal}`),
    pembanding ? ambil(`/report/api/hnt?tanggal=${pembanding}`).catch(() => ({ data: [] })) : { data: [] },
  ]);

  const sebelumnya = new Map(
    (hariSebelum.data ?? []).map((r) => [r.variant_id, Math.round(r.hnt_sbh ?? 0)]),
  );

  const items = (hariIni.data ?? [])
    .map((row) => {
      const harga = Math.round(row.hnt_sbh ?? 0);
      const lalu = sebelumnya.get(row.variant_id) ?? null;
      return {
        variantId: row.variant_id,
        komoditas: row.komoditas?.nama ?? '',
        varian: row.variant?.nama ?? '',
        label: row.variant?.nama || row.komoditas?.nama || '',
        satuan: row.variant?.satuan?.display ?? '',
        harga,
        hargaSebelumnya: lalu,
        perubahanPct: lalu && lalu > 0 ? Number((((harga - lalu) / lalu) * 100).toFixed(2)) : null,
        urutanBapok: row.variant?.order_public ?? 0,
      };
    })
    .filter((item) => item.harga > 0)
    .sort((a, b) => {
      const ba = a.urutanBapok || Number.MAX_SAFE_INTEGER;
      const bb = b.urutanBapok || Number.MAX_SAFE_INTEGER;
      if (ba !== bb) return ba - bb;
      return a.label.localeCompare(b.label, 'id');
    });

  if (!items.length) throw new Error('Tidak ada komoditas berharga — snapshot dibatalkan.');

  const payload = {
    _catatan:
      'Dibuat otomatis oleh scripts/build-snapshot.mjs. Cadangan saat API SP2KP Kemendag tidak dapat dihubungi. Jangan disunting manual.',
    direkamPada: new Date().toISOString(),
    ringkasan: { tanggal, tanggalPembanding: pembanding, items },
  };

  // Ditulis rapat, bukan ber-indentasi: berkas ini dibundel ke klien dan tidak
  // pernah disunting tangan, jadi indentasi hanya menambah berat percuma.
  await fs.mkdir(path.dirname(OUT), { recursive: true });
  await fs.writeFile(OUT, `${JSON.stringify(payload)}\n`);
  process.stdout.write(`Selesai: ${items.length} komoditas tersimpan ke ${path.relative(process.cwd(), OUT)}\n`);
}

main().catch((err) => {
  process.stderr.write(`${err.stack}\n`);
  process.exit(1);
});
