import Image from 'next/image';
import type { CartItem, CartTotals } from '@/features/cart';
import { getFinalPrice } from '@/features/catalog';
import { formatCurrency } from '@/shared/lib/formatters';
import { Separator } from '@/shared/ui/separator';

type OrderSummaryProps = {
  items: CartItem[];
  totals: CartTotals;
};

/** Resumo do pedido. Recebe os dados por props para servir ao checkout e à confirmação. */
export function OrderSummary({ items, totals }: OrderSummaryProps) {
  return (
    <div className="grid gap-4">
      <ul className="grid gap-4">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-3">
            <div className="relative size-16 shrink-0 overflow-hidden rounded-lg border bg-surface">
              <Image
                src={item.image}
                alt=""
                fill
                sizes="64px"
                className="object-cover"
              />
              <span className="absolute -right-0 -top-0 flex size-5 items-center justify-center rounded-bl-md bg-foreground text-[11px] font-bold text-background">
                {item.quantity}
              </span>
            </div>
            <p className="line-clamp-2 flex-1 text-sm">{item.title}</p>
            <p className="text-sm font-medium tabular-nums">
              {formatCurrency(getFinalPrice(item) * item.quantity)}
            </p>
          </li>
        ))}
      </ul>

      <Separator />

      <dl className="grid gap-2 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Subtotal</dt>
          <dd className="tabular-nums">{formatCurrency(totals.subtotal)}</dd>
        </div>
        {totals.discount > 0 && (
          <div className="flex justify-between text-success">
            <dt>Descontos</dt>
            <dd className="tabular-nums">-{formatCurrency(totals.discount)}</dd>
          </div>
        )}
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Frete</dt>
          <dd className="font-medium text-success">Grátis</dd>
        </div>
      </dl>

      <Separator />

      <div className="flex items-baseline justify-between">
        <span className="font-semibold">Total</span>
        <span className="text-2xl font-bold tabular-nums">
          {formatCurrency(totals.total)}
        </span>
      </div>
    </div>
  );
}
