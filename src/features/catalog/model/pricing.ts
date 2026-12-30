import type { Product } from './types';

export const MAX_INSTALLMENTS = 10;

/** Preço efetivamente cobrado (mesma regra de `calculateTotals` do carrinho). */
export function getFinalPrice(product: Product): number {
  return product.price * (1 - product.discount_percentage / 100);
}

/** Percentual de economia em relação ao preço "de". */
export function getSavingsPercent(product: Product): number {
  const finalPrice = getFinalPrice(product);
  if (!product.compare_at_price || product.compare_at_price <= finalPrice) {
    return 0;
  }
  return Math.round(
    ((product.compare_at_price - finalPrice) / product.compare_at_price) * 100,
  );
}

export function getInstallmentValue(
  amount: number,
  installments = MAX_INSTALLMENTS,
): number {
  return amount / installments;
}
