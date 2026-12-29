export { DiscountBadge } from './components/discount-badge';
export { ProductPrice } from './components/product-price';
export { mockProducts } from './data/mock-products';
export {
  getFinalPrice,
  getInstallmentValue,
  getSavingsPercent,
  MAX_INSTALLMENTS,
} from './model/pricing';
export type { Product, ProductCategory } from './model/types';
export { categoryLabels } from './model/types';
export {
  breadcrumbJsonLd,
  itemListJsonLd,
  productJsonLd,
} from './seo/product-schema';
export {
  getProductBySlug,
  getProducts,
  getRelatedProducts,
  productPath,
} from './services/catalog-service';
