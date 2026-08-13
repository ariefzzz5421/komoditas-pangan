'use client';

import { useEffect, useState } from 'react';
import CommodityIcon from './CommodityIcon';
import Delta from './Delta';
import TrendChart from './TrendChart';
import AngkaBerjalan from './AngkaBerjalan';
import { formatBulan, formatPersen, formatRupiah, formatTanggal } from '@/lib/format';
import { LABEL_KATEGORI, cariRantai } from '@/data/turunan';
import type { HargaKomoditas, ReferensiHarga, RiwayatHarga } from '@/lib/types';

type Muatan = RiwayatHarga & { referensi: ReferensiHarga; adaRiwayatPanjang: boolean };

/**
 * Rentang waktu. Empat yang pertama memakai HNT harian Kemendag; dua terakhir
 * memakai rata-rata bulanan PIHPS Bank Indonesia, karena riwayat HNT baru
 * dimulai Februari 2024 dan tidak menjangkau 5-10 tahun.
 */
const RENTANG = [
  { id: '30h', label: '30 hari', panjang: false },
  { id: '90h', label: '90 hari', panjang: false },
  { id: '1t', label: '1 thn', panjang: false },
  { id: '2t', label: '2 thn', panjang: false },
  { id: '5t', label: '5 thn', panjang: true },
  { id: '10t', label: '10 thn', panjang: true },
] as const;

