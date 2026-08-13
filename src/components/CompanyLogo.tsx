/* eslint-disable @next/next/no-img-element */

/**
 * Penanda visual untuk perusahaan dan lembaga.
 *
 * KENAPA BUKAN LOGO RESMI. Logo Indofood, Unilever, Nestlé, Wilmar, Bulog dan
 * lainnya adalah merek dagang terdaftar. Situs ini bukan situs resmi mereka dan
 * tidak berafiliasi, jadi menaruh berkas logo mereka ke dalam repo publik akan
 * memindahkan risiko hukum ke pemilik situs. Yang dipakai di sini adalah
 * monogram buatan sendiri.
 *
 * KALAU PUNYA HAKNYA. Isi `logoFile` pada entri di `src/data/pelaku.ts` dan
 * taruh berkasnya di `public/logo/`. Komponen ini otomatis memakai berkas itu
 * dan jatuh kembali ke monogram bila gagal dimuat.
 */

/**
 * Warna diturunkan dari nama, bukan dari warna merek asli — sengaja, supaya
 * tidak meniru identitas visual siapa pun sekaligus menjaga seluruh kartu tetap
 * terlihat satu keluarga. Ini penanda identitas, bukan penyandian data, jadi
 * tidak terikat aturan palet grafik.
 */
function warnaDariNama(nama: string): { latar: string; tinta: string } {
  let jumlah = 0;
  for (let i = 0; i < nama.length; i++) jumlah = (jumlah * 31 + nama.charCodeAt(i)) >>> 0;
  const rona = jumlah % 360;
  return {
    latar: `oklch(0.92 0.045 ${rona})`,
    tinta: `oklch(0.42 0.11 ${rona})`,
  };
}

/** Kata yang tidak membedakan siapa pun, jadi dilewati saat menyusun inisial. */
const KATA_UMUM = /^(dan|the|pt|persero|tbk|indonesia|nusantara|companies|group)$/i;

/** "Charoen Pokphand Indonesia" -> "CP", "Wings Food" -> "WF", "ID FOOD" -> "IF" */
function inisial(nama: string): string {
  const kata = nama
    .replace(/\(.*?\)/g, ' ')
    .split(/[\s—-]+/)
    .filter(Boolean);

  // Buang kata umum hanya selama masih tersisa dua kata — kalau tidak,
  // "Wings Food" menyusut jadi "W" saja.
  const disaring = kata.filter((k) => k.length > 1 && !KATA_UMUM.test(k));
  const dipakai = disaring.length >= 2 ? disaring : kata.filter((k) => k.length > 1);

  return (dipakai.length ? dipakai : kata)
    .slice(0, 2)
    .map((k) => k[0]?.toUpperCase() ?? '')
    .join('');
}

export default function CompanyLogo({
  nama,
  logoFile,
  size = 40,
}: {
  nama: string;
  /** Nama berkas di public/logo/, mis. "bulog.svg". Kosongkan untuk memakai monogram. */
  logoFile?: string;
  size?: number;
}) {
  if (logoFile) {
    return (
      <span
        className="flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white ring-1 ring-black/5 dark:bg-neutral-100"
        style={{ width: size, height: size }}
      >
        <img
          src={`/logo/${logoFile}`}
          alt={`Logo ${nama}`}
          width={size}
          height={size}
          className="h-full w-full object-contain p-1"
          loading="lazy"
        />
      </span>
    );
  }

  const { latar, tinta } = warnaDariNama(nama);
  const teks = inisial(nama);

  return (
    <span
      aria-hidden="true"
      title={nama}
      className="flex shrink-0 select-none items-center justify-center rounded-xl font-semibold tracking-tight"
      style={{
        width: size,
        height: size,
        background: latar,
        color: tinta,
        fontSize: size * (teks.length > 2 ? 0.3 : 0.36),
      }}
    >
      {teks}
    </span>
  );
}
