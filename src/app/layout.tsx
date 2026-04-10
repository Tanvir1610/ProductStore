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
        <Navbar />
        <main className="pt-16">{children}</main>
        <CartDrawer />
        <Toaster
          theme="dark"
          toastOptions={{
            style: { background: '#1E1E1E', border: '1px solid #2A2A2A', color: '#F0F0F0' },
          }}
        />
      </body>
    </html>
  );
}
