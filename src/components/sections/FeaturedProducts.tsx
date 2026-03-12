import Link from 'next/link';
import { products } from '@/lib/data';
import { ProductCard } from '@/components/ui';

// Show only the first 4 products
const FEATURED = products.slice(0, 4);

export function FeaturedProducts() {
  return (
    <section
      id="productos"
      className="section-padding bg-white"
      aria-labelledby="products-heading"
    >
      <div className="container-max">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[--color-accent] mb-3">
              Destacados
            </p>
            <h2
              id="products-heading"
              className="font-playfair text-4xl sm:text-5xl font-bold text-[--color-text-primary]"
            >
              Productos destacados
            </h2>
          </div>
          <Link
            href="#categorias"
            className="text-sm font-medium text-[--color-accent] hover:text-[--color-accent-hover] underline-offset-4 hover:underline transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[--color-accent] focus-visible:ring-offset-2 rounded"
          >
            Ver todos los productos
          </Link>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {FEATURED.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
