'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { LoaderCircle, Lock } from 'lucide-react';
import { useEffect } from 'react';
import { FormProvider, type Resolver, useForm } from 'react-hook-form';
import { useAuth } from '@/features/auth';
import { formatCurrency } from '@/shared/lib/formatters';
import { Button } from '@/shared/ui/button';
import { usePlaceOrder } from '../hooks/use-place-order';
import {
  type CheckoutFormValues,
  type CheckoutOutput,
  checkoutSchema,
} from '../schemas/checkout';
import { ContactSection } from './contact-section';
import { PaymentSection } from './payment-section';
import { ShippingSection } from './shipping-section';

export const CHECKOUT_FORM_ID = 'checkout-form';

const defaultValues: CheckoutFormValues = {
  customer: { email: '', name: '', cpf: '', phone: '' },
  shipping: {
    zip: '',
    address: '',
    number: '',
    complement: '',
    neighborhood: '',
    city: '',
    state: '',
  },
  paymentMethod: 'pix',
  card: {
    number: '',
    name: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: '',
    installments: '1',
  },
};

// A união discriminada tem tipo de entrada diferente dos valores do form
// (que mantém `card` sempre presente); o cast documenta essa diferença.
const resolver = zodResolver(checkoutSchema) as unknown as Resolver<
  CheckoutFormValues,
  unknown,
  CheckoutOutput
>;

type CheckoutFormProps = { total: number };

export function CheckoutForm({ total }: CheckoutFormProps) {
  const { user } = useAuth();
  const placeOrder = usePlaceOrder();

  const form = useForm<CheckoutFormValues, unknown, CheckoutOutput>({
    resolver,
    defaultValues,
    // Valida ao sair do campo e, depois disso, a cada digitação: o usuário não
    // vê erro antes de terminar de digitar.
    mode: 'onTouched',
  });
  const {
    handleSubmit,
    setValue,
    getValues,
    watch,
    formState: { isSubmitting },
  } = form;

  // Pré-preenche com o usuário logado sem sobrescrever o que já foi digitado.
  useEffect(() => {
    if (!user) return;
    if (!getValues('customer.email')) setValue('customer.email', user.email);
    if (user.name && !getValues('customer.name')) {
      setValue('customer.name', user.name);
    }
  }, [user, getValues, setValue]);

  const method = watch('paymentMethod');
  const ctaLabel =
    method === 'pix'
      ? `Pagar ${formatCurrency(total)} com Pix`
      : `Pagar ${formatCurrency(total)}`;

  return (
    <FormProvider {...form}>
      <form
        id={CHECKOUT_FORM_ID}
        noValidate
        onSubmit={handleSubmit(placeOrder)}
        className="grid gap-5"
        aria-busy={isSubmitting}
      >
        <ContactSection />
        <ShippingSection />
        <PaymentSection total={total} />

        <div className="grid gap-3">
          <Button
            type="submit"
            variant="cta"
            size="xl"
            className="w-full"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <LoaderCircle aria-hidden className="animate-spin" />
                Processando...
              </>
            ) : (
              <>
                <Lock aria-hidden />
                {ctaLabel}
              </>
            )}
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            Ambiente seguro. Seus dados são usados somente para processar este
            pedido.
          </p>
        </div>
      </form>
    </FormProvider>
  );
}
