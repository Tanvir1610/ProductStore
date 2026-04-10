'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, Trash2, ArrowLeft, ShoppingCart, Tag } from 'lucide-react';
import { useCartStore } from '@/store/cart';
import { formatPrice, discountedPrice } from '@/lib/utils';
import { Button } from '@/components/ui/index';
import { toast } from 'sonner';

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, total, count } = useCartStore();

  const shipping = total > 99 ? 0 : 9.99;
  const tax = total * 0.08;
  const orderTotal = total + shipping + tax;

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="max-w-sm mx-auto flex flex-col items-center gap-6">
          <div className="w-20 h-20 rounded-2xl bg-ink-800 border border-ink-700 flex items-center justify-center">
            <ShoppingCart size={32} className="text-ink-600" />
          </div>
          <h1 className="font-display text-2xl font-black text-ink-100">Your cart is empty</h1>
          <p className="text-ink-400">Looks like you haven&apos;t added anything yet.</p>
          <Link
            href="/"
            className="px-8 py-3 bg-volt text-ink-900 font-display font-bold rounded-xl hover:bg-volt-dark transition-colors"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <div>
          <Link href="/" className="inline-flex items-center gap-1.5 text-ink-400 hover:text-volt text-sm mb-2 transition-colors">
            <ArrowLeft size={14} /> Back to Shopping
          </Link>
          <h1 className="font-display text-4xl font-black text-ink-50">
            Your Cart
            <span className="ml-3 text-ink-500 text-2xl font-normal">({count})</span>
          </h1>
        </div>
        <button
          onClick={() => { clearCart(); toast.info('Cart cleared'); }}
          className="text-sm text-ink-500 hover:text-red-400 transition-colors"
        >
          Clear all
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Items */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          {items.map(item => {
            const fp = item.product.discountPercentage > 0.5
              ? discountedPrice(item.product.price, item.product.discountPercentage)
              : item.product.price;

            return (
              <div
                key={item.id}
                className="flex gap-4 p-4 bg-ink-800 rounded-2xl border border-ink-700 hover:border-ink-600 transition-colors"
              >
                <Link href={`/products/${item.productId}`}>
                  <div className="w-24 h-24 rounded-xl bg-ink-700 border border-ink-600 overflow-hidden flex-shrink-0">
                    <Image
                      src={item.product.thumbnail}
                      alt={item.product.title}
                      width={96}
                      height={96}
                      className="object-cover w-full h-full hover:scale-105 transition-transform"
                    />
                  </div>
                </Link>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <Link href={`/products/${item.productId}`}>
                      <h3 className="font-semibold text-ink-100 hover:text-volt transition-colors line-clamp-2">
                        {item.product.title}
                      </h3>
                    </Link>
                    <p className="text-ink-500 text-xs mt-0.5 capitalize">
                      {item.product.brand} · {item.product.category}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    {/* Qty stepper */}
                    <div className="flex items-center bg-ink-700 border border-ink-600 rounded-lg overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center text-ink-400 hover:text-ink-100 hover:bg-ink-600 transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-10 text-center text-sm font-bold text-ink-100">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center text-ink-400 hover:text-ink-100 hover:bg-ink-600 transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-display font-bold text-volt">
                        {formatPrice(fp * item.quantity)}
                      </span>
                      <button
                        onClick={() => removeItem(item.productId)}
                        className="text-ink-600 hover:text-red-400 transition-colors"
                        aria-label="Remove"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Order summary */}
        <div className="lg:col-span-1">
          <div className="bg-ink-800 rounded-2xl border border-ink-700 p-6 sticky top-20">
            <h2 className="font-display font-bold text-lg text-ink-50 mb-6">Order Summary</h2>

            <div className="flex flex-col gap-3 pb-6 border-b border-ink-700 text-sm">
              <div className="flex justify-between text-ink-300">
                <span>Subtotal ({count} items)</span>
                <span className="font-medium text-ink-100">{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between text-ink-300">
                <span>Shipping</span>
                <span className={shipping === 0 ? 'text-emerald-400 font-medium' : 'text-ink-100 font-medium'}>
                  {shipping === 0 ? 'FREE' : formatPrice(shipping)}
                </span>
              </div>
              <div className="flex justify-between text-ink-300">
                <span>Tax (8%)</span>
                <span className="text-ink-100 font-medium">{formatPrice(tax)}</span>
              </div>
            </div>

            <div className="flex justify-between items-center py-4 mb-6">
              <span className="font-display font-bold text-ink-50">Total</span>
              <span className="font-display text-2xl font-black text-volt">{formatPrice(orderTotal)}</span>
            </div>

            {total < 99 && (
              <div className="flex items-center gap-2 p-3 bg-volt/10 rounded-xl border border-volt/20 mb-4 text-xs text-volt">
                <Tag size={12} />
                Add {formatPrice(99 - total)} more for free shipping
              </div>
            )}

            <Button
              variant="primary"
              size="lg"
              className="w-full"
              onClick={() => toast.info('Checkout integration coming soon!')}
            >
              Proceed to Checkout
            </Button>

            <p className="text-center text-ink-500 text-xs mt-4">
              Secure checkout · SSL encrypted
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
