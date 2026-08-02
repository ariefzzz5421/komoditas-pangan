'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

interface Fitur {
  properties: { kode: string; nama: string };
  geometry:
    | { type: 'Polygon'; coordinates: number[][][] }
    | { type: 'MultiPolygon'; coordinates: number[][][][] };
}

interface Provinsi {
  nama: string;
  d: string;
  /** Titik tengah bounding box, dipakai untuk menempatkan penanda sentra produksi. */
  cx: number;
  cy: number;
}

interface Kotak {
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * Skala derajat -> unit gambar. Indonesia membentang di khatulistiwa sehingga
 * proyeksi ekuirektangular polos sudah cukup akurat; distorsi lebar di lintang
 * 11°LS di bawah 2%, tidak terlihat pada peta seukuran ini.
 */
const SKALA = 20;
const ZOOM_MIN = 1;
const ZOOM_MAKS = 12;

export interface PetaProps {
  /** Nilai per nama provinsi. null berarti provinsi ada tapi datanya kosong. */
  nilai: Map<string, number | null>;
  /** Mengembalikan warna isian untuk sebuah nilai. */
  warna: (nilai: number) => string;
  /** Isian untuk provinsi tanpa data. */
  warnaKosong: string;
  /** Isi tooltip. Dipanggil hanya untuk provinsi yang sedang disorot. */
  tooltip: (provinsi: string, nilai: number | null) => React.ReactNode;
  onPilih?: (provinsi: string) => void;
  provinsiTerpilih?: string | null;
}

export default function IndonesiaMap({
  nilai,
  warna,
  warnaKosong,
  tooltip,
  onPilih,
  provinsiTerpilih,
}: PetaProps) {
  const [fitur, setFitur] = useState<Provinsi[] | null>(null);
  const [galat, setGalat] = useState<string | null>(null);
  const [awal, setAwal] = useState<Kotak | null>(null);
  const [kotak, setKotak] = useState<Kotak | null>(null);
  const [sorot, setSorot] = useState<string | null>(null);
  const [posisiTip, setPosisiTip] = useState<{ x: number; y: number } | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const geser = useRef<{ x: number; y: number; kotak: Kotak } | null>(null);
  const bergerak = useRef(false);
  /** Kursor ikut berubah saat menggeser, jadi statusnya harus state — bukan ref. */
  const [menggeser, setMenggeser] = useState(false);

  useEffect(() => {
    let batal = false;
    fetch('/data/indonesia-prov.geojson')
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((geo: { features: Fitur[] }) => {
        if (batal) return;

        let minLon = Infinity;
        let maxLon = -Infinity;
        let minLat = Infinity;
        let maxLat = -Infinity;
        for (const f of geo.features) {
          const poligon =
            f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
          for (const p of poligon) {
            for (const ring of p) {
              for (const [lon, lat] of ring) {
                if (lon < minLon) minLon = lon;
                if (lon > maxLon) maxLon = lon;
                if (lat < minLat) minLat = lat;
                if (lat > maxLat) maxLat = lat;
              }
            }
          }
        }

        const px = (lon: number) => (lon - minLon) * SKALA;
        const py = (lat: number) => (maxLat - lat) * SKALA;

        const provinsi: Provinsi[] = geo.features.map((f) => {
          const poligon =
            f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
          const bagian: string[] = [];
          let x0 = Infinity;
          let x1 = -Infinity;
          let y0 = Infinity;
          let y1 = -Infinity;

          for (const p of poligon) {
            for (const ring of p) {
              const titik = ring.map(([lon, lat]) => {
                const x = px(lon);
                const y = py(lat);
                if (x < x0) x0 = x;
                if (x > x1) x1 = x;
                if (y < y0) y0 = y;
                if (y > y1) y1 = y;
                return `${x.toFixed(1)} ${y.toFixed(1)}`;
              });
              bagian.push(`M${titik.join('L')}Z`);
            }
          }

          return {
            nama: f.properties.nama,
            d: bagian.join(''),
            cx: (x0 + x1) / 2,
            cy: (y0 + y1) / 2,
          };
        });

        const kotakAwal: Kotak = {
          x: 0,
          y: 0,
          w: (maxLon - minLon) * SKALA,
          h: (maxLat - minLat) * SKALA,
        };
        setFitur(provinsi);
        setAwal(kotakAwal);
        setKotak(kotakAwal);
      })
      .catch((err) => !batal && setGalat(String(err.message ?? err)));

    return () => {
      batal = true;
    };
  }, []);

  const zoom = awal && kotak ? awal.w / kotak.w : 1;

  const terapkanZoom = useCallback(
    (faktor: number, pusatKlien?: { x: number; y: number }) => {
      if (!awal || !kotak || !svgRef.current) return;
      const zoomBaru = Math.min(ZOOM_MAKS, Math.max(ZOOM_MIN, (awal.w / kotak.w) * faktor));
      const w = awal.w / zoomBaru;
      const h = awal.h / zoomBaru;

      // Titik di bawah kursor harus tetap di tempat setelah zoom.
      const rect = svgRef.current.getBoundingClientRect();
      const rx = pusatKlien ? (pusatKlien.x - rect.left) / rect.width : 0.5;
      const ry = pusatKlien ? (pusatKlien.y - rect.top) / rect.height : 0.5;
      const fokusX = kotak.x + kotak.w * rx;
      const fokusY = kotak.y + kotak.h * ry;

      setKotak(batasi({ x: fokusX - w * rx, y: fokusY - h * ry, w, h }, awal));
    },
    [awal, kotak],
  );

  const onWheel = useCallback(
    (e: React.WheelEvent<SVGSVGElement>) => {
      e.preventDefault();
      terapkanZoom(e.deltaY < 0 ? 1.22 : 1 / 1.22, { x: e.clientX, y: e.clientY });
    },
    [terapkanZoom],
  );

  // Peredam scroll halaman: React memasang onWheel sebagai listener pasif,
  // jadi preventDefault di atas tidak berlaku tanpa pendaftaran manual ini.
  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const handler = (e: WheelEvent) => e.preventDefault();
    el.addEventListener('wheel', handler, { passive: false });
    return () => el.removeEventListener('wheel', handler);
  }, [fitur]);

  const onPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!kotak) return;
    bergerak.current = false;
    geser.current = { x: e.clientX, y: e.clientY, kotak };
    setMenggeser(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    setPosisiTip({ x: e.clientX, y: e.clientY });
    if (!geser.current || !awal || !svgRef.current) return;

    const dx = e.clientX - geser.current.x;
    const dy = e.clientY - geser.current.y;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) bergerak.current = true;

    const rect = svgRef.current.getBoundingClientRect();
    const asal = geser.current.kotak;
    setKotak(
      batasi(
        {
          x: asal.x - (dx / rect.width) * asal.w,
          y: asal.y - (dy / rect.height) * asal.h,
          w: asal.w,
          h: asal.h,
        },
        awal,
      ),
    );
  };

  const onPointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    geser.current = null;
    setMenggeser(false);
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const reset = () => awal && setKotak(awal);

  const isian = useMemo(() => {
    const peta = new Map<string, string>();
    for (const [prov, v] of nilai) peta.set(prov, v === null ? warnaKosong : warna(v));
    return peta;
  }, [nilai, warna, warnaKosong]);

  if (galat) {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-neutral-300 text-sm text-neutral-500 dark:border-neutral-700 dark:text-neutral-400">
        Peta gagal dimuat ({galat}).
      </div>
    );
  }

  if (!fitur || !kotak || !awal) {
    return (
      <div className="flex h-64 animate-pulse items-center justify-center rounded-xl bg-neutral-100 text-sm text-neutral-400 dark:bg-neutral-800/60">
        Memuat peta 38 provinsi…
      </div>
    );
  }

  return (
    <div className="relative">
      <svg
        ref={svgRef}
        viewBox={`${kotak.x} ${kotak.y} ${kotak.w} ${kotak.h}`}
        className="w-full touch-none select-none rounded-xl bg-sky-50/70 dark:bg-slate-900/60"
        style={{ aspectRatio: `${awal.w} / ${awal.h}`, cursor: menggeser ? 'grabbing' : 'grab' }}
        onWheel={onWheel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={() => {
          setSorot(null);
          setPosisiTip(null);
          geser.current = null;
          setMenggeser(false);
        }}
        role="img"
        aria-label="Peta sebaran komoditas pangan menurut provinsi di Indonesia"
      >
        <g>
          {fitur.map((p) => {
            const dipilih = provinsiTerpilih === p.nama;
            const disorot = sorot === p.nama;
            return (
              <path
                key={p.nama}
                d={p.d}
                fill={isian.get(p.nama) ?? warnaKosong}
                stroke={dipilih ? '#0f172a' : '#ffffff'}
                strokeWidth={(dipilih ? 1.6 : disorot ? 1.1 : 0.45) / zoom}
                strokeLinejoin="round"
                className="transition-[fill] duration-200"
                style={{ opacity: sorot && !disorot && !dipilih ? 0.72 : 1 }}
                onPointerEnter={() => setSorot(p.nama)}
                onClick={() => {
                  if (!bergerak.current) onPilih?.(p.nama);
                }}
              />
            );
          })}
        </g>
      </svg>

      <div className="absolute right-2 top-2 flex flex-col gap-1.5">
        <BtnPeta label="Perbesar" onClick={() => terapkanZoom(1.5)}>
          +
        </BtnPeta>
        <BtnPeta label="Perkecil" onClick={() => terapkanZoom(1 / 1.5)}>
          −
        </BtnPeta>
        <BtnPeta label="Kembalikan tampilan peta" onClick={reset}>
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.4">
            <path d="M3 12a9 9 0 1 0 3-6.7M3 4v4.5h4.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </BtnPeta>
      </div>

      {zoom > 1.02 && (
        <p className="pointer-events-none absolute bottom-2 left-2 rounded-md bg-white/85 px-2 py-1 text-[11px] tabular-nums text-neutral-600 shadow-sm dark:bg-neutral-800/85 dark:text-neutral-300">
          {zoom.toFixed(1)}×
        </p>
      )}

      {sorot && posisiTip && (
        <div
          className="pointer-events-none fixed z-50 max-w-[15rem] rounded-lg bg-neutral-900/95 px-3 py-2 text-xs text-white shadow-xl ring-1 ring-white/10"
          style={{ left: posisiTip.x + 14, top: posisiTip.y + 14 }}
        >
          {tooltip(sorot, nilai.get(sorot) ?? null)}
        </div>
      )}
    </div>
  );
}

function BtnPeta({
  children,
  label,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="flex h-9 w-9 items-center justify-center rounded-md bg-white/90 text-base font-semibold text-neutral-700 shadow ring-1 ring-black/5 transition hover:bg-white dark:bg-neutral-800/90 dark:text-neutral-200 dark:hover:bg-neutral-800"
    >
      {children}
    </button>
  );
}

/** Jaga agar peta tidak bisa digeser keluar dari bingkainya. */
function batasi(k: Kotak, awal: Kotak): Kotak {
  return {
    w: k.w,
    h: k.h,
    x: Math.min(Math.max(k.x, awal.x), awal.x + awal.w - k.w),
    y: Math.min(Math.max(k.y, awal.y), awal.y + awal.h - k.h),
  };
}
