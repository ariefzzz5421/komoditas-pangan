'use client';

import { useMemo, useState } from 'react';
import CommodityIcon from './CommodityIcon';
import { LABEL_KATEGORI, RANTAI, type KategoriTurunan } from '@/data/turunan';

/** Warna penanda kategori. Dipakai sebagai titik kecil, bukan latar penuh — ini
 *  pengelompokan, bukan besaran, jadi tidak boleh terbaca sebagai skala. */
const WARNA_KATEGORI: Record<KategoriTurunan, string> = {
  pangan: '#2a78d6',
  bumbu: '#eb6834',
  industri: '#4a3aa7',
  pakan: '#1baf7a',
  energi: '#eda100',
};

/**
 * Rantai olahan: sekarung komoditas jadi apa saja sebelum sampai ke rak toko.
 */
export default function TurunanSection() {
  const [aktif, setAktif] = useState(RANTAI[0].id);
  const rantai = useMemo(() => RANTAI.find((r) => r.id === aktif) ?? RANTAI[0], [aktif]);

  const kelompok = useMemo(() => {
    const peta = new Map<KategoriTurunan, typeof rantai.produk>();
    for (const p of rantai.produk) {
      const daftar = peta.get(p.kategori) ?? [];
      daftar.push(p);
      peta.set(p.kategori, daftar);
    }
    // Urutan tetap supaya posisi kelompok tidak melompat saat ganti komoditas.
    const urutan: KategoriTurunan[] = ['pangan', 'bumbu', 'industri', 'pakan', 'energi'];
    return urutan.filter((k) => peta.has(k)).map((k) => ({ kategori: k, produk: peta.get(k)! }));
  }, [rantai]);

  return (
    <div>
      <div className="mb-5 flex flex-wrap gap-1.5">
        {RANTAI.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setAktif(r.id)}
            aria-pressed={aktif === r.id}
            className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-sm font-medium transition-all duration-200 active:scale-95 ${
              aktif === r.id
                ? 'border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900'
                : 'border-neutral-200 text-neutral-600 hover:border-neutral-300 hover:text-neutral-900 dark:border-neutral-800 dark:text-neutral-400 dark:hover:border-neutral-700 dark:hover:text-neutral-200'
            }`}
          >
            <CommodityIcon name={r.ikon} size={18} />
            {r.komoditas}
          </button>
        ))}
      </div>

      <div key={rantai.id} className="animasi-mekar">
        <div className="mb-4 flex items-center gap-3 rounded-xl bg-neutral-50 p-3 dark:bg-neutral-800/60">
          <CommodityIcon name={rantai.ikon} size={34} />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
              {rantai.komoditas}
            </p>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              masuk sebagai {rantai.bahanMentah} · {rantai.produk.length} produk turunan
            </p>
          </div>
        </div>

        <div className="grid items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {kelompok.map((k, ki) => (
            <div
              key={k.kategori}
              style={{ animationDelay: `${ki * 60}ms` }}
              className="animasi-naik h-full rounded-xl bg-neutral-50 p-3.5 dark:bg-neutral-800/40"
            >
              <h3 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: WARNA_KATEGORI[k.kategori] }}
                  aria-hidden="true"
                />
                {LABEL_KATEGORI[k.kategori]}
              </h3>
              <ul className="space-y-1.5">
                {k.produk.map((p) => (
                  <li key={p.nama}>
                    <span className="block text-sm font-medium text-neutral-900 dark:text-neutral-100">
                      {p.nama}
                    </span>
                    {p.catatan ? (
                      <span className="block text-xs leading-snug text-neutral-500 dark:text-neutral-400">
                        {p.catatan}
                      </span>
                    ) : null}
                    {p.merek?.length ? (
                      <span className="mt-1 flex flex-wrap gap-1">
                        {p.merek.map((m) => (
                          <span
                            key={m.nama}
                            title={`${m.nama} — ${m.perusahaan}`}
                            className="rounded bg-white px-1.5 py-0.5 text-[11px] font-medium text-neutral-700 ring-1 ring-black/5 dark:bg-neutral-900 dark:text-neutral-300 dark:ring-white/10"
                          >
                            {m.nama}
                          </span>
                        ))}
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
        Kotak abu di bawah nama produk adalah merek yang beredar di pasar Indonesia — arahkan kursor
        untuk melihat perusahaan pemiliknya. Merek hanya dicantumkan bila nama dan pemiliknya
        sama-sama terverifikasi, jadi daftarnya sengaja pendek tapi benar; produk tanpa kotak merek
        bukan berarti tidak ada mereknya. Rantai pengolahannya sendiri bersifat rujukan, tanpa angka
        produksi per produk.
      </p>
    </div>
  );
}
