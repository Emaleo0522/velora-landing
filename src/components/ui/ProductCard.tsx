'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ShoppingBag, Check } from 'lucide-react';
import { Product } from '@/types';
import { useCartStore } from '@/lib/store/cart';

interface ProductCardProps {
  product: Product;
}

const BADGE_STYLES: Record<NonNullable<Product['badge']>, string> = {
  Nuevo: 'bg-accent text-white',
  Sale: 'bg-accent text-white',
  Popular: 'bg-accent text-white',
};

function formatPrice(price: number): string {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(price);
}

export function ProductCard({ product }: ProductCardProps) {
  const { name, price, originalPrice, image, badge, category } = product;
  const [added, setAdded] = useState(false);
  const { addItem, openCart } = useCartStore();

  function handleAddToCart() {
    addItem(product);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      openCart();
    }, 600);
  }

  return (
    <article className="group relative bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
      {/* Image container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-surface">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Badge */}
        {badge && (
          <span
            className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold tracking-wide ${BADGE_STYLES[badge]}`}
          >
            {badge}
          </span>
        )}

        {/* Add to cart overlay — visible on hover */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button
            onClick={handleAddToCart}
            className={`w-full flex items-center justify-center gap-2 py-3 text-sm font-medium tracking-wide transition-colors duration-200 min-h-[44px] ${
              added
                ? 'bg-green-600 text-white'
                : 'bg-accent hover:bg-accent-hover text-white'
            }`}
            aria-label={`Agregar ${name} al carrito`}
          >
            {added ? (
              <>
                <Check size={16} aria-hidden="true" />
                Agregado
              </>
            ) : (
              <>
                <ShoppingBag size={16} aria-hidden="true" />
                Agregar al carrito
              </>
            )}
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-xs text-text-secondary uppercase tracking-widest mb-1 capitalize">
          {category}
        </p>
        <h3 className="text-sm font-medium text-text-primary leading-snug mb-2 line-clamp-2">
          {name}
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-base font-semibold text-text-primary">
            {formatPrice(price)}
          </span>
          {originalPrice && (
            <span className="text-sm text-text-secondary line-through">
              {formatPrice(originalPrice)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
