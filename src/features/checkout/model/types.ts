import type { CartItem, CartTotals } from '@/features/cart';
import type { CustomerData } from '../schemas/customer';
import type { ShippingData } from '../schemas/shipping';

export type { CustomerData, ShippingData };

export type ShippingDetails = ShippingData & {
  shippingInfo?: string;
};

export type PaymentMethod = 'pix' | 'card';

/**
 * Resumo não sensível do cartão. Número completo e CVV nunca são guardados
 * no estado da aplicação; em produção iriam direto para a tokenização do
 * gateway.
 */
export type CardSummary = {
  last4: string;
  holderName: string;
  installments: number;
};

export type CheckoutData = {
  customer: CustomerData | null;
  shipping: ShippingDetails | null;
  paymentMethod: PaymentMethod | null;
  cardData: CardSummary | null;
  cart: CartItem[];
  totals: CartTotals;
};
