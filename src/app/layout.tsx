import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Komoditas Pangan — Pantau Harga Pangan Indonesia',
  description:
    'Pantau harga harian bahan pokok di 38 provinsi, peringkat komoditas berdasarkan volume produksi nasional, dan peta sebaran harga serta daerah asal produksi. Data harga langsung dari SP2KP Kementerian Perdagangan.',
  keywords: [
    'harga pangan',
    'harga bahan pokok',
    'harga cabai',
    'harga beras',
    'komoditas pangan Indonesia',
    'SP2KP',
  ],
  openGraph: {
    title: 'Komoditas Pangan',
    description:
      'Harga harian bahan pokok Indonesia, peringkat volume produksi, dan peta sebaran per provinsi.',
    locale: 'id_ID',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
