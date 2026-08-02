'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import IndonesiaMap from './IndonesiaMap';
import CommodityIcon from './CommodityIcon';
import Delta from './Delta';
import { formatRupiah, formatTanggal, formatTon } from '@/lib/format';
import { PRODUKSI_BERPETA } from '@/data/produksi';
import { WARNA, rentangKuantil, warnaDivergen, warnaSekuensial } from '@/lib/skala-warna';
import { useModeGelap } from '@/lib/use-mode-gelap';
import type { HargaKomoditas, PetaHarga } from '@/lib/types';

type Mode = 'harga' | 'produksi';

export default function PetaSection({ bapok }: { bapok: HargaKomoditas[] }) {
  const gelap = useModeGelap();
  const [mode, setMode] = useState<Mode>('harga');
  const [variantId, setVariantId] = useState<number>(bapok[0]?.variantId ?? 13);
  const [produksiId, setProduksiId] = useState<string>(PRODUKSI_BERPETA[0]?.id ?? 'padi');
  const [hasil, setHasil] = useState<{ variantId: number; data: PetaHarga | null } | null>(null);
  const [provinsi, setProvinsi] = useState<string | null>(null);

  useEffect(() => {
    let batal = false;
    fetch(`/api/peta?variantId=${variantId}`)
      .then((r) => r.json())
      .then((d: PetaHarga) => !batal && setHasil({ variantId, data: d }))
      .catch(() => !batal && setHasil({ variantId, data: null }));
    return () => {
      batal = true;
    };
  }, [variantId]);

  // Status muat diturunkan dari data, bukan disimpan terpisah: tidak ada penanda
  // yang bisa basi kalau permintaan dibatalkan atau datang tidak berurutan.
  const memuat = hasil?.variantId !== variantId;
  const peta = hasil?.variantId === variantId ? hasil.data : null;

  const komoditasHarga = bapok.find((b) => b.variantId === variantId);
  const komoditasProduksi = PRODUKSI_BERPETA.find((p) => p.id === produksiId);

  /** Nilai per provinsi + skala warna, tergantung mode yang aktif. */
  const { nilai, warna, rentang, peringkat, rataRata } = useMemo(() => {
    if (mode === 'produksi' && komoditasProduksi) {
      const map = new Map<string, number | null>();
      for (const s of komoditasProduksi.sentra) map.set(s.provinsi, s.volume);
      const maks = Math.max(...komoditasProduksi.sentra.map((s) => s.volume), 1);
      return {
        nilai: map,
        warna: (v: number) => warnaSekuensial(0.15 + 0.85 * (v / maks)),
        rentang: [0, maks] as [number, number],
        peringkat: [...komoditasProduksi.sentra].sort((a, b) => b.volume - a.volume),
        rataRata: null as number | null,
      };
    }

    const map = new Map<string, number | null>();
    const angka: number[] = [];
    for (const item of peta?.items ?? []) {
      map.set(item.namaProvinsi, item.harga);
      if (item.harga !== null) angka.push(item.harga);
    }
    if (!angka.length) {
      return { nilai: map, warna: () => WARNA.kosong, rentang: [0, 1] as [number, number], peringkat: [], rataRata: null };
    }

    const [lo, hi] = rentangKuantil(angka);
    const tengah = angka.slice().sort((a, b) => a - b)[Math.floor(angka.length / 2)];
    const lebar = Math.max(hi - tengah, tengah - lo, 1);

    return {
      nilai: map,
      warna: (v: number) => warnaDivergen((v - tengah) / lebar, gelap),
      rentang: [lo, hi] as [number, number],
      peringkat: (peta?.items ?? [])
        .filter((i) => i.harga !== null)
        .sort((a, b) => (b.harga ?? 0) - (a.harga ?? 0))
        .map((i) => ({ provinsi: i.namaProvinsi, volume: i.harga as number })),
      rataRata: tengah,
    };
  }, [mode, komoditasProduksi, peta, gelap]);

  const warnaKosong = gelap ? WARNA.kosongGelap : WARNA.kosong;

  const tooltip = useCallback(
    (prov: string, v: number | null) => {
      if (mode === 'produksi') {
        return (
          <>
            <div className="font-semibold">{prov}</div>
            {v === null ? (
              <div className="text-neutral-300">Angka provinsi belum terverifikasi</div>
            ) : (
              <div className="tabular-nums">
                {formatTon(v)} · {komoditasProduksi?.tahun}
              </div>
            )}
          </>
        );
      }
      const baris = peta?.items.find((i) => i.namaProvinsi === prov);
      return (
        <>
          <div className="font-semibold">{prov}</div>
          {v === null ? (
            <div className="text-neutral-300">Data harga tidak tersedia</div>
          ) : (
            <>
              <div className="tabular-nums">
                {formatRupiah(v)}
                {komoditasHarga?.satuan ? ` / ${komoditasHarga.satuan}` : ''}
              </div>
              {baris?.disparitasPct != null && (
                <div className="mt-0.5 text-neutral-300">
                  {baris.disparitasPct > 0 ? '+' : ''}
                  {baris.disparitasPct}% vs periode sebelumnya
                </div>
              )}
            </>
          )}
        </>
      );
    },
    [mode, peta, komoditasHarga, komoditasProduksi],
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_18rem]">
      <div className="min-w-0">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <div
            className="inline-flex rounded-lg bg-neutral-100 p-0.5 dark:bg-neutral-800"
            role="tablist"
            aria-label="Lapisan peta"
          >
            {(['harga', 'produksi'] as Mode[]).map((m) => (
              <button
                key={m}
                type="button"
                role="tab"
                aria-selected={mode === m}
                onClick={() => {
                  setMode(m);
                  setProvinsi(null);
                }}
                className={`rounded-[7px] px-3 py-1.5 text-sm font-medium transition-all duration-200 active:scale-95 ${
                  mode === m
                    ? 'bg-white text-neutral-900 shadow-sm dark:bg-neutral-700 dark:text-white'
                    : 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200'
                }`}
              >
                {m === 'harga' ? 'Harga per provinsi' : 'Asal produksi'}
              </button>
            ))}
          </div>

          {mode === 'harga' ? (
            <select
              value={variantId}
              onChange={(e) => setVariantId(Number(e.target.value))}
              aria-label="Pilih komoditas untuk peta harga"
              className="rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-sm text-neutral-800 shadow-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
            >
              {bapok.map((b) => (
                <option key={b.variantId} value={b.variantId}>
                  {b.label}
                </option>
              ))}
            </select>
          ) : (
            <select
              value={produksiId}
              onChange={(e) => setProduksiId(e.target.value)}
              aria-label="Pilih komoditas untuk peta produksi"
              className="rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-sm text-neutral-800 shadow-sm dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-100"
            >
              {PRODUKSI_BERPETA.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nama}
                </option>
              ))}
            </select>
          )}

          {memuat && mode === 'harga' && (
            <span className="text-xs text-neutral-500 dark:text-neutral-400">memuat…</span>
          )}
        </div>

        <IndonesiaMap
          nilai={nilai}
          warna={warna}
          warnaKosong={warnaKosong}
          tooltip={tooltip}
          onPilih={(p) => setProvinsi((lama) => (lama === p ? null : p))}
          provinsiTerpilih={provinsi}
        />

        <Legenda mode={mode} rentang={rentang} rataRata={rataRata} gelap={gelap} warnaKosong={warnaKosong} />

        <p className="mt-3 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
          {mode === 'harga' ? (
            <>
              Harga rata-rata {komoditasHarga?.label ?? ''} per provinsi
              {peta?.tanggal ? ` pada ${formatTanggal(peta.tanggal)}` : ''}. Sumber: SP2KP Kementerian
              Perdagangan. Warna menunjukkan posisi terhadap median nasional — biru lebih murah, merah lebih mahal.
            </>
          ) : (
            <>
              Produksi {komoditasProduksi?.nama} ({komoditasProduksi?.bentuk}) tahun {komoditasProduksi?.tahun}.
              Sumber: {komoditasProduksi?.sumber}. Provinsi berwarna abu berarti angkanya belum terverifikasi
              dari publikasi resmi — sengaja tidak ditebak.
            </>
          )}
        </p>
      </div>

      <aside className="min-w-0">
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-500 dark:text-neutral-400">
          {mode === 'harga' ? 'Provinsi termahal' : 'Provinsi produsen terbesar'}
        </h3>

        {mode === 'produksi' && komoditasProduksi ? (
          <div className="mb-3 flex items-center gap-2 rounded-lg bg-neutral-50 p-2.5 dark:bg-neutral-800/60">
            <CommodityIcon name={komoditasProduksi.ikon} size={26} />
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                {formatTon(komoditasProduksi.volumeNasional)}
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400">
                total nasional {komoditasProduksi.tahun} · {komoditasProduksi.sentra.length} dari 38
                provinsi terverifikasi
              </div>
            </div>
          </div>
        ) : null}

        <ol className="space-y-1.5">
          {/* Kunci menyertakan komoditas aktif supaya daftar ikut beranimasi ulang saat diganti. */}
          {peringkat.slice(0, 10).map((p, i) => (
            <li key={`${mode}-${mode === 'harga' ? variantId : produksiId}-${p.provinsi}`}>
              <button
                type="button"
                onClick={() => setProvinsi((lama) => (lama === p.provinsi ? null : p.provinsi))}
                style={{ animationDelay: `${Math.min(i * 30, 300)}ms` }}
                className={`animasi-naik flex w-full items-baseline gap-2 rounded-md px-2 py-1.5 text-left transition-all duration-150 hover:translate-x-0.5 active:scale-[0.98] ${
                  provinsi === p.provinsi
                    ? 'bg-neutral-100 dark:bg-neutral-800'
                    : 'hover:bg-neutral-50 dark:hover:bg-neutral-800/60'
                }`}
              >
                <span className="w-4 shrink-0 text-xs tabular-nums text-neutral-400">{i + 1}</span>
                <span className="min-w-0 flex-1 truncate text-sm text-neutral-700 dark:text-neutral-200">
                  {p.provinsi}
                </span>
                <span className="shrink-0 text-sm font-medium tabular-nums text-neutral-900 dark:text-neutral-100">
                  {mode === 'harga' ? formatRupiah(p.volume) : formatTon(p.volume)}
                </span>
              </button>
            </li>
          ))}
          {!peringkat.length && (
            <li className="px-2 py-4 text-sm text-neutral-400 dark:text-neutral-500">
              {memuat
                ? 'Memuat…'
                : peta?.offline
                  ? 'Gagal mengambil data dari server Kemendag. Coba pilih komoditas lain atau muat ulang.'
                  : 'Data provinsi tidak tersedia untuk komoditas ini.'}
            </li>
          )}
        </ol>

        {mode === 'harga' && komoditasHarga ? (
          <div className="mt-4 rounded-lg border border-neutral-200 p-3 dark:border-neutral-800">
            <div className="flex items-center gap-2">
              <CommodityIcon name={komoditasHarga.ikon} size={24} />
              <span className="truncate text-sm font-medium text-neutral-800 dark:text-neutral-100">
                {komoditasHarga.label}
              </span>
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-lg font-semibold tabular-nums text-neutral-900 dark:text-white">
                {formatRupiah(komoditasHarga.harga)}
              </span>
              <Delta pct={komoditasHarga.perubahanPct} ukuran="sm" />
            </div>
            <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
              harga nasional tertimbang / {komoditasHarga.satuan}
            </p>
          </div>
        ) : null}
      </aside>
    </div>
  );
}

