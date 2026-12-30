import Image from 'next/image';
import Link from 'next/link';
import { AddToCartButton } from '@/features/cart';
import {
  categoryLabels,
  DiscountBadge,
  type Product,
  ProductPrice,
  productPath,
} from '@/features/catalog';

type ProductCardProps = {
  product: Product;
  /** Pré-carrega a imagem (use só nos cards visíveis acima da dobra / LCP). */
  preload?: boolean;
  headingLevel?: 'h2' | 'h3';
};

/**
 * Server Component. Só o botão de carrinho é hidratado no cliente.
 * Widget porque combina catálogo (dados) com carrinho (ação).
 */
export function ProductCard({
  product,
  preload = false,
  headingLevel: Heading = 'h3',
}: ProductCardProps) {
  const href = productPath(product);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border bg-card transition-shadow hover:shadow-lg focus-within:shadow-lg">
      <div className="relative aspect-square overflow-hidden bg-surface">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          preload={preload}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <DiscountBadge product={product} className="absolute left-3 top-3" />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-3 lg:p-4">
        <div className="grid gap-1">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {categoryLabels[product.category]}
          </p>
          <Heading className="line-clamp-2 min-h-10 text-sm font-semibold leading-5 text-foreground lg:text-base lg:leading-6 lg:min-h-12">
            {/* O link cobre o card inteiro (after:inset-0) sem aninhar o botão. */}
            <Link
              href={href}
              className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
            >
              {product.title}
            </Link>
          </Heading>
        </div>

        <ProductPrice product={product} />

        <div className="relative z-10 mt-auto">
          <AddToCartButton product={product} label="Adicionar" />
        </div>
      </div>
    </article>
  );
}
