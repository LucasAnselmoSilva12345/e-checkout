import { z } from 'zod';
import { isValidCardNumber } from '../lib/validators';

/**
 * Dados do cartão. O CPF do titular não é pedido de novo: reutilizamos o CPF
 * informado na identificação (um campo a menos no checkout).
 */
export const cardSchema = z
  .object({
    number: z
      .string()
      .regex(
        /^\d{4}\s?\d{4}\s?\d{4}\s?\d{4}$/,
        'Número do cartão inválido (16 dígitos)',
      )
      .refine(isValidCardNumber, 'Número do cartão inválido'),
    name: z.string().trim().min(3, 'Informe o nome impresso no cartão'),
    expiryMonth: z.string().regex(/^(0[1-9]|1[0-2])$/, 'Selecione o mês'),
    expiryYear: z.string().regex(/^\d{4}$/, 'Selecione o ano'),
    cvv: z.string().regex(/^\d{3,4}$/, 'CVV inválido (3 ou 4 dígitos)'),
    installments: z.coerce
      .number()
      .int()
      .min(1)
      .max(10, 'Máximo de 10 parcelas'),
  })
  .refine(
    ({ expiryMonth, expiryYear }) => {
      const now = new Date();
      const year = Number(expiryYear);
      const month = Number(expiryMonth);
      return (
        year > now.getFullYear() ||
        (year === now.getFullYear() && month >= now.getMonth() + 1)
      );
    },
    { message: 'Cartão vencido', path: ['expiryMonth'] },
  );

export type CardInput = z.input<typeof cardSchema>;
export type CardData = z.output<typeof cardSchema>;
