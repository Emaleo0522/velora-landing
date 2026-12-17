import Image from 'next/image';
import Link from 'next/link';

export function Hero() {
  return (
    <section
      className="relative min-h-[90vh] flex items-center bg-white overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Layout: text left, image right on desktop; stacked on mobile */}
      <div className="container-max w-full py-16 lg:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0 items-center min-h-[90vh]">
          {/* Text column */}
          <div className="flex flex-col justify-center gap-8 lg:pr-12 order-2 lg:order-1 pb-8 lg:pb-0">
            {/* Eyebrow */}
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[--color-accent]">
              Nueva Colección 2026
            </p>

            {/* Headline */}
            <h1
              id="hero-heading"
              className="font-playfair text-5xl sm:text-6xl lg:text-7xl font-bold text-[--color-text-primary] leading-[1.1] text-balance"
            >
              La moda que{' '}
              <span className="italic text-[--color-accent]">te define.</span>
            </h1>

            {/* Tagline */}
            <p className="text-xl sm:text-2xl font-light text-[--color-text-secondary] italic tracking-wide">
              Viste quién eres.
            </p>

            {/* Body copy */}
            <p className="text-base text-[--color-text-secondary] leading-relaxed max-w-md">
              Prendas atemporales y de alta calidad pensadas para la mujer moderna.
              Desde ropa esencial hasta calzado de diseño, todo en un solo lugar.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="#productos"
                className="inline-flex items-center justify-center gap-2 bg-[--color-accent] hover:bg-[--color-accent-hover] text-white px-8 py-4 rounded-lg text-sm font-semibold tracking-wide transition-all duration-300 min-h-[52px] shadow-sm hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[--color-accent] focus-visible:ring-offset-2"
              >
                Explorar colección
              </Link>
              <Link
                href="#categorias"
                className="inline-flex items-center justify-center gap-2 border border-[--color-border] hover:border-[--color-accent] text-[--color-text-primary] hover:text-[--color-accent] px-8 py-4 rounded-lg text-sm font-semibold tracking-wide transition-all duration-300 min-h-[52px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[--color-accent] focus-visible:ring-offset-2"
              >
                Ver tendencias
              </Link>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-6 pt-2 border-t border-[--color-border]">
              <div className="text-center">
                <p className="text-2xl font-playfair font-bold text-[--color-text-primary]">500+</p>
                <p className="text-xs text-[--color-text-secondary] uppercase tracking-widest mt-0.5">Prendas</p>
              </div>
              <div className="w-px h-10 bg-[--color-border]" aria-hidden="true" />
              <div className="text-center">
                <p className="text-2xl font-playfair font-bold text-[--color-text-primary]">10k+</p>
                <p className="text-xs text-[--color-text-secondary] uppercase tracking-widest mt-0.5">Clientas</p>
              </div>
              <div className="w-px h-10 bg-[--color-border]" aria-hidden="true" />
              <div className="text-center">
                <p className="text-2xl font-playfair font-bold text-[--color-text-primary]">4.9</p>
                <p className="text-xs text-[--color-text-secondary] uppercase tracking-widest mt-0.5">Rating</p>
              </div>
            </div>
          </div>

          {/* Image column */}
          <div className="relative order-1 lg:order-2 h-64 sm:h-80 md:h-96 lg:h-screen lg:max-h-[90vh]">
            {/* Main hero image — visible on all breakpoints */}
            <div className="relative w-full h-full rounded-2xl lg:rounded-none overflow-hidden">
              <Image
                src="/images/hero.png"
                alt="Modelo vistiendo la nueva colección Velora — ropa femenina premium"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top"
              />
              {/* Subtle gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/10 lg:bg-gradient-to-r lg:from-white/5 lg:to-transparent" />
            </div>

            {/* Floating accent badge — visible on all sizes */}
            <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-2.5 sm:px-5 sm:py-3 shadow-lg">
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-[--color-accent]">Envío gratis</p>
              <p className="text-xs sm:text-sm font-medium text-[--color-text-primary]">En compras +$50.000</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
