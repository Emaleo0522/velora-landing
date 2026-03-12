'use client';

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { products, categories } from '@/lib/data';
import { ProductCard } from '@/components/ui';

const VALID_CATEGORIES = ['ropa', 'zapatos', 'zapatillas'] as const;
type ValidCategory = (typeof VALID_CATEGORIES)[number];

const CATEGORY_META: Record<ValidCategory, { title: string; description: string }> = {
  ropa: {
    title: 'Ropa',
    description:
      'Prendas esenciales y atemporales para cada ocasion. Blazers, vestidos, pantalones y camisas de alta calidad.',
  },
  zapatos: {
    title: 'Zapatos',
    description:
      'Calzado de diseño con materiales de primera calidad. Mules, sandalias y mas para completar tu look.',
  },
  zapatillas: {
    title: 'Zapatillas',
    description:
      'Estilo casual y urbano para el dia a dia. Sneakers y zapatillas que combinan comodidad con diseño.',
  },
};

export function ColeccionContent({ categoria }: { categoria: string }) {
  // Validate category
  if (!VALID_CATEGORIES.includes(categoria as ValidCategory)) {
    return (
      <section className="section-padding bg-white">
        <div className="container-max text-center">
          <h1 className="font-playfair text-4xl font-bold text-[--color-text-primary] mb-4">
            Categoria no encontrada
          </h1>
          <p className="text-[--color-text-secondary] mb-8">
            La categoria que buscas no existe. Explora nuestras colecciones disponibles.
          </p>
          <Link
            href="/#categorias"
            className="inline-flex items-center gap-2 bg-[--color-accent] hover:bg-[--color-accent-hover] text-white px-6 py-3 rounded-lg text-sm font-semibold transition-colors duration-200"
          >
            Ver categorias
          </Link>
        </div>
      </section>
    );
  }

  const meta = CATEGORY_META[categoria as ValidCategory];
  const filteredProducts = products.filter((p) => p.category === categoria);
  const otherCategories = categories.filter(
    (c) => c.href !== `/coleccion/${categoria}`
  );

  return (
    <>
      {/* Breadcrumb + Header */}
      <section className="pt-8 pb-12 sm:pt-12 sm:pb-16 bg-[--color-surface]">
        <div className="container-max">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-xs text-[--color-text-secondary] mb-8" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[--color-text-primary] transition-colors duration-200">
              Inicio
            </Link>
            <ChevronRight size={12} aria-hidden="true" />
            <Link href="/#categorias" className="hover:text-[--color-text-primary] transition-colors duration-200">
              Categorias
            </Link>
            <ChevronRight size={12} aria-hidden="true" />
            <span className="text-[--color-text-primary] font-medium">{meta.title}</span>
          </nav>

          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="font-playfair text-4xl sm:text-5xl font-bold text-[--color-text-primary] mb-3">
                {meta.title}
              </h1>
              <p className="text-base text-[--color-text-secondary] max-w-lg">
                {meta.description}
              </p>
            </div>
            <p className="text-sm text-[--color-text-secondary] whitespace-nowrap">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'producto' : 'productos'}
            </p>
          </div>
        </div>
      </section>

      {/* Products grid */}
      <section className="section-padding bg-white">
        <div className="container-max">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-[--color-text-secondary]">
                No hay productos disponibles en esta categoria por el momento.
              </p>
            </div>
          )}

          {/* Other categories */}
          {otherCategories.length > 0 && (
            <div className="mt-16 pt-12 border-t border-[--color-border]">
              <h2 className="font-playfair text-2xl font-bold text-[--color-text-primary] mb-6">
                Otras categorias
              </h2>
              <div className="flex flex-wrap gap-3">
                {otherCategories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={cat.href}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[--color-border] text-sm font-medium text-[--color-text-secondary] hover:text-[--color-accent] hover:border-[--color-accent] transition-colors duration-200"
                  >
                    {cat.name}
                    <ChevronRight size={14} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
