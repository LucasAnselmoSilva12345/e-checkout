/**
 * Configuração pública do site. A URL vem de NEXT_PUBLIC_SITE_URL para que
 * canonical, Open Graph, sitemap e JSON-LD apontem para o domínio correto em
 * cada ambiente.
 */
export const siteConfig = {
  name: "E-Checkout",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.echeckout.com.br"
  ).replace(/\/$/, ""),
  locale: "pt_BR",
  description:
    "Sofás, sofás-cama e poltronas com frete grátis para todo o Brasil e até 10x sem juros.",
  whatsapp: {
    number: "5511986854687",
    message: "Olá! Preciso de ajuda com meu pedido.",
  },
  // Recebedor do PIX. Configure por ambiente; os padrões são só de demonstração.
  pix: {
    key: process.env.NEXT_PUBLIC_PIX_KEY || "lucasanselmodasilva02@gmail.com",
    name: process.env.NEXT_PUBLIC_PIX_NAME || "Lucas Anselmo",
    city: process.env.NEXT_PUBLIC_PIX_CITY || "SALTO",
  },
  maxInstallments: 10,
  returnDays: 7,
  shippingInfo: "Frete grátis - entrega em até 20 dias úteis",
} as const;

export function absoluteUrl(path = "/") {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export function whatsappUrl(message: string = siteConfig.whatsapp.message) {
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(message)}`;
}
