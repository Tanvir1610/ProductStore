'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { X, ShoppingCart, Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/store/cart';
import { formatPrice, discountedPrice } from '@/lib/utils';

export default function CartDrawer() {
  const { items, isOpen, toggleCart, removeItem, updateQuantity, total, count } =
    useCartStore();

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === 'Escape' && toggleCart();
    if (isOpen) document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, toggleCart]);

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm animate-[fade-up_0.2s_ease]"
          onClick={toggleCart}
          aria-hidden
        />
      )}

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-sm z-50 bg-ink-900 border-l border-ink-800 flex flex-col transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label="Shopping cart"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-ink-800">
          <div className="flex items-center gap-2">
            <ShoppingCart size={18} className="text-volt" />
            <h2 className="font-display font-bold text-ink-50">
              Cart
              {count > 0 && (
                <span className="ml-2 text-sm font-normal text-ink-400">
                  ({count} {count === 1 ? 'item' : 'items'})
                </span>
              )}
            </h2>
          </div>
          <button
            onClick={toggleCart}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-ink-400 hover:text-ink-100 hover:bg-ink-800 transition-colors"
            aria-label="Close cart"
          >
            <X size={16} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <div className="w-16 h-16 rounded-2xl bg-ink-800 flex items-center justify-center">
                <ShoppingCart size={24} className="text-ink-600" />
              </div>
              <div>
                <p className="text-ink-200 font-semibold mb-1">Your cart is empty</p>
                <p className="text-ink-500 text-sm">Add some products to get started</p>
              </div>
              <button
                onClick={toggleCart}
                className="px-5 py-2.5 bg-volt text-ink-900 font-display font-bold rounded-lg hover:bg-volt-dark transition-colors text-sm"
              >
                Browse Products
              </button>
            </div>
          ) : (
            <ul className="flex flex-col gap-4">
              {items.map(item => {
                const finalPrice = item.product.discountPercentage > 0.5
                  ? discountedPrice(item.product.price, item.product.discountPercentage)
                  : item.product.price;

                return (
                  <li key={item.id} className="flex gap-3 py-3 border-b border-ink-800 last:border-0">
                    {/* Thumbnail */}
                    <Link href={`/products/${item.productId}`} onClick={toggleCart}>
                      <div className="w-16 h-16 rounded-xl bg-ink-800 border border-ink-700 overflow-hidden flex-shrink-0">
                        <Image
                          src={item.product.thumbnail}
                          alt={item.product.title}
                          width={64}
                          height={64}
                          className="object-cover w-full h-full hover:scale-105 transition-transform"
                        />
                      </div>
                    </Link>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/products/${item.productId}`}
                        onClick={toggleCart}
                        className="text-sm font-medium text-ink-100 hover:text-volt transition-colors line-clamp-2 leading-snug"
                      >
                        {item.product.title}
                      </Link>
                      <p className="text-volt font-display font-bold text-sm mt-1">
                        {formatPrice(finalPrice)}
                      </p>

                      {/* Qty + Remove */}
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-1 bg-ink-800 rounded-lg border border-ink-700 overflow-hidden">
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                            className="w-7 h-7 flex items-center justify-center text-ink-400 hover:text-ink-100 hover:bg-ink-700 transition-colors"
                          >
                            <Minus size={11} />
                          </button>
                          <span className="w-7 text-center text-xs font-bold text-ink-100">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                            className="w-7 h-7 flex items-center justify-center text-ink-400 hover:text-ink-100 hover:bg-ink-700 transition-colors"
                          >
                            <Plus size={11} />
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.productId)}
                          className="text-ink-500 hover:text-red-400 transition-colors p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="px-5 py-4 border-t border-ink-800 bg-ink-900">
            <div className="flex items-center justify-between mb-4">
              <span className="text-ink-400 text-sm">Subtotal</span>
              <span className="font-display font-black text-xl text-volt">
                {formatPrice(total)}
              </span>
            </div>
            <Link
              href="/cart"
              onClick={toggleCart}
              className="flex items-center justify-center gap-2 w-full py-3.5 bg-volt text-ink-900 font-display font-bold rounded-xl hover:bg-volt-dark active:scale-98 transition-all text-sm"
            >
              Checkout
              <ArrowRight size={16} />
            </Link>
            <button
              onClick={toggleCart}
              className="w-full py-2.5 text-ink-400 hover:text-ink-200 text-sm mt-2 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
