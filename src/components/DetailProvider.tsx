'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import KomoditasDetail from './KomoditasDetail';
import type { HargaKomoditas } from '@/lib/types';

/**
 * Panel detail komoditas dipakai bersama oleh kartu bahan pokok, tabel lengkap,
 * dan papan peringkat — sementara ketiganya dipisahkan seksi lain di halaman.
 * Context menjaga panelnya tunggal tanpa memaksa semuanya jadi satu komponen.
 */
const Konteks = createContext<(item: HargaKomoditas) => void>(() => {});

export function useBukaDetail() {
  return useContext(Konteks);
}

export default function DetailProvider({ children }: { children: React.ReactNode }) {
  const [item, setItem] = useState<HargaKomoditas | null>(null);
  const buka = useCallback((i: HargaKomoditas) => setItem(i), []);
  const nilai = useMemo(() => buka, [buka]);

  return (
    <Konteks.Provider value={nilai}>
      {children}
      <KomoditasDetail item={item} onTutup={() => setItem(null)} />
    </Konteks.Provider>
  );
}
