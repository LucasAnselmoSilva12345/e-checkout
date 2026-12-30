import type { Product } from '@/features/catalog';
import { ProductCard } from './product-card';

type ProductGridProps = {
  products: Product[];
  /** Quantos cards iniciais pré-carregam a imagem (primeira linha no mobile). */
  preloadCount?: number;
  headingLevel?: 'h2' | 'h3';
};

export function ProductGrid({
  products,
  preloadCount = 2,
  headingLevel,
}: ProductGridProps) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
      {products.map((product, index) => (
        <li key={product.id} className="flex">
          <ProductCard
            product={product}
            preload={index < preloadCount}
            headingLevel={headingLevel}
          />
        </li>
      ))}
    </ul>
  );
}
