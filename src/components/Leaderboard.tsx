'use client';

import { useEffect, useRef, useState } from 'react';
import CommodityIcon from './CommodityIcon';
import { formatTon } from '@/lib/format';
import { TOP_10 } from '@/data/produksi';
import { WARNA } from '@/lib/skala-warna';

/**
 * Sepuluh komoditas pangan dengan volume produksi nasional terbesar.
 *
 * Semua batang memakai satu warna: warna mengikuti "seberapa besar", bukan
 * peringkat, jadi mewarnai tiap baris berbeda justru menyesatkan. Panjang
 * batang saja yang membawa perbandingannya.
 *
 * Batang tumbuh dari nol saat papan ini tergulir ke layar — gerakannya
 * menegaskan bahwa yang dibandingkan adalah panjangnya.
 */
export default function Leaderboard() {
  const [tumbuh, setTumbuh] = useState(false);
  const ref = useRef<HTMLOListElement>(null);
  const tertinggi = TOP_10[0].volumeNasional;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Permintaan "kurangi gerak" tidak ditangani di sini: aturan global CSS sudah
    // memangkas durasi transisi jadi nyaris nol, sehingga batangnya langsung penuh.
    if (typeof IntersectionObserver === 'undefined') {
      const id = requestAnimationFrame(() => setTumbuh(true));
      return () => cancelAnimationFrame(id);
    }

    const pengamat = new IntersectionObserver(
      (entri) => {
        if (entri.some((e) => e.isIntersecting)) {
          setTumbuh(true);
          pengamat.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    pengamat.observe(el);
    return () => pengamat.disconnect();
  }, []);

  return (
    <ol ref={ref} className="space-y-1">
      {TOP_10.map((k, i) => {
        const lebar = Math.max(2, (k.volumeNasional / tertinggi) * 100);
        return (
          <li
            key={k.id}
            className="group grid grid-cols-[2rem_2.25rem_1fr_auto] items-center gap-x-3 rounded-lg px-2 py-2.5 transition-colors duration-200 hover:bg-neutral-50 dark:hover:bg-neutral-800/50"
          >
            <span className="text-right text-sm font-semibold tabular-nums text-neutral-400 transition-colors group-hover:text-neutral-600 dark:text-neutral-500 dark:group-hover:text-neutral-300">
              {i + 1}
            </span>

            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-100 transition-transform duration-300 group-hover:scale-110 dark:bg-neutral-800">
              <CommodityIcon name={k.ikon} size={24} />
            </span>

            <span className="min-w-0">
              <span className="block truncate text-sm font-medium text-neutral-900 dark:text-neutral-100">
                {k.nama}
              </span>
              <span className="block truncate text-xs text-neutral-500 dark:text-neutral-400">
                {k.bentuk}
              </span>
              <span
                className="mt-1.5 block h-2 rounded-[4px] transition-[width] duration-700 ease-out"
                style={{
                  width: tumbuh ? `${lebar}%` : '0%',
                  transitionDelay: `${i * 55}ms`,
                  backgroundColor: WARNA.seri,
                }}
                aria-hidden="true"
              />
            </span>

            <span className="self-start pt-0.5 text-right">
              <span className="block text-sm font-semibold tabular-nums text-neutral-900 dark:text-neutral-100">
                {formatTon(k.volumeNasional)}
              </span>
              <span className="block text-xs text-neutral-500 dark:text-neutral-400">{k.tahun}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
