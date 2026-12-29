# Arquitetura do E-checkout

Este documento descreve como o sistema está dividido, como as partes se
comunicam e quais são as fronteiras de código e de implantação.

## Visão geral

O projeto é um **monólito modular** em Next.js (App Router). Ele é implantado
como uma única aplicação, mas o código é separado em módulos por domínio
(features) com APIs públicas explícitas.

Por que um monólito modular e não microsserviços ou micro-frontends:

| Critério       | Monólito modular                     | Micro-frontends / microsserviços         |
| -------------- | ------------------------------------ | ---------------------------------------- |
| Custo de infra | 1 deploy, 1 pipeline                 | N deploys, orquestração, observabilidade |
| Velocidade     | Refatoração atômica entre módulos    | Contratos versionados entre times        |
| Estabilidade   | Typecheck garante contratos em build | Falhas de integração só em runtime       |
| Evolução       | Um módulo pode ser extraído depois   | Já pago desde o início                   |

Com um time pequeno e um domínio simples, o monólito modular dá o melhor
equilíbrio. As fronteiras abaixo deixam a extração possível no futuro sem
reescrever o código.

## Camadas

```
src/
├── app/                 # Rotas (Next.js). Compõe features. Sem regra de negócio.
│   ├── page.tsx         # Home (Server Component)
│   ├── collections/     # Listagem (Server Component)
│   ├── produtos/[slug]/ # Página de produto (SSG + JSON-LD)
│   ├── (private)/       # Rotas transacionais, noindex (grupo não muda a URL)
│   ├── sitemap.ts, robots.ts, opengraph-image.tsx
│   └── providers.tsx    # Composition root dos contextos de cliente
├── widgets/             # Blocos que combinam features: header, footer,
│                        # product-card, breadcrumbs, trust (benefícios)
├── features/            # Módulos de domínio, cada um com API pública (index.ts)
│   ├── auth/            # Sessão do usuário (login, logout)
│   ├── catalog/         # Produtos, regras de preço, JSON-LD de produto
│   ├── cart/            # Carrinho, persistência, totais, botão "adicionar"
│   ├── checkout/        # Formulário único, schemas Zod, CEP, finalizar pedido
│   ├── payment/         # PIX (payload EMV + QR Code) e status de pagamento
│   └── order/           # Exibição do pedido concluído
└── shared/              # Código sem conhecimento de domínio
    ├── config/          # siteConfig (URL pública, WhatsApp, parcelas)
    ├── ui/              # shadcn/ui + FormField + NativeSelect
    ├── lib/             # Utilitários (cn, formatadores, moeda)
    ├── seo/             # JsonLd
    └── infrastructure/  # Adaptadores (storage do navegador)
```

### Estrutura interna de uma feature

```
features/<nome>/
├── index.ts        # API pública. Único ponto de importação externo.
├── components/     # Componentes React da feature
├── context/        # Estado (React Context)
├── model/          # Tipos e regras de negócio puras (sem React)
├── schemas/        # Validação (Zod)
├── services/       # Acesso a dados (mock/API)
├── data/           # Dados estáticos ou mocks
└── lib/            # Algoritmos internos (ex.: payload PIX)
```

## Regras de dependência

```
app  ─►  widgets  ─►  features  ─►  shared
 └──────────────────────┘
```

1. Uma camada só importa camadas à direita. `shared` não importa nada de
   `features`, `widgets` ou `app`.
2. Fora de uma feature, importe apenas pelo `index.ts`:
   `import { useCart } from '@/features/cart'`, nunca
   `@/features/cart/context/cart-provider`.
3. Dentro da feature, use caminhos relativos.
4. Dependências entre features são permitidas apenas no sentido do grafo
   abaixo, sem ciclos:

```
catalog ◄── cart ◄── checkout ◄── order (tipos)
                        │
auth ◄──────────────────┘ (pré-preenchimento)      payment (independente)
```

`ProductCard` combina catálogo (dados) e carrinho (ação), por isso fica em
`widgets/` e não em `catalog/`. Colocá-lo em `catalog` criaria o ciclo
`catalog → cart → catalog`.

5. Acesso a APIs do navegador (`localStorage`) passa por
   `shared/infrastructure/storage.ts`. Isso protege SSR e isola a troca por
   uma API real.

## Comunicação entre componentes

| De → Para             | Mecanismo                                            |
| --------------------- | ---------------------------------------------------- |
| Página → feature      | Hooks públicos (`useAuth`, `useCart`, `useCheckout`) |
| Feature → feature     | Tipos e funções puras via `index.ts`                 |
| Componente → pai      | Callbacks tipados (`onSave`, `onFinish`)             |
| Estado → persistência | `storage` (adaptador)                                |
| Cálculo de totais     | `calculateTotals` em `cart/model`, fonte única       |

Os totais do carrinho eram recalculados em três lugares (checkout, resumo e
drawer). Agora existe uma única função pura exposta pelo `CartProvider`.
O preço exibido em cards, página de produto e JSON-LD usa `getFinalPrice`,
com a mesma regra, então o valor anunciado é o valor cobrado.

O carrinho persiste só `{ id, quantity }`. Preço, título e imagem são lidos
do catálogo a cada carga, o que evita preço desatualizado no navegador.

## Estratégia de renderização

