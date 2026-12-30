import { User } from 'lucide-react';
import type { CustomerData } from '@/features/checkout';

type ContactInfoProps = {
  customer: CustomerData;
};

export function ContactInfo({ customer }: ContactInfoProps) {
  return (
    <section className="grid gap-1 text-sm">
      <h3 className="flex items-center gap-2 font-semibold">
        <User aria-hidden className="size-4 text-muted-foreground" />
        Contato
      </h3>
      <p className="text-muted-foreground">{customer.name}</p>
      <p className="text-muted-foreground">{customer.email}</p>
      <p className="text-muted-foreground">{customer.phone}</p>
    </section>
  );
}
