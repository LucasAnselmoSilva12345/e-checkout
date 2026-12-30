'use client';

import { CreditCard, QrCode, Zap } from 'lucide-react';
import { useFormContext, useWatch } from 'react-hook-form';
import { siteConfig } from '@/shared/config/site';
import {
  formatCreditCard,
  formatCurrency,
  onlyDigits,
} from '@/shared/lib/formatters';
import { cn } from '@/shared/lib/utils';
import { FormField, fieldA11y } from '@/shared/ui/form-field';
import { Input } from '@/shared/ui/input';
import { NativeSelect } from '@/shared/ui/native-select';
import { withMask } from '../lib/with-mask';
import type { CheckoutFormValues } from '../schemas/checkout';
import { CheckoutSection } from './checkout-section';

const MONTHS = Array.from({ length: 12 }, (_, i) =>
  String(i + 1).padStart(2, '0'),
);
const INSTALLMENTS = Array.from(
  { length: siteConfig.maxInstallments },
  (_, i) => i + 1,
);

type PaymentSectionProps = { total: number };

export function PaymentSection({ total }: PaymentSectionProps) {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<CheckoutFormValues>();
  const method = useWatch({ control, name: 'paymentMethod' });
  const e = errors.card;
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 11 }, (_, i) => String(currentYear + i));

  const options = [
    {
      value: 'pix' as const,
      icon: QrCode,
      title: 'Pix',
      description: 'Aprovação na hora',
      badge: 'Mais rápido',
    },
    {
      value: 'card' as const,
      icon: CreditCard,
      title: 'Cartão de crédito',
      description: `Até ${siteConfig.maxInstallments}x de ${formatCurrency(total / siteConfig.maxInstallments)} sem juros`,
    },
  ];

  return (
    <CheckoutSection step={3} title="Pagamento">
      <fieldset className="grid gap-3">
        <legend className="sr-only">Forma de pagamento</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {options.map(({ value, icon: Icon, title, description, badge }) => (
            <label
              key={value}
              className={cn(
                'relative flex cursor-pointer items-start gap-3 rounded-lg border-2 p-4 transition-colors',
                'has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring/50',
                method === value
                  ? 'border-primary bg-accent'
                  : 'border-border hover:border-primary/40',
              )}
            >
              <input
                type="radio"
                value={value}
                className="mt-1 size-4 accent-[var(--primary)]"
                {...register('paymentMethod')}
              />
              <span className="grid gap-0.5">
                <span className="flex items-center gap-2 font-semibold">
                  <Icon aria-hidden className="size-4" />
                  {title}
                </span>
                <span className="text-sm text-muted-foreground">
                  {description}
                </span>
              </span>
              {badge && (
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-success-soft px-2 py-0.5 text-xs font-semibold text-success">
                  <Zap aria-hidden className="size-3" />
                  {badge}
                </span>
              )}
            </label>
          ))}
        </div>
      </fieldset>

      {method === 'pix' ? (
        <div className="mt-5 grid gap-1 rounded-lg bg-surface p-4 text-sm">
          <p className="font-medium">Como funciona</p>
          <p className="text-muted-foreground">
            Ao finalizar, mostramos o QR Code e o código copia e cola. O
            pagamento é confirmado em segundos e o código vale por 30 minutos.
          </p>
        </div>
      ) : (
        <div className="mt-5 grid gap-4 sm:grid-cols-6">
          <FormField
            id="card-number"
            label="Número do cartão"
            error={e?.number?.message}
            className="sm:col-span-6"
          >
            <Input
              {...fieldA11y('card-number', e?.number?.message)}
              inputMode="numeric"
              autoComplete="cc-number"
              placeholder="0000 0000 0000 0000"
              maxLength={19}
              {...withMask(register('card.number'), formatCreditCard)}
            />
          </FormField>

          <FormField
            id="card-name"
            label="Nome impresso no cartão"
            error={e?.name?.message}
            className="sm:col-span-6"
          >
            <Input
              {...fieldA11y('card-name', e?.name?.message)}
              autoComplete="cc-name"
              autoCapitalize="characters"
              {...register('card.name')}
            />
          </FormField>

          <FormField
            id="card-month"
            label="Mês"
            error={e?.expiryMonth?.message}
            className="sm:col-span-2"
          >
            <NativeSelect
              {...fieldA11y('card-month', e?.expiryMonth?.message)}
              autoComplete="cc-exp-month"
              {...register('card.expiryMonth')}
            >
              <option value="">MM</option>
              {MONTHS.map((month) => (
                <option key={month} value={month}>
                  {month}
                </option>
              ))}
            </NativeSelect>
          </FormField>

          <FormField
            id="card-year"
            label="Ano"
            error={e?.expiryYear?.message}
            className="sm:col-span-2"
          >
            <NativeSelect
              {...fieldA11y('card-year', e?.expiryYear?.message)}
              autoComplete="cc-exp-year"
              {...register('card.expiryYear')}
            >
              <option value="">AAAA</option>
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </NativeSelect>
          </FormField>

          <FormField
            id="card-cvv"
            label="CVV"
            error={e?.cvv?.message}
            className="sm:col-span-2"
          >
            <Input
              {...fieldA11y('card-cvv', e?.cvv?.message)}
              inputMode="numeric"
              autoComplete="cc-csc"
              placeholder="123"
              maxLength={4}
              {...withMask(register('card.cvv'), onlyDigits)}
            />
          </FormField>

          <FormField
            id="card-installments"
            label="Parcelas"
            error={e?.installments?.message}
            className="sm:col-span-6"
          >
            <NativeSelect
              {...fieldA11y('card-installments', e?.installments?.message)}
              {...register('card.installments')}
            >
              {INSTALLMENTS.map((n) => (
                <option key={n} value={n}>
                  {n}x de {formatCurrency(total / n)} sem juros
                </option>
              ))}
            </NativeSelect>
          </FormField>
        </div>
      )}
    </CheckoutSection>
  );
}
