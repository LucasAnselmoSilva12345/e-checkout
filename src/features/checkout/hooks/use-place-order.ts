'use client';

import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { useCart } from '@/features/cart';
import { siteConfig } from '@/shared/config/site';
import { onlyDigits } from '@/shared/lib/formatters';
import { useCheckout } from '../context/checkout-provider';
import type { CheckoutOutput } from '../schemas/checkout';

// Simula a latência do gateway de pagamento.
const PROCESSING_DELAY_MS = 1200;

/**
 * Caso de uso "finalizar pedido": grava o pedido, simula o pagamento e
 * navega para a próxima etapa. Isola a página de detalhes de orquestração.
 */
export function usePlaceOrder() {
  const router = useRouter();
  const { cart, totals, clearCart } = useCart();
  const { saveOrder } = useCheckout();

  return async function placeOrder(values: CheckoutOutput) {
    try {
      await new Promise((resolve) => setTimeout(resolve, PROCESSING_DELAY_MS));

      saveOrder({
        customer: values.customer,
        shipping: { ...values.shipping, shippingInfo: siteConfig.shippingInfo },
        paymentMethod: values.paymentMethod,
        cardData:
          values.paymentMethod === 'card'
            ? {
                last4: onlyDigits(values.card.number).slice(-4),
                holderName: values.card.name,
                installments: values.card.installments,
              }
            : null,
        cart,
        totals,
      });

      if (values.paymentMethod === 'card') {
        // Cartão aprovado: o carrinho já pode ser esvaziado.
        clearCart();
        router.push('/thank-you');
      } else {
        // PIX: o carrinho só é limpo após a confirmação do pagamento.
        router.push('/pending-payment');
      }
    } catch {
      toast.error('Não foi possível processar o pagamento. Tente novamente.');
    }
  };
}
