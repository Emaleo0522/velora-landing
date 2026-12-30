import { Product, Testimonial, Category, Feature } from '@/types';

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Blazer Oversize Crema',
    price: 89900,
    image: 'https://images.unsplash.com/photo-1779406166699-662a041a12a9?w=400&h=500&fit=crop',
    badge: 'Nuevo',
    category: 'ropa',
  },
  {
    id: 'p2',
    name: 'Vestido Midi Satinado',
    price: 74900,
    originalPrice: 94900,
    image: 'https://images.unsplash.com/photo-1719847396996-2df71d699cc0?w=400&h=500&fit=crop',
    badge: 'Sale',
    category: 'ropa',
  },
  {
    id: 'p3',
    name: 'Pantalón Wide Leg Negro',
    price: 62900,
    image: 'https://images.unsplash.com/photo-1780566758212-d401fdeffbfe?w=400&h=500&fit=crop',
    badge: 'Popular',
    category: 'ropa',
  },
  {
    id: 'p4',
    name: 'Camisa Lino Blanca',
    price: 49900,
    image: 'https://images.unsplash.com/photo-1752825609278-f9696bc9d7bd?w=400&h=500&fit=crop',
    category: 'ropa',
  },
  {
    id: 'p5',
    name: 'Mule Tacón Kitten Beige',
    price: 79900,
    image: 'https://images.unsplash.com/photo-1718365837137-13cbd931068a?w=400&h=500&fit=crop',
    badge: 'Nuevo',
    category: 'zapatos',
  },
  {
    id: 'p6',
    name: 'Sandalia Tiras Nude',
    price: 59900,
    originalPrice: 72900,
    image: 'https://images.unsplash.com/photo-1677922336239-d6978d0d2af2?w=400&h=500&fit=crop',
    badge: 'Sale',
    category: 'zapatos',
  },
  {
    id: 'p7',
    name: 'Sneaker Platform Blanca',
    price: 84900,
    image: 'https://images.unsplash.com/photo-1589807751586-b5c674fd737c?w=400&h=500&fit=crop&crop=bottom',
    badge: 'Popular',
    category: 'zapatillas',
  },
  {
    id: 'p8',
    name: 'Zapatilla Low Top Crema',
    price: 69900,
    image: 'https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=400&h=500&fit=crop',
    badge: 'Nuevo',
    category: 'zapatillas',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Sofía Ramírez',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    rating: 5,
    text: 'La calidad de las prendas es increíble. Recibí mi pedido en 2 días y cada pieza superó mis expectativas. El blazer oversize es exactamente lo que buscaba.',
    location: 'Buenos Aires, AR',
  },
  {
    id: 't2',
    name: 'Valentina Torres',
    avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=100&h=100&fit=crop',
    rating: 5,
    text: 'Finalmente una marca que entiende el estilo minimalista y elegante. Compré tres prendas y todas son perfectas. Definitivamente volveré a comprar.',
    location: 'Montevideo, UY',
  },
  {
    id: 't3',
    name: 'Isabella Moreno',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    rating: 5,
    text: 'El vestido midi satinado es una obra de arte. Las telas son de primera y el corte favorece muchísimo. El servicio al cliente también es excelente.',
    location: 'Santiago, CL',
  },
];

export const categories: Category[] = [
  {
    id: 'c1',
    name: 'Ropa',
    description: 'Prendas esenciales y atemporales para cada ocasión',
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&h=400&fit=crop',
    href: '/coleccion/ropa',
  },
  {
    id: 'c2',
    name: 'Zapatos',
    description: 'Calzado de diseño con materiales de primera calidad',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&h=400&fit=crop',
    href: '/coleccion/zapatos',
  },
  {
    id: 'c3',
    name: 'Zapatillas',
    description: 'Estilo casual y urbano para el día a día',
    image: 'https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=600&h=400&fit=crop',
    href: '/coleccion/zapatillas',
  },
];

export const features: Feature[] = [
  {
    icon: '✦',
    title: 'Envío gratis',
    description: 'En todas las compras mayores a $50.000. Entrega en 24 a 48 horas hábiles.',
  },
  {
    icon: '◈',
    title: 'Cambios sin costo',
    description: 'Hasta 30 días después de la compra. Sin preguntas, sin complicaciones.',
  },
  {
    icon: '◇',
    title: 'Calidad garantizada',
    description: 'Materiales seleccionados y control de calidad en cada prenda antes de despachar.',
  },
];
