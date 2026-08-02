import type { ReactElement } from 'react';

/**
 * Ikon komoditas.
 *
 * Semuanya vektor buatan sendiri di kanvas 24x24 — bukan raster — supaya tajam di
 * layar retina, ringan (tanpa permintaan jaringan tambahan), dan warnanya konsisten
 * di mode terang maupun gelap. Kunci ikon berasal dari `commodity-meta.ts`.
 */

const C = {
  padi: '#d9a441',
  padiTua: '#b07d24',
  hijau: '#3f9e57',
  hijauTua: '#2c7040',
  merah: '#d94a3d',
  merahTua: '#a8302a',
  ungu: '#9c4f7c',
  krem: '#f0e2c4',
  kremTua: '#d8c39a',
  putih: '#f7f4ec',
  coklat: '#8a5a3b',
  coklatTua: '#5f3c26',
  oranye: '#e8873b',
  kuning: '#f2c744',
  biru: '#4a8fc4',
  biruTua: '#2f6a99',
  abu: '#9aa3ab',
  pink: '#e79a9a',
};

const IKON: Record<string, ReactElement> = {
  beras: (
    <>
      <path d="M3 12.5h18a9 9 0 0 1-9 8 9 9 0 0 1-9-8Z" fill={C.putih} stroke={C.kremTua} strokeWidth="1.1" />
      <path d="M2 12.5h20" stroke={C.kremTua} strokeWidth="1.4" strokeLinecap="round" />
      <ellipse cx="9" cy="9.6" rx="2.4" ry="1.5" transform="rotate(-25 9 9.6)" fill={C.putih} stroke={C.kremTua} strokeWidth=".9" />
      <ellipse cx="14.6" cy="9.2" rx="2.4" ry="1.5" transform="rotate(20 14.6 9.2)" fill={C.putih} stroke={C.kremTua} strokeWidth=".9" />
      <ellipse cx="12" cy="6.4" rx="2.3" ry="1.4" transform="rotate(-8 12 6.4)" fill={C.putih} stroke={C.kremTua} strokeWidth=".9" />
    </>
  ),
  jagung: (
    <>
      <path d="M12 2.5c3.1 0 5 3.4 5 8s-1.9 11-5 11-5-6.4-5-11 1.9-8 5-8Z" fill={C.kuning} stroke={C.padiTua} strokeWidth="1.1" />
      <path d="M9.6 6.5v12M12 5.2v15M14.4 6.5v12" stroke={C.padiTua} strokeWidth=".85" strokeLinecap="round" opacity=".65" />
      <path d="M17 9c3.2-.6 4.6 1.6 4.2 4.6-2.9.6-4.4-1.4-4.2-4.6Z" fill={C.hijau} stroke={C.hijauTua} strokeWidth="1" />
      <path d="M7 9c-3.2-.6-4.6 1.6-4.2 4.6C5.7 14.2 7.2 12.2 7 9Z" fill={C.hijau} stroke={C.hijauTua} strokeWidth="1" />
    </>
  ),
  'cabai-rawit': (
    <>
      <path d="M13.5 4.6c3.2 1 5.5 4.2 5.2 8-.3 4.4-4 7.6-8 7.2-3-.3-4.4-2.4-3.6-4.4.8-2 3.4-1.6 4.8-3.2 1.5-1.7.4-4.2 1.6-7.6Z" fill={C.merah} stroke={C.merahTua} strokeWidth="1.1" />
      <path d="M13.4 4.8c-1.4-1-2.9-1.3-4.4-.8" stroke={C.hijauTua} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M13.6 4.4c.5-1.4 1.5-2.2 3-2.4" stroke={C.hijau} strokeWidth="1.6" strokeLinecap="round" />
    </>
  ),
  'cabai-besar': (
    <>
      <path d="M14.6 5.4c3.4 2 4.8 6 3.2 9.6-1.8 4-6.4 5.8-10 4.2-2.6-1.2-3-3.6-1.6-4.8 1.5-1.3 3.4.2 5.4-.6 2.2-.9 2.2-4.6 3-8.4Z" fill={C.merah} stroke={C.merahTua} strokeWidth="1.1" />
      <path d="M14.5 5.6c-1.2-1.2-2.7-1.7-4.3-1.4" stroke={C.hijauTua} strokeWidth="1.7" strokeLinecap="round" />
      <path d="M14.8 5.2c.3-1.5 1.2-2.4 2.7-2.8" stroke={C.hijau} strokeWidth="1.7" strokeLinecap="round" />
    </>
  ),
  'cabai-keriting': (
    <>
      <path d="M14.2 5c3 1.6 4.2 5 3 8.4-.9 2.6-3.4 3.4-4.2 5.4-.6 1.6.6 2.8-.6 3.6-1.4.9-3-.6-3-2.6 0-2.6 2.4-3.4 3.4-5.4 1-2-.6-3.4 0-5.6.3-1.3.8-2.4 1.4-3.8Z" fill={C.merah} stroke={C.merahTua} strokeWidth="1.1" />
      <path d="M14.1 5.2c-1.2-1.1-2.6-1.6-4.1-1.3" stroke={C.hijauTua} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M14.4 4.8c.3-1.4 1.2-2.2 2.6-2.6" stroke={C.hijau} strokeWidth="1.6" strokeLinecap="round" />
    </>
  ),
  'cabai-rawit-hijau': (
    <>
      <path d="M13.5 4.6c3.2 1 5.5 4.2 5.2 8-.3 4.4-4 7.6-8 7.2-3-.3-4.4-2.4-3.6-4.4.8-2 3.4-1.6 4.8-3.2 1.5-1.7.4-4.2 1.6-7.6Z" fill={C.hijau} stroke={C.hijauTua} strokeWidth="1.1" />
      <path d="M13.4 4.8c-1.4-1-2.9-1.3-4.4-.8" stroke={C.hijauTua} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M13.6 4.4c.5-1.4 1.5-2.2 3-2.4" stroke={C.hijauTua} strokeWidth="1.6" strokeLinecap="round" />
    </>
  ),
  'bawang-merah': (
    <>
      <path d="M12 6.2c3.6 0 6 3.2 6 7 0 4.2-2.7 7-6 7s-6-2.8-6-7c0-3.8 2.4-7 6-7Z" fill={C.ungu} stroke="#7a3760" strokeWidth="1.1" />
      <path d="M9.4 8.4c-1 2.6-1 6.6.4 9.6M14.6 8.4c1 2.6 1 6.6-.4 9.6" stroke="#7a3760" strokeWidth=".9" strokeLinecap="round" opacity=".7" />
      <path d="M12 6.2c-.6-1.7-.3-3 .8-4.2M12 6.2c.5-1.5 1.6-2.4 3-2.6" stroke={C.hijauTua} strokeWidth="1.4" strokeLinecap="round" fill="none" />
    </>
  ),
  'bawang-putih': (
    <>
      <path d="M12 6c3.4 0 6 3.4 6 7.4 0 4-2.6 6.8-6 6.8s-6-2.8-6-6.8C6 9.4 8.6 6 12 6Z" fill={C.putih} stroke={C.kremTua} strokeWidth="1.1" />
      <path d="M12 6.4v13.8M8.7 8.6c-.9 2.6-.9 6.4.3 9.4M15.3 8.6c.9 2.6.9 6.4-.3 9.4" stroke={C.kremTua} strokeWidth=".95" strokeLinecap="round" />
      <path d="M12 6c-.3-1.8.2-3.1 1.4-4" stroke={C.hijauTua} strokeWidth="1.4" strokeLinecap="round" fill="none" />
    </>
  ),
  'bawang-bombai': (
    <>
      <path d="M12 5.8c3.8 0 6.3 3.4 6.3 7.4 0 4.1-2.8 7-6.3 7s-6.3-2.9-6.3-7c0-4 2.5-7.4 6.3-7.4Z" fill="#c98a5e" stroke={C.coklatTua} strokeWidth="1.1" />
      <path d="M9.2 8.2c-1 2.8-1 6.8.4 10M14.8 8.2c1 2.8 1 6.8-.4 10" stroke={C.coklatTua} strokeWidth=".9" strokeLinecap="round" opacity=".7" />
      <path d="M12 5.8c0-1.8.6-3 2-3.6" stroke={C.hijauTua} strokeWidth="1.4" strokeLinecap="round" fill="none" />
    </>
  ),
  gula: (
    <>
      <rect x="2.6" y="10" width="8.6" height="8.6" rx="1.4" fill={C.putih} stroke={C.abu} strokeWidth="1.1" />
      <rect x="12.4" y="10" width="8.6" height="8.6" rx="1.4" fill={C.putih} stroke={C.abu} strokeWidth="1.1" />
      <rect x="7.6" y="4" width="8.6" height="8.6" rx="1.4" fill={C.putih} stroke={C.abu} strokeWidth="1.1" />
      <path d="M4.8 12.6h4.2M14.6 12.6h4.2M9.8 6.6H14" stroke={C.abu} strokeWidth=".9" strokeLinecap="round" opacity=".6" />
    </>
  ),
  'minyak-kemasan': (
    <>
      <path d="M9.4 2.6h5.2v2.6l2.2 2.4c.6.7.9 1.5.9 2.4v9.2c0 1.2-1 2.2-2.2 2.2H8.5c-1.2 0-2.2-1-2.2-2.2V10c0-.9.3-1.7.9-2.4l2.2-2.4V2.6Z" fill={C.padi} stroke={C.padiTua} strokeWidth="1.1" />
      <rect x="8.4" y="11" width="7.2" height="5.4" rx=".8" fill={C.putih} opacity=".85" />
      <path d="M9.8 13h4.4M9.8 14.8h3" stroke={C.padiTua} strokeWidth=".9" strokeLinecap="round" />
      <rect x="9.2" y="1.4" width="5.6" height="1.8" rx=".7" fill={C.hijauTua} />
    </>
  ),
  'minyak-curah': (
    <>
      <path d="M6 8h12a1.6 1.6 0 0 1 1.6 1.6v9.8A1.6 1.6 0 0 1 18 21H6a1.6 1.6 0 0 1-1.6-1.6V9.6A1.6 1.6 0 0 1 6 8Z" fill={C.padi} stroke={C.padiTua} strokeWidth="1.1" />
      <path d="M9.4 8V5.2c0-.9.7-1.6 1.6-1.6h2c.9 0 1.6.7 1.6 1.6V8" fill="none" stroke={C.padiTua} strokeWidth="1.2" />
      <rect x="7.2" y="11.4" width="9.6" height="6" rx=".8" fill={C.putih} opacity=".8" />
      <path d="M9 13.6h6M9 15.4h4" stroke={C.padiTua} strokeWidth=".9" strokeLinecap="round" />
    </>
  ),
  minyakita: (
    <>
      <path d="M9.4 2.6h5.2v2.6l2.2 2.4c.6.7.9 1.5.9 2.4v9.2c0 1.2-1 2.2-2.2 2.2H8.5c-1.2 0-2.2-1-2.2-2.2V10c0-.9.3-1.7.9-2.4l2.2-2.4V2.6Z" fill={C.padi} stroke={C.padiTua} strokeWidth="1.1" />
      <rect x="8.2" y="10.6" width="7.6" height="6.2" rx=".8" fill={C.merah} />
      <path d="M9.6 13.2h4.8M9.6 15h3.2" stroke={C.putih} strokeWidth="1" strokeLinecap="round" />
      <rect x="9.2" y="1.4" width="5.6" height="1.8" rx=".7" fill={C.merahTua} />
    </>
  ),
  'daging-sapi': (
    <>
      <path d="M5 8.6c1.6-3.6 5.4-5.4 9.2-4.4 3.8 1 6 4.6 5.2 8.4-.9 4.2-4.8 6.8-8.8 6-3.9-.8-6.2-4.4-5.6-8 .1-.7.1-1.3 0-2Z" fill={C.pink} stroke="#b45f5f" strokeWidth="1.1" />
      <path d="M10.8 8.2c2.4-.6 4.4.6 5 2.8.6 2.2-.6 4.2-2.8 4.8-2.1.6-4-.5-4.6-2.6-.6-2.1.4-4.4 2.4-5Z" fill="#c2554e" stroke="#8f3b36" strokeWidth="1" />
      <path d="M5.2 7.6c-1.5.9-2.2 2.3-2 4.2" stroke="#e8dccb" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  'daging-kerbau': (
    <>
      <path d="M5 8.6c1.6-3.6 5.4-5.4 9.2-4.4 3.8 1 6 4.6 5.2 8.4-.9 4.2-4.8 6.8-8.8 6-3.9-.8-6.2-4.4-5.6-8 .1-.7.1-1.3 0-2Z" fill="#c99b9b" stroke="#93504f" strokeWidth="1.1" />
      <path d="M10.8 8.2c2.4-.6 4.4.6 5 2.8.6 2.2-.6 4.2-2.8 4.8-2.1.6-4-.5-4.6-2.6-.6-2.1.4-4.4 2.4-5Z" fill="#8f3b36" stroke="#65241f" strokeWidth="1" />
      <path d="M5.2 7.6c-1.5.9-2.2 2.3-2 4.2" stroke="#e8dccb" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  'daging-babi': (
    <>
      <path d="M5 8.6c1.6-3.6 5.4-5.4 9.2-4.4 3.8 1 6 4.6 5.2 8.4-.9 4.2-4.8 6.8-8.8 6-3.9-.8-6.2-4.4-5.6-8 .1-.7.1-1.3 0-2Z" fill="#f0c4c4" stroke="#bf7b7b" strokeWidth="1.1" />
      <path d="M10.8 8.2c2.4-.6 4.4.6 5 2.8.6 2.2-.6 4.2-2.8 4.8-2.1.6-4-.5-4.6-2.6-.6-2.1.4-4.4 2.4-5Z" fill="#e08a8a" stroke="#b05f5f" strokeWidth="1" />
      <path d="M5.2 7.6c-1.5.9-2.2 2.3-2 4.2" stroke="#f4ece2" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  ayam: (
    <>
      <path d="M15.4 3.4c2.8 0 5 2.3 5 5.1 0 2.6-1.9 4.7-4.4 5-.9.1-1.6.4-2.3 1.1l-4.3 4.3a2.7 2.7 0 0 1-3.8 0 2.7 2.7 0 0 1 0-3.8l4.3-4.3c.7-.7 1-1.4 1.1-2.3.3-2.5 2.4-4.4 5-4.4Z" fill={C.krem} stroke={C.kremTua} strokeWidth="1.1" />
      <circle cx="15.6" cy="8.4" r="3" fill="#e8b98c" stroke="#b9834f" strokeWidth="1" />
      <path d="M8 15.4 5.6 17.8" stroke={C.kremTua} strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="5.6" cy="18.2" r="2.4" fill={C.putih} stroke={C.kremTua} strokeWidth="1.1" />
    </>
  ),
  'ayam-kampung': (
    <>
      <path d="M9 19.4c-2.6 0-4.6-2-4.6-4.5 0-3.2 2.6-5.4 5.6-5.8 1-2.4 3.2-3.8 5.8-3.6l-.6 2.2 2.6-.6c1.6 1.2 2.4 3 2.2 5-.4 4.4-4.4 7.3-9 7.3H9Z" fill="#d8a25e" stroke={C.coklatTua} strokeWidth="1.1" />
      <circle cx="16.4" cy="8.2" r=".9" fill={C.coklatTua} />
      <path d="M18.6 6.4c1-1 1.2-2.2.6-3.4" stroke={C.merah} strokeWidth="1.4" strokeLinecap="round" fill="none" />
      <path d="M9 19.4v2M13.6 19.2v2.2" stroke={C.padiTua} strokeWidth="1.3" strokeLinecap="round" />
    </>
  ),
  telur: (
    <>
      <ellipse cx="8.6" cy="14" rx="5" ry="6.4" fill={C.putih} stroke={C.kremTua} strokeWidth="1.1" />
      <ellipse cx="16" cy="10.6" rx="4.4" ry="5.7" fill={C.krem} stroke={C.kremTua} strokeWidth="1.1" />
      <ellipse cx="14.7" cy="8.4" rx="1.3" ry="1.8" fill={C.putih} opacity=".85" />
    </>
  ),
  'telur-kampung': (
    <>
      <ellipse cx="8.6" cy="14" rx="5" ry="6.4" fill="#e2c093" stroke={C.coklat} strokeWidth="1.1" />
      <ellipse cx="16" cy="10.6" rx="4.4" ry="5.7" fill="#d3a874" stroke={C.coklat} strokeWidth="1.1" />
      <ellipse cx="14.7" cy="8.4" rx="1.3" ry="1.8" fill={C.krem} opacity=".8" />
    </>
  ),
  terigu: (
    <>
      <path d="M6.4 7.4h11.2c.7 0 1.2.6 1.1 1.3l-1.3 11.2c-.1.6-.6 1.1-1.2 1.1H7.8c-.6 0-1.1-.5-1.2-1.1L5.3 8.7c-.1-.7.4-1.3 1.1-1.3Z" fill={C.krem} stroke={C.kremTua} strokeWidth="1.1" />
      <path d="M7.6 7.4c.6-2 2.2-3 4.4-3s3.8 1 4.4 3" fill="none" stroke={C.kremTua} strokeWidth="1.2" />
      <rect x="8" y="11.6" width="8" height="5.4" rx=".8" fill={C.putih} />
      <path d="M9.4 13.8h5.2M9.4 15.6h3.4" stroke={C.kremTua} strokeWidth=".95" strokeLinecap="round" />
    </>
  ),
  kedelai: (
    <>
      <path d="M4.6 13.6c0-2 1.7-3.6 3.7-3.6h7.4c2 0 3.7 1.6 3.7 3.6s-1.7 3.6-3.7 3.6H8.3c-2 0-3.7-1.6-3.7-3.6Z" fill="#c8d98a" stroke={C.hijauTua} strokeWidth="1.1" />
      <circle cx="8.4" cy="13.6" r="1.9" fill="#eaf0c4" stroke={C.hijauTua} strokeWidth=".9" />
      <circle cx="12" cy="13.6" r="1.9" fill="#eaf0c4" stroke={C.hijauTua} strokeWidth=".9" />
      <circle cx="15.6" cy="13.6" r="1.9" fill="#eaf0c4" stroke={C.hijauTua} strokeWidth=".9" />
      <path d="M18.4 10.4c1.4-1.6 1.8-3.4 1.2-5.4" stroke={C.hijau} strokeWidth="1.4" strokeLinecap="round" fill="none" />
    </>
  ),
  tahu: (
    <>
      <path d="M3.4 9 12 4.6 20.6 9l-8.6 4.4L3.4 9Z" fill={C.putih} stroke={C.kremTua} strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M3.4 9v6l8.6 4.4V13.4L3.4 9Z" fill={C.krem} stroke={C.kremTua} strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M20.6 9v6L12 19.4V13.4L20.6 9Z" fill={C.kremTua} stroke="#bfa87e" strokeWidth="1.1" strokeLinejoin="round" />
    </>
  ),
  tempe: (
    <>
      <rect x="3.2" y="7.6" width="17.6" height="9.4" rx="1.6" fill={C.krem} stroke={C.coklat} strokeWidth="1.1" />
      <circle cx="7.4" cy="10.8" r="1.5" fill={C.putih} stroke={C.kremTua} strokeWidth=".8" />
      <circle cx="12" cy="13.6" r="1.5" fill={C.putih} stroke={C.kremTua} strokeWidth=".8" />
      <circle cx="16.6" cy="10.8" r="1.5" fill={C.putih} stroke={C.kremTua} strokeWidth=".8" />
      <circle cx="12" cy="9.8" r="1.1" fill={C.putih} stroke={C.kremTua} strokeWidth=".7" />
      <circle cx="8" cy="14.4" r="1.1" fill={C.putih} stroke={C.kremTua} strokeWidth=".7" />
      <circle cx="16.2" cy="14.4" r="1.1" fill={C.putih} stroke={C.kremTua} strokeWidth=".7" />
    </>
  ),
  ikan: (
    <>
      <path d="M2.6 12c3-4.2 6.6-6.2 10.4-6.2 3.4 0 5.8 2 7 6.2-1.2 4.2-3.6 6.2-7 6.2-3.8 0-7.4-2-10.4-6.2Z" fill={C.biru} stroke={C.biruTua} strokeWidth="1.1" />
      <path d="M20 12c.8-1.4 2-2.3 3.4-2.6v5.2c-1.4-.3-2.6-1.2-3.4-2.6Z" fill={C.biru} stroke={C.biruTua} strokeWidth="1.1" transform="translate(-2.6)" />
      <circle cx="7.4" cy="10.9" r="1.15" fill={C.putih} />
      <circle cx="7.2" cy="10.9" r=".5" fill={C.biruTua} />
      <path d="M12.4 8.4c1.1 2.4 1.1 4.8 0 7.2" fill="none" stroke={C.biruTua} strokeWidth="1" opacity=".7" />
    </>
  ),
  udang: (
    <>
      <path d="M18.6 6.4c-4.8-1-9.6.6-11.8 4.2-1.6 2.6-.8 5.6 1.8 6.8 2.4 1.1 5-.2 5.4-2.6" fill="none" stroke={C.oranye} strokeWidth="3.2" strokeLinecap="round" />
      <path d="M18.6 6.4c1.6-.4 2.8.2 3.4 1.6" fill="none" stroke={C.oranye} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M18.4 5.4c1.4-.8 2.8-.7 4 .4" fill="none" stroke={C.oranye} strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="17.4" cy="8" r=".9" fill="#7a3115" />
      <path d="M9.6 18.6c-.6 1.4-1.8 2.2-3.4 2.2" fill="none" stroke={C.oranye} strokeWidth="1.4" strokeLinecap="round" />
    </>
  ),
  garam: (
    <>
      <path d="M8 8.4h8l1.4 11.2c.1.9-.6 1.6-1.5 1.6H8.1c-.9 0-1.6-.7-1.5-1.6L8 8.4Z" fill={C.putih} stroke={C.abu} strokeWidth="1.1" />
      <path d="M9.2 8.4V5.2c0-1.5 1.2-2.7 2.8-2.7s2.8 1.2 2.8 2.7v3.2" fill="#dfe4e8" stroke={C.abu} strokeWidth="1.1" />
      <circle cx="10.6" cy="4.8" r=".65" fill={C.abu} />
      <circle cx="13.4" cy="4.8" r=".65" fill={C.abu} />
      <circle cx="12" cy="6.4" r=".65" fill={C.abu} />
      <path d="M9 13.4h6M9 16.2h4.4" stroke={C.abu} strokeWidth="1" strokeLinecap="round" opacity=".55" />
    </>
  ),
  'mie-instan': (
    <>
      <path d="M4 10h16l-1.6 9c-.2 1.2-1.2 2-2.4 2H8c-1.2 0-2.2-.8-2.4-2L4 10Z" fill={C.merah} stroke={C.merahTua} strokeWidth="1.1" />
      <path d="M3 8.6h18v1.6H3z" fill={C.padi} stroke={C.padiTua} strokeWidth="1" />
      <path d="M6.4 8.6c.6-2.6 2.6-4 5.6-4s5 1.4 5.6 4" fill={C.padi} stroke={C.padiTua} strokeWidth="1.1" />
      <path d="M7.6 6.4c1.4-.8 2.4-.4 3.2.4M13.4 6c1-.8 2-.7 3 .3" fill="none" stroke={C.padiTua} strokeWidth="1" strokeLinecap="round" />
      <path d="M8 14h8" stroke={C.putih} strokeWidth="1.2" strokeLinecap="round" opacity=".8" />
    </>
  ),
  susu: (
    <>
      <path d="M7.4 8.6h9.2v10.8c0 1-.8 1.8-1.8 1.8H9.2c-1 0-1.8-.8-1.8-1.8V8.6Z" fill={C.putih} stroke={C.abu} strokeWidth="1.1" />
      <path d="M7.4 8.6 12 3l4.6 5.6H7.4Z" fill="#dfe9f2" stroke={C.abu} strokeWidth="1.1" strokeLinejoin="round" />
      <rect x="9" y="11.6" width="6" height="5.6" rx=".8" fill={C.biru} opacity=".85" />
      <path d="M10.2 14h3.6M10.2 15.8h2.4" stroke={C.putih} strokeWidth=".9" strokeLinecap="round" />
    </>
  ),
  'kacang-tanah': (
    <>
      <path d="M8.6 3.6c2.4 0 4 1.7 4 3.8 0 1.2-.5 2-.5 3s.5 1.8.5 3c0 2.1-1.6 3.8-4 3.8s-4.2-1.9-4.2-4.4c0-1.3.6-2.1.6-2.4s-.6-1.1-.6-2.4c0-2.5 1.8-4.4 4.2-4.4Z" fill="#d9b076" stroke={C.coklat} strokeWidth="1.1" transform="rotate(-28 8.6 10.4)" />
      <path d="M16.6 8.6c2.2 0 3.7 1.6 3.7 3.5 0 1.1-.5 1.8-.5 2.7s.5 1.7.5 2.8c0 1.9-1.5 3.5-3.7 3.5s-3.9-1.8-3.9-4c0-1.2.5-2 .5-2.2s-.5-1-.5-2.2c0-2.3 1.7-4.1 3.9-4.1Z" fill="#c99b5e" stroke={C.coklatTua} strokeWidth="1.1" transform="rotate(22 16.6 15)" />
    </>
  ),
  'kacang-hijau': (
    <>
      <circle cx="8.2" cy="9" r="3.1" fill="#7fb85c" stroke={C.hijauTua} strokeWidth="1" />
      <circle cx="15.4" cy="8.2" r="2.8" fill="#8dc468" stroke={C.hijauTua} strokeWidth="1" />
      <circle cx="12" cy="14.4" r="3.3" fill="#7fb85c" stroke={C.hijauTua} strokeWidth="1" />
      <circle cx="18" cy="14.6" r="2.6" fill="#8dc468" stroke={C.hijauTua} strokeWidth="1" />
      <circle cx="6" cy="15.6" r="2.6" fill="#8dc468" stroke={C.hijauTua} strokeWidth="1" />
      <path d="M7 8.2c.5-.6 1.1-.9 1.9-.9M11 13.6c.5-.7 1.2-1 2-1" stroke="#e2efd0" strokeWidth=".9" strokeLinecap="round" fill="none" />
    </>
  ),
  ketela: (
    <>
      <path d="M4.4 16.6c-1-1.4-.6-3 1-3.6l9.8-4c2-.8 3.8.2 4.4 2 .6 1.9-.4 3.6-2.4 4.2l-9.4 3c-1.4.4-2.6.1-3.4-1.6Z" fill="#b98b5e" stroke={C.coklatTua} strokeWidth="1.1" />
      <path d="M8.4 14.2c.9.3 1.5 1 1.8 2M12.6 12.6c.9.3 1.5 1 1.8 2" stroke={C.coklatTua} strokeWidth=".9" strokeLinecap="round" opacity=".6" fill="none" />
      <path d="M19.4 10.6c1.2-1.6 1.4-3.4.6-5.2M19.4 10.6c1.8-.6 2.8-1.9 3-3.8" stroke={C.hijau} strokeWidth="1.4" strokeLinecap="round" fill="none" />
    </>
  ),
  pisang: (
    <>
      <path d="M4 8.6c.6 6.4 4.6 10.4 11 10.6 2.6.1 4.4-1 5-2.8-3.4.8-6.6-.2-8.8-2.6C9 11.4 8 8.6 8.4 5.6 6 6 4.2 6.8 4 8.6Z" fill={C.kuning} stroke={C.padiTua} strokeWidth="1.1" />
      <path d="M8.4 5.6c-.3-1.2-.9-2-1.8-2.4" stroke={C.coklatTua} strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M20 16.4c1 .3 1.7 0 2.2-.9" stroke={C.coklatTua} strokeWidth="1.4" strokeLinecap="round" fill="none" />
      <path d="M6.6 9.4c1 4.4 4 7.4 8.4 8.4" fill="none" stroke={C.padiTua} strokeWidth=".9" opacity=".6" />
    </>
  ),
  jeruk: (
    <>
      <circle cx="12" cy="13.4" r="7.4" fill={C.oranye} stroke="#b6601f" strokeWidth="1.1" />
      <path d="M12 6.6c-1.4-1.4-1.6-2.8-.8-4.2" stroke={C.coklatTua} strokeWidth="1.4" strokeLinecap="round" fill="none" />
      <path d="M12.4 6c1.4-1.6 3-2 4.8-1.2-.8 1.8-2.4 2.6-4.8 1.2Z" fill={C.hijau} stroke={C.hijauTua} strokeWidth="1" />
      <path d="M8.6 9.6c1.2 1 2 2.3 2.2 3.8" fill="none" stroke="#f7c08a" strokeWidth="1.4" strokeLinecap="round" />
    </>
  ),
  tomat: (
    <>
      <circle cx="12" cy="14" r="7.2" fill={C.merah} stroke={C.merahTua} strokeWidth="1.1" />
      <path d="M12 6.8V4.4" stroke={C.hijauTua} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 7.4c-1.8 0-3-1-3.4-2.6 2-.5 3.4.2 3.4 2.6Zm0 0c1.8 0 3-1 3.4-2.6-2-.5-3.4.2-3.4 2.6Zm0 0c-.6-1.6-.2-2.9 1.2-3.8.9 1.7.6 3-1.2 3.8Z" fill={C.hijau} stroke={C.hijauTua} strokeWidth=".9" strokeLinejoin="round" />
      <path d="M8.8 10.6c1 .8 1.7 1.9 2 3.2" fill="none" stroke="#ef9a90" strokeWidth="1.4" strokeLinecap="round" />
    </>
  ),
  kentang: (
    <>
      <path d="M5 11.4c.6-3.4 3.6-5.6 7.4-5.4 4 .2 6.8 2.8 6.6 6.2-.2 3.8-3.6 6.6-7.6 6.4C7.6 18.4 4.4 15 5 11.4Z" fill="#c99b5e" stroke={C.coklatTua} strokeWidth="1.1" />
      <ellipse cx="9.2" cy="10.4" rx="1.1" ry=".8" transform="rotate(-20 9.2 10.4)" fill={C.coklatTua} opacity=".55" />
      <ellipse cx="14.2" cy="13.4" rx="1.2" ry=".85" transform="rotate(15 14.2 13.4)" fill={C.coklatTua} opacity=".55" />
      <ellipse cx="11" cy="15.4" rx=".9" ry=".7" fill={C.coklatTua} opacity=".45" />
    </>
  ),
  kangkung: (
    <>
      <path d="M12 21V8" stroke={C.hijauTua} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M12 12c-3.4-.6-5.4-2.6-5.6-5.8 3.4-.4 5.6 1.6 5.6 5.8Z" fill={C.hijau} stroke={C.hijauTua} strokeWidth="1" />
      <path d="M12 10c3.4-.8 5.4-2.9 5.4-6.2-3.4-.2-5.4 1.9-5.4 6.2Z" fill="#54b06c" stroke={C.hijauTua} strokeWidth="1" />
      <path d="M12 16.4c-2.8-.5-4.4-2.2-4.6-4.9 2.9-.3 4.6 1.4 4.6 4.9Z" fill={C.hijau} stroke={C.hijauTua} strokeWidth="1" />
      <path d="M12 15c2.8-.6 4.4-2.4 4.4-5.2-2.8-.2-4.4 1.6-4.4 5.2Z" fill="#54b06c" stroke={C.hijauTua} strokeWidth="1" />
    </>
  ),
  sawi: (
    <>
      <path d="M12 21c-2 0-3.4-1.2-3.4-3s1.2-2.8 3.4-2.8 3.4 1 3.4 2.8-1.4 3-3.4 3Z" fill="#eef3d8" stroke={C.hijauTua} strokeWidth="1.1" />
      <path d="M12 15.4c-3.6-.4-5.8-2.8-6-6.6 3.8-.4 6 2 6 6.6Z" fill={C.hijau} stroke={C.hijauTua} strokeWidth="1.1" />
      <path d="M12 15.4c3.6-.4 5.8-2.8 6-6.6-3.8-.4-6 2-6 6.6Z" fill="#54b06c" stroke={C.hijauTua} strokeWidth="1.1" />
      <path d="M12 15.4c-1-3.6.1-6.4 3-8.4 1.9 3.2 1 6-3 8.4Z" fill={C.hijau} stroke={C.hijauTua} strokeWidth="1.1" />
      <path d="M12 21v-5.6" stroke={C.hijauTua} strokeWidth="1.1" strokeLinecap="round" />
    </>
  ),
  'kacang-panjang': (
    <>
      <path d="M5.4 3.4c0 6.4 1.6 11.4 4.8 15.2" fill="none" stroke={C.hijau} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M9.6 3.6c.6 6.4 2.4 11.2 5.4 14.8" fill="none" stroke="#54b06c" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M14 4.2c1 6.2 3 10.8 6 14.2" fill="none" stroke={C.hijau} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M5.4 3.4c-.8-.8-1.6-1.1-2.6-1M9.6 3.6c-.7-.9-1.5-1.3-2.5-1.2M14 4.2c-.7-.9-1.5-1.3-2.5-1.3" stroke={C.hijauTua} strokeWidth="1.2" strokeLinecap="round" fill="none" />
    </>
  ),
  ketimun: (
    <>
      <path d="M18.4 5.6c2 2 1.4 6-1.6 9s-7 3.6-9 1.6-1.4-6 1.6-9 7-3.6 9-1.6Z" fill="#4f9e4f" stroke={C.hijauTua} strokeWidth="1.1" />
      <path d="M11 8.6c-1.6 1-2.8 2.4-3.4 4M14.4 9.4c-1.4.9-2.4 2.1-3 3.6" stroke="#a8d49a" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      <path d="M18.6 5.4c.8-.9 1.7-1.2 2.8-1" stroke={C.hijauTua} strokeWidth="1.4" strokeLinecap="round" fill="none" />
    </>
  ),
  buncis: (
    <>
      <path d="M4.6 6.6c4.6.4 8 2.2 10.2 5.6" fill="none" stroke="#5cb05c" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M4 11c4.6.4 8 2.2 10.2 5.6" fill="none" stroke={C.hijau} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M5.2 15.6c4.2.5 7.2 2.2 9.2 5.2" fill="none" stroke="#5cb05c" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M14.8 12.2c1.2-.2 2-.8 2.4-1.9M14.2 16.6c1.2-.2 2-.9 2.4-2" stroke={C.hijauTua} strokeWidth="1.2" strokeLinecap="round" fill="none" />
    </>
  ),
  default: (
    <>
      <path d="M3.4 9.6h17.2l-1.4 9.2c-.2 1.3-1.3 2.2-2.6 2.2H7.4c-1.3 0-2.4-.9-2.6-2.2L3.4 9.6Z" fill={C.krem} stroke={C.coklat} strokeWidth="1.1" />
      <path d="M2.4 8h19.2v1.8H2.4z" fill={C.coklat} />
      <path d="M8 8V5.6a4 4 0 0 1 8 0V8" fill="none" stroke={C.coklat} strokeWidth="1.3" />
      <path d="M8.6 12.6l.6 5M12 12.6v5M15.4 12.6l-.6 5" stroke={C.coklat} strokeWidth="1" strokeLinecap="round" opacity=".55" />
    </>
  ),
};

export const DAFTAR_IKON = Object.keys(IKON);

export default function CommodityIcon({
  name,
  size = 32,
  className,
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const gambar = IKON[name] ?? IKON.default;
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      role="presentation"
      aria-hidden="true"
      focusable="false"
    >
      {gambar}
    </svg>
  );
}
