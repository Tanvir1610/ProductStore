'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, memo } from 'react';
import { ShoppingCart, Heart } from 'lucide-react';
import { useCartStore } from '@/store/cart';
import { StarRating, Badge } from '@/components/ui/index';
import { formatPrice, discountedPrice } from '@/lib/utils';
import { toast } from 'sonner';
import type { Product } from '@/types';

interface Props {
  product: Product;
  style?: React.CSSProperties;
}

const ProductCard = memo(({ product, style }: Props) => {
  const addItem = useCartStore(s => s.addItem);
  const [imgError, setImgError] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const hasDiscount = product.discountPercentage > 0.5;
  const finalPrice = hasDiscount
    ? discountedPrice(product.price, product.discountPercentage)
    : product.price;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAdding(true);
    addItem(product, 1);
    toast.success(`${product.title} added to cart`, {
      description: formatPrice(finalPrice),
      duration: 2000,
    });
    setTimeout(() => setIsAdding(false), 600);
  };

  return (
    <Link
      href={`/products/${product.id}`}
      className="group relative flex flex-col bg-ink-800 rounded-xl border border-ink-700 hover:border-volt/40 overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
      style={style}
    >
      {/* Image */}
      <div className="relative aspect-square bg-ink-700 overflow-hidden">
        {!imgError ? (
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-ink-600">
            <ShoppingCart size={32} />
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5">
          {hasDiscount && (
            <Badge variant="volt">
              -{Math.round(product.discountPercentage)}%
            </Badge>
          )}
          {product.stock < 10 && product.stock > 0 && (
            <Badge variant="danger">Only {product.stock} left</Badge>
          )}
          {product.stock === 0 && (
            <Badge variant="danger">Out of stock</Badge>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={e => { e.preventDefault(); toast.info('Wishlist coming soon'); }}
          className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-ink-900/70 flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-ink-900 transition-all duration-200"
          aria-label="Add to wishlist"
        >
          <Heart size={13} className="text-ink-300 hover:text-red-400 transition-colors" />
        </button>
      </div>

      {/* Info */}
      <div className="flex flex-col flex-1 p-3.5 gap-1.5">
        <p className="text-[10px] font-mono font-medium text-ink-400 uppercase tracking-wider">
          {product.brand} · {product.category}
        </p>
        <h3 className="text-sm font-semibold text-ink-100 leading-snug line-clamp-2 group-hover:text-volt transition-colors">
          {product.title}
        </h3>

        <StarRating rating={product.rating} />

        {/* Price row + cart */}
        <div className="flex items-center justify-between gap-2 mt-auto pt-2">
          <div className="flex items-baseline gap-1.5">
            <span className="font-display font-bold text-volt text-base">
              {formatPrice(finalPrice)}
            </span>
            {hasDiscount && (
              <span className="text-ink-500 text-xs line-through">
                {formatPrice(product.price)}
              </span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0 || isAdding}
            className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed ${
              isAdding
                ? 'bg-volt text-ink-900 scale-90'
                : 'bg-ink-700 hover:bg-volt text-ink-300 hover:text-ink-900'
            }`}
            aria-label="Add to cart"
          >
            <ShoppingCart size={14} />
          </button>
        </div>
      </div>
    </Link>
  );
});

ProductCard.displayName = 'ProductCard';
export default ProductCard;
