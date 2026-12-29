import { ImageResponse } from 'next/og';
import { siteConfig } from '@/shared/config/site';

// Imagem de compartilhamento gerada no build (substitui o og-image.jpg que
// não existia em /public).
export const alt = `${siteConfig.name} - Sofás, sofás-cama e poltronas`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: 80,
        background: '#f6f3ee',
        color: '#2b2620',
      }}
    >
      <div style={{ fontSize: 40, fontWeight: 700, color: '#2f6b55' }}>
        {siteConfig.name}
      </div>
      <div
        style={{
          fontSize: 72,
          fontWeight: 800,
          marginTop: 24,
          lineHeight: 1.1,
        }}
      >
        Sofás, sofás-cama e poltronas
      </div>
      <div style={{ fontSize: 36, marginTop: 32, color: '#5c544a' }}>
        {`Frete grátis · Até ${siteConfig.maxInstallments}x sem juros`}
      </div>
    </div>,
    size,
  );
}
