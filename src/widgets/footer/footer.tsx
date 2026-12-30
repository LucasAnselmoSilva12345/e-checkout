import { CreditCard, MessageCircle, QrCode } from 'lucide-react';
import Link from 'next/link';
import { siteConfig, whatsappUrl } from '@/shared/config/site';

export function Footer() {
  return (
    <footer className="mt-16 border-t bg-surface">
      <div className="container-page grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="grid content-start gap-2">
          <p className="text-lg font-bold">{siteConfig.name}</p>
          <p className="text-sm text-muted-foreground">
            {siteConfig.description}
          </p>
        </div>

        <nav aria-label="Rodapé" className="grid content-start gap-2 text-sm">
          <p className="font-semibold">Comprar</p>
          <Link
            href="/collections"
            className="text-muted-foreground hover:text-foreground"
          >
            Sofás em promoção
          </Link>
        </nav>

        <div className="grid content-start gap-2 text-sm">
          <p className="font-semibold">Atendimento</p>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
          >
            <MessageCircle aria-hidden className="size-4" />
            WhatsApp
          </a>
          <p className="text-muted-foreground">
            {siteConfig.returnDays} dias para devolução
          </p>
        </div>

        <div className="grid content-start gap-2 text-sm">
          <p className="font-semibold">Formas de pagamento</p>
          <p className="flex items-center gap-2 text-muted-foreground">
            <QrCode aria-hidden className="size-4" /> Pix
          </p>
          <p className="flex items-center gap-2 text-muted-foreground">
            <CreditCard aria-hidden className="size-4" /> Cartão em até{' '}
            {siteConfig.maxInstallments}x sem juros
          </p>
        </div>
      </div>
      <div className="border-t">
        <p className="container-page py-4 text-xs text-muted-foreground">
          © {new Date().getFullYear()} {siteConfig.name}. Projeto de
          demonstração.
        </p>
      </div>
    </footer>
  );
}
