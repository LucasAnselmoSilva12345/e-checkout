import type { Product } from '@/features/catalog';

export type CartItem = Product & {
  quantity: number;
};

export type CartTotals = {
  subtotal: number;
  discount: number;
  total: number;
};
