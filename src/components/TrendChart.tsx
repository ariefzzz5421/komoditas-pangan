'use client';

import { useMemo, useState } from 'react';
import {
  formatBulan,
  formatBulanPendek,
  formatRupiah,
  formatTanggal,
  formatTanggalPendek,
} from '@/lib/format';
import { WARNA } from '@/lib/skala-warna';
import type { Granularitas, TitikRiwayat } from '@/lib/types';

/**
 * Grafik garis riwayat harga — satu seri, jadi tanpa kotak legenda: judul
 * panelnya sudah menyebut komoditas apa yang digambar. Garis acuan HET/HA
 * ditandai putus-putus dan diberi label langsung.
 *
 * Menangani dua granularitas: titik harian (HNT Kemendag) dan bulanan (PIHPS
 * Bank Indonesia), yang membedakan format sumbu dan tooltip.
 */

const P = { atas: 16, kanan: 14, bawah: 26, kiri: 62 };
const W = 720;
const H = 240;

export default function TrendChart({
  titik,
  satuan,
  acuan,
  labelAcuan,
  granularitas = 'harian',
  gagal = false,
  kunciAnimasi,
}: {
  titik: TitikRiwayat[];
  satuan: string;
  acuan?: number | null;
  labelAcuan?: string | null;
  granularitas?: Granularitas;
  /** true bila permintaan ke sumber gagal — beda dengan yang memang belum punya riwayat. */
  gagal?: boolean;
  /** Berubah saat rentang/komoditas berganti; memicu garis menggambar ulang. */
  kunciAnimasi?: string;
}) {
  const [indeksAktif, setIndeksAktif] = useState<number | null>(null);
  const bulanan = granularitas === 'bulanan';

  const bentuk = useMemo(() => {
    if (titik.length < 2) return null;

    const harga = titik.map((t) => t.harga);
    let min = Math.min(...harga);
    let maks = Math.max(...harga);
    if (acuan) {
      min = Math.min(min, acuan);
      maks = Math.max(maks, acuan);
    }
    // Beri ruang 8% agar garis tidak menempel di tepi bidang gambar.
    const bantal = (maks - min) * 0.08 || Math.max(1, maks * 0.02);
    min -= bantal;
    maks += bantal;

    const x = (i: number) => P.kiri + (i / (titik.length - 1)) * (W - P.kiri - P.kanan);
    const y = (v: number) => P.atas + (1 - (v - min) / (maks - min)) * (H - P.atas - P.bawah);

    const garis = titik
      .map((t, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)} ${y(t.harga).toFixed(1)}`)
      .join('');
    const area = `${garis}L${x(titik.length - 1).toFixed(1)} ${H - P.bawah}L${x(0).toFixed(1)} ${H - P.bawah}Z`;

    const langkah = (maks - min) / 3;
    const ticks = [0, 1, 2, 3].map((i) => {
      const nilai = min + langkah * i;
      return { nilai, y: y(nilai) };
    });

    // Rentang panjang butuh lebih banyak penanda waktu agar tidak kehilangan konteks.
    const jumlahLabel = titik.length > 200 ? 5 : titik.length > 40 ? 4 : 3;
    const indeksLabel = Array.from({ length: jumlahLabel }, (_, i) =>
      Math.round((i / (jumlahLabel - 1)) * (titik.length - 1)),
    );

    // Panjang kasar lintasan, cukup untuk animasi stroke-dashoffset.
    let panjang = 0;
    for (let i = 1; i < titik.length; i++) {
      panjang += Math.hypot(x(i) - x(i - 1), y(titik[i].harga) - y(titik[i - 1].harga));
    }

    return { x, y, garis, area, ticks, indeksLabel, panjang: Math.ceil(panjang) };
  }, [titik, acuan]);

  if (!bentuk) {
    return (
      <div className="animasi-mekar rounded-xl border border-dashed border-neutral-300 py-10 text-center dark:border-neutral-700">
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          {gagal
            ? 'Riwayat gagal diambil dari server.'
            : 'Riwayat untuk rentang ini belum tersedia.'}
        </p>
        <p className="mt-1 px-6 text-xs leading-relaxed text-neutral-400 dark:text-neutral-500">
          {gagal
            ? 'Biasanya gangguan sesaat — coba ganti rentang waktu atau buka lagi sebentar kemudian.'
            : bulanan
              ? 'Komoditas ini tidak ada dalam survei jangka panjang PIHPS Bank Indonesia — biasanya karena produknya memang baru terbit beberapa tahun terakhir.'
              : 'Belum ada catatan harga untuk komoditas ini.'}
        </p>
      </div>
    );
  }

  const aktif = indeksAktif !== null ? titik[indeksAktif] : null;
  const labelWaktu = (iso: string) => (bulanan ? formatBulan(iso) : formatTanggal(iso));
  const labelSumbu = (iso: string) => (bulanan ? formatBulanPendek(iso) : formatTanggalPendek(iso));

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * W;
    const rasio = (px - P.kiri) / (W - P.kiri - P.kanan);
    const i = Math.round(rasio * (titik.length - 1));
    setIndeksAktif(i >= 0 && i < titik.length ? i : null);
  };

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        onPointerMove={onMove}
        onPointerLeave={() => setIndeksAktif(null)}
        role="img"
        aria-label={`Grafik riwayat harga ${titik.length} titik, dari ${labelWaktu(titik[0].tanggal)} sampai ${labelWaktu(titik[titik.length - 1].tanggal)}`}
      >
        <defs>
          <linearGradient id="isiTren" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={WARNA.seri} stopOpacity="0.20" />
            <stop offset="100%" stopColor={WARNA.seri} stopOpacity="0" />
          </linearGradient>
        </defs>

        {bentuk.ticks.map((t) => (
          <g key={t.nilai}>
            <line
              x1={P.kiri}
              x2={W - P.kanan}
              y1={t.y}
              y2={t.y}
              stroke="currentColor"
              strokeWidth="1"
              className="text-neutral-200 dark:text-neutral-800"
            />
            <text
              x={P.kiri - 8}
              y={t.y + 3.5}
              textAnchor="end"
              className="fill-neutral-500 text-[10px] tabular-nums dark:fill-neutral-400"
            >
              {Math.round(t.nilai).toLocaleString('id-ID')}
            </text>
          </g>
        ))}

        <path key={`isi-${kunciAnimasi}`} d={bentuk.area} fill="url(#isiTren)" className="animasi-pudar" />
        <path
          key={`garis-${kunciAnimasi}`}
          d={bentuk.garis}
          fill="none"
          stroke={WARNA.seri}
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
          className="animasi-garis"
          style={{ '--panjang-garis': bentuk.panjang } as React.CSSProperties}
        />

        {acuan ? (
          <>
            <line
              x1={P.kiri}
              x2={W - P.kanan}
              y1={bentuk.y(acuan)}
              y2={bentuk.y(acuan)}
              stroke={WARNA.naik}
              strokeWidth="1.5"
              strokeDasharray="5 4"
            />
            <text
              x={W - P.kanan}
              y={bentuk.y(acuan) - 5}
              textAnchor="end"
              className="text-[10px] font-medium"
              fill={WARNA.naik}
            >
              {labelAcuan ?? 'Acuan'} {formatRupiah(acuan)}
            </text>
          </>
        ) : null}

        {bentuk.indeksLabel.map((i, urutan) => (
          <text
            key={i}
            x={bentuk.x(i)}
            y={H - 8}
            textAnchor={urutan === 0 ? 'start' : urutan === bentuk.indeksLabel.length - 1 ? 'end' : 'middle'}
            className="fill-neutral-500 text-[10px] dark:fill-neutral-400"
          >
            {labelSumbu(titik[i].tanggal)}
          </text>
        ))}

        {indeksAktif !== null && aktif ? (
          <g>
            <line
              x1={bentuk.x(indeksAktif)}
              x2={bentuk.x(indeksAktif)}
              y1={P.atas}
              y2={H - P.bawah}
              stroke="currentColor"
              strokeWidth="1"
              className="text-neutral-400 dark:text-neutral-500"
            />
            <circle
              cx={bentuk.x(indeksAktif)}
              cy={bentuk.y(aktif.harga)}
              r="4.5"
              fill={WARNA.seri}
              stroke="#fff"
              strokeWidth="2"
              className="dark:stroke-neutral-900"
            />
          </g>
        ) : null}
      </svg>

      <div className="mt-1 h-9 text-center text-sm" aria-live="polite">
        {aktif ? (
          <span className="text-neutral-700 dark:text-neutral-200">
            <span className="font-semibold tabular-nums">{formatRupiah(aktif.harga)}</span>
            <span className="text-neutral-500 dark:text-neutral-400">
              {satuan ? ` / ${satuan}` : ''} · {labelWaktu(aktif.tanggal)}
            </span>
          </span>
        ) : (
          <span className="text-neutral-400 dark:text-neutral-500">
            Arahkan kursor ke grafik untuk melihat harga per {bulanan ? 'bulan' : 'tanggal'}
          </span>
        )}
      </div>
    </div>
  );
}
