export type ProductCategory =
  'sofa-cama' | 'sofa-modular' | 'poltrona' | 'puff';

export type Product = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: ProductCategory;
  image: string;
  /** Preço base (cartão). */
  price: number;
  /** Preço "de", exibido riscado. */
  compare_at_price?: number;
  /** Desconto aplicado sobre `price` no carrinho. */
  discount_percentage: number;
};

export const categoryLabels: Record<ProductCategory, string> = {
  'sofa-cama': 'Sofá-cama',
  'sofa-modular': 'Sofá modular',
  poltrona: 'Poltrona',
  puff: 'Puff',
};
