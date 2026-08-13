import BapokGrid from '@/components/BapokGrid';
import BelanjaSection from '@/components/BelanjaSection';
import CommodityIcon from '@/components/CommodityIcon';
import Delta from '@/components/Delta';
import DetailProvider from '@/components/DetailProvider';
import JudulSeksi from '@/components/JudulSeksi';
import Leaderboard from '@/components/Leaderboard';
import Logo from '@/components/Logo';
import PelakuSection from '@/components/PelakuSection';
import PetaSection from '@/components/PetaSection';
import SaatTampil from '@/components/SaatTampil';
import TabelHarga from '@/components/TabelHarga';
import TurunanSection from '@/components/TurunanSection';
import { ambilRingkasanHarga } from '@/lib/sp2kp';
import { daftarBapok } from '@/lib/bapok';
import { formatRupiah, formatTanggal, formatTon } from '@/lib/format';
import { TAHUN_PRODUKSI, TOP_10 } from '@/data/produksi';
import { TAHUN_KONSUMSI } from '@/data/konsumsi';
import type { HargaKomoditas } from '@/lib/types';

/** Halaman dibangun ulang tiap jam; harga SP2KP diperbarui harian. */
export const revalidate = 3600;

const TAUTAN_NAV = [
  ['#bahan-pokok', 'Bahan pokok'],
  ['#produksi', 'Produksi'],
  ['#belanja', 'Belanja'],
  ['#peta', 'Peta'],
  ['#olahan', 'Produk olahan'],
  ['#pelaku', 'Pelaku'],
  ['#tabel', 'Semua harga'],
] as const;

