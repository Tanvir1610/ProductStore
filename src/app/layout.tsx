import { Suspense } from 'react';
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from 'sonner';
import Navbar from '@/components/layout/Navbar';
import CartDrawer from '@/components/cart/CartDrawer';

export const metadata: Metadata = {
  title: { default: 'ProductStore', template: '%s | ProductStore' },
  description: 'A production-grade product catalog built with Next.js and Supabase.',
  keywords: ['ecommerce', 'products', 'store', 'nextjs'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-ink-900 text-ink-50 font-body">
        {/*
          Navbar contains SearchBar which uses useSearchParams.
          Wrapping in Suspense prevents the entire layout from
          de-opting to client-side rendering in Next 14.
        */}
        <Suspense fallback={<NavbarFallback />}>
          <Navbar />
        </Suspense>
        <main className="pt-16">{children}</main>
        <CartDrawer />
        <Toaster
          theme="dark"
          toastOptions={{
            style: {
              background: '#1E1E1E',
              border: '1px solid #2A2A2A',
              color: '#F0F0F0',
            },
          }}
        />
      </body>
    </html>
  );
}

// Minimal skeleton shown while Navbar hydrates
function NavbarFallback() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-ink-900/90 backdrop-blur-md border-b border-ink-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-4">
        <div className="skeleton h-7 w-32 rounded-md" />
        <div className="flex-1 max-w-2xl skeleton h-9 rounded-lg" />
        <div className="skeleton h-9 w-20 rounded-lg" />
      </div>
    </header>
  );
}
