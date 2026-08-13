'use client';

import { useMemo, useState } from 'react';
import CompanyLogo from './CompanyLogo';
import { LABEL_JENIS, PELAKU, type JenisPelaku } from '@/data/pelaku';
import { WARNA } from '@/lib/skala-warna';

type Saringan = JenisPelaku | 'semua';

const SARINGAN: { id: Saringan; label: string }[] = [
  { id: 'semua', label: 'Semua' },
  { id: 'swasta', label: 'Swasta' },
  { id: 'bumn', label: 'BUMN' },
  { id: 'pemerintah', label: 'Pemerintah' },
];

/** Penanda jenis pelaku. Warna dipakai sebagai titik kecil, bukan skala besaran. */
const WARNA_JENIS: Record<JenisPelaku, string> = {
  swasta: '#2a78d6',
  bumn: '#1baf7a',
  pemerintah: '#4a3aa7',
};

/** Sebelum dibuka, tampilkan sebagian saja — 19 kartu sekaligus menenggelamkan seksi lain. */
const TAMPIL_AWAL = 6;

/**
 * Siapa yang menggerakkan rantai pangan Indonesia, dan sebesar apa perannya.
 *
 * Angka dampak hanya ditampilkan bila terbit di sumber yang bisa dibuka, dan
 * tahunnya selalu ikut — pangsa pasar dari asosiasi industri bukan statistik
 * resmi, dan tanggal rilisnya berbeda-beda antar sumber.
 */
export default function PelakuSection() {
  const [saringan, setSaringan] = useState<Saringan>('semua');
  const [semuaTampil, setSemuaTampil] = useState(false);

  const daftar = useMemo(
    () => (saringan === 'semua' ? PELAKU : PELAKU.filter((p) => p.jenis === saringan)),
    [saringan],
  );

  const terlihat = semuaTampil ? daftar : daftar.slice(0, TAMPIL_AWAL);
  const tersisa = daftar.length - terlihat.length;

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center gap-1.5">
        {SARINGAN.map((s) => {
          const jumlah = s.id === 'semua' ? PELAKU.length : PELAKU.filter((p) => p.jenis === s.id).length;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setSaringan(s.id);
                setSemuaTampil(false);
              }}
              aria-pressed={saringan === s.id}
              className={`rounded-full border px-3 py-1.5 text-sm font-medium transition-all duration-200 active:scale-95 ${
                saringan === s.id
                  ? 'border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900'
                  : 'border-neutral-200 text-neutral-600 hover:border-neutral-300 hover:text-neutral-900 dark:border-neutral-800 dark:text-neutral-400 dark:hover:border-neutral-700 dark:hover:text-neutral-200'
              }`}
            >
              {s.label}
              <span className="ml-1.5 text-xs opacity-55">{jumlah}</span>
            </button>
          );
        })}
      </div>

      {/* items-stretch + h-full: kartu satu baris jadi sama tinggi, gridnya tidak bergerigi. */}
      <div className="grid items-stretch gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {terlihat.map((p, i) => (
          <article
            key={p.id}
            style={{ animationDelay: `${Math.min(i * 35, 300)}ms` }}
            className="animasi-naik flex h-full flex-col rounded-xl bg-neutral-50 p-4 transition-shadow duration-200 hover:shadow-md dark:bg-neutral-800/40"
          >
            <div className="flex items-start gap-3">
              <CompanyLogo nama={p.nama} logoFile={p.logoFile} size={40} />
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
                  {LABEL_JENIS[p.jenis]}
                </p>
              </div>
            </div>

            <p className="mt-1.5 text-xs text-neutral-500 dark:text-neutral-400">{p.bidang.join(' · ')}</p>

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
                      <span className="text-right text-xs leading-tight text-neutral-500 dark:text-neutral-400">
                        {d.keterangan} · {d.tahun}
                      </span>
                    </div>
                    {d.persen !== null ? (
                      <span className="mt-1 block h-1.5 overflow-hidden rounded-[3px] bg-neutral-200 dark:bg-neutral-700">
                        <span
                          className="block h-full rounded-[3px]"
                          style={{ width: `${Math.min(100, d.persen)}%`, backgroundColor: WARNA.seri }}
                        />
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-xs italic leading-relaxed text-neutral-400 dark:text-neutral-500">
                Perannya besar, tetapi angka dampak yang bisa dikutip belum ditemukan — sengaja
                dikosongkan daripada ditaksir.
              </p>
            )}

            {/* mt-auto mendorong bagian bawah kartu rata, apa pun panjang isinya. */}
            <div className="mt-auto pt-3">
              {p.merek?.length ? (
                <div className="mb-2 flex flex-wrap gap-1">
                  {p.merek.map((m) => (
                    <span
                      key={m}
                      className="rounded bg-white px-1.5 py-0.5 text-[11px] font-medium text-neutral-700 ring-1 ring-black/5 dark:bg-neutral-900 dark:text-neutral-300 dark:ring-white/10"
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
                className="text-xs text-neutral-500 underline underline-offset-2 transition-colors hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200"
              >
                Sumber: {p.sumber}
              </a>
            </div>
          </article>
        ))}
      </div>

      {tersisa > 0 || semuaTampil ? (
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={() => setSemuaTampil((v) => !v)}
            className="rounded-full border border-neutral-200 px-4 py-2 text-sm font-medium text-neutral-700 transition-all duration-200 hover:border-neutral-300 hover:bg-neutral-50 active:scale-95 dark:border-neutral-800 dark:text-neutral-300 dark:hover:border-neutral-700 dark:hover:bg-neutral-800/60"
          >
            {semuaTampil ? 'Tampilkan lebih sedikit' : `Tampilkan ${tersisa} pelaku lainnya`}
          </button>
        </div>
      ) : null}

      <p className="mt-5 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
        Lambang berhuruf di tiap kartu adalah monogram buatan situs ini, bukan logo resmi — logo
        perusahaan adalah merek dagang terdaftar dan situs ini tidak berafiliasi dengan mereka. Pangsa
        pasar berasal dari asosiasi industri (GIMNI untuk minyak goreng) dan riset pasar, bukan
        statistik resmi pemerintah, dan tahun rilisnya berbeda-beda — karena itu tahunnya selalu ikut
        ditulis. Daftar ini juga tidak lengkap: hanya pelaku yang ukuran dampaknya bisa dikutip dari
        sumber terbuka yang masuk.
      </p>
    </div>
  );
}
