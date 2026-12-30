'use client';

import { useFormContext } from 'react-hook-form';
import { formatCPF, formatPhone } from '@/shared/lib/formatters';
import { FormField, fieldA11y } from '@/shared/ui/form-field';
import { Input } from '@/shared/ui/input';
import { withMask } from '../lib/with-mask';
import type { CheckoutFormValues } from '../schemas/checkout';
import { CheckoutSection } from './checkout-section';

export function ContactSection() {
  const {
    register,
    formState: { errors },
  } = useFormContext<CheckoutFormValues>();
  const e = errors.customer;

  return (
    <CheckoutSection
      step={1}
      title="Seus dados"
      description="Usamos seu e-mail e WhatsApp apenas para enviar atualizações do pedido."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          id="customer-email"
          label="E-mail"
          error={e?.email?.message}
          className="sm:col-span-2"
        >
          <Input
            {...fieldA11y('customer-email', e?.email?.message)}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="voce@email.com"
            {...register('customer.email')}
          />
        </FormField>

        <FormField
          id="customer-name"
          label="Nome completo"
          error={e?.name?.message}
          className="sm:col-span-2"
        >
          <Input
            {...fieldA11y('customer-name', e?.name?.message)}
            autoComplete="name"
            autoCapitalize="words"
            placeholder="Como está no seu documento"
            {...register('customer.name')}
          />
        </FormField>

        <FormField
          id="customer-phone"
          label="Celular / WhatsApp"
          error={e?.phone?.message}
        >
          <Input
            {...fieldA11y('customer-phone', e?.phone?.message)}
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            placeholder="(11) 90000-0000"
            maxLength={15}
            {...withMask(register('customer.phone'), formatPhone)}
          />
        </FormField>

        <FormField
          id="customer-cpf"
          label="CPF"
          error={e?.cpf?.message}
          hint={e?.cpf ? undefined : 'Necessário para a nota fiscal'}
        >
          <Input
            {...fieldA11y(
              'customer-cpf',
              e?.cpf?.message,
              'Necessário para a nota fiscal',
            )}
            inputMode="numeric"
            autoComplete="off"
            placeholder="000.000.000-00"
            maxLength={14}
            {...withMask(register('customer.cpf'), formatCPF)}
          />
        </FormField>
      </div>
    </CheckoutSection>
  );
}
