export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: 'Nuevo' | 'Sale' | 'Popular';
  category: 'ropa' | 'zapatos' | 'zapatillas';
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  text: string;
  location: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  href: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}
