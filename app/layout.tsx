import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MobileActionBar from '@/components/MobileActionBar';
import StructuredData from '@/components/StructuredData';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ZaaBoma Restaurant & Grill | Authentic Cuisine in Tamale, Ghana',
  description:
    'Experience authentic Northern Ghanaian dishes, charcoal grilled guinea fowl, fresh Tuo Zaafi, Jollof, and warm hospitality in Tamale, Northern Region, Ghana. Order on WhatsApp or visit us today.',
  keywords: [
    'Restaurant in Tamale',
    'Tamale Ghana restaurants',
    'Tuo Zaafi Tamale',
    'Grilled Guinea Fowl Tamale',
    'Ghanaian food Tamale',
    'Best restaurant in Northern Region',
    'ZaaBoma Restaurant',
    'WhatsApp food delivery Tamale',
  ],
  openGraph: {
    title: 'ZaaBoma Restaurant & Grill | Tamale, Ghana',
    description:
      'Delicious local Northern Ghanaian dishes, charcoal grills, and warm hospitality in Tamale. Order easily on WhatsApp or visit us.',
    url: 'https://zaabomarestaurant.com',
    siteName: 'ZaaBoma Restaurant',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'ZaaBoma Restaurant Specialities',
      },
    ],
    locale: 'en_GH',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body
        className="min-h-screen flex flex-col bg-[#FAF5EF] text-[#1c1917] font-sans antialiased selection:bg-orange-500 selection:text-white"
        suppressHydrationWarning
      >
        <StructuredData />
        <Navbar />
        <main className="flex-grow pt-20">{children}</main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
