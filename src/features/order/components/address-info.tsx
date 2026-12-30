import { MapPin } from 'lucide-react';
import type { ShippingDetails } from '@/features/checkout';

type AddressInfoProps = {
  shipping?: ShippingDetails | null;
};

export function AddressInfo({ shipping }: AddressInfoProps) {
  if (!shipping) return null;

  return (
    <section className="grid gap-1 text-sm">
      <h3 className="flex items-center gap-2 font-semibold">
        <MapPin aria-hidden className="size-4 text-muted-foreground" />
        Entrega
      </h3>
      <address className="not-italic text-muted-foreground">
        {shipping.address}, {shipping.number}
        {shipping.complement ? ` - ${shipping.complement}` : ''}
        <br />
        {shipping.neighborhood} · {shipping.city}/{shipping.state} · CEP{' '}
        {shipping.zip}
      </address>
      {shipping.shippingInfo && (
        <p className="font-medium text-success">{shipping.shippingInfo}</p>
      )}
    </section>
  );
}
