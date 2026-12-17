import Image from 'next/image';
import Link from 'next/link';
import { Metadata } from 'next';
import { JsonLd } from '@/components/seo/JsonLd';

const baseUrl = process.env.NEXT_PUBLIC_URL || 'https://velora.com.ar';

export const metadata: Metadata = {
  title: 'Sobre Nosotras',
  description:
    'Conoce la historia detrás de Velora: moda femenina premium nacida en Buenos Aires en 2024. Prendas atemporales, producción responsable y comercio justo.',
  openGraph: {
    title: 'Sobre Nosotras | Velora',
    description:
      'Moda femenina premium nacida en Buenos Aires. Producción responsable, diseño atemporal y comercio justo.',
    url: `${baseUrl}/nosotras`,
    type: 'website',
    images: [
      {
        url: `${baseUrl}/api/og?title=${encodeURIComponent('Sobre Nosotras')}&description=${encodeURIComponent('Moda femenina premium nacida en Buenos Aires. Producción responsable y comercio justo.')}`,
        width: 1200,
        height: 630,
        alt: 'Sobre Nosotras — Velora',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sobre Nosotras | Velora',
    description:
      'Moda femenina premium nacida en Buenos Aires. Producción responsable, diseño atemporal y comercio justo.',
    images: [
      `${baseUrl}/api/og?title=${encodeURIComponent('Sobre Nosotras')}&description=${encodeURIComponent('Moda femenina premium nacida en Buenos Aires. Producción responsable y comercio justo.')}`,
    ],
  },
  alternates: {
    canonical: `${baseUrl}/nosotras`,
  },
};

const VALUES = [
  {
    title: 'Calidad ante todo',
    description:
      'Cada prenda pasa por un riguroso control de calidad. Seleccionamos materiales nobles que resisten el paso del tiempo y las tendencias.',
    icon: '◇',
  },
  {
    title: 'Moda consciente',
    description:
      'Trabajamos con talleres locales bajo condiciones justas. Producimos en lotes reducidos para minimizar el desperdicio textil.',
    icon: '◈',
  },
  {
    title: 'Diseño atemporal',
    description:
      'No seguimos modas efímeras. Cada colección se piensa para durar temporadas, con piezas versátiles que se combinan entre sí.',
    icon: '✦',
  },
  {
    title: 'Experiencia sin fricciones',
    description:
      'Desde la navegación hasta la entrega, cada paso está pensado para que tu experiencia sea simple, rápida y agradable.',
    icon: '❖',
  },
];

export default function NosotrasPage() {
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
              name: 'Sobre Nosotras',
              item: `${baseUrl}/nosotras`,
            },
          ],
        }}
      />
      {/* Hero section */}
      <section className="section-padding bg-[--color-surface]">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[--color-accent] mb-4">
                Nuestra historia
              </p>
              <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-[--color-text-primary] leading-[1.1] mb-6">
                Moda que{' '}
                <span className="italic text-[--color-accent]">trasciende.</span>
              </h1>
              <p className="text-lg text-[--color-text-secondary] leading-relaxed mb-4">
                Velora nació en Buenos Aires en 2024 con una idea simple: crear
                prendas que las mujeres quieran usar una y otra vez. No perseguimos
                tendencias pasajeras — diseñamos piezas atemporales con materiales
                de primera calidad.
              </p>
              <p className="text-base text-[--color-text-secondary] leading-relaxed">
                Cada colección se desarrolla en colaboración con talleres locales,
                priorizando la producción responsable y el comercio justo. Creemos
                que la moda puede ser bella, accesible y ética al mismo tiempo.
              </p>
            </div>

            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&h=1000&fit=crop"
                alt="Taller de diseño Velora — moda femenina artesanal"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[--color-accent] mb-3">
              Lo que nos define
            </p>
            <h2 className="font-playfair text-4xl sm:text-5xl font-bold text-[--color-text-primary] mb-4">
              Nuestros valores
            </h2>
            <p className="text-base text-[--color-text-secondary] max-w-lg mx-auto">
              Cada decisión en Velora se guía por estos principios.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {VALUES.map((value) => (
              <div
                key={value.title}
                className="p-8 rounded-xl bg-[--color-surface] border border-[--color-border] hover:border-[--color-accent-light] transition-colors duration-300"
              >
                <span className="text-3xl mb-4 block" aria-hidden="true">
                  {value.icon}
                </span>
                <h3 className="font-playfair text-xl font-semibold text-[--color-text-primary] mb-3">
                  {value.title}
                </h3>
                <p className="text-sm text-[--color-text-secondary] leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision section */}
      <section className="section-padding bg-[#1A1A2E] text-white">
        <div className="container-max text-center max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[--color-accent] mb-4">
            Nuestra visión
          </p>
          <h2 className="font-playfair text-3xl sm:text-4xl font-bold mb-8 leading-snug">
            Que cada mujer pueda vestir con confianza, sin renunciar a la calidad
            ni al estilo.
          </h2>
          <p className="text-gray-400 leading-relaxed mb-10">
            Somos un equipo pequeño pero apasionado. Diseñadoras, costureras y
            emprendedoras que creen en el poder de una prenda bien hecha. Nuestro
            objetivo es construir un guardarropa consciente, accesible y
            duradero para la mujer de hoy.
          </p>
          <Link
            href="/#productos"
            className="inline-flex items-center gap-2 bg-[--color-accent] hover:bg-[--color-accent-hover] text-white px-8 py-4 rounded-lg text-sm font-semibold tracking-wide transition-all duration-300"
          >
            Explorar la colección
          </Link>
        </div>
      </section>
    </>
  );
}
