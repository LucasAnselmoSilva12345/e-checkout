import { CreditCard, QrCode } from 'lucide-react';
import type { CardSummary, PaymentMethod } from '@/features/checkout';

type PaymentInfoProps = {
  paymentMethod: PaymentMethod | null;
  cardData?: CardSummary | null;
};

export function PaymentInfo({ paymentMethod, cardData }: PaymentInfoProps) {
  const isCard = paymentMethod === 'card';
  const Icon = isCard ? CreditCard : QrCode;

  return (
    <section className="grid gap-1 text-sm">
      <h3 className="flex items-center gap-2 font-semibold">
        <Icon aria-hidden className="size-4 text-muted-foreground" />
        Pagamento
      </h3>
      {isCard && cardData ? (
        <>
          <p className="text-muted-foreground">
            Cartão final {cardData.last4} · {cardData.installments}x sem juros
          </p>
          <p className="text-muted-foreground">{cardData.holderName}</p>
        </>
      ) : (
        <p className="text-muted-foreground">Pix · pagamento confirmado</p>
      )}
    </section>
  );
}
