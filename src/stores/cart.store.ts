import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type CartItem = {
  productId: string;
  name: string;
  subtitle?: string;
  size: string;
  unitPrice: number;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  tableLabel: string | null;
  addItem: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  increment: (productId: string, size: string) => void;
  decrement: (productId: string, size: string) => void;
  removeItem: (productId: string, size: string) => void;
  clear: () => void;
  setTable: (label: string) => void;
  clearTable: () => void;
};

const lineKey = (productId: string, size: string) => `${productId}|${size}`;

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      tableLabel: null,

      addItem: (item, quantity = 1) =>
        set((state) => {
          const key = lineKey(item.productId, item.size);
          const existing = state.items.find(
            (i) => lineKey(i.productId, i.size) === key,
          );
          if (existing) {
            return {
              items: state.items.map((i) =>
                lineKey(i.productId, i.size) === key
                  ? { ...i, quantity: i.quantity + quantity }
                  : i,
              ),
            };
          }
          return { items: [...state.items, { ...item, quantity }] };
        }),

      increment: (productId, size) =>
        set((state) => ({
          items: state.items.map((i) =>
            lineKey(i.productId, i.size) === lineKey(productId, size)
              ? { ...i, quantity: i.quantity + 1 }
              : i,
          ),
        })),

      decrement: (productId, size) =>
        set((state) => ({
          items: state.items
            .map((i) =>
              lineKey(i.productId, i.size) === lineKey(productId, size)
                ? { ...i, quantity: i.quantity - 1 }
                : i,
            )
            .filter((i) => i.quantity > 0),
        })),

      removeItem: (productId, size) =>
        set((state) => ({
          items: state.items.filter(
            (i) => lineKey(i.productId, i.size) !== lineKey(productId, size),
          ),
        })),

      clear: () => set({ items: [] }),

      setTable: (label) => set({ tableLabel: label }),
      clearTable: () => set({ tableLabel: null }),
    }),
    {
      name: '@grao/cart',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);

export const selectCartCount = (state: CartState) =>
  state.items.reduce((sum, i) => sum + i.quantity, 0);

export const selectCartSubtotal = (state: CartState) =>
  state.items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
