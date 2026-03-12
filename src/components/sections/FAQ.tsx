'use client';

import { useState } from 'react';

const FAQ_ITEMS = [
  {
    question: '¿Hacen envios a todo el pais?',
    answer:
      'Si, Velora realiza envios a toda Argentina. Los envios son gratuitos en compras superiores a $50.000 ARS y llegan en 24 a 48 horas habiles.',
  },
  {
    question: '¿Puedo cambiar un producto si no me queda bien?',
    answer:
      'Si, ofrecemos cambios sin costo hasta 30 dias despues de la compra. Sin preguntas ni complicaciones.',
  },
  {
    question: '¿De donde son las prendas?',
    answer:
      'Todas nuestras prendas se producen en talleres locales de Buenos Aires, bajo condiciones de trabajo justo y con materiales seleccionados.',
  },
  {
    question: '¿Tienen local fisico?',
    answer:
      'Actualmente operamos exclusivamente online. Esto nos permite ofrecer mejores precios al reducir costos operativos.',
  },
  {
    question: '¿Que metodos de pago aceptan?',
    answer:
      'Aceptamos tarjetas de credito, debito, transferencia bancaria y Mercado Pago.',
  },
];

function FAQItem({
  item,
  isOpen,
  onToggle,
}: {
  item: { question: string; answer: string };
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-[--color-border] last:border-b-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[--color-accent] focus-visible:ring-offset-2 rounded-sm"
        aria-expanded={isOpen}
      >
        <span className="text-base font-medium text-[--color-text-primary] pr-8 group-hover:text-[--color-accent] transition-colors duration-200">
          {item.question}
        </span>
        <span
          className={`flex-shrink-0 w-6 h-6 flex items-center justify-center text-[--color-accent] transition-transform duration-300 ${
            isOpen ? 'rotate-45' : ''
          }`}
          aria-hidden="true"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <line x1="7" y1="0" x2="7" y2="14" />
            <line x1="0" y1="7" x2="14" y2="7" />
          </svg>
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-48 pb-5' : 'max-h-0'
        }`}
      >
        <p className="text-sm text-[--color-text-secondary] leading-relaxed pr-12">
          {item.answer}
        </p>
      </div>
    </div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      className="section-padding bg-white"
      aria-labelledby="faq-heading"
    >
      <div className="container-max max-w-3xl">
        {/* Section header */}
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[--color-accent] mb-3">
            Preguntas frecuentes
          </p>
          <h2
            id="faq-heading"
            className="font-playfair text-4xl sm:text-5xl font-bold text-[--color-text-primary] mb-4"
          >
            Todo lo que necesitas saber
          </h2>
          <p className="text-base text-[--color-text-secondary] max-w-md mx-auto">
            Encontra respuestas a las consultas mas comunes sobre Velora.
          </p>
        </div>

        {/* FAQ items */}
        <div className="border-t border-[--color-border]">
          {FAQ_ITEMS.map((item, index) => (
            <FAQItem
              key={index}
              item={item}
              isOpen={openIndex === index}
              onToggle={() =>
                setOpenIndex(openIndex === index ? null : index)
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