export default async function Beranda() {
  const ringkasan = await ambilRingkasanHarga();
  const bapok = daftarBapok(ringkasan.items);

  const bergerak = ringkasan.items.filter((i) => i.perubahanPct !== null);
  const naikTertinggi = bergerak.reduce<HargaKomoditas | null>(
    (a, b) => (!a || (b.perubahanPct ?? 0) > (a.perubahanPct ?? 0) ? b : a),
    null,
  );
  const turunTerdalam = bergerak.reduce<HargaKomoditas | null>(
    (a, b) => (!a || (b.perubahanPct ?? 0) < (a.perubahanPct ?? 0) ? b : a),
    null,
  );

  return (
    <DetailProvider>
      <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-[var(--background)]/85 backdrop-blur dark:border-neutral-800/80">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6">
          <a
            href="#"
            aria-label="Komoditas Pangan — ke atas"
            className="shrink-0 transition-transform duration-300 hover:scale-110 hover:-rotate-3 active:scale-95"
          >
            <Logo size={36} />
          </a>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold leading-tight text-neutral-900 dark:text-white">
              Komoditas Pangan
            </p>
            <p className="truncate text-xs leading-tight text-neutral-500 dark:text-neutral-400">
              Pemantau harga &amp; produksi pangan Indonesia
            </p>
          </div>
          <nav className="ml-auto hidden items-center gap-1 text-sm md:flex">
            {TAUTAN_NAV.map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="rounded-md px-3 py-1.5 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* min-w-0: tanpa ini, tabel lebar-minimum di dalamnya memaksa <main> (item flex)
          melar dan seluruh halaman ikut bisa digeser mendatar di layar ponsel. */}
      <main className="mx-auto w-full min-w-0 max-w-7xl flex-1 space-y-16 px-4 py-10 sm:px-6 sm:py-14">
        <section>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-900 px-3 py-1 text-xs font-medium text-white dark:bg-white dark:text-neutral-900">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
              </span>
              Data {formatTanggal(ringkasan.tanggal)}
            </span>
            {ringkasan.offline && (
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-900 dark:bg-amber-500/15 dark:text-amber-300">
                Mode cadangan — API Kemendag tak terjangkau, menampilkan rekaman terakhir
              </span>
            )}
          </div>

          <h1 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white sm:text-5xl">
            Harga pangan Indonesia,
            <br className="hidden sm:block" /> dalam satu layar.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
            Harga harian {ringkasan.items.length} komoditas dari 514 kabupaten/kota, peringkat komoditas
            menurut volume produksi nasional, dan peta sebaran harga serta daerah asal produksinya.
          </p>

          <dl className="mt-8 grid gap-3 sm:grid-cols-3">
            <KartuSorot label="Naik tertinggi hari ini" item={naikTertinggi} jeda={0} />
            <KartuSorot label="Turun terdalam hari ini" item={turunTerdalam} jeda={90} />
            <div
              style={{ animationDelay: '180ms' }}
              className="animasi-naik rounded-xl border border-neutral-200 bg-[var(--surface)] p-4 transition-transform duration-200 hover:-translate-y-0.5 dark:border-neutral-800 dark:bg-neutral-900"
            >
              <dt className="text-xs font-medium uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
                Produksi terbesar {TAHUN_PRODUKSI}
              </dt>
              <dd className="mt-2 flex items-center gap-2.5">
                <CommodityIcon name={TOP_10[0].ikon} size={30} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-neutral-900 dark:text-white">
                    {TOP_10[0].nama}
                  </p>
                  <p className="text-xs tabular-nums text-neutral-500 dark:text-neutral-400">
                    {formatTon(TOP_10[0].volumeNasional)}
                  </p>
                </div>
              </dd>
            </div>
          </dl>
        </section>

        <section id="bahan-pokok" className="scroll-mt-20">
          <JudulSeksi
            nomor="01"
            judul="Harga bahan pokok hari ini"
            keterangan="Barang kebutuhan pokok yang dipantau resmi Kementerian Perdagangan. Klik kartu untuk membuka riwayat harganya."
          />
          <BapokGrid items={bapok} />
        </section>

        <SaatTampil>
          <section id="produksi" className="scroll-mt-20">
            <JudulSeksi
              nomor="02"
              judul="Sepuluh komoditas dengan volume terbesar"
              keterangan={
                <>
                  Peringkat menurut volume produksi nasional {TAHUN_PRODUKSI} — komoditas yang paling
                  banyak dihasilkan dan diperdagangkan di Indonesia. Statistik produksi terbit tahunan,
                  berbeda dengan harga di atas yang bergerak harian.
                </>
              }
            />
            <div className="rounded-2xl border border-neutral-200 bg-[var(--surface)] p-2 dark:border-neutral-800 dark:bg-neutral-900 sm:p-4">
              <Leaderboard />
            </div>
          </section>
        </SaatTampil>

        <SaatTampil>
          <section id="belanja" className="scroll-mt-20">
            <JudulSeksi
              nomor="03"
              judul="Bahan pokok yang paling banyak dibeli"
              keterangan={
                <>
                  Peringkat belanja pangan rumah tangga, dihitung dari konsumsi per kapita resmi{' '}
                  {TAHUN_KONSUMSI} dikalikan harga hari ini — jadi angkanya ikut bergerak setiap harga
                  berubah.
                </>
              }
            />
            <div className="rounded-2xl border border-neutral-200 bg-[var(--surface)] p-4 dark:border-neutral-800 dark:bg-neutral-900 sm:p-6">
              <BelanjaSection items={ringkasan.items} />
            </div>
          </section>
        </SaatTampil>

        <SaatTampil>
          <section id="peta" className="scroll-mt-20">
            <JudulSeksi
              nomor="04"
              judul="Peta sebaran 38 provinsi"
              keterangan="Dua lapisan: harga komoditas per provinsi hari ini, dan daerah asal produksinya. Geser untuk memindahkan peta, gulir untuk memperbesar, klik provinsi untuk mengunci."
            />
            <div className="rounded-2xl border border-neutral-200 bg-[var(--surface)] p-4 dark:border-neutral-800 dark:bg-neutral-900 sm:p-6">
              <PetaSection bapok={bapok} />
            </div>
          </section>
        </SaatTampil>

        <SaatTampil>
          <section id="olahan" className="scroll-mt-20">
            <JudulSeksi
              nomor="05"
              judul="Dari komoditas jadi produk di rak toko"
              keterangan="Sekarung komoditas jarang sampai ke konsumen dalam bentuk aslinya. Pilih komoditas untuk melihat produk jadi yang lahir setelah diolah — pangan, bumbu, produk industri, pakan, sampai bahan bakar."
            />
            <div className="rounded-2xl border border-neutral-200 bg-[var(--surface)] p-4 dark:border-neutral-800 dark:bg-neutral-900 sm:p-6">
              <TurunanSection />
            </div>
          </section>
        </SaatTampil>

        <SaatTampil>
          <section id="pelaku" className="scroll-mt-20">
            <JudulSeksi
              nomor="06"
              judul="Siapa yang menggerakkan rantai pangan"
              keterangan="Perusahaan, BUMN, dan lembaga pemerintah yang menentukan pasokan dan harga di rak toko — beserta ukuran perannya, lengkap dengan sumber dan tahunnya."
            />
            <div className="rounded-2xl border border-neutral-200 bg-[var(--surface)] p-4 dark:border-neutral-800 dark:bg-neutral-900 sm:p-6">
              <PelakuSection />
            </div>
          </section>
        </SaatTampil>

        <SaatTampil>
          <section id="tabel" className="scroll-mt-20">
            <JudulSeksi
              nomor="07"
              judul="Semua komoditas terpantau"
              keterangan={`${ringkasan.items.length} komoditas pangan dengan harga nasional tertimbang. Cari, saring per kelompok, atau urutkan untuk menemukan pergerakan paling tajam.`}
            />
            <TabelHarga items={ringkasan.items} />
          </section>
        </SaatTampil>

        <section className="rounded-2xl border border-neutral-200 bg-[var(--surface)] p-5 text-sm leading-relaxed text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 sm:p-6">
          <h2 className="text-base font-semibold text-neutral-900 dark:text-white">Tentang data ini</h2>
          <div className="mt-3 grid gap-5 sm:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-neutral-800 dark:text-neutral-100">
                Harga — harian, langsung dari sumber
              </h3>
              <p className="mt-1">
                Diambil dari API publik{' '}
                <a
                  href="https://sp2kp.kemendag.go.id"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="font-medium text-[#2a78d6] underline underline-offset-2 dark:text-[#3987e5]"
                >
                  SP2KP Kementerian Perdagangan
                </a>
                . Angkanya adalah Harga Nasional Tertimbang (HNT) berbobot konsumsi SBH 2022 BPS, agregat
                dari 514 kabupaten/kota. Data terakhir {formatTanggal(ringkasan.tanggal)}
                {ringkasan.tanggalPembanding
                  ? `, dibandingkan terhadap ${formatTanggal(ringkasan.tanggalPembanding)}.`
                  : '.'}
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-neutral-800 dark:text-neutral-100">
                Produksi — tahunan, dikurasi
              </h3>
              <p className="mt-1">
                Statistik produksi terbit setahun sekali dan BPS tidak membuka API tanpa kunci, jadi
                angkanya dikurasi dari publikasi resmi BPS dan Kementerian Pertanian tahun{' '}
                {TAHUN_PRODUKSI}. Tiap komoditas membawa sumbernya sendiri, dan provinsi yang angkanya
                belum terverifikasi sengaja dibiarkan kosong di peta alih-alih ditebak.
              </p>
            </div>
          </div>

          <details className="mt-5 rounded-xl border border-neutral-200 dark:border-neutral-800">
            <summary className="cursor-pointer px-4 py-3 text-sm font-medium text-neutral-800 dark:text-neutral-100">
              Rujukan sumber produksi per komoditas
            </summary>
            <ul className="space-y-2 border-t border-neutral-200 px-4 py-3 text-xs dark:border-neutral-800">
              {TOP_10.map((k) => (
                <li key={k.id}>
                  <a
                    href={k.sumberUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="font-medium text-neutral-800 underline underline-offset-2 dark:text-neutral-100"
                  >
                    {k.nama}
                  </a>{' '}
                  <span className="text-neutral-500 dark:text-neutral-400">
                    ({k.bentuk}, {k.tahun}) — {k.sumber}
                  </span>
                  {k.catatan ? (
                    <span className="mt-0.5 block text-neutral-500 dark:text-neutral-400">↳ {k.catatan}</span>
                  ) : null}
                </li>
              ))}
            </ul>
          </details>
        </section>
      </main>

      <footer className="border-t border-neutral-200 py-6 text-center text-xs text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
        <p>
          Komoditas Pangan · data harga © Kementerian Perdagangan RI · statistik produksi © BPS &amp;
          Kementerian Pertanian RI
        </p>
        <p className="mt-1">
          Bukan situs resmi pemerintah. Untuk keperluan resmi, rujuk langsung ke sumber aslinya.
        </p>
      </footer>
    </DetailProvider>
  );
}

function KartuSorot({
  label,
  item,
  jeda,
}: {
  label: string;
  item: HargaKomoditas | null;
  jeda: number;
}) {
  return (
    <div
      style={{ animationDelay: `${jeda}ms` }}
      className="animasi-naik group rounded-xl border border-neutral-200 bg-[var(--surface)] p-4 transition-transform duration-200 hover:-translate-y-0.5 dark:border-neutral-800 dark:bg-neutral-900"
    >
      <dt className="text-xs font-medium uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
        {label}
      </dt>
      <dd className="mt-2 flex items-center gap-2.5">
        {item ? (
          <>
            <CommodityIcon
              name={item.ikon}
              size={30}
              className="transition-transform duration-300 group-hover:scale-110"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-neutral-900 dark:text-white">{item.label}</p>
              <p className="text-xs tabular-nums text-neutral-500 dark:text-neutral-400">
                {formatRupiah(item.harga)} / {item.satuan}
              </p>
            </div>
            <Delta pct={item.perubahanPct} ukuran="sm" />
          </>
        ) : (
          <span className="text-sm text-neutral-400">Tidak ada pergerakan tercatat</span>
        )}
      </dd>
    </div>
  );
}
