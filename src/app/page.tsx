import { JsonLd } from '@/components/seo/JsonLd';
import { HomeContent } from './HomeContent';

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: '¿Hacen envíos a todo el país?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Sí, Velora realiza envíos a toda Argentina. Los envíos son gratuitos en compras superiores a $50.000 ARS y llegan en 24 a 48 horas hábiles.',
              },
            },
            {
              '@type': 'Question',
              name: '¿Puedo cambiar un producto si no me queda bien?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Sí, ofrecemos cambios sin costo hasta 30 días después de la compra. Sin preguntas ni complicaciones.',
              },
            },
            {
              '@type': 'Question',
              name: '¿De donde son las prendas?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Todas nuestras prendas se producen en talleres locales de Buenos Aires, bajo condiciones de trabajo justo y con materiales seleccionados.',
              },
            },
            {
              '@type': 'Question',
              name: '¿Tienen local físico?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Actualmente operamos exclusivamente online. Esto nos permite ofrecer mejores precios al reducir costos operativos.',
              },
            },
            {
              '@type': 'Question',
              name: '¿Qué métodos de pago aceptan?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Aceptamos tarjetas de crédito, débito, transferencia bancaria y Mercado Pago.',
              },
            },
          ],
        }}
      />
      <HomeContent />
    </>
  );
}
