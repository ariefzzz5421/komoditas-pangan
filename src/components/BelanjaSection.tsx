'use client';

import { useMemo, useState } from 'react';
import CommodityIcon from './CommodityIcon';
import { formatRupiah, formatTon } from '@/lib/format';
import {
  KONSUMSI,
  PENDUDUK,
  SUMBER_KONSUMSI,
  SUMBER_KONSUMSI_URL,
  SUMBER_PENDUDUK,
  TAHUN_KONSUMSI,
} from '@/data/konsumsi';
import { WARNA } from '@/lib/skala-warna';
import type { HargaKomoditas } from '@/lib/types';

type Mode = 'belanja' | 'volume';

/**
 * Bahan pokok yang paling banyak dibeli rumah tangga Indonesia.
 *
 * Data penjualan ritel bahan pokok tidak terbuka untuk publik, jadi peringkat
 * ini berdiri di atas konsumsi per kapita resmi Badan Pangan Nasional. Nilai
 * belanjanya taksiran: konsumsi x harga live hari ini. Rumusnya ditulis apa
 * adanya di bawah tabel supaya pembaca bisa menilai sendiri.
 */
export default function BelanjaSection({ items }: { items: HargaKomoditas[] }) {
  const [mode, setMode] = useState<Mode>('belanja');

  const baris = useMemo(() => {
    const harga = new Map(items.map((i) => [i.variantId, i]));

    return KONSUMSI.map((k) => {
      const sumber = k.variantIdHarga ? harga.get(k.variantIdHarga) : undefined;
      // Harga 0 di SP2KP berarti komoditasnya tidak terdata hari itu, bukan gratis.
      const hargaSatuan = sumber && sumber.harga > 0 ? sumber.harga : null;
      return {
        ...k,
        hargaSatuan,
        dasarHarga: hargaSatuan ? sumber!.label : null,
        belanjaPerKapita: hargaSatuan ? k.kgPerKapita * hargaSatuan : null,
        volumeNasionalTon: (k.kgPerKapita * PENDUDUK) / 1000,
      };
    });
  }, [items]);

  const terurut = useMemo(() => {
    if (mode === 'volume') return [...baris].sort((a, b) => b.kgPerKapita - a.kgPerKapita);
    return [...baris]
      .filter((b) => b.belanjaPerKapita !== null)
      .sort((a, b) => (b.belanjaPerKapita ?? 0) - (a.belanjaPerKapita ?? 0));
  }, [baris, mode]);

  const tertinggi = terurut.length
    ? mode === 'belanja'
      ? (terurut[0].belanjaPerKapita ?? 1)
      : terurut[0].kgPerKapita
    : 1;

  const totalBelanja = terurut.reduce((s, b) => s + (b.belanjaPerKapita ?? 0), 0);
  const tanpaHarga = baris.filter((b) => b.belanjaPerKapita === null);

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="inline-flex rounded-lg bg-neutral-100 p-0.5 dark:bg-neutral-800" role="tablist">
          {(
            [
              ['belanja', 'Nilai belanja'],
              ['volume', 'Volume konsumsi'],
            ] as [Mode, string][]
          ).map(([m, label]) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={mode === m}
              onClick={() => setMode(m)}
              className={`rounded-[7px] px-3 py-1.5 text-sm font-medium transition-all duration-200 active:scale-95 ${
                mode === m
                  ? 'bg-white text-neutral-900 shadow-sm dark:bg-neutral-700 dark:text-white'
                  : 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {mode === 'belanja' && totalBelanja > 0 ? (
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            Total{' '}
            <span className="font-semibold tabular-nums text-neutral-900 dark:text-neutral-100">
              {formatRupiah(Math.round(totalBelanja))}
            </span>{' '}
            per orang per tahun
          </p>
        ) : null}
      </div>

      <ol className="space-y-1">
        {terurut.map((b, i) => {
          const nilai = mode === 'belanja' ? (b.belanjaPerKapita ?? 0) : b.kgPerKapita;
          const lebar = Math.max(2, (nilai / tertinggi) * 100);
          return (
            <li
              key={b.id}
              style={{ animationDelay: `${Math.min(i * 30, 300)}ms` }}
              className="animasi-naik group grid grid-cols-[2rem_2.25rem_1fr_auto] items-center gap-x-3 rounded-lg px-2 py-2.5 transition-colors duration-200 hover:bg-neutral-50 dark:hover:bg-neutral-800/50"
            >
              <span className="text-right text-sm font-semibold tabular-nums text-neutral-400 dark:text-neutral-500">
                {i + 1}
              </span>

              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-100 transition-transform duration-300 group-hover:scale-110 dark:bg-neutral-800">
                <CommodityIcon name={b.ikon} size={24} />
              </span>

              <span className="min-w-0">
                <span className="block truncate text-sm font-medium text-neutral-900 dark:text-neutral-100">
                  {b.nama}
                </span>
                <span className="block truncate text-xs text-neutral-500 dark:text-neutral-400">
                  {mode === 'belanja' && b.hargaSatuan
                    ? `${b.kgPerKapita} kg × ${formatRupiah(b.hargaSatuan)}`
                    : `${b.kelompok} · setara ${formatTon(Math.round(b.volumeNasionalTon))} nasional`}
                </span>
                <span
                  className="mt-1.5 block h-2 rounded-[4px] transition-[width] duration-500 ease-out"
                  style={{ width: `${lebar}%`, backgroundColor: WARNA.seri }}
                  aria-hidden="true"
                />
              </span>

              <span className="self-start pt-0.5 text-right">
                <span className="block text-sm font-semibold tabular-nums text-neutral-900 dark:text-neutral-100">
                  {mode === 'belanja'
                    ? formatRupiah(Math.round(b.belanjaPerKapita ?? 0))
                    : `${b.kgPerKapita} kg`}
                </span>
                <span className="block text-xs text-neutral-500 dark:text-neutral-400">
                  per orang / tahun
                </span>
              </span>
            </li>
          );
        })}
      </ol>

      {mode === 'belanja' && tanpaHarga.length ? (
        <p className="mt-3 rounded-lg bg-neutral-50 px-3 py-2 text-xs leading-relaxed text-neutral-500 dark:bg-neutral-800/60 dark:text-neutral-400">
          Tidak masuk peringkat belanja karena tidak ada harga sepadan hari ini:{' '}
          {tanpaHarga.map((b) => b.nama).join(', ')}. Semuanya tetap muncul di tab volume konsumsi.
        </p>
      ) : null}

      <div className="mt-4 space-y-1.5 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
        <p>
          <strong className="font-medium text-neutral-700 dark:text-neutral-200">
            Kenapa konsumsi, bukan penjualan.
          </strong>{' '}
          Angka penjualan ritel bahan pokok Indonesia tidak terbuka untuk publik — yang tersedia hanya
          riset pasar berbayar. Konsumsi per kapita adalah ukuran resmi terdekat untuk “bahan pokok yang
          paling banyak dibeli rumah tangga”, dan sumbernya bisa diperiksa siapa saja.
        </p>
        <p>
          <strong className="font-medium text-neutral-700 dark:text-neutral-200">Cara hitungnya.</strong>{' '}
          Nilai belanja = konsumsi per kapita × harga nasional tertimbang hari ini. Ini{' '}
          <em>taksiran turunan</em>, bukan angka resmi, dan ikut berubah setiap harga bergerak. Volume
          nasional = konsumsi per kapita × {(PENDUDUK / 1_000_000).toLocaleString('id-ID')} juta penduduk.
        </p>
        <p>
          Sumber konsumsi:{' '}
          <a
            href={SUMBER_KONSUMSI_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="underline underline-offset-2"
          >
            {SUMBER_KONSUMSI}
          </a>{' '}
          (data {TAHUN_KONSUMSI}) · penduduk: {SUMBER_PENDUDUK} · harga: SP2KP Kementerian Perdagangan.
        </p>
      </div>
    </div>
  );
}
