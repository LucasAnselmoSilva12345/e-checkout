'use client';

import { Lock } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { UserMenu, useAuth } from '@/features/auth';
import { CartButton, CartDrawer, useCart } from '@/features/cart';
import { siteConfig } from '@/shared/config/site';
import { Logo } from './logo';

export function Header() {
  const pathname = usePathname();
  const { user, logoutUser } = useAuth();
  const { cart, removeFromCart, updateQuantity, isOpen, openCart, closeCart } =
    useCart();

  // Checkout "enclausurado": sem navegação para reduzir distrações e abandono.
  if (pathname === '/checkout') {
    return (
      <header className="border-b bg-card">
        <div className="container-page flex h-16 items-center justify-between">
          <Logo />
          <p className="flex items-center gap-2 text-sm font-medium text-success">
            <Lock aria-hidden className="size-4" />
            Compra 100% segura
          </p>
        </div>
      </header>
    );
  }

  return (
    <>
      <div className="bg-primary text-primary-foreground">
        <p className="container-page py-2 text-center text-xs font-medium sm:text-sm">
          Frete grátis para todo o Brasil · Até {siteConfig.maxInstallments}x
          sem juros
        </p>
      </div>
      <header className="sticky top-0 z-40 border-b bg-card/90 backdrop-blur supports-[backdrop-filter]:bg-card/75">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Logo />
            <nav aria-label="Principal" className="hidden md:block">
              <ul className="flex items-center gap-6 text-sm font-medium">
                <li>
                  <Link
                    href="/collections"
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Sofás em promoção
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          <div className="flex items-center gap-1">
            <UserMenu user={user} logoutUser={logoutUser} />
            <CartButton cart={cart} openCart={openCart} />
          </div>
        </div>

        <CartDrawer
          cart={cart}
          isOpen={isOpen}
          closeCart={closeCart}
          updateQuantity={updateQuantity}
          removeFromCart={removeFromCart}
        />
      </header>
    </>
  );
}
