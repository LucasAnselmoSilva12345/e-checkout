# E-checkout

Loja de demonstração de sofás e poltronas com um checkout de uma página,
feita com Next.js 16, React 19 e TypeScript. Foco em três frentes:
**conversão** (compra sem login, CEP automático, Pix em destaque),
**SEO de produto** (páginas estáticas com JSON-LD) e **desempenho** (Server
Components, imagens AVIF/WebP, pouco JavaScript).

> Autenticação e pagamento são **simulados no navegador**. Não use em produção
> sem um backend real. Veja [Limitações](docs/ARCHITECTURE.md#limitações-conhecidas).

## Sumário

- [Stack](#stack)
- [Requisitos](#requisitos)
- [Instalação e execução](#instalação-e-execução)
- [Variáveis de ambiente](#variáveis-de-ambiente)
- [Scripts](#scripts)
- [Rotas](#rotas)
- [Arquitetura](#arquitetura)
- [Design system](#design-system)
- [Fluxo do usuário](#fluxo-do-usuário)
- [Regras de validação](#regras-de-validação)
- [Contribuindo](#contribuindo)

## Stack

| Área        | Tecnologia                                                                     |
| ----------- | ------------------------------------------------------------------------------ |
| Framework   | [Next.js 16](https://nextjs.org/) (App Router, Turbopack)                      |
| UI          | [React 19](https://react.dev/), [shadcn/ui](https://ui.shadcn.com/) + Radix UI |
| Estilo      | [Tailwind CSS 4](https://tailwindcss.com/)                                     |
| Ícones      | [Lucide](https://lucide.dev/)                                                  |
| Formulários | [React Hook Form](https://react-hook-form.com/) + [Zod 4](https://zod.dev/)    |
| CEP         | [ViaCEP](https://viacep.com.br/)                                               |
| PIX         | Payload EMV (BR Code) com CRC16 + `qrcode`                                     |
| Lint/format | [Biome 2](https://biomejs.dev/)                                                |
| Linguagem   | TypeScript 6                                                                   |

## Requisitos

- Node.js 20.9 ou superior (testado com Node 24)
- npm 10+

## Instalação e execução

```bash
git clone https://github.com/LucasAnselmoSilva12345/e-checkout.git
cd e-checkout
cp .env.example .env.local
npm install
npm run dev
```

Acesse http://localhost:3000. Não é preciso criar conta para comprar.

## Variáveis de ambiente

| Variável               | Uso                                              | Padrão                         |
| ---------------------- | ------------------------------------------------ | ------------------------------ |
| `NEXT_PUBLIC_SITE_URL` | Canonical, Open Graph, sitemap, robots e JSON-LD | `https://www.echeckout.com.br` |

## Scripts

| Comando             | Descrição                                  |
| ------------------- | ------------------------------------------ |
| `npm run dev`       | Servidor de desenvolvimento                |
| `npm run build`     | Build de produção                          |
| `npm start`         | Sobe o build de produção                   |
| `npm run typecheck` | Verificação de tipos (`tsc --noEmit`)      |
| `npm run lint`      | Lint e formatação (Biome, somente leitura) |
| `npm run lint:fix`  | Aplica correções seguras do Biome          |
| `npm run check`     | `typecheck` + `lint` (use antes do commit) |

## Rotas

| Rota                                              | Renderização      | Indexável | Descrição                                    |
| ------------------------------------------------- | ----------------- | --------- | -------------------------------------------- |
| `/`                                               | Estática (server) | Sim       | Vitrine: destaque, benefícios, mais vendidos |
| `/collections`                                    | Estática (server) | Sim       | Todos os produtos                            |
| `/produtos/[slug]`                                | SSG               | Sim       | Página de produto com JSON-LD                |
| `/checkout`                                       | Client            | Não       | Checkout de uma página                       |
| `/pending-payment`                                | Client            | Não       | QR Code Pix e contador de 30 min             |
| `/payment-failed`                                 | Client            | Não       | Pix expirado, com retomada                   |
| `/thank-you`                                      | Client            | Não       | Confirmação do pedido                        |
| `/login`                                          | Client            | Não       | Entrar / criar conta (opcional)              |
| `/sitemap.xml`, `/robots.txt`, `/opengraph-image` | Estática          |           | Gerados pelo Next.js                         |

## Arquitetura

O projeto é um **monólito modular**: um único deploy, com o código separado em
módulos de domínio que só se comunicam pela API pública (`index.ts`) de cada um.
Decisões de renderização, SEO e conversão estão em
[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

```
src/
├── app/                 # Rotas; apenas compõe features
│   ├── (private)/       # checkout, login, pagamento, confirmação (noindex)
│   ├── produtos/[slug]/ # Página de produto (SSG)
│   └── collections/
├── widgets/             # header, footer, product-card, breadcrumbs, trust
├── features/
│   ├── auth/            # Sessão, UserMenu
│   ├── catalog/         # Produtos, preço, JSON-LD
│   ├── cart/            # Carrinho, drawer, AddToCartButton, totais
│   ├── checkout/        # Formulário único, schemas, ViaCEP, usePlaceOrder
│   ├── payment/         # Payload PIX, QR Code, status
│   └── order/           # Detalhes do pedido concluído
└── shared/              # config, ui, lib, seo, infrastructure
```

Regras principais:

1. Dependências seguem `app → widgets → features → shared`.
2. Fora de uma feature, importe apenas pelo índice: `@/features/cart`.
3. Acesso a `localStorage` passa por `@/shared/infrastructure/storage`.

## Design system

Os tokens ficam em `src/app/globals.css` (variáveis CSS consumidas pelo
Tailwind 4):

| Token                      | Uso                                             |
| -------------------------- | ----------------------------------------------- |
| `primary`                  | Verde-floresta da marca, CTAs e foco            |
| `sale`                     | Terracota para descontos e contador do carrinho |
| `success` / `success-soft` | Frete grátis, confirmações                      |
| `surface`                  | Fundo de seções e de imagens de produto         |

Componentes de formulário: `FormField` (label, dica, erro e ARIA) e
`NativeSelect` (select nativo estilizado, compatível com autofill), em
`src/shared/ui/`. Botões têm a variante `cta` e o tamanho `xl` para a ação
principal. Inputs têm 44 px de altura (alvo de toque recomendado).

## Fluxo do usuário

1. **Vitrine** (`/`, `/collections`): produtos com preço final, parcelamento e
   desconto. "Adicionar" abre o carrinho lateral.
2. **Produto** (`/produtos/[slug]`): preço, benefícios, descrição e
   relacionados. No celular, uma barra fixa mantém o botão de compra visível.
3. **Carrinho**: ajuste de quantidade, total com descontos e acesso direto ao
   checkout.
4. **Checkout** (`/checkout`): dados, entrega (CEP preenche o endereço) e
   pagamento numa única página. Login é opcional; se houver sessão, nome e
   e-mail vêm preenchidos.
5. **Cartão**: aprovado, o carrinho é esvaziado e o cliente vai para
   `/thank-you`.
6. **PIX**: `/pending-payment` mostra QR Code, copia e cola e contador de 30
   minutos. "Já fiz o pagamento" simula a confirmação. Se o prazo acabar,
   `/payment-failed` oferece gerar um novo código com o mesmo carrinho.

## Regras de validação

Os schemas ficam em `src/features/checkout/schemas/`. `checkout.ts` combina
todos e só valida o cartão quando ele é o método escolhido. Os erros aparecem
ao sair do campo.

### Cliente (`customer.ts`)

- E-mail válido
- Nome: mínimo 3 caracteres, apenas letras
- Celular no formato `(XX) XXXXX-XXXX`
- CPF no formato `000.000.000-00`

### Entrega (`shipping.ts`)

- CEP no formato `00000-000` (consulta a ViaCEP ao completar 8 dígitos)
- Endereço, número, bairro e cidade obrigatórios; complemento opcional
- Estado com 2 letras (ex.: SP)

### Cartão (`payment.ts`)

- Número com 16 dígitos
- Nome impresso no cartão obrigatório
- Validade (mês e ano) não pode estar no passado
- CVV com 3 ou 4 dígitos
- Parcelamento de 1 a 10 vezes sem juros
- O CPF do titular é o mesmo informado em "Seus dados"

## Contribuindo

- Rode `npm run check` e `npm run build` antes de abrir um PR.
- Novos componentes shadcn: `npx shadcn@latest add <componente>`. O
  `components.json` já aponta para `src/shared/ui`.
- Nova feature: crie `src/features/<nome>/index.ts` e exporte apenas o que
  outras camadas precisam.
