'use client';

import CommodityIcon from './CommodityIcon';
import Delta from './Delta';
import { useBukaDetail } from './DetailProvider';
import { formatRupiah } from '@/lib/format';
import type { HargaKomoditas } from '@/lib/types';

/** Kartu harga barang kebutuhan pokok — pintu masuk ke riwayat tiap komoditas. */
export default function BapokGrid({ items }: { items: HargaKomoditas[] }) {
  const buka = useBukaDetail();

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
      {items.map((item, i) => (
        <button
          key={item.variantId}
          type="button"
          onClick={() => buka(item)}
          // Jeda bertingkat: kartu masuk berurutan, bukan serentak.
          // Dibatasi 320 ms agar kartu terakhir tidak terasa lama menunggu.
          style={{ animationDelay: `${Math.min(i * 28, 320)}ms` }}
          className="animasi-naik group flex flex-col rounded-xl border border-neutral-200 bg-white p-3 text-left transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-neutral-300 hover:shadow-lg hover:shadow-neutral-200/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2a78d6] active:scale-[0.97] active:duration-75 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-700 dark:hover:shadow-black/40"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-neutral-100 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 dark:bg-neutral-800">
            <CommodityIcon name={item.ikon} size={30} />
          </span>
          <span className="mt-2.5 line-clamp-2 min-h-[2.4rem] text-xs font-medium leading-snug text-neutral-600 dark:text-neutral-300">
            {item.label}
          </span>
          <span className="mt-1 text-base font-semibold leading-tight tabular-nums text-neutral-900 dark:text-white">
            {formatRupiah(item.harga)}
          </span>
          <span className="text-[11px] text-neutral-400 dark:text-neutral-500">/ {item.satuan}</span>
          <span className="mt-1.5">
            <Delta pct={item.perubahanPct} ukuran="sm" />
          </span>
        </button>
      ))}
    </div>
  );
}
