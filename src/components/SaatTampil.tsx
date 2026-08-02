'use client';

import { useEffect, useRef } from 'react';

/**
 * Memunculkan isinya saat tergulir ke layar.
 *
 * Memakai IntersectionObserver, bukan pendengar scroll, supaya tidak
 * membebani utas utama. Pengamatnya dilepas setelah sekali muncul — efeknya
 * sambutan, bukan sesuatu yang berkedip tiap kali digulir bolak-balik.
 *
 * Kalau JavaScript belum jalan, kelas `saat-tampil` menyembunyikan isinya, jadi
 * atribut `data-tampil` disetel juga sebagai jaring pengaman di bawah.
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

    // Tanpa dukungan pengamat, tampilkan saja langsung.
    if (typeof IntersectionObserver === 'undefined') {
      el.dataset.tampil = 'ya';
      return;
    }

    const pengamat = new IntersectionObserver(
      (entri) => {
        for (const e of entri) {
          if (!e.isIntersecting) continue;
          const t = window.setTimeout(() => {
            el.dataset.tampil = 'ya';
          }, jeda);
          pengamat.disconnect();
          return () => window.clearTimeout(t);
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.05 },
    );

    pengamat.observe(el);
    return () => pengamat.disconnect();
  }, [jeda]);

  return (
    <div ref={ref} className={`saat-tampil ${className}`}>
      {children}
    </div>
  );
}
