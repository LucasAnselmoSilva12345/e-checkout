import type { Metadata } from 'next';
import {
  breadcrumbJsonLd,
  getProducts,
  itemListJsonLd,
} from '@/features/catalog';
import { JsonLd } from '@/shared/seo/json-ld';
import { Breadcrumbs } from '@/widgets/breadcrumbs/breadcrumbs';
import { ProductGrid } from '@/widgets/product-card/product-grid';

const title = 'Sofás em promoção: modular, sofá-cama, poltrona e mais';
const description =
  'Ofertas em sofás modulares, sofás-cama, poltronas e puffs com frete grátis para todo o Brasil e até 10x sem juros.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/collections' },
  openGraph: { title, description, url: '/collections' },
};

const crumbs = [
  { name: 'Início', path: '/' },
  { name: 'Sofás em promoção', path: '/collections' },
];

export default function CollectionPage() {
  const products = getProducts();

  return (
    <div className="container-page grid gap-8 py-8 lg:py-12">
      <JsonLd data={itemListJsonLd(products)} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />

      <header className="grid gap-3">
        <Breadcrumbs items={crumbs} />
        <h1 className="text-balance text-3xl font-bold tracking-tight lg:text-4xl">
          Sofás em promoção
        </h1>
        <p className="max-w-prose text-pretty text-muted-foreground">
          Modular, sofá-cama, poltrona e mais. Escolha o modelo que combina com
          a sua decoração e aproveite frete grátis e parcelamento sem juros.
        </p>
        <p className="text-sm text-muted-foreground">
          {products.length} produtos
        </p>
      </header>

      <ProductGrid products={products} preloadCount={2} headingLevel="h2" />
    </div>
  );
}
