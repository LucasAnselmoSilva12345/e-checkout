import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  getFinalPrice,
  getProducts,
  getSavingsPercent,
  itemListJsonLd,
} from '@/features/catalog';
import { siteConfig } from '@/shared/config/site';
import { formatCurrency } from '@/shared/lib/formatters';
import { JsonLd } from '@/shared/seo/json-ld';
import { Button } from '@/shared/ui/button';
import { ProductGrid } from '@/widgets/product-card/product-grid';
import { Benefits } from '@/widgets/trust/benefits';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function HomePage() {
  const products = getProducts();
  const [hero] = products;
  const maxSavings = Math.max(...products.map(getSavingsPercent));
  const fromPrice = Math.min(...products.map(getFinalPrice));

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: siteConfig.name,
          url: siteConfig.url,
        }}
      />
      <JsonLd data={itemListJsonLd(products)} />

      <section className="bg-surface">
        <div className="container-page grid items-center gap-8 py-10 lg:grid-cols-2 lg:py-16">
          <div className="grid gap-5">
            <p className="w-max rounded-full bg-sale/10 px-3 py-1 text-sm font-semibold text-sale">
              Até {maxSavings}% OFF em sofás e poltronas
            </p>
            <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground lg:text-5xl">
              Conforto de verdade, entregue na sua porta
            </h1>
            <p className="max-w-prose text-pretty text-lg text-muted-foreground">
              Sofás, sofás-cama e poltronas a partir de{' '}
              <strong className="text-foreground">
                {formatCurrency(fromPrice)}
              </strong>
              , com frete grátis e até {siteConfig.maxInstallments}x sem juros.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="cta" size="xl">
                <Link href="/collections">
                  Ver ofertas
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-card shadow-sm">
            {/* LCP da home: pré-carregado e com sizes para baixar só o necessário. */}
            <Image
              src={hero.image}
              alt={hero.title}
              fill
              preload
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section aria-label="Vantagens" className="border-y bg-card">
        <div className="container-page py-6">
          <Benefits />
        </div>
      </section>

      <section className="container-page grid gap-6 py-12">
        <div className="flex items-end justify-between gap-4">
          <div className="grid gap-1">
            <h2 className="text-2xl font-bold tracking-tight lg:text-3xl">
              Mais vendidos
            </h2>
            <p className="text-muted-foreground">
              Os favoritos de quem já renovou a sala.
            </p>
          </div>
          <Link
            href="/collections"
            className="hidden shrink-0 text-sm font-semibold text-primary hover:underline sm:inline"
          >
            Ver todos
          </Link>
        </div>
        <ProductGrid products={products.slice(0, 4)} preloadCount={0} />
      </section>
    </>
  );
}
