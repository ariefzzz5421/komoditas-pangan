/**
 * Logo Komoditas Pangan.
 *
 * Tiga batang menanjak berujung bulat — bentuk kapsulnya sengaja mengingatkan
 * pada bulir padi, sekaligus terbaca sebagai grafik harga. Batang tertinggi
 * berwarna emas panen dan menumbuhkan daun: dua hal yang dilacak situs ini,
 * harga dan pangan, jadi satu bentuk alih-alih ditempel berdampingan.
 *
 * Digambar di kanvas 32x32 dengan bentuk tebal supaya tetap terbaca sebagai
 * favicon 16px. `id` unik agar beberapa logo di satu halaman tidak saling
 * merebut gradiennya.
 */
export default function Logo({
  size = 36,
  className,
  id = 'logo-kp',
}: {
  size?: number;
  className?: string;
  id?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="Logo Komoditas Pangan"
    >
      <defs>
        <linearGradient id={`${id}-latar`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#2a78d6" />
          <stop offset="100%" stopColor="#0d366b" />
        </linearGradient>
        <linearGradient id={`${id}-emas`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7d774" />
          <stop offset="100%" stopColor="#e0a92a" />
        </linearGradient>
      </defs>

      <rect width="32" height="32" rx="9" fill={`url(#${id}-latar)`} />

      {/* Garis tren tipis yang menghubungkan puncak batang. */}
      <path
        d="M9.8 19.4 16 14.6l6.2-4.4"
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.28"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Batang berujung bulat — kapsul, seperti bulir. */}
      <rect x="7.6" y="19.4" width="4.4" height="7" rx="2.2" fill="#86b6ef" />
      <rect x="13.8" y="14.6" width="4.4" height="11.8" rx="2.2" fill="#cde2fb" />
      <rect x="20" y="10.2" width="4.4" height="16.2" rx="2.2" fill={`url(#${id}-emas)`} />

      {/* Daun tumbuh dari batang tertinggi. */}
      <path
        d="M22.2 10.2c0-3.1 1.5-5 4.5-5.6.5 3.3-1 5.3-4.5 5.6Z"
        fill="#4fb06a"
      />
      <path
        d="M22.2 11.4c-2.4-.5-3.6-2-3.6-4.5 2.5.2 3.7 1.7 3.6 4.5Z"
        fill="#3f9e57"
      />
    </svg>
  );
}
