/**
 * Logo Komoditas Pangan.
 *
 * Tiga batang menanjak — bahasa visual grafik harga — dengan tangkai padi
 * tumbuh dari batang tertinggi. Dua hal yang dilacak situs ini, harga dan
 * pangan, jadi satu bentuk.
 *
 * Digambar di kanvas 32x32 dengan bentuk tebal supaya masih terbaca sebagai
 * favicon 16px, bukan jadi bubur.
 */
export default function Logo({ size = 36, className }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="Logo Komoditas Pangan"
    >
      <rect width="32" height="32" rx="8" fill="#184f95" />

      {/* Batang harga, menanjak dari kiri ke kanan */}
      <rect x="6" y="19" width="4.6" height="7" rx="1.6" fill="#86b6ef" />
      <rect x="13.7" y="15" width="4.6" height="11" rx="1.6" fill="#cde2fb" />
      <rect x="21.4" y="9.5" width="4.6" height="16.5" rx="1.6" fill="#f2c744" />

      {/* Bulir padi tumbuh dari batang tertinggi */}
      <path
        d="M23.7 9.5V4.6"
        stroke="#3f9e57"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M23.7 7.4c-2.5 0-3.9-1.2-4.2-3.6 2.6-.4 4.2.8 4.2 3.6Z"
        fill="#3f9e57"
      />
      <path
        d="M23.7 5.9c1.9-.5 2.9-1.9 3-4.2-2.2.2-3.2 1.6-3 4.2Z"
        fill="#54b06c"
      />
    </svg>
  );
}
