import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartStore, Product } from '@/types';

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product: Product, quantity = 1) => {
        set(state => {
          const existing = state.items.find(i => i.productId === product.id);
          if (existing) {
            return {
              items: state.items.map(i =>
                i.productId === product.id
                  ? { ...i, quantity: i.quantity + quantity }
                  : i,
              ),
            };
          }
          return {
            items: [
              ...state.items,
              {
                id: crypto.randomUUID(),
                productId: product.id,
                quantity,
                product,
              },
            ],
            isOpen: true,
          };
        });
      },

      removeItem: (productId: number) =>
        set(state => ({
          items: state.items.filter(i => i.productId !== productId),
        })),

      updateQuantity: (productId: number, quantity: number) =>
        set(state => ({
          items:
            quantity <= 0
              ? state.items.filter(i => i.productId !== productId)
              : state.items.map(i =>
                  i.productId === productId ? { ...i, quantity } : i,
                ),
        })),

      clearCart: () => set({ items: [] }),
      toggleCart: () => set(state => ({ isOpen: !state.isOpen })),

      get total() {
        return get().items.reduce(
          (sum, i) => sum + i.product.price * i.quantity,
          0,
        );
      },
      get count() {
        return get().items.reduce((sum, i) => sum + i.quantity, 0);
      },
    }),
    { name: 'productstore-cart' },
  ),
);
