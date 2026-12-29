'use client';

import { CircleCheck, LoaderCircle, Truck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useFormContext, useWatch } from 'react-hook-form';
import { siteConfig } from '@/shared/config/site';
import { formatZip, onlyDigits } from '@/shared/lib/formatters';
import { FormField, fieldA11y } from '@/shared/ui/form-field';
import { Input } from '@/shared/ui/input';
import { withMask } from '../lib/with-mask';
import type { CheckoutFormValues } from '../schemas/checkout';
import { lookupCep } from '../services/cep-service';
import { CheckoutSection } from './checkout-section';

type CepStatus = 'idle' | 'loading' | 'found' | 'not-found' | 'error';

const CEP_HELP_URL =
  'https://buscacepinter.correios.com.br/app/endereco/index.php';

export function ShippingSection() {
  const {
    register,
    setValue,
    setFocus,
    control,
    formState: { errors },
  } = useFormContext<CheckoutFormValues>();
  const e = errors.shipping;
  const zip = useWatch({ control, name: 'shipping.zip' });
  const [status, setStatus] = useState<CepStatus>('idle');

  // Autopreenchimento do endereço pelo CEP: menos digitação, menos erros.
  useEffect(() => {
    const digits = onlyDigits(zip ?? '');
    if (digits.length !== 8) {
      setStatus('idle');
      return;
    }

    const controller = new AbortController();
    setStatus('loading');

    lookupCep(digits, controller.signal)
      .then((address) => {
        if (!address) {
          setStatus('not-found');
          return;
        }
        for (const [key, value] of Object.entries(address)) {
          if (value) {
            setValue(`shipping.${key as keyof typeof address}`, value, {
              shouldValidate: true,
              shouldDirty: true,
            });
          }
        }
        setStatus('found');
        setFocus('shipping.number');
      })
      .catch((error: unknown) => {
        if ((error as Error).name !== 'AbortError') setStatus('error');
      });

    return () => controller.abort();
  }, [zip, setValue, setFocus]);

  const zipHint = {
    idle: undefined,
    loading: undefined,
    found: undefined,
    'not-found': 'CEP não encontrado. Preencha o endereço abaixo.',
    error: 'Não foi possível buscar o CEP. Preencha o endereço abaixo.',
  }[status];

  return (
    <CheckoutSection
      step={2}
      title="Entrega"
      description="Informe o CEP e completamos o endereço para você."
    >
      <div className="grid gap-4 sm:grid-cols-6">
        <FormField
          id="shipping-zip"
          label="CEP"
          error={e?.zip?.message}
          hint={zipHint}
          className="sm:col-span-3"
        >
          <div className="relative">
            <Input
              {...fieldA11y('shipping-zip', e?.zip?.message, zipHint)}
              inputMode="numeric"
              autoComplete="postal-code"
              placeholder="00000-000"
              maxLength={9}
              {...withMask(register('shipping.zip'), formatZip)}
            />
            {status === 'loading' && (
              <LoaderCircle
                aria-label="Buscando endereço"
                className="absolute right-3 top-1/2 size-4 -translate-y-1/2 animate-spin text-muted-foreground"
              />
            )}
            {status === 'found' && (
              <CircleCheck
                aria-hidden
                className="absolute right-3 top-1/2 size-4 -translate-y-1/2 text-success"
              />
            )}
          </div>
        </FormField>
        <div className="flex items-end pb-3 sm:col-span-3">
          <a
            href={CEP_HELP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            Não sei meu CEP
          </a>
        </div>

        {status === 'found' && (
          <p
            role="status"
            className="flex items-center gap-2 rounded-lg bg-success-soft px-3 py-2 text-sm font-medium text-success sm:col-span-6"
          >
            <Truck aria-hidden className="size-4 shrink-0" />
            {siteConfig.shippingInfo}
          </p>
        )}

        <FormField
          id="shipping-address"
          label="Endereço"
          error={e?.address?.message}
          className="sm:col-span-6"
        >
          <Input
            {...fieldA11y('shipping-address', e?.address?.message)}
            autoComplete="address-line1"
            placeholder="Rua, avenida..."
            {...register('shipping.address')}
          />
        </FormField>

        <FormField
          id="shipping-number"
          label="Número"
          error={e?.number?.message}
          className="sm:col-span-2"
        >
          <Input
            {...fieldA11y('shipping-number', e?.number?.message)}
            inputMode="numeric"
            placeholder="123"
            {...register('shipping.number')}
          />
        </FormField>

        <FormField
          id="shipping-complement"
          label="Complemento"
          optional
          className="sm:col-span-4"
        >
          <Input
            id="shipping-complement"
            autoComplete="address-line2"
            placeholder="Apto, bloco..."
            {...register('shipping.complement')}
          />
        </FormField>

        <FormField
          id="shipping-neighborhood"
          label="Bairro"
          error={e?.neighborhood?.message}
          className="sm:col-span-6"
        >
          <Input
            {...fieldA11y('shipping-neighborhood', e?.neighborhood?.message)}
            {...register('shipping.neighborhood')}
          />
        </FormField>

        <FormField
          id="shipping-city"
          label="Cidade"
          error={e?.city?.message}
          className="sm:col-span-4"
        >
          <Input
            {...fieldA11y('shipping-city', e?.city?.message)}
            autoComplete="address-level2"
            {...register('shipping.city')}
          />
        </FormField>

        <FormField
          id="shipping-state"
          label="UF"
          error={e?.state?.message}
          className="sm:col-span-2"
        >
          <Input
            {...fieldA11y('shipping-state', e?.state?.message)}
            autoComplete="address-level1"
            placeholder="SP"
            maxLength={2}
            className="uppercase"
            {...register('shipping.state')}
          />
        </FormField>
      </div>
    </CheckoutSection>
  );
}
