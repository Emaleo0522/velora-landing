import { testimonials } from '@/lib/data';
import { TestimonialCard } from '@/components/ui';

export function Testimonials() {
  return (
    <section
      className="section-padding bg-[--color-surface]"
      aria-labelledby="testimonials-heading"
    >
      <div className="container-max">
        {/* Section header */}
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[--color-accent] mb-3">
            Testimonios
          </p>
          <h2
            id="testimonials-heading"
            className="font-playfair text-4xl sm:text-5xl font-bold text-[--color-text-primary] mb-4"
          >
            Lo que dicen nuestras clientas
          </h2>
          <p className="text-base text-[--color-text-secondary] max-w-md mx-auto">
            Más de 10.000 clientas ya eligieron Velora. Estas son sus historias.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}
