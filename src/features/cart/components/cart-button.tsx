'use client';

import { ShoppingBag } from 'lucide-react';
import { Button } from '@/shared/ui/button';

type CartButtonProps = {
  cart: { quantity: number }[];
  openCart: () => void;
};

export function CartButton({ cart, openCart }: CartButtonProps) {
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <Button
      variant="ghost"
      size="icon-lg"
      className="relative"
      onClick={openCart}
      aria-label={`Abrir carrinho, ${cartCount} ${cartCount === 1 ? 'item' : 'itens'}`}
    >
      <ShoppingBag aria-hidden className="size-5" />
      {cartCount > 0 && (
        <span
          aria-hidden
          className="absolute right-0.5 top-0.5 flex min-w-5 items-center justify-center rounded-full bg-sale px-1 text-[11px] font-bold leading-5 text-sale-foreground"
        >
          {cartCount}
        </span>
      )}
    </Button>
  );
}
