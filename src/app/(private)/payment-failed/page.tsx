'use client';

import { Clock, MessageCircle, RotateCcw } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { hasOrder, useCheckout } from '@/features/checkout';
import { whatsappUrl } from '@/shared/config/site';
import { Button } from '@/shared/ui/button';

export default function PaymentFailed() {
  const { checkoutData } = useCheckout();
  const router = useRouter();
  const ready = hasOrder(checkoutData);

  useEffect(() => {
    if (!ready) router.replace('/');
  }, [ready, router]);

  if (!ready) return null;

  return (
    <div className="container-page flex flex-col items-center gap-6 py-16 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-amber-100">
        <Clock aria-hidden className="size-8 text-amber-700" />
      </span>
      <div className="grid max-w-lg gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Seu Pix expirou</h1>
        <p className="text-lg text-muted-foreground">
          Nenhum valor foi cobrado. Seus itens continuam no carrinho: gere um
          novo código em poucos segundos.
        </p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        {/* O carrinho é preservado no PIX, então "tentar de novo" volta direto ao checkout. */}
        <Button asChild variant="cta" size="xl">
          <Link href="/checkout">
            <RotateCcw aria-hidden />
            Tentar novamente
          </Link>
        </Button>
        <Button asChild variant="outline" size="xl">
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
            <MessageCircle aria-hidden />
            Falar no WhatsApp
          </a>
        </Button>
      </div>
    </div>
  );
}
