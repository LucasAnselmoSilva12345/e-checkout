'use client';

import { ShoppingBag } from 'lucide-react';
import type { Product } from '@/features/catalog';
import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { useCart } from '../context/cart-provider';

type AddToCartButtonProps = {
  product: Product;
  size?: 'default' | 'lg' | 'xl';
  className?: string;
  label?: string;
};

/**
 * Ilha client mínima: a página de produto e os cards são Server Components e
 * só este botão é hidratado.
 */
export function AddToCartButton({
  product,
  size = 'default',
  className,
  label = 'Adicionar ao carrinho',
}: AddToCartButtonProps) {
  const { addToCart } = useCart();

  return (
    <Button
      type="button"
      variant="cta"
      size={size}
      className={cn('w-full', className)}
      onClick={() => addToCart(product)}
      aria-label={`${label}: ${product.title}`}
    >
      <ShoppingBag aria-hidden />
      {label}
    </Button>
  );
}
