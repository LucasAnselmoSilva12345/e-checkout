'use client';

import { CircleCheck, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { hasOrder, OrderSummary, useCheckout } from '@/features/checkout';
import { AddressInfo, ContactInfo, PaymentInfo } from '@/features/order';
import { whatsappUrl } from '@/shared/config/site';
import { Button } from '@/shared/ui/button';

export default function ThankYouPage() {
  const { checkoutData } = useCheckout();
  const router = useRouter();
  const ready = hasOrder(checkoutData);

  useEffect(() => {
    if (!ready) router.replace('/');
  }, [ready, router]);

  if (!ready || !checkoutData.customer) return null;

  const { customer, shipping, paymentMethod, cardData, cart, totals } =
    checkoutData;
  const firstName = customer.name.split(' ')[0];

  return (
    <div className="container-page grid gap-8 py-8 lg:py-14">
      <header className="grid justify-items-center gap-4 text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-success-soft">
          <CircleCheck aria-hidden className="size-9 text-success" />
        </span>
        <div className="grid max-w-xl gap-2">
          <h1 className="text-3xl font-bold tracking-tight lg:text-4xl">
            Pedido confirmado, {firstName}!
          </h1>
          <p className="text-lg text-muted-foreground">
            Enviamos os detalhes para{' '}
            <strong className="text-foreground">{customer.email}</strong>. Você
            também receberá atualizações da entrega pelo WhatsApp.
          </p>
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-5xl items-start gap-6 lg:grid-cols-2">
        <div className="grid gap-5 rounded-xl border bg-card p-6">
          <h2 className="text-lg font-semibold">Detalhes do pedido</h2>
          <ContactInfo customer={customer} />
          <AddressInfo shipping={shipping} />
          <PaymentInfo paymentMethod={paymentMethod} cardData={cardData} />
        </div>

        <div className="rounded-xl border bg-card p-6">
          <h2 className="mb-4 text-lg font-semibold">Resumo</h2>
          <OrderSummary items={cart} totals={totals} />
        </div>
      </div>

      <div className="flex flex-col justify-center gap-3 sm:flex-row">
        <Button asChild variant="cta" size="lg">
          <Link href="/collections">Continuar comprando</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
            <MessageCircle aria-hidden />
            Precisa de ajuda?
          </a>
        </Button>
      </div>
    </div>
  );
}
