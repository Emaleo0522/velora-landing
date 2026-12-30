'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/lib/store/cart';

function formatPrice(price: number): string {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(price);
}

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, clearCart, totalItems, totalPrice } =
    useCartStore();
  const drawerRef = useRef<HTMLDivElement>(null);

  // Close on Escape key
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && isOpen) closeCart();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeCart]);

  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Focus trap — focus the drawer when it opens
  useEffect(() => {
    if (isOpen && drawerRef.current) {
      drawerRef.current.focus();
    }
  }, [isOpen]);

  const count = totalItems();
  const total = totalPrice();

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Carrito de compras"
        tabIndex={-1}
        className={`fixed top-0 right-0 z-[70] h-full w-full max-w-md bg-white shadow-2xl transform duration-300 ease-out flex flex-col ${
          isOpen
            ? 'visible translate-x-0 transition-transform'
            : 'invisible translate-x-full transition-[transform,visibility]'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[--color-border]">
          <div className="flex items-center gap-3">
            <ShoppingBag size={20} className="text-[--color-accent]" />
            <h2 className="font-playfair text-xl font-bold text-[--color-text-primary]">
              Tu carrito
            </h2>
            {count > 0 && (
              <span className="bg-[--color-accent-light] text-[--color-accent] text-xs font-semibold px-2 py-0.5 rounded-full">
                {count} {count === 1 ? 'item' : 'items'}
              </span>
            )}
          </div>
          <button
            onClick={closeCart}
            className="w-10 h-10 flex items-center justify-center rounded-lg text-[--color-text-secondary] hover:text-[--color-text-primary] hover:bg-[--color-surface] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[--color-accent]"
            aria-label="Cerrar carrito"
          >
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4">
              <div className="w-16 h-16 rounded-full bg-[--color-surface] flex items-center justify-center">
                <ShoppingBag size={28} className="text-[--color-text-secondary]" />
              </div>
              <div>
                <p className="font-medium text-[--color-text-primary] mb-1">
                  Tu carrito está vacío
                </p>
                <p className="text-sm text-[--color-text-secondary]">
                  Explorá nuestra colección y agregá tus favoritos.
                </p>
              </div>
              <button
                onClick={closeCart}
                className="mt-2 inline-flex items-center gap-2 bg-[--color-accent] hover:bg-[--color-accent-hover] text-white px-6 py-2.5 rounded-lg text-sm font-medium transition-colors duration-200"
              >
                Seguir comprando
              </button>
            </div>
          ) : (
            <ul className="space-y-4" role="list">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex gap-4 p-3 rounded-xl bg-[--color-surface] border border-[--color-border]"
                >
                  {/* Product image */}
                  <div className="relative w-20 h-24 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>

                  {/* Product info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-[--color-text-secondary] uppercase tracking-widest mb-0.5 capitalize">
                      {product.category}
                    </p>
                    <h3 className="text-sm font-medium text-[--color-text-primary] leading-snug truncate">
                      {product.name}
                    </h3>
                    <p className="text-sm font-semibold text-[--color-text-primary] mt-1">
                      {formatPrice(product.price)}
                    </p>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        className="w-7 h-7 flex items-center justify-center rounded-md border border-[--color-border] text-[--color-text-secondary] hover:text-[--color-text-primary] hover:border-[--color-accent] transition-colors duration-200"
                        aria-label={`Reducir cantidad de ${product.name}`}
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-sm font-medium text-[--color-text-primary] w-6 text-center">
                        {quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        className="w-7 h-7 flex items-center justify-center rounded-md border border-[--color-border] text-[--color-text-secondary] hover:text-[--color-text-primary] hover:border-[--color-accent] transition-colors duration-200"
                        aria-label={`Aumentar cantidad de ${product.name}`}
                      >
                        <Plus size={14} />
                      </button>
                      <button
                        onClick={() => removeItem(product.id)}
                        className="ml-auto w-7 h-7 flex items-center justify-center rounded-md text-[--color-text-secondary] hover:text-red-500 hover:bg-red-50 transition-colors duration-200"
                        aria-label={`Eliminar ${product.name} del carrito`}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer — only if items exist */}
        {items.length > 0 && (
          <div className="border-t border-[--color-border] px-6 py-4 space-y-4">
            {/* Subtotal */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-[--color-text-secondary]">Subtotal</span>
              <span className="text-lg font-bold text-[--color-text-primary]">
                {formatPrice(total)}
              </span>
            </div>

            {/* Free shipping indicator */}
            {total >= 50000 ? (
              <p className="text-xs text-green-600 font-medium text-center bg-green-50 rounded-lg py-2">
                Envío gratis incluido
              </p>
            ) : (
              <p className="text-xs text-[--color-text-secondary] text-center">
                Faltan {formatPrice(50000 - total)} para envío gratis
              </p>
            )}

            {/* Actions */}
            <button className="w-full bg-[--color-accent] hover:bg-[--color-accent-hover] text-white py-3.5 rounded-lg text-sm font-semibold tracking-wide transition-colors duration-200 min-h-[48px]">
              Finalizar compra
            </button>
            <button
              onClick={clearCart}
              className="w-full text-sm text-[--color-text-secondary] hover:text-red-500 transition-colors duration-200 py-2"
            >
              Vaciar carrito
            </button>
          </div>
        )}
      </div>
    </>
  );
}
