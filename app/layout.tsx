import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Private Boxing Coach in Florida | Poison Hands Boxing Academy',
  description: '1-on-1 private boxing lessons for youth and adults. First session free. Cash App accepted. Call 341-247-9620.',
  keywords: 'boxing coach, private boxing lessons, Florida boxing, youth boxing, adult boxing training',
  openGraph: {
    title: 'Private Boxing Coach in Florida | Poison Hands Boxing Academy',
    description: '1-on-1 private boxing lessons for youth and adults. First session free. Cash App accepted.',
    url: 'https://poisonhandsboxing.com',
    siteName: 'Poison Hands Boxing Academy',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Private Boxing Coach in Florida | Poison Hands Boxing Academy',
    description: '1-on-1 private boxing lessons for youth and adults. First session free.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Poison Hands Boxing Academy, Inc.",
              "description": "1-on-1 private boxing lessons for youth and adults",
              "url": "https://poisonhandsboxing.com",
              "telephone": "341-247-9620",
              "areaServed": "Florida",
              "serviceType": "Boxing Training",
              "priceRange": "$60-$200"
            })
          }}
        />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}