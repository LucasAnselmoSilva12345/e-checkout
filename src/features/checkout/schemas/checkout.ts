import { z } from 'zod';
import { customerSchema } from './customer';
import { cardSchema } from './payment';
import { shippingSchema } from './shipping';

const base = z.object({
  customer: customerSchema,
  shipping: shippingSchema,
});

/**
 * Schema único do checkout. A união discriminada valida os dados do cartão só
 * quando o método é cartão; no PIX o objeto `card` é descartado.
 */
export const checkoutSchema = z.discriminatedUnion('paymentMethod', [
  base.extend({ paymentMethod: z.literal('card'), card: cardSchema }),
  base.extend({ paymentMethod: z.literal('pix') }),
]);

export type CheckoutOutput = z.output<typeof checkoutSchema>;

/** Valores do formulário: `card` sempre existe para os inputs serem controlados. */
export type CheckoutFormValues = z.input<typeof base> & {
  paymentMethod: 'pix' | 'card';
  card: z.input<typeof cardSchema>;
};