/** Panel geser berisi riwayat harga satu komoditas. */
export default function KomoditasDetail({
  item,
  onTutup,
}: {
  item: HargaKomoditas | null;
  onTutup: () => void;
}) {
  const [rentang, setRentang] = useState<string>('90h');
  const [hasil, setHasil] = useState<{ kunci: string; data: Muatan | null } | null>(null);

  const variantId = item?.variantId;
  const satuan = item?.satuan ?? '';
  const kunci = `${variantId}:${rentang}`;

  useEffect(() => {
    if (!variantId) return;
    let batal = false;
    const kunciMinta = `${variantId}:${rentang}`;
    fetch(`/api/riwayat?variantId=${variantId}&rentang=${rentang}&satuan=${encodeURIComponent(satuan)}`)
      .then((r) => r.json())
      .then((d: Muatan) => !batal && setHasil({ kunci: kunciMinta, data: d }))
      .catch(() => !batal && setHasil({ kunci: kunciMinta, data: null }));
    return () => {
      batal = true;
    };
  }, [variantId, rentang, satuan]);

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onTutup();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [item, onTutup]);

  // Diturunkan, bukan disimpan: begitu komoditas atau rentangnya berganti, data
  // lama otomatis tidak terpakai tanpa perlu penanda muat yang bisa basi.
  const cocok = hasil?.kunci === kunci;
  const data = cocok ? hasil.data : null;
  const memuat = !cocok;

  if (!item) return null;

  const acuan = data?.referensi?.nasional ?? null;
  const rantai = cariRantai(item.variantId);
  const bulanan = data?.granularitas === 'bulanan';
  const perubahan = data?.perubahan ?? null;
  const labelWaktu = bulanan ? formatBulan : formatTanggal;
  // Diketahui setelah muatan pertama; sebelum itu semua tombol tetap bisa dicoba.
  const adaPanjang = hasil?.data?.adaRiwayatPanjang;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={`Detail harga ${item.label}`}
    >
      <button
        type="button"
        aria-label="Tutup detail"
        onClick={onTutup}
        className="animasi-pudar absolute inset-0 bg-neutral-950/40 backdrop-blur-[2px]"
      />

      <div className="animasi-geser relative flex h-full w-full max-w-xl flex-col overflow-y-auto bg-white shadow-2xl dark:bg-neutral-900">
        <div className="sticky top-0 z-10 flex items-start gap-3 border-b border-neutral-200 bg-white/95 p-5 backdrop-blur dark:border-neutral-800 dark:bg-neutral-900/95">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-neutral-100 dark:bg-neutral-800">
            <CommodityIcon name={item.ikon} size={32} />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-lg font-semibold text-neutral-900 dark:text-white">{item.label}</h2>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">{item.komoditas}</p>
          </div>
          <button
            type="button"
            onClick={onTutup}
            aria-label="Tutup"
            className="rounded-lg p-1.5 text-neutral-500 transition hover:rotate-90 hover:bg-neutral-100 hover:text-neutral-900 active:scale-90 dark:hover:bg-neutral-800 dark:hover:text-white"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="space-y-6 p-5">
          <div className="flex flex-wrap items-end gap-x-5 gap-y-2">
            <div>
              <div className="text-3xl font-semibold tabular-nums text-neutral-900 dark:text-white">
                <AngkaBerjalan nilai={item.harga} format={formatRupiah} />
              </div>
              <div className="text-sm text-neutral-500 dark:text-neutral-400">per {item.satuan}</div>
            </div>
            <div className="pb-1">
              <Delta pct={item.perubahanPct} />
              {item.hargaSebelumnya ? (
                <div className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
                  sebelumnya <span className="tabular-nums">{formatRupiah(item.hargaSebelumnya)}</span>
                </div>
              ) : null}
            </div>
          </div>

          {data?.referensi.tipe ? (
            <div className="rounded-xl border border-neutral-200 p-3 dark:border-neutral-800">
              <div className="text-xs font-medium uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
                {data.referensi.tipe === 'HET' ? 'Harga Eceran Tertinggi' : 'Harga Acuan'} pemerintah
              </div>

              {acuan ? (
                <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span className="text-lg font-semibold tabular-nums text-neutral-900 dark:text-white">
                    {formatRupiah(acuan)}
                  </span>
                  <span
                    className={`text-sm font-medium ${
                      item.harga > acuan
                        ? 'text-[#d03b3b] dark:text-[#e66767]'
                        : 'text-[#006300] dark:text-[#0ca30c]'
                    }`}
                  >
                    {item.harga > acuan ? 'harga pasar di atas acuan' : 'harga pasar di bawah acuan'}
                  </span>
                </div>
              ) : data.referensi.wilayah.length ? (
                <>
                  <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                    Diatur per zona, tanpa satu angka nasional.
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {data.referensi.wilayah.map((w) => (
                      <li key={w.grup} className="rounded-md bg-neutral-100 px-2 py-1 text-xs dark:bg-neutral-800">
                        <span className="text-neutral-500 dark:text-neutral-400">{w.grup}</span>{' '}
                        <span className="font-medium tabular-nums text-neutral-900 dark:text-neutral-100">
                          {formatRupiah(w.harga)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}

              {data.referensi.tanggal ? (
                <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">
                  berlaku sejak {formatTanggal(data.referensi.tanggal)}
                </p>
              ) : null}
            </div>
          ) : null}

          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-neutral-800 dark:text-neutral-100">Riwayat harga</h3>
              <div className="inline-flex rounded-lg bg-neutral-100 p-0.5 dark:bg-neutral-800">
                {RENTANG.map((r) => {
                  const takAda = r.panjang && adaPanjang === false;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRentang(r.id)}
                      aria-pressed={rentang === r.id}
                      title={
                        takAda
                          ? 'Komoditas ini tidak ada dalam survei jangka panjang PIHPS'
                          : r.panjang
                            ? 'Rata-rata bulanan, sumber PIHPS Bank Indonesia'
                            : 'Harga harian, sumber SP2KP Kemendag'
                      }
                      className={`rounded-[7px] px-2 py-1 text-xs font-medium transition-all duration-200 active:scale-95 ${
                        rentang === r.id
                          ? 'bg-white text-neutral-900 shadow-sm dark:bg-neutral-700 dark:text-white'
                          : takAda
                            ? 'text-neutral-300 dark:text-neutral-600'
                            : 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200'
                      }`}
                    >
                      {r.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {perubahan && !memuat ? (
              <div className="animasi-naik mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1 rounded-xl bg-neutral-50 px-3 py-2.5 dark:bg-neutral-800/60">
                <span className="text-xs text-neutral-500 dark:text-neutral-400">
                  Sejak {labelWaktu(perubahan.tanggalAwal)}
                </span>
                <span
                  className={`text-lg font-semibold tabular-nums ${
                    perubahan.persen > 0
                      ? 'text-[#d03b3b] dark:text-[#e66767]'
                      : perubahan.persen < 0
                        ? 'text-[#006300] dark:text-[#0ca30c]'
                        : 'text-neutral-600 dark:text-neutral-300'
                  }`}
                >
                  {formatPersen(perubahan.persen)}
                </span>
                <span className="text-xs tabular-nums text-neutral-500 dark:text-neutral-400">
                  {formatRupiah(perubahan.awal)} → {formatRupiah(perubahan.akhir)}
                  <span className="ml-1.5">
                    ({perubahan.selisih > 0 ? '+' : perubahan.selisih < 0 ? '−' : ''}
                    {formatRupiah(Math.abs(perubahan.selisih))})
                  </span>
                </span>
              </div>
            ) : null}

            {memuat ? (
              <div className="h-64 animate-pulse rounded-xl bg-neutral-100 dark:bg-neutral-800/60" />
            ) : (
              <TrendChart
                titik={data?.titik ?? []}
                satuan={item.satuan}
                acuan={acuan}
                labelAcuan={data?.referensi.tipe}
                granularitas={data?.granularitas ?? 'harian'}
                gagal={data?.offline ?? true}
                kunciAnimasi={kunci}
              />
            )}

            {data?.titik.length ? (
              <p className="mt-2 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
                {bulanan ? 'Rata-rata bulanan' : 'Harga harian'} · sumber{' '}
                <a
                  href={data.sumberUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="underline underline-offset-2"
                >
                  {data.sumber}
                </a>
                {bulanan
                  ? '. Survei pasar tradisional — metodologinya berbeda dari harga harian di atas, jadi angkanya tidak persis sama.'
                  : '.'}
              </p>
            ) : null}
          </div>

          {rantai ? (
            <div>
              <h3 className="mb-1 text-sm font-semibold text-neutral-800 dark:text-neutral-100">
                Diolah jadi apa saja
              </h3>
              <p className="mb-2.5 text-xs text-neutral-500 dark:text-neutral-400">
                Dari {rantai.bahanMentah}, {rantai.komoditas.toLowerCase()} berubah menjadi{' '}
                {rantai.produk.length} produk turunan.
              </p>
              <ul className="flex flex-wrap gap-1.5">
                {rantai.produk.map((p) => (
                  <li
                    key={p.nama}
                    title={`${LABEL_KATEGORI[p.kategori]}${p.catatan ? ` — ${p.catatan}` : ''}`}
                    className="rounded-lg bg-neutral-100 px-2.5 py-1.5 text-xs font-medium text-neutral-700 transition-transform duration-150 hover:scale-105 dark:bg-neutral-800 dark:text-neutral-200"
                  >
                    {p.nama}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {data?.titik.length ? (
            <details className="rounded-xl border border-neutral-200 dark:border-neutral-800">
              <summary className="cursor-pointer px-4 py-3 text-sm font-medium text-neutral-700 transition-colors hover:text-neutral-900 dark:text-neutral-200 dark:hover:text-white">
                Lihat sebagai tabel ({data.titik.length} {bulanan ? 'bulan' : 'hari'})
              </summary>
              <div className="max-h-72 overflow-y-auto border-t border-neutral-200 dark:border-neutral-800">
                <table className="w-full text-sm">
                  <thead className="sticky top-0 bg-neutral-50 text-left text-xs uppercase tracking-wide text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400">
                    <tr>
                      <th className="px-4 py-2 font-medium">{bulanan ? 'Bulan' : 'Tanggal'}</th>
                      <th className="px-4 py-2 text-right font-medium">Harga</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...data.titik].reverse().map((t) => (
                      <tr key={t.tanggal} className="border-t border-neutral-100 dark:border-neutral-800/70">
                        <td className="px-4 py-1.5 text-neutral-600 dark:text-neutral-300">
                          {labelWaktu(t.tanggal)}
                        </td>
                        <td className="px-4 py-1.5 text-right tabular-nums text-neutral-900 dark:text-neutral-100">
                          {formatRupiah(t.harga)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          ) : null}
        </div>
      </div>
    </div>
  );
}
