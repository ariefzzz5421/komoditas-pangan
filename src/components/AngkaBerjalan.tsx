'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Angka yang berjalan naik ke nilainya saat pertama muncul.
 *
 * Gunanya bukan hiasan: gerakan singkat ini menarik mata ke angka yang baru
 * berubah, berguna saat pengunjung membuka detail komoditas satu demi satu.
 *
 * Dua hal yang dijaga:
 *   - kalau pengguna meminta gerak dikurangi, angkanya langsung final;
 *   - nilai akhir selalu persis `nilai`, tidak pernah hasil pembulatan animasi.
 */
export default function AngkaBerjalan({
  nilai,
  format,
  durasi = 650,
}: {
  nilai: number;
  format: (n: number) => string;
  durasi?: number;
}) {
  const [tampil, setTampil] = useState(nilai);
  const rafRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Mulai dari 65% nilai akhir: cukup untuk terasa bergerak, tanpa membuat
    // pengunjung membaca angka yang jauh meleset selama setengah detik.
    const mulai = kurangiGerak ? nilai : Math.round(nilai * 0.65);
    const t0 = performance.now();

    const langkah = (kini: number) => {
      const p = kurangiGerak ? 1 : Math.min(1, (kini - t0) / durasi);
      // easeOutCubic — cepat di awal, mendarat halus.
      const e = 1 - (1 - p) ** 3;
      setTampil(p === 1 ? nilai : Math.round(mulai + (nilai - mulai) * e));
      if (p < 1) rafRef.current = requestAnimationFrame(langkah);
    };

    rafRef.current = requestAnimationFrame(langkah);
    return () => {
      if (rafRef.current !== undefined) cancelAnimationFrame(rafRef.current);
    };
  }, [nilai, durasi]);

  return <span className="tabular-nums">{format(tampil)}</span>;
}
