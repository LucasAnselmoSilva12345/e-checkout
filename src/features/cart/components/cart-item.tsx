'use client';

import { Minus, Plus, Trash2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { getFinalPrice, productPath } from '@/features/catalog';
import { formatCurrency } from '@/shared/lib/formatters';
import { Button } from '@/shared/ui/button';
import type { CartItem as CartItemModel } from '../model/types';

type CartItemProps = {
  item: CartItemModel;
  updateQuantity: (id: string, quantity: number) => void;
  removeFromCart: (id: string) => void;
  onNavigate?: () => void;
};

export function CartItem({
  item,
  updateQuantity,
  removeFromCart,
  onNavigate,
}: CartItemProps) {
  const lineTotal = getFinalPrice(item) * item.quantity;

  return (
    <li className="flex gap-3 py-4">
      <div className="relative size-20 shrink-0 overflow-hidden rounded-lg border bg-surface">
        <Image
          src={item.image}
          alt=""
          fill
          sizes="80px"
          className="object-cover"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <Link
            href={productPath(item)}
            onClick={onNavigate}
            className="line-clamp-2 text-sm font-medium leading-5 hover:underline"
          >
            {item.title}
          </Link>
          <Button
            size="icon-sm"
            variant="ghost"
            className="-mr-2 -mt-1 text-muted-foreground hover:text-destructive"
            onClick={() => removeFromCart(item.id)}
            aria-label={`Remover ${item.title}`}
          >
            <Trash2 aria-hidden />
          </Button>
        </div>

        <div className="mt-auto flex items-center justify-between">
          <div className="flex items-center rounded-md border">
            <Button
              size="icon-sm"
              variant="ghost"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              aria-label="Diminuir quantidade"
            >
              <Minus aria-hidden />
            </Button>
            <output
              aria-live="polite"
              aria-label="Quantidade"
              className="w-8 text-center text-sm font-medium tabular-nums"
            >
              {item.quantity}
            </output>
            <Button
              size="icon-sm"
              variant="ghost"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              aria-label="Aumentar quantidade"
            >
              <Plus aria-hidden />
            </Button>
          </div>
          <p className="text-sm font-semibold tabular-nums">
            {formatCurrency(lineTotal)}
          </p>
        </div>
      </div>
    </li>
  );
}
