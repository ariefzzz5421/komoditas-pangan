'use client';

import { useEffect, useRef } from 'react';

/** Batas aman: kalau dalam waktu ini belum juga muncul, tampilkan paksa. */
const JARING_PENGAMAN_MS = 1500;

/**
 * Memunculkan isinya saat tergulir ke layar.
 *
 * Memakai IntersectionObserver, bukan pendengar scroll, supaya tidak membebani
 * utas utama. Pengamatnya dilepas setelah sekali muncul — efeknya sambutan,
 * bukan sesuatu yang berkedip tiap kali digulir bolak-balik.
 *
 * Kelas `saat-tampil` menyembunyikan isi sampai atribut `data-tampil` dipasang,
 * jadi ada dua jaring pengaman supaya isi tidak pernah tersembunyi permanen:
 *   1. `<noscript>` di layout mengembalikan opacity bila JavaScript mati;
 *   2. penghitung waktu di bawah memunculkan paksa bila pengamatnya tak kunjung
 *      memicu — misalnya di peramban tanpa IntersectionObserver, atau saat
 *      halaman dirender di lingkungan yang tidak menjalankan animasi.
 */
export default function SaatTampil({
  children,
  jeda = 0,
  className = '',
}: {
  children: React.ReactNode;
  /** Milidetik penundaan, untuk memberi efek berurutan antar elemen. */
  jeda?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const tampilkan = () => {
      el.dataset.tampil = 'ya';
    };

    const pengaman = window.setTimeout(tampilkan, JARING_PENGAMAN_MS);

    if (typeof IntersectionObserver === 'undefined') {
      tampilkan();
      return () => window.clearTimeout(pengaman);
    }

    let tunda: number | undefined;
    const pengamat = new IntersectionObserver(
      (entri) => {
        if (!entri.some((e) => e.isIntersecting)) return;
        pengamat.disconnect();
        tunda = window.setTimeout(tampilkan, jeda);
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.05 },
    );

    pengamat.observe(el);

    return () => {
      pengamat.disconnect();
      window.clearTimeout(pengaman);
      if (tunda !== undefined) window.clearTimeout(tunda);
    };
  }, [jeda]);

  return (
    <div ref={ref} className={`saat-tampil ${className}`}>
      {children}
    </div>
  );
}
