'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, Minus, Plus, ArrowLeft, Check } from 'lucide-react';
import { useCartStore } from '@/store/cart';
import { StarRating, Badge, Button } from '@/components/ui/index';
import { formatPrice, discountedPrice } from '@/lib/utils';
import { toast } from 'sonner';
import type { Product } from '@/types';

export default function ProductDetail({ product }: { product: Product }) {
  const addItem = useCartStore(s => s.addItem);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [added, setAdded] = useState(false);

  const hasDiscount = product.discountPercentage > 0.5;
  const finalPrice = hasDiscount
    ? discountedPrice(product.price, product.discountPercentage)
    : product.price;

  const handleAdd = () => {
    addItem(product, qty);
    setAdded(true);
    toast.success(`${qty}× ${product.title}`, {
      description: `${formatPrice(finalPrice * qty)} added to cart`,
    });
    setTimeout(() => setAdded(false), 2000);
  };

  const images = product.images?.length ? product.images : [product.thumbnail];

  return (
    <div>
      {/* Breadcrumb */}
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-ink-400 hover:text-volt text-sm mb-8 transition-colors"
      >
        <ArrowLeft size={14} />
        Back to Products
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
        {/* Images */}
        <div className="flex flex-col gap-3">
          {/* Main image */}
          <div className="relative aspect-square bg-ink-800 rounded-2xl border border-ink-700 overflow-hidden">
            <Image
              src={images[activeImg] ?? product.thumbnail}
              alt={product.title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain p-4"
              priority
            />
            {hasDiscount && (
              <div className="absolute top-4 left-4">
                <Badge variant="volt" className="text-sm px-3 py-1">
                  -{Math.round(product.discountPercentage)}% OFF
                </Badge>
              </div>
            )}
          </div>

          {/* Thumbnail strip */}
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`flex-shrink-0 w-16 h-16 rounded-xl border-2 overflow-hidden transition-all duration-150 ${
                    i === activeImg ? 'border-volt' : 'border-ink-700 opacity-60 hover:opacity-100'
                  }`}
                >
                  <Image src={img} alt="" width={64} height={64} className="object-cover w-full h-full" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info panel */}
        <div className="flex flex-col gap-6">
          {/* Meta */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-xs text-volt uppercase tracking-widest">
                {product.brand}
              </span>
              <span className="text-ink-700">·</span>
              <span className="font-mono text-xs text-ink-400 uppercase tracking-widest capitalize">
                {product.category}
              </span>
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-black leading-tight tracking-tight text-ink-50 mb-4">
              {product.title}
            </h1>
            <StarRating rating={product.rating} />
          </div>

          {/* Price */}
          <div className="flex items-end gap-3 pb-6 border-b border-ink-800">
            <span className="font-display text-4xl font-black text-volt">
              {formatPrice(finalPrice)}
            </span>
            {hasDiscount && (
              <>
                <span className="text-xl text-ink-500 line-through mb-0.5">
                  {formatPrice(product.price)}
                </span>
                <span className="text-emerald-400 text-sm font-semibold mb-1">
                  You save {formatPrice(product.price - finalPrice)}
                </span>
              </>
            )}
          </div>

          {/* Description */}
          <div>
            <h2 className="text-ink-400 text-xs font-mono uppercase tracking-widest mb-2">
              About this product
            </h2>
            <p className="text-ink-200 leading-relaxed">{product.description}</p>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Rating', value: `${product.rating.toFixed(1)} / 5` },
              { label: 'In Stock', value: product.stock > 0 ? `${product.stock} units` : 'Sold out' },
              { label: 'Discount', value: hasDiscount ? `-${Math.round(product.discountPercentage)}%` : 'None' },
            ].map(({ label, value }) => (
              <div key={label} className="bg-ink-800 rounded-xl p-3 border border-ink-700">
                <p className="text-ink-500 text-xs font-mono uppercase tracking-wider mb-1">{label}</p>
                <p className="text-ink-100 text-sm font-semibold">{value}</p>
              </div>
            ))}
          </div>

          {/* Quantity + Add to Cart */}
          <div className="flex items-center gap-3">
            {/* Qty stepper */}
            <div className="flex items-center gap-0 bg-ink-800 border border-ink-700 rounded-lg overflow-hidden">
              <button
                onClick={() => setQty(q => Math.max(1, q - 1))}
                className="w-10 h-11 flex items-center justify-center text-ink-300 hover:text-ink-100 hover:bg-ink-700 transition-colors"
              >
                <Minus size={14} />
              </button>
              <span className="w-10 text-center text-sm font-display font-bold text-ink-100">
                {qty}
              </span>
              <button
                onClick={() => setQty(q => Math.min(product.stock, q + 1))}
                className="w-10 h-11 flex items-center justify-center text-ink-300 hover:text-ink-100 hover:bg-ink-700 transition-colors"
                disabled={qty >= product.stock}
              >
                <Plus size={14} />
              </button>
            </div>

            {/* Add to cart */}
            <Button
              variant="primary"
              size="lg"
              onClick={handleAdd}
              disabled={product.stock === 0}
              className="flex-1"
            >
              {added ? (
                <><Check size={16} /> Added!</>
              ) : product.stock === 0 ? (
                'Out of Stock'
              ) : (
                <><ShoppingCart size={16} /> Add to Cart — {formatPrice(finalPrice * qty)}</>
              )}
            </Button>
          </div>

          {/* Trust signals */}
          <div className="flex flex-wrap gap-4 pt-2 border-t border-ink-800">
            {['Free shipping over $99', '30-day returns', 'Secure checkout'].map(item => (
              <div key={item} className="flex items-center gap-1.5 text-xs text-ink-400">
                <Check size={11} className="text-volt" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
