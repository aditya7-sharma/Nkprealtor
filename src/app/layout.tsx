import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'NKP Realtors | Luxury Properties, Plots & Villas in Gurgaon',
  description: 'NKP Realtors LLP is a premier real estate firm in Gurgaon. Founded by Manjeet Singh, Pankaj Ahuja, and Inder Preet Singh, we provide plots, villas, high-rise apartments, and expert property services.',
  keywords: 'NKP Realtors, real estate gurgaon, DLF phase 1 villas, sector 54 apartments, properties gurgaon, plots and villas, high rise apartments',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Leaflet CSS for Map integration */}
        <link
          rel="stylesheet"
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
          integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
          crossOrigin=""
        />
      </head>
      <body>
        <Navbar />
        <main style={{ paddingTop: '80px', minHeight: 'calc(100vh - 80px)' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
