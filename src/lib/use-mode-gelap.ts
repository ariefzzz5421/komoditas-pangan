'use client';

import { useCallback, useSyncExternalStore } from 'react';

const KUERI = '(prefers-color-scheme: dark)';

/**
 * Melacak mode gelap sistem.
 *
 * Skala warna peta digambar sebagai atribut SVG, bukan lewat kelas CSS, jadi
 * titik netral skala divergen harus dipilih di JavaScript — `prefers-color-scheme`
 * saja tidak menjangkaunya.
 *
 * Memakai `useSyncExternalStore`, bukan useState + useEffect: nilainya dibaca ulang
 * pada tiap render, jadi tidak bisa basi kalau tema berubah tanpa memicu event
 * `change` (yang terjadi misalnya saat tema di-override lewat DevTools).
 */
export function useModeGelap(): boolean {
  const langgan = useCallback((ubah: () => void) => {
    const mq = window.matchMedia(KUERI);
    mq.addEventListener('change', ubah);
    return () => mq.removeEventListener('change', ubah);
  }, []);

  return useSyncExternalStore(
    langgan,
    () => window.matchMedia(KUERI).matches,
    () => false, // di server selalu terang; klien mengoreksi saat hidrasi
  );
}
