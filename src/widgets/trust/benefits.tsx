import { CreditCard, RotateCcw, ShieldCheck, Truck } from 'lucide-react';
import { siteConfig } from '@/shared/config/site';
import { cn } from '@/shared/lib/utils';

const benefits = [
  {
    icon: Truck,
    title: 'Frete grátis',
    description: 'Para todo o Brasil',
  },
  {
    icon: CreditCard,
    title: `Até ${siteConfig.maxInstallments}x sem juros`,
    description: 'No cartão de crédito',
  },
  {
    icon: RotateCcw,
    title: `${siteConfig.returnDays} dias para devolver`,
    description: 'Direito de arrependimento',
  },
  {
    icon: ShieldCheck,
    title: 'Compra segura',
    description: 'Seus dados protegidos',
  },
] as const;

type BenefitsProps = {
  variant?: 'bar' | 'list';
  className?: string;
};

export function Benefits({ variant = 'bar', className }: BenefitsProps) {
  return (
    <ul
      className={cn(
        variant === 'bar'
          ? 'grid grid-cols-2 gap-4 lg:grid-cols-4'
          : 'grid gap-3 sm:grid-cols-2',
        className,
      )}
    >
      {benefits.map(({ icon: Icon, title, description }) => (
        <li key={title} className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
            <Icon aria-hidden className="size-5" />
          </span>
          <span className="grid text-sm leading-tight">
            <strong className="font-semibold text-foreground">{title}</strong>
            <span className="text-muted-foreground">{description}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
