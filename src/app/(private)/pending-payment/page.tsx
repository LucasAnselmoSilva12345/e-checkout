'use client';

import { CircleCheck } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useCart } from '@/features/cart';
import { hasOrder, useCheckout } from '@/features/checkout';
import { PaymentStatus, PIXQRCode } from '@/features/payment';
import { Button } from '@/shared/ui/button';

const PIX_EXPIRATION_MS = 30 * 60 * 1000;

const steps = [
  'Abra o app do seu banco e escolha pagar com Pix',
  'Escaneie o QR Code ou cole o código copiado',
  'Confirme o pagamento. A aprovação é imediata',
];

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export default function PendingPayment() {
  const { checkoutData } = useCheckout();
  const { clearCart } = useCart();
  const router = useRouter();
  const ready = hasOrder(checkoutData);
  // Prazo fixo calculado uma vez: o contador não acumula atraso do setInterval.
  const [deadline] = useState(() => Date.now() + PIX_EXPIRATION_MS);
  const [timeLeft, setTimeLeft] = useState(PIX_EXPIRATION_MS / 1000);

  useEffect(() => {
    if (!ready) {
      router.replace('/');
      return;
    }

    const interval = setInterval(() => {
      const remaining = Math.max(0, Math.round((deadline - Date.now()) / 1000));
      setTimeLeft(remaining);
      if (remaining === 0) {
        clearInterval(interval);
        router.push('/payment-failed');
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [ready, deadline, router]);

  if (!ready) return null;

  // Demonstração: sem gateway real, o cliente confirma manualmente.
  function handleConfirmPayment() {
    clearCart();
    router.push('/thank-you');
  }

  return (
    <div className="container-page py-8 lg:py-14">
      <div className="grid items-start gap-10 lg:grid-cols-2">
        <div className="grid gap-6">
          <PaymentStatus />
          <div className="grid gap-2">
            <h1 className="text-balance text-3xl font-bold tracking-tight lg:text-4xl">
              Falta só o Pix para garantir seu pedido
            </h1>
            <p className="text-lg text-muted-foreground">
              O código expira em{' '}
              <strong
                className="font-bold tabular-nums text-foreground"
                aria-live="off"
              >
                {formatTime(timeLeft)}
              </strong>
              . Seus produtos ficam reservados até lá.
            </p>
          </div>

          <ol className="grid gap-3">
            {steps.map((step, index) => (
              <li key={step} className="flex items-start gap-3">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-accent-foreground">
                  {index + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="grid gap-4 rounded-2xl border bg-card p-6 shadow-sm lg:p-8">
          <PIXQRCode value={Number(checkoutData.totals.total)} />
          <Button variant="outline" size="lg" onClick={handleConfirmPayment}>
            <CircleCheck aria-hidden />
            Já fiz o pagamento
          </Button>
        </div>
      </div>
    </div>
  );
}
