import { cn } from '@/shared/lib/utils';

type CheckoutSectionProps = {
  step: number;
  title: string;
  description?: string;
  className?: string;
  children: React.ReactNode;
};

export function CheckoutSection({
  step,
  title,
  description,
  className,
  children,
}: CheckoutSectionProps) {
  const headingId = `checkout-step-${step}`;
  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        'rounded-xl border bg-card p-5 shadow-xs lg:p-6',
        className,
      )}
    >
      <header className="mb-5 flex items-start gap-3">
        <span
          aria-hidden
          className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground"
        >
          {step}
        </span>
        <div className="grid gap-0.5">
          <h2 id={headingId} className="text-lg font-semibold leading-7">
            {title}
          </h2>
          {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
          )}
        </div>
      </header>
      {children}
    </section>
  );
}
