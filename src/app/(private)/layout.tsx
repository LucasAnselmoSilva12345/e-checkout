import type { Metadata } from 'next';

/**
 * Grupo de rotas transacionais (checkout, login, pagamento, confirmação).
 * O grupo não altera a URL; serve para aplicar noindex a todas de uma vez.
 */
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function PrivateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
