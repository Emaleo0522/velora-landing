import { features } from '@/lib/data';
import { FeatureCard } from '@/components/ui';

export function Features() {
  return (
    <section
      id="nosotras"
      className="section-padding bg-white border-t border-[--color-border]"
      aria-labelledby="features-heading"
    >
      <div className="container-max">
        {/* Section header */}
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[--color-accent] mb-3">
            Por que elegirnos
          </p>
          <h2
            id="features-heading"
            className="font-playfair text-4xl sm:text-5xl font-bold text-[--color-text-primary]"
          >
            Tu compra, sin complicaciones
          </h2>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-[--color-border]">
          {features.map((feature) => (
            <FeatureCard key={feature.icon} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
