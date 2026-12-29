import { Clock } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { AddToCartButton } from '@/features/cart';
import {
  breadcrumbJsonLd,
  categoryLabels,
  DiscountBadge,
  getFinalPrice,
  getProductBySlug,
  getProducts,
  getRelatedProducts,
  ProductPrice,
  productJsonLd,
  productPath,
} from '@/features/catalog';
import { siteConfig } from '@/shared/config/site';
import { formatCurrency } from '@/shared/lib/formatters';
import { JsonLd } from '@/shared/seo/json-ld';
import { Breadcrumbs } from '@/widgets/breadcrumbs/breadcrumbs';
import { ProductGrid } from '@/widgets/product-card/product-grid';
import { Benefits } from '@/widgets/trust/benefits';

type PageProps = { params: Promise<{ slug: string }> };

// SSG: todas as páginas de produto são geradas no build (HTML estático,
// TTFB mínimo). Slugs desconhecidos retornam 404 sem renderizar.
export const dynamicParams = false;

export function generateStaticParams() {
  return getProducts().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  const price = formatCurrency(getFinalPrice(product));
  const description = `${product.description} Por ${price} com frete grátis e até ${siteConfig.maxInstallments}x sem juros.`;
  const path = productPath(product);

  return {
    title: product.title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      title: product.title,
      description,
      url: path,
      images: [
        { url: product.image, width: 700, height: 700, alt: product.title },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: product.title,
      description,
      images: [product.image],
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product);
  const crumbs = [
    { name: 'Início', path: '/' },
    { name: 'Sofás em promoção', path: '/collections' },
    { name: product.title, path: productPath(product) },
  ];

  return (
    <div className="pb-24 lg:pb-0">
      <JsonLd data={productJsonLd(product)} />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />

      <div className="container-page grid gap-6 py-6 lg:py-10">
        <Breadcrumbs items={crumbs} />

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="relative aspect-square overflow-hidden rounded-2xl border bg-surface">
            <Image
              src={product.image}
              alt={product.title}
              fill
              preload
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <DiscountBadge
              product={product}
              className="absolute left-4 top-4 text-sm"
            />
          </div>

          <div className="grid content-start gap-6">
            <div className="grid gap-2">
              <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                {categoryLabels[product.category]}
              </p>
              <h1 className="text-balance text-2xl font-bold tracking-tight lg:text-3xl">
                {product.title}
              </h1>
            </div>

            <ProductPrice product={product} size="lg" />

            <div className="hidden lg:block">
              <AddToCartButton product={product} size="xl" />
            </div>

            <p className="flex items-center gap-2 rounded-lg bg-success-soft px-4 py-3 text-sm font-medium text-success">
              <Clock aria-hidden className="size-4 shrink-0" />
              {siteConfig.shippingInfo}
            </p>

            <Benefits variant="list" />

            <section className="grid gap-2 border-t pt-6">
              <h2 className="text-lg font-semibold">Descrição</h2>
              <p className="text-pretty leading-relaxed text-muted-foreground">
                {product.description}
              </p>
            </section>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="container-page grid gap-6 border-t py-12">
          <h2 className="text-2xl font-bold tracking-tight">
            Você também pode gostar
          </h2>
          <ProductGrid products={related} preloadCount={0} />
        </section>
      )}

      {/* Barra de compra fixa no mobile: o CTA fica sempre ao alcance do polegar. */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t bg-card/95 p-3 shadow-[0_-4px_16px_rgb(0_0_0/0.06)] backdrop-blur lg:hidden">
        <div className="container-page flex items-center gap-3 px-0">
          <div className="grid shrink-0 leading-tight">
            <span className="text-xs text-muted-foreground">Por</span>
            <strong className="text-lg">
              {formatCurrency(getFinalPrice(product))}
            </strong>
          </div>
          <AddToCartButton product={product} size="lg" />
        </div>
      </div>
    </div>
  );
}
