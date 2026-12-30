'use client';

import { ChevronDown, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import { useCart } from '@/features/cart';
import { CheckoutForm, OrderSummary } from '@/features/checkout';
import { formatCurrency } from '@/shared/lib/formatters';
import { Button } from '@/shared/ui/button';
import { Benefits } from '@/widgets/trust/benefits';

export default function CheckoutPage() {
  const { cart, totals, isReady } = useCart();
  const count = cart.reduce((acc, item) => acc + item.quantity, 0);

  if (!isReady) {
    return (
      <div className="container-page py-10" aria-busy="true">
        <div className="grid gap-5 lg:grid-cols-[1fr_400px]">
          <div className="h-96 animate-pulse rounded-xl bg-muted" />
          <div className="hidden h-72 animate-pulse rounded-xl bg-muted lg:block" />
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container-page flex flex-col items-center gap-4 py-20 text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-surface">
          <ShoppingBag aria-hidden className="size-7 text-muted-foreground" />
        </span>
        <h1 className="text-2xl font-bold">Seu carrinho está vazio</h1>
        <p className="text-muted-foreground">
          Adicione produtos para finalizar a compra.
        </p>
        <Button asChild variant="cta" size="lg">
          <Link href="/collections">Ver ofertas</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container-page py-6 lg:py-10">
      <h1 className="sr-only">Finalizar compra</h1>

      {/* Mobile: resumo recolhível no topo, total sempre visível. */}
      <details className="group mb-5 rounded-xl border bg-card lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-2 p-4 [&::-webkit-details-marker]:hidden">
          <span className="flex items-center gap-2 text-sm font-medium text-primary">
            Resumo do pedido ({count} {count === 1 ? 'item' : 'itens'})
            <ChevronDown
              aria-hidden
              className="size-4 transition-transform group-open:rotate-180"
            />
          </span>
          <span className="text-lg font-bold tabular-nums">
            {formatCurrency(totals.total)}
          </span>
        </summary>
        <div className="border-t p-4">
          <OrderSummary items={cart} totals={totals} />
        </div>
      </details>

      <div className="grid items-start gap-8 lg:grid-cols-[1fr_400px]">
        <CheckoutForm total={totals.total} />

        <aside
          aria-label="Resumo do pedido"
          className="sticky top-6 hidden gap-5 lg:grid"
        >
          <div className="rounded-xl border bg-card p-6 shadow-xs">
            <h2 className="mb-4 text-lg font-semibold">Resumo do pedido</h2>
            <OrderSummary items={cart} totals={totals} />
          </div>
          <div className="rounded-xl border bg-card p-5">
            <Benefits variant="list" className="sm:grid-cols-1" />
          </div>
        </aside>
      </div>
    </div>
  );
}
