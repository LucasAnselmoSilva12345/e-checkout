import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/shared/config/site';

// Rotas de transação não têm valor de busca e não devem gastar crawl budget.
const privateRoutes = [
  '/checkout',
  '/login',
  '/pending-payment',
  '/payment-failed',
  '/thank-you',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: privateRoutes }],
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
