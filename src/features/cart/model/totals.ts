import type { CartItem, CartTotals } from './types';

/** Regra de negócio pura: calcula subtotal, desconto e total do carrinho. */
export function calculateTotals(items: CartItem[]): CartTotals {
  const subtotal = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const discount = items.reduce(
    (acc, item) =>
      acc + item.price * item.quantity * (item.discount_percentage / 100),
    0,
  );
  return { subtotal, discount, total: subtotal - discount };
}
