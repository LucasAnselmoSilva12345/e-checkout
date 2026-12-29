import { formatCurrency } from '@/shared/lib/formatters';
import { cn } from '@/shared/lib/utils';
import {
  getFinalPrice,
  getInstallmentValue,
  MAX_INSTALLMENTS,
} from '../model/pricing';
import type { Product } from '../model/types';

type ProductPriceProps = {
  product: Product;
  size?: 'sm' | 'lg';
  className?: string;
};

export function ProductPrice({
  product,
  size = 'sm',
  className,
}: ProductPriceProps) {
  const finalPrice = getFinalPrice(product);
  const installment = getInstallmentValue(finalPrice);

  return (
    <div className={cn('grid gap-0.5', className)}>
      {product.compare_at_price && (
        <p
          className={cn(
            'text-muted-foreground line-through',
            size === 'lg' ? 'text-sm' : 'text-xs',
          )}
        >
          <span className="sr-only">De </span>
          {formatCurrency(product.compare_at_price)}
        </p>
      )}
      <p
        className={cn(
          'font-bold tracking-tight text-foreground',
          size === 'lg' ? 'text-3xl' : 'text-lg lg:text-xl',
        )}
      >
        <span className="sr-only">Por </span>
        {formatCurrency(finalPrice)}
      </p>
      <p
        className={cn(
          'text-muted-foreground',
          size === 'lg' ? 'text-base' : 'text-xs lg:text-sm',
        )}
      >
        ou{' '}
        <strong className="font-semibold text-foreground">
          {MAX_INSTALLMENTS}x de {formatCurrency(installment)}
        </strong>{' '}
        sem juros
      </p>
    </div>
  );
}
