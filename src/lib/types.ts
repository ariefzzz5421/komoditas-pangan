export type Satuan = string;

/** Satu komoditas pada satu tanggal, sudah diratakan dari respons SP2KP. */
export interface HargaKomoditas {
  variantId: number;
  komoditas: string;
  varian: string;
  /** Nama yang dipakai di UI — varian sudah cukup deskriptif ("Cabai Rawit Merah"). */
  label: string;
  satuan: Satuan;
  /** Harga Nasional Tertimbang, bobot konsumsi SBH 2022 BPS. Rupiah. */
  harga: number;
  hargaSebelumnya: number | null;
  /** Selisih persen terhadap tanggal pembanding. null jika salah satu sisi kosong. */
  perubahanPct: number | null;
  /** Urutan barang kebutuhan pokok versi Kemendag; 0 berarti di luar daftar utama. */
  urutanBapok: number;
  ikon: string;
}

export interface RingkasanHarga {
  tanggal: string;
  tanggalPembanding: string | null;
  items: HargaKomoditas[];
  /** true bila data berasal dari snapshot lokal karena API sedang tidak bisa dihubungi. */
  offline: boolean;
}

export interface HargaProvinsi {
  kodeProvinsi: string;
  namaProvinsi: string;
  harga: number | null;
  hargaSebelumnya: number | null;
  disparitasPct: number | null;
}

export interface PetaHarga {
  variantId: number;
  variantNama: string;
  tanggal: string;
  tanggalSebelumnya: string | null;
  items: HargaProvinsi[];
  offline: boolean;
}

export interface TitikRiwayat {
  /** Selalu ISO lengkap. Untuk titik bulanan dipakai tanggal 1 bulan tersebut. */
  tanggal: string;
  harga: number;
}

export type Granularitas = 'harian' | 'bulanan';

/** Perubahan harga sepanjang rentang yang sedang ditampilkan. */
export interface PerubahanRentang {
  awal: number;
  akhir: number;
  tanggalAwal: string;
  tanggalAkhir: string;
  selisih: number;
  persen: number;
}

export interface RiwayatHarga {
  variantId: number;
  label: string;
  satuan: Satuan;
  titik: TitikRiwayat[];
  granularitas: Granularitas;
  /**
   * Sumber berbeda per rentang: rentang pendek dari HNT Kemendag (harian),
   * rentang panjang dari survei pasar tradisional PIHPS Bank Indonesia (bulanan).
   * Metodologinya tidak sama, jadi sumbernya selalu ikut ditampilkan.
   */
  sumber: string;
  sumberUrl: string;
  perubahan: PerubahanRentang | null;
  offline: boolean;
}

/** Harga acuan pemerintah: HET (eceran tertinggi) atau HA (acuan). */
export interface ReferensiHarga {
  tipe: 'HET' | 'HA' | null;
  tanggal: string | null;
  /** null bila komoditasnya diatur per wilayah, bukan satu angka nasional. */
  nasional: number | null;
  /**
   * Acuan per zona (Region A/B/C). Beras, minyak goreng, dan gula diatur begini —
   * ongkos distribusi ke Indonesia timur jauh lebih tinggi.
   */
  wilayah: { grup: string; harga: number }[];
}
