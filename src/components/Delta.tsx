import { arah, formatPersen } from '@/lib/format';

/**
 * Penanda perubahan harga.
 *
 * Panah dan angka bertanda selalu ikut tampil. Ini bukan hiasan: pasangan
 * hijau/merah tidak terbedakan oleh mata deutan, jadi bentuk dan angka yang
 * memikul arti — warna hanya mempercepat pembacaan bagi yang bisa melihatnya.
 */
export default function Delta({
  pct,
  ukuran = 'md',
}: {
  pct: number | null;
  ukuran?: 'sm' | 'md';
}) {
  const a = arah(pct);
  const kelas =
    a === 'naik'
      ? 'text-[#d03b3b] dark:text-[#e66767]'
      : a === 'turun'
        ? 'text-[#006300] dark:text-[#0ca30c]'
        : 'text-neutral-500 dark:text-neutral-400';

  const label = a === 'naik' ? 'naik' : a === 'turun' ? 'turun' : 'tetap';

  return (
    <span
      className={`inline-flex items-center gap-1 font-medium tabular-nums ${
        ukuran === 'sm' ? 'text-xs' : 'text-sm'
      } ${kelas}`}
      title={`Harga ${label} ${formatPersen(pct)} dibanding hari sebelumnya`}
    >
      <Panah arah={a} />
      <span>{formatPersen(pct)}</span>
      <span className="sr-only">{label} dibanding hari sebelumnya</span>
    </span>
  );
}

function Panah({ arah: a }: { arah: 'naik' | 'turun' | 'tetap' }) {
  if (a === 'tetap') {
    return (
      <svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true" className="shrink-0">
        <path d="M2 6h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true" className="shrink-0">
      <path
        d={a === 'naik' ? 'M6 2.2 10.4 8.6H1.6z' : 'M6 9.8 1.6 3.4h8.8z'}
        fill="currentColor"
      />
    </svg>
  );
}