function Legenda({
  mode,
  rentang,
  rataRata,
  gelap,
  warnaKosong,
}: {
  mode: Mode;
  rentang: [number, number];
  rataRata: number | null;
  gelap: boolean;
  warnaKosong: string;
}) {
  const langkah = Array.from({ length: 9 }, (_, i) => i / 8);
  const isi =
    mode === 'produksi'
      ? langkah.map((t) => warnaSekuensial(0.15 + 0.85 * t))
      : langkah.map((t) => warnaDivergen(t * 2 - 1, gelap));

  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
      <div className="flex items-center gap-2">
        <div className="flex overflow-hidden rounded-[4px]">
          {isi.map((w, i) => (
            <span key={i} className="h-2.5 w-5" style={{ backgroundColor: w }} />
          ))}
        </div>
        <span className="text-xs tabular-nums text-neutral-500 dark:text-neutral-400">
          {mode === 'harga'
            ? `${formatRupiah(rentang[0])} – ${formatRupiah(rentang[1])}`
            : `0 – ${formatTon(rentang[1])}`}
        </span>
      </div>

      {mode === 'harga' && rataRata ? (
        <span className="text-xs text-neutral-500 dark:text-neutral-400">
          median nasional <span className="tabular-nums">{formatRupiah(rataRata)}</span>
        </span>
      ) : null}

      <span className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
        <span className="h-2.5 w-5 rounded-[3px]" style={{ backgroundColor: warnaKosong }} />
        tanpa data
      </span>
    </div>
  );
}
