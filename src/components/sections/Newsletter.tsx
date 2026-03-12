import { NewsletterForm } from './NewsletterForm';

export function Newsletter() {
  return (
    <section
      className="section-padding bg-gradient-to-br from-[#9B8FFF] via-[#B4AAFF] to-[#C4BEFF]"
      aria-labelledby="newsletter-heading"
    >
      <div className="container-max text-center">
        {/* Eyebrow */}
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/80 mb-4">
          Newsletter
        </p>

        {/* Heading */}
        <h2
          id="newsletter-heading"
          className="font-playfair text-4xl sm:text-5xl font-bold text-white mb-4 text-balance"
        >
          Sé la primera en enterarte
        </h2>

        {/* Body */}
        <p className="text-base text-white/80 max-w-lg mx-auto mb-10">
          Suscribite y recibí novedades, lanzamientos exclusivos y descuentos especiales directamente en tu correo.
        </p>

        {/* Form (client component) */}
        <NewsletterForm />

        {/* Privacy note */}
        <p className="mt-5 text-xs text-white/60">
          Sin spam. Podes cancelar tu suscripcion cuando quieras.
        </p>
      </div>
    </section>
  );
}
