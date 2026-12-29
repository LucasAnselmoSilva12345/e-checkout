import { cn } from '@/shared/lib/utils';
import { getSavingsPercent } from '../model/pricing';
import type { Product } from '../model/types';

export function DiscountBadge({
  product,
  className,
}: {
  product: Product;
  className?: string;
}) {
  const percent = getSavingsPercent(product);
  if (percent <= 0) return null;

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full bg-sale px-2.5 py-1 text-xs font-bold text-sale-foreground shadow-sm',
        className,
      )}
    >
      -{percent}%
    </span>
  );
}
