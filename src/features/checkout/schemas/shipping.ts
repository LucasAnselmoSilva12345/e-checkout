import { z } from 'zod';

export const shippingSchema = z.object({
  zip: z.string().regex(/^\d{5}-\d{3}$/, 'CEP inválido (00000-000)'),
  address: z.string().trim().min(3, 'Informe o endereço'),
  number: z.string().trim().min(1, 'Informe o número'),
  complement: z.string().optional(),
  neighborhood: z.string().trim().min(2, 'Informe o bairro'),
  city: z.string().trim().min(2, 'Informe a cidade'),
  state: z
    .string()
    .trim()
    .length(2, 'Use a sigla do estado (ex: SP)')
    .toUpperCase(),
});

export type ShippingData = z.infer<typeof shippingSchema>;
