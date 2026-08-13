import SaatTampil from './SaatTampil';

/**
 * Pembungkus seragam untuk tiap seksi halaman.
 *
 * Sebelumnya sebagian seksi dibungkus SaatTampil dan sebagian tidak, sehingga
 * jarak antar seksi tidak rata (terukur 48–80px padahal semestinya 64px).
 * Dengan satu pembungkus, ritme vertikalnya dijamin sama.
 *
 * `panel` dipakai untuk isi yang datar (daftar, peta). Isi yang sudah berupa
 * kumpulan kartu dibiarkan tanpa panel agar tidak muncul kotak di dalam kotak.
 */
export default function Seksi({
  id,
  nomor,
  judul,
  keterangan,
  panel = true,
  children,
}: {
  id: string;
  nomor: string;
  judul: string;
  keterangan: React.ReactNode;
  panel?: boolean;
  children: React.ReactNode;
}) {
  return (
    <SaatTampil>
      <section id={id} className="scroll-mt-24">
        <div className="mb-5">
          <div className="flex items-baseline gap-2.5">
            <span className="text-xs font-semibold tabular-nums text-neutral-300 dark:text-neutral-600">
              {nomor}
            </span>
            <h2 className="text-xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-2xl">
              {judul}
            </h2>
          </div>
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
            {keterangan}
          </p>
        </div>

        {panel ? (
          <div className="rounded-2xl border border-neutral-200 bg-[var(--surface)] p-4 dark:border-neutral-800 dark:bg-neutral-900 sm:p-6">
            {children}
          </div>
        ) : (
          children
        )}
      </section>
    </SaatTampil>
  );
}
