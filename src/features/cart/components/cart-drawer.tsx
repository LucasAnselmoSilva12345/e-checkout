'use client';

import { Lock, ShoppingBag, Truck, X } from 'lucide-react';
import Link from 'next/link';
import { formatCurrency } from '@/shared/lib/formatters';
import { Button } from '@/shared/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from '@/shared/ui/drawer';
import { calculateTotals } from '../model/totals';
import type { CartItem as CartItemModel } from '../model/types';
import { CartItem } from './cart-item';

type CartDrawerProps = {
  cart: CartItemModel[];
  isOpen: boolean;
  closeCart: () => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeFromCart: (id: string) => void;
};

export function CartDrawer({
  cart,
  isOpen,
  closeCart,
  updateQuantity,
  removeFromCart,
}: CartDrawerProps) {
  const { total, discount } = calculateTotals(cart);
  const count = cart.reduce((acc, item) => acc + item.quantity, 0);
  const isEmpty = cart.length === 0;

  return (
    <Drawer
      direction="right"
      open={isOpen}
      onOpenChange={(open) => (open ? undefined : closeCart())}
    >
      <DrawerContent className="ml-auto flex h-full w-full flex-col border-l bg-card sm:max-w-md">
        <DrawerHeader className="flex flex-row items-center justify-between border-b px-5 py-4">
          <div className="grid gap-0.5 text-left">
            <DrawerTitle className="text-lg font-semibold">
              Seu carrinho
            </DrawerTitle>
            <DrawerDescription>
              {isEmpty
                ? 'Nenhum item adicionado'
                : `${count} ${count === 1 ? 'item' : 'itens'}`}
            </DrawerDescription>
          </div>
          <DrawerClose asChild>
            <Button variant="ghost" size="icon" aria-label="Fechar carrinho">
              <X aria-hidden className="size-5" />
            </Button>
          </DrawerClose>
        </DrawerHeader>

        {isEmpty ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <span className="flex size-16 items-center justify-center rounded-full bg-surface">
              <ShoppingBag
                aria-hidden
                className="size-7 text-muted-foreground"
              />
            </span>
            <div className="grid gap-1">
              <p className="font-semibold">Seu carrinho está vazio</p>
              <p className="text-sm text-muted-foreground">
                Que tal dar uma olhada nas ofertas?
              </p>
            </div>
            <Button asChild variant="cta" size="lg" onClick={closeCart}>
              <Link href="/collections">Ver ofertas</Link>
            </Button>
          </div>
        ) : (
          <>
            <p className="mx-5 mt-4 flex items-center gap-2 rounded-lg bg-success-soft px-3 py-2 text-sm font-medium text-success">
              <Truck aria-hidden className="size-4 shrink-0" />
              Você ganhou frete grátis!
            </p>
            <ul className="flex-1 divide-y overflow-y-auto px-5">
              {cart.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  updateQuantity={updateQuantity}
                  removeFromCart={removeFromCart}
                  onNavigate={closeCart}
                />
              ))}
            </ul>

            <DrawerFooter className="gap-3 border-t bg-surface px-5 py-4">
              {discount > 0 && (
                <div className="flex justify-between text-sm text-success">
                  <span>Descontos</span>
                  <span className="font-medium tabular-nums">
                    -{formatCurrency(discount)}
                  </span>
                </div>
              )}
              <div className="flex items-baseline justify-between">
                <span className="font-medium">Total</span>
                <span className="text-xl font-bold tabular-nums">
                  {formatCurrency(total)}
                </span>
              </div>
              <Button asChild variant="cta" size="xl" onClick={closeCart}>
                <Link href="/checkout">
                  <Lock aria-hidden />
                  Finalizar compra
                </Link>
              </Button>
              <DrawerClose asChild>
                <Button variant="ghost" size="sm">
                  Continuar comprando
                </Button>
              </DrawerClose>
            </DrawerFooter>
          </>
        )}
      </DrawerContent>
    </Drawer>
  );
}
