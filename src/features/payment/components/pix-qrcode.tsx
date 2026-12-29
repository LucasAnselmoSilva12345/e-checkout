'use client';

import { Check, Copy } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { siteConfig } from '@/shared/config/site';
import { formatCurrency } from '@/shared/lib/formatters';
import { Button } from '@/shared/ui/button';
import { generatePayloadPIX } from '../lib/pix-payload';

type PIXQRCodeProps = {
  value: number;
};

export default function PIXQRCode({ value }: PIXQRCodeProps) {
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(null);
  const [pixPayload, setPixPayload] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const payload = generatePayloadPIX({
      pixKey: siteConfig.pix.key,
      nome: siteConfig.pix.name,
      cidade: siteConfig.pix.city,
      valor: value,
      mensagem: 'Pedido feito via site',
    });
    setPixPayload(payload);

    // Import sob demanda: a lib de QR Code só é baixada nesta tela.
    import('qrcode')
      .then(({ default: QRCode }) =>
        QRCode.toDataURL(payload, { width: 440, margin: 1 }).then((url) => {
          if (!cancelled) setQrCodeUrl(url);
        }),
      )
      .catch(() => {
        if (!cancelled) setQrCodeUrl(null);
      });

    return () => {
      cancelled = true;
    };
  }, [value]);

  const handleCopy = async () => {
    if (!pixPayload) return;
    try {
      await navigator.clipboard.writeText(pixPayload);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="grid justify-items-center gap-5 text-center">
      <div className="flex size-56 items-center justify-center rounded-xl border bg-white p-2">
        {qrCodeUrl ? (
          <Image
            src={qrCodeUrl}
            alt="QR Code para pagamento via Pix"
            width={220}
            height={220}
            unoptimized
          />
        ) : (
          <div
            role="status"
            className="size-full animate-pulse rounded-lg bg-muted"
            aria-label="Gerando QR Code"
          />
        )}
      </div>

      <p className="text-sm text-muted-foreground">
        Valor:{' '}
        <strong className="text-lg text-foreground">
          {formatCurrency(value)}
        </strong>
      </p>

      <div className="grid w-full gap-2">
        <p className="text-sm text-muted-foreground">
          Ou use o <strong className="text-foreground">Pix Copia e Cola</strong>
          :
        </p>
        <code className="block w-full truncate rounded-md border bg-surface px-3 py-2 text-left text-xs">
          {pixPayload}
        </code>
        <Button
          onClick={handleCopy}
          variant={copied ? 'outline' : 'cta'}
          size="lg"
          className="w-full"
          disabled={!pixPayload}
        >
          {copied ? (
            <>
              <Check aria-hidden /> Código copiado
            </>
          ) : (
            <>
              <Copy aria-hidden /> Copiar código Pix
            </>
          )}
        </Button>
        <span aria-live="polite" className="sr-only">
          {copied ? 'Código Pix copiado' : ''}
        </span>
      </div>
    </div>
  );
}
