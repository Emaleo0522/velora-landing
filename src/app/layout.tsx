import type { Metadata } from 'next';
import { Playfair_Display, Inter, Cormorant_Garamond } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CartDrawer } from '@/components/ui/CartDrawer';
import { JsonLd } from '@/components/seo/JsonLd';

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const baseUrl = process.env.NEXT_PUBLIC_URL || 'https://velora.com.ar';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'Velora | Moda Femenina Premium',
    template: '%s | Velora',
  },
  description:
    'Descubrí la colección de Velora: ropa, zapatos y zapatillas femeninas de alta calidad con envío gratis y cambios sin costo.',
  keywords: [
    'moda femenina',
    'ropa premium',
    'zapatos mujer',
    'zapatillas mujer',
    'Velora',
    'moda argentina',
    'ropa mujer online',
    'tienda de ropa femenina',
  ],
  authors: [{ name: 'Velora' }],
  creator: 'Velora',
  openGraph: {
    title: 'Velora | Moda Femenina Premium',
    description:
      'Prendas atemporales y de alta calidad para cada ocasión. Envío gratis en compras mayores a $50.000.',
    url: baseUrl,
    siteName: 'Velora',
    locale: 'es_AR',
    type: 'website',
    images: [
      {
        url: `${baseUrl}/api/og?title=${encodeURIComponent('Velora')}&description=${encodeURIComponent('Moda Femenina Premium — Ropa, zapatos y zapatillas de alta calidad')}`,
        width: 1200,
        height: 630,
        alt: 'Velora — Moda Femenina Premium',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Velora | Moda Femenina Premium',
    description:
      'Prendas atemporales y de alta calidad para cada ocasión. Envío gratis en compras mayores a $50.000.',
    images: [
      `${baseUrl}/api/og?title=${encodeURIComponent('Velora')}&description=${encodeURIComponent('Moda Femenina Premium — Ropa, zapatos y zapatillas de alta calidad')}`,
    ],
  },
  alternates: {
    canonical: baseUrl,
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
  verification: {
    google: 'GOOGLE_SITE_VERIFICATION_TOKEN',
  },
  manifest: '/manifest.json',
  icons: {
    icon: '/logo/velora-logo.png',
    apple: '/logo/velora-logo.png',
  },
  other: {
    'msapplication-TileColor': '#9B8FFF',
    'theme-color': '#FAFAF8',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${playfairDisplay.variable} ${inter.variable} ${cormorantGaramond.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
      </head>
      <body className="antialiased">
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Velora',
            url: baseUrl,
            logo: `${baseUrl}/logo/logo-full.svg`,
            description:
              'Marca argentina de moda femenina premium. Ropa, zapatos y zapatillas de alta calidad con diseño atemporal.',
            contactPoint: {
              '@type': 'ContactPoint',
              telephone: '+54-9-11-5567-8900',
              contactType: 'customer service',
              availableLanguage: 'Spanish',
            },
            email: 'contacto@velora.com.ar',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Buenos Aires',
              addressCountry: 'AR',
            },
            sameAs: [
              'https://instagram.com/velora.ar',
              'https://facebook.com/velora.ar',
            ],
            aggregateRating: {
              '@type': 'AggregateRating',
              ratingValue: '5.0',
              reviewCount: '3',
              bestRating: '5',
              worstRating: '1',
            },
            review: [
              {
                '@type': 'Review',
                author: { '@type': 'Person', name: 'Sofia Ramirez' },
                reviewRating: {
                  '@type': 'Rating',
                  ratingValue: '5',
                  bestRating: '5',
                },
                reviewBody:
                  'La calidad de las prendas es increíble. Recibí mi pedido en 2 días y cada pieza superó mis expectativas.',
              },
              {
                '@type': 'Review',
                author: { '@type': 'Person', name: 'Valentina Torres' },
                reviewRating: {
                  '@type': 'Rating',
                  ratingValue: '5',
                  bestRating: '5',
                },
                reviewBody:
                  'Finalmente una marca que entiende el estilo minimalista y elegante. Compré tres prendas y todas son perfectas.',
              },
              {
                '@type': 'Review',
                author: { '@type': 'Person', name: 'Isabella Moreno' },
                reviewRating: {
                  '@type': 'Rating',
                  ratingValue: '5',
                  bestRating: '5',
                },
                reviewBody:
                  'El vestido midi satinado es una obra de arte. Las telas son de primera y el corte favorece muchísimo.',
              },
            ],
          }}
        />
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'Velora',
            url: baseUrl,
            description:
              'Tienda online de moda femenina premium. Ropa, zapatos y zapatillas con envío gratis y cambios sin costo.',
            inLanguage: 'es-AR',
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[--color-accent] focus:text-white focus:rounded-lg focus:text-sm focus:font-medium"
        >
          Saltar al contenido principal
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <CartDrawer />
      </body>
    </html>
  );
}
