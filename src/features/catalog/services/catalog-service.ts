import { mockProducts } from '../data/mock-products';
import type { Product } from '../model/types';

/**
 * Acesso ao catálogo. Hoje lê o mock em memória; é o ponto único de troca por
 * uma API/CMS (fetch no servidor com cache/revalidate).
 * Funções síncronas e puras para poderem rodar em Server Components e em
 * `generateStaticParams` sem custo de rede.
 */
export function getProducts(): Product[] {
  return mockProducts;
}

export function getProductBySlug(slug: string): Product | undefined {
  return mockProducts.find((product) => product.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = mockProducts.filter(
    (p) => p.id !== product.id && p.category === product.category,
  );
  const others = mockProducts.filter(
    (p) => p.id !== product.id && p.category !== product.category,
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function productPath(product: Pick<Product, 'slug'>) {
  return `/produtos/${product.slug}`;
}
