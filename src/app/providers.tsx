'use client';

import { AuthProvider } from '@/features/auth';
import { CartProvider } from '@/features/cart';
import { CheckoutProvider } from '@/features/checkout';

/**
 * Composition root dos estados de cliente.
 * Ordem importa: Checkout depende de Cart e Auth é independente.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <CartProvider>
        <CheckoutProvider>{children}</CheckoutProvider>
      </CartProvider>
    </AuthProvider>
  );
}
