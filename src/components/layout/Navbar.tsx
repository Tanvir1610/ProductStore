'use client';

import Link from 'next/link';
import { useCartStore } from '@/store/cart';
import SearchBar from '@/components/ui/SearchBar';
import { ShoppingCart, Package } from 'lucide-react';

export default function Navbar() {
  const { count, toggleCart } = useCartStore();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-ink-900/90 backdrop-blur-md border-b border-ink-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-4">

        {/* Logo */}
        <Link href="/" className="flex-shrink-0 flex items-center gap-2 group">
          <div className="w-7 h-7 bg-volt rounded-md flex items-center justify-center group-hover:scale-105 transition-transform">
            <Package size={15} className="text-ink-900" strokeWidth={2.5} />
          </div>
          <span className="font-display text-lg font-bold tracking-tight hidden sm:block">
            Product<span className="text-volt">Store</span>
          </span>
        </Link>

        {/* Search — grows to fill space */}
        <div className="flex-1 max-w-2xl">
          <SearchBar />
        </div>

        {/* Cart button */}
        <button
          onClick={toggleCart}
          className="relative flex-shrink-0 flex items-center gap-2 px-3 py-2 rounded-lg bg-ink-800 hover:bg-ink-700 border border-ink-700 hover:border-volt/60 transition-all duration-200 group"
          aria-label={`Cart (${count} items)`}
        >
          <ShoppingCart
            size={18}
            className="text-ink-300 group-hover:text-volt transition-colors"
          />
          <span className="hidden sm:block text-sm text-ink-300 group-hover:text-ink-100 transition-colors">
            Cart
          </span>
          {count > 0 && (
            <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 bg-volt text-ink-900 text-[10px] font-bold rounded-full flex items-center justify-center animate-scale-in leading-none">
              {count > 99 ? '99+' : count}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
