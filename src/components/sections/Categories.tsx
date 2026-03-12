import { categories } from '@/lib/data';
import { CategoryCard } from '@/components/ui';

export function Categories() {
  return (
    <section
      id="categorias"
      className="section-padding bg-[--color-surface]"
      aria-labelledby="categories-heading"
    >
      <div className="container-max">
        {/* Section header */}
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[--color-accent] mb-3">
            Explora
          </p>
          <h2
            id="categories-heading"
            className="font-playfair text-4xl sm:text-5xl font-bold text-[--color-text-primary] mb-4"
          >
            Nuestras categorias
          </h2>
          <p className="text-base text-[--color-text-secondary] max-w-lg mx-auto">
            Encuentra lo que buscas en nuestra seleccion curada de moda femenina.
          </p>
        </div>

        {/* Categories grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}