| Rota                | Tipo                         | Motivo                                        |
| ------------------- | ---------------------------- | --------------------------------------------- |
| `/`, `/collections` | Server Component, static     | HTML completo para SEO, zero JS de listagem   |
| `/produtos/[slug]`  | SSG (`generateStaticParams`) | Uma página indexável por produto, TTFB mínimo |
| `(private)/*`       | Client Component             | Estado do pedido vive no navegador            |

- **Ilhas client.** Só o `AddToCartButton`, o header e o drawer são
  hidratados nas páginas públicas. Cards, preço e descrição são HTML do
  servidor.
- **Imagens.** `next/image` gera AVIF/WebP com `sizes` alinhado ao grid. Só a
  imagem de LCP usa `preload`.
- **Bibliotecas pesadas sob demanda.** `qrcode` é importado dinamicamente na
  tela de PIX.
- **Ícones.** Um único pacote (`lucide-react`), com tree-shaking.

## SEO

- `metadataBase` vem de `NEXT_PUBLIC_SITE_URL`. Cada página define o próprio
  canonical; o layout raiz não define canonical global, que antes apontava
  todas as páginas para a home.
- JSON-LD: `WebSite` e `ItemList` (home), `ItemList` e `BreadcrumbList`
  (coleção), `Product` com `Offer`, frete e política de devolução, e
  `BreadcrumbList` (produto). Não há avaliações (`AggregateRating`) porque não
  existem avaliações reais; inventá-las viola as diretrizes do Google.
- `sitemap.xml` lista home, coleção e produtos com imagem. `robots.txt` e o
  layout `(private)` bloqueiam rotas transacionais.
- Imagem Open Graph gerada no build (`opengraph-image.tsx`).

## Checkout orientado a conversão

| Decisão                                         | Por quê                                              |
| ----------------------------------------------- | ---------------------------------------------------- |
| Compra sem login (guest checkout)               | Exigir cadastro é uma das maiores causas de abandono |
| Uma página, um formulário, um schema            | Validação de tudo no envio, foco no primeiro erro    |
| Header sem navegação em `/checkout`             | Menos saídas no momento da compra                    |
| E-mail como primeiro campo                      | Permite recuperar carrinho abandonado no futuro      |
| CEP preenche o endereço (ViaCEP)                | Menos digitação, menos erro de endereço              |
| `autocomplete` e `inputMode` em todos os campos | Autofill do navegador e teclado numérico no celular  |
| Selects nativos para validade/parcelas          | Suportam autofill `cc-exp-*` e seletor nativo        |
| Sem CPF duplicado no cartão                     | Reutiliza o CPF da identificação                     |
| Erros só após sair do campo (`onTouched`)       | Não acusa erro enquanto o usuário digita             |
| CTA com valor ("Pagar R$ X com Pix")            | Deixa claro o que acontece ao clicar                 |
| Resumo fixo (desktop) e recolhível (mobile)     | Total sempre visível, sem empurrar o formulário      |
| PIX expirado volta ao checkout com carrinho     | Recuperação em um clique, sem refazer a compra       |

## Fronteiras de implantação

Hoje: **um artefato** (`next build`), implantável em Vercel, container Node
ou qualquer plataforma que rode Next.js.

Quando separar, e como:

| Gatilho                                 | Ação                                                                   |
| --------------------------------------- | ---------------------------------------------------------------------- |
| Pagamento real (gateway, webhooks, PCI) | Mover `payment` para um serviço backend; o front chama via API.        |
| Catálogo com CMS/ERP                    | Trocar `catalog/data` por `catalog/services` com fetch no servidor.    |
| Autenticação real                       | Trocar `auth/services` por Auth.js ou provedor OIDC; sessão em cookie. |
| Times diferentes por domínio            | Considerar monorepo (pnpm workspaces) com cada feature como pacote.    |

Como cada feature já tem API pública e serviços isolados, essas trocas ficam
restritas aos arquivos `services/` e `data/` da feature.

## Limitações conhecidas

- Autenticação e pagamento são simulados no cliente. Não há segurança real.
  `ProtectedRoute` só esconde conteúdo no navegador; proteção de verdade
  exige sessão em cookie `HttpOnly` verificada no servidor.

## Segurança

- Cabeçalhos em `next.config.ts`: CSP (sem nonce, para manter as páginas
  estáticas; `connect-src` libera só a ViaCEP), HSTS, `Permissions-Policy`,
  `X-Frame-Options`, `nosniff`, `Referrer-Policy` e COOP.
- Dados lidos do `localStorage` são tratados como não confiáveis: o usuário é
  validado por formato e a quantidade do carrinho é limitada a 1–99.
- CPF é validado pelos dígitos verificadores e o cartão pelo algoritmo de Luhn.
- O payload PIX calcula o tamanho de cada campo EMV e remove acentos. O
  recebedor vem de `NEXT_PUBLIC_PIX_*`.
- O estado do checkout vive em memória; recarregar a página o descarta.
- O pedido guarda só um resumo do cartão (últimos 4 dígitos, titular,
  parcelas). Número completo e CVV existem apenas no formulário. Em produção,
  use a tokenização do gateway e nunca trafegue o número pelo seu backend.
- A confirmação do PIX é manual ("Já fiz o pagamento"). Com gateway real, ela
  viria de um webhook ou polling.
- A consulta de CEP chama a ViaCEP direto do navegador. Se a API falhar, o
  endereço pode ser preenchido manualmente.
