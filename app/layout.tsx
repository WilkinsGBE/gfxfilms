import type { Metadata } from 'next';
import './globals.css';
import { Header } from '../components/Header';
import { CTAFloating } from '../components/CTA';
import { Footer } from '../components/Footer';

export const metadata: Metadata = {
  title: 'GFX Films — Neo-Dark Video Editing Agency',
  description: 'High-performing short-form edits for creators, coaches, and brands.',
  icons: { icon: '/logo.webp' }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-dvh antialiased [font-family:Outfit,system-ui,Segoe UI,Roboto,Helvetica,Arial,sans-serif]">
        <Header />
        <main className="pt-28">{children}</main>
        <Footer />
        <CTAFloating />
      </body>
    </html>
  );
}

