import type { NextConfig } from 'next';

const isDev = process.env.NODE_ENV === 'development';

// CSP sem nonce (mantém as páginas estáticas). O único host externo acessado
// pelo navegador é a ViaCEP (consulta de CEP).
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  "connect-src 'self' https://viacep.com.br",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ['upgrade-insecure-requests']),
].join('; ');

const nextConfig: NextConfig = {
  // Não expõe a versão do framework no header X-Powered-By.
  poweredByHeader: false,
  images: {
    // AVIF primeiro (~20-30% menor que WebP), WebP como fallback.
    formats: ['image/avif', 'image/webp'],
    // Breakpoints alinhados ao grid (2/3/4 colunas) para não gerar variantes inúteis.
    deviceSizes: [640, 828, 1080, 1280, 1920],
    imageSizes: [64, 80, 128, 256, 384],
    // Imagens de produto mudam pouco: cache otimizado por 30 dias.
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'sofanacaixa.com.br',
        pathname: '/cdn/shop/files/**',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Content-Security-Policy', value: csp },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), payment=(self)',
          },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
        ],
      },
    ];
  },
};

export default nextConfig;
