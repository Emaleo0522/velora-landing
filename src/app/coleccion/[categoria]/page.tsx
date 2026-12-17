import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { products } from '@/lib/data';
import { JsonLd } from '@/components/seo/JsonLd';
import { ColeccionContent } from './ColeccionContent';

const baseUrl = process.env.NEXT_PUBLIC_URL || 'https://velora.com.ar';

const VALID_CATEGORIES = ['ropa', 'zapatos', 'zapatillas'] as const;
type ValidCategory = (typeof VALID_CATEGORIES)[number];

const CATEGORY_SEO: Record<
  ValidCategory,
  { title: string; description: string; ogDescription: string }
> = {
  ropa: {
    title: 'Ropa Femenina Premium',
    description:
      'Blazers, vestidos, pantalones y camisas de alta calidad. Prendas atemporales con envío gratis en compras mayores a $50.000.',
    ogDescription:
      'Prendas esenciales y atemporales para cada ocasión. Blazers, vestidos, pantalones y camisas de alta calidad.',
  },
  zapatos: {
    title: 'Zapatos de Diseño',
    description:
      'Mules, sandalias y calzado femenino de primera calidad. Diseño atemporal con envío gratis en compras mayores a $50.000.',
    ogDescription:
      'Calzado de diseño con materiales de primera calidad. Mules, sandalias y más para completar tu look.',
  },
  zapatillas: {
    title: 'Zapatillas Mujer',
    description:
      'Sneakers y zapatillas casuales urbanas de diseño. Comodidad y estilo con envío gratis en compras mayores a $50.000.',
    ogDescription:
      'Estilo casual y urbano para el día a día. Sneakers y zapatillas que combinan comodidad con diseño.',
  },
};

export function generateStaticParams() {
  return VALID_CATEGORIES.map((categoria) => ({ categoria }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categoria: string }>;
}): Promise<Metadata> {
  const { categoria } = await params;

  if (!VALID_CATEGORIES.includes(categoria as ValidCategory)) {
    return {
      title: 'Categoría no encontrada',
      robots: { index: false, follow: false },
    };
  }

  const seo = CATEGORY_SEO[categoria as ValidCategory];

  const ogImageUrl = `${baseUrl}/api/og?title=${encodeURIComponent(seo.title)}&description=${encodeURIComponent(seo.ogDescription)}`;

  return {
    title: seo.title,
    description: seo.description,
    openGraph: {
      title: `${seo.title} | Velora`,
      description: seo.ogDescription,
      url: `${baseUrl}/coleccion/${categoria}`,
      type: 'website',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${seo.title} — Velora`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${seo.title} | Velora`,
      description: seo.ogDescription,
      images: [ogImageUrl],
    },
    alternates: {
      canonical: `${baseUrl}/coleccion/${categoria}`,
    },
  };
}

export default async function ColeccionPage({
  params,
}: {
  params: Promise<{ categoria: string }>;
}) {
  const { categoria } = await params;

  if (!VALID_CATEGORIES.includes(categoria as ValidCategory)) {
    notFound();
  }

  const categoryProducts = products.filter((p) => p.category === categoria);
  const seo = CATEGORY_SEO[categoria as ValidCategory];

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Inicio',
              item: baseUrl,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Colección',
              item: `${baseUrl}/#categorias`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: seo.title,
              item: `${baseUrl}/coleccion/${categoria}`,
            },
          ],
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'OfferCatalog',
          name: `${seo.title} — Velora`,
          description: seo.ogDescription,
          url: `${baseUrl}/coleccion/${categoria}`,
          numberOfItems: categoryProducts.length,
          itemListElement: categoryProducts.map((product, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'Product',
              name: product.name,
              image: product.image,
              offers: {
                '@type': 'Offer',
                price: product.price,
                priceCurrency: 'ARS',
                availability: 'https://schema.org/InStock',
                seller: {
                  '@type': 'Organization',
                  name: 'Velora',
                },
              },
            },
          })),
        }}
      />
      <ColeccionContent categoria={categoria} />
    </>
  );
}
