import type { MetadataRoute } from 'next';
import { getProducts, productPath } from '@/features/catalog';
import { absoluteUrl } from '@/shared/config/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: absoluteUrl('/'),
      lastModified,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: absoluteUrl('/collections'),
      lastModified,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    ...getProducts().map((product) => ({
      url: absoluteUrl(productPath(product)),
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
      images: [product.image],
    })),
  ];
}
