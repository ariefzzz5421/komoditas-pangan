'use client';

import { useMemo, useState } from 'react';
import CommodityIcon from './CommodityIcon';
import Delta from './Delta';
import { useBukaDetail } from './DetailProvider';
import { formatRupiah } from '@/lib/format';
import { KATEGORI, pickKategori } from '@/data/commodity-meta';
import type { HargaKomoditas } from '@/lib/types';

type Urut = 'resmi' | 'naik' | 'turun' | 'mahal' | 'murah' | 'nama';

const PILIHAN_URUT: { id: Urut; label: string }[] = [
  { id: 'resmi', label: 'Urutan resmi' },
  { id: 'naik', label: 'Kenaikan tertinggi' },
  { id: 'turun', label: 'Penurunan terdalam' },
  { id: 'mahal', label: 'Harga tertinggi' },
  { id: 'murah', label: 'Harga terendah' },
  { id: 'nama', label: 'Nama A–Z' },
];

const PEMBANDING: Record<Urut, (a: HargaKomoditas, b: HargaKomoditas) => number> = {
  resmi: () => 0,
  naik: (a, b) => (b.perubahanPct ?? -Infinity) - (a.perubahanPct ?? -Infinity),
  turun: (a, b) => (a.perubahanPct ?? Infinity) - (b.perubahanPct ?? Infinity),
  mahal: (a, b) => b.harga - a.harga,
  murah: (a, b) => a.harga - b.harga,
  nama: (a, b) => a.label.localeCompare(b.label, 'id'),
};

export default function TabelHarga({ items }: { items: HargaKomoditas[] }) {
  const buka = useBukaDetail();
  const [cari, setCari] = useState('');
  const [urut, setUrut] = useState<Urut>('resmi');
  const [kategori, setKategori] = useState('semua');

  const tersaring = useMemo(() => {
    const kunci = cari.trim().toLowerCase();
    const hasil = items.filter((i) => {
      const cocokCari =
        !kunci || i.label.toLowerCase().includes(kunci) || i.komoditas.toLowerCase().includes(kunci);
      const cocokKategori = kategori === 'semua' || pickKategori(i.komoditas) === kategori;
      return cocokCari && cocokKategori;
    });
    // `items` sudah datang dalam urutan resmi Kemendag, jadi mode itu tidak perlu disortir ulang.
    return urut === 'resmi' ? hasil : [...hasil].sort(PEMBANDING[urut]);
  }, [items, cari, urut, kategori]);

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <label className="relative min-w-0 flex-1 sm:max-w-xs">
          <span className="sr-only">Cari komoditas</span>
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" strokeLinecap="round" />
          </svg>
          <input
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            placeholder="Cari cabai, beras, telur…"
            className="w-full rounded-lg border border-neutral-200 bg-white py-2 pl-9 pr-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-400 focus:outline-none dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
          />
        </label>

        <select
          value={kategori}
          onChange={(e) => setKategori(e.target.value)}
          aria-label="Saring menurut kelompok komoditas"
          className="rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-800 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
        >
          <option value="semua">Semua kelompok</option>
          {KATEGORI.map((k) => (
            <option key={k.id} value={k.id}>
              {k.label}
            </option>
          ))}
        </select>

        <select
          value={urut}
          onChange={(e) => setUrut(e.target.value as Urut)}
          aria-label="Urutkan tabel"
          className="rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-800 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
        >
          {PILIHAN_URUT.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>

        <span className="ml-auto text-xs tabular-nums text-neutral-500 dark:text-neutral-400">
          {tersaring.length} dari {items.length} komoditas
        </span>
      </div>

      <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
        <table className="w-full min-w-[34rem] text-sm">
          <caption className="sr-only">
            Harga nasional tertimbang seluruh komoditas pangan yang dipantau, beserta perubahannya
            dibanding hari sebelumnya.
          </caption>
          <thead className="bg-neutral-50 text-left text-xs uppercase tracking-wide text-neutral-500 dark:bg-neutral-800/70 dark:text-neutral-400">
            <tr>
              <th scope="col" className="px-4 py-2.5 font-medium">Komoditas</th>
              <th scope="col" className="px-4 py-2.5 font-medium">Satuan</th>
              <th scope="col" className="px-4 py-2.5 text-right font-medium">Harga</th>
              <th scope="col" className="px-4 py-2.5 text-right font-medium">Perubahan</th>
            </tr>
          </thead>
          <tbody>
            {tersaring.map((item) => (
              <tr
                key={item.variantId}
                role="button"
                tabIndex={0}
                aria-label={`Lihat riwayat harga ${item.label}`}
                onClick={() => buka(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    buka(item);
                  }
                }}
                className="group cursor-pointer border-t border-neutral-100 transition-colors duration-150 hover:bg-neutral-50 focus:bg-neutral-50 focus:outline-none active:bg-neutral-100 dark:border-neutral-800/70 dark:hover:bg-neutral-800/40 dark:focus:bg-neutral-800/40 dark:active:bg-neutral-800/70"
              >
                <td className="px-4 py-2.5">
                  <span className="flex items-center gap-2.5">
                    <CommodityIcon
                      name={item.ikon}
                      size={26}
                      className="transition-transform duration-200 group-hover:scale-115"
                    />
                    <span className="min-w-0">
                      <span className="block truncate font-medium text-neutral-900 dark:text-neutral-100">
                        {item.label}
                      </span>
                      <span className="block truncate text-xs text-neutral-500 dark:text-neutral-400">
                        {item.komoditas}
                      </span>
                    </span>
                  </span>
                </td>
                <td className="px-4 py-2.5 text-neutral-500 dark:text-neutral-400">{item.satuan}</td>
                <td className="px-4 py-2.5 text-right font-semibold tabular-nums text-neutral-900 dark:text-neutral-100">
                  {formatRupiah(item.harga)}
                </td>
                <td className="px-4 py-2.5 text-right">
                  <Delta pct={item.perubahanPct} ukuran="sm" />
                </td>
              </tr>
            ))}
            {!tersaring.length && (
              <tr>
                <td colSpan={4} className="px-4 py-10 text-center text-neutral-500 dark:text-neutral-400">
                  Tidak ada komoditas yang cocok.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
