'use client';

import { useMemo, useState } from 'react';
import CommodityIcon from './CommodityIcon';
import { LABEL_JENIS, PELAKU, type JenisPelaku } from '@/data/pelaku';
import { WARNA } from '@/lib/skala-warna';

type Saringan = JenisPelaku | 'semua';

const SARINGAN: { id: Saringan; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'swasta', label: 'Perusahaan swasta' },
  { id: 'bumn', label: 'BUMN' },
  { id: 'pemerintah', label: 'Lembaga pemerintah' },
];

/** Penanda jenis pelaku. Warna dipakai sebagai titik kecil, bukan skala besaran. */
const WARNA_JENIS: Record<JenisPelaku, string> = {
  swasta: '#2a78d6',
  bumn: '#1baf7a',
  pemerintah: '#4a3aa7',
};

/**
 * Siapa yang menggerakkan rantai pangan Indonesia, dan sebesar apa perannya.
 *
 * Angka dampak hanya ditampilkan bila terbit di sumber yang bisa dibuka, dan
 * tahunnya selalu ikut — pangsa pasar dari asosiasi industri bukan statistik
 * resmi, dan tanggal rilisnya berbeda-beda antar sumber.
 */
export default function PelakuSection() {
  const [saringan, setSaringan] = useState<Saringan>('semua');

  const daftar = useMemo(
    () => (saringan === 'semua' ? PELAKU : PELAKU.filter((p) => p.jenis === saringan)),
    [saringan],
  );

  return (
    <div>
      <div className="mb-5 flex flex-wrap gap-1.5">
        {SARINGAN.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSaringan(s.id)}
            aria-pressed={saringan === s.id}
            className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-all duration-200 active:scale-95 ${
              saringan === s.id
                ? 'border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900'
                : 'border-neutral-200 text-neutral-600 hover:border-neutral-300 hover:text-neutral-900 dark:border-neutral-800 dark:text-neutral-400 dark:hover:border-neutral-700 dark:hover:text-neutral-200'
            }`}
          >
            {s.label}
            {s.id !== 'semua' ? (
              <span className="ml-1.5 text-xs opacity-60">
                {PELAKU.filter((p) => p.jenis === s.id).length}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {daftar.map((p, i) => (
          <article
            key={p.id}
            style={{ animationDelay: `${Math.min(i * 35, 350)}ms` }}
            className="animasi-naik flex flex-col rounded-xl border border-neutral-200 p-4 transition-shadow duration-200 hover:shadow-md dark:border-neutral-800"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-neutral-100 dark:bg-neutral-800">
                <CommodityIcon name={p.ikon} size={26} />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold leading-snug text-neutral-900 dark:text-neutral-100">
                  {p.nama}
                </h3>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: WARNA_JENIS[p.jenis] }}
                    aria-hidden="true"
                  />
                  {LABEL_JENIS[p.jenis]} · {p.bidang.join(', ')}
                </p>
              </div>
            </div>

            <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
              {p.peran}
            </p>

            {p.dampak.length ? (
              <ul className="mt-3 space-y-2">
                {p.dampak.map((d) => (
                  <li key={d.keterangan}>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold tabular-nums text-neutral-900 dark:text-neutral-100">
                        {d.nilai}
                      </span>
                      <span className="text-right text-xs text-neutral-500 dark:text-neutral-400">
                        {d.keterangan} · {d.tahun}
                      </span>
                    </div>
                    {d.persen !== null ? (
                      <span
                        className="mt-1 block h-1.5 rounded-[3px]"
                        style={{ width: `${Math.min(100, d.persen)}%`, backgroundColor: WARNA.seri }}
                        aria-hidden="true"
                      />
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-xs italic text-neutral-400 dark:text-neutral-500">
                Perannya besar, tetapi angka dampak yang bisa dikutip belum ditemukan — sengaja
                dikosongkan daripada ditaksir.
              </p>
            )}

            {p.merek?.length ? (
              <div className="mt-3 flex flex-wrap gap-1">
                {p.merek.map((m) => (
                  <span
                    key={m}
                    className="rounded bg-neutral-100 px-1.5 py-0.5 text-[11px] font-medium text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300"
                  >
                    {m}
                  </span>
                ))}
              </div>
            ) : null}

            <a
              href={p.sumberUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-3 text-xs text-neutral-500 underline underline-offset-2 transition-colors hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200"
            >
              Sumber: {p.sumber}
            </a>
          </article>
        ))}
      </div>

      <p className="mt-4 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
        Pangsa pasar di atas berasal dari asosiasi industri (GIMNI untuk minyak goreng) dan riset pasar,
        bukan statistik resmi pemerintah, dan tahun rilisnya berbeda-beda — karena itu tahunnya selalu
        ikut ditulis. Daftar ini juga tidak lengkap: hanya pelaku yang ukuran dampaknya bisa dikutip dari
        sumber terbuka yang masuk. Perusahaan besar yang angkanya tidak ketemu ditulis tanpa angka,
        bukan ditaksir.
      </p>
    </div>
  );
}
