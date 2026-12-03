# CENTRALIZE

Uma página rápida, profissional e feita para o celular que centraliza a presença digital de MEIs e pequenos negócios — e transforma visitantes em conversas diretas no WhatsApp.

> O repositório ainda se chama `cardapify` por motivos históricos. O produto é **CENTRALIZE**.

## O que é

O Centralize resolve um problema simples e caro: links, catálogos, contatos e perguntas dos clientes espalhados em lugares diferentes. Em vez de um sistema pesado, ele entrega **um único link** com tudo organizado, pronto para ser compartilhado no Instagram, no Google e no WhatsApp.

- **Foco:** clareza, velocidade, confiança e conversão para o WhatsApp.
- **Público:** MEIs, autônomos, comércios locais, salões, oficinas e serviços.
- **Não é:** um ERP, um hub de módulos ou uma plataforma com tabelas de planos confusas.

## Conversão

Todos os botões de contato abrem o WhatsApp com uma mensagem pré-preenchida. As URLs canônicas estão em `src/lib/content.ts`:

| CTA | Mensagem |
| --- | --- |
| Hero — `Quero mais clientes no WhatsApp` | Apresentação do Centralize e interesse em organizar a presença digital |
| Oferta — `Quero montar meu Centralize` | Interesse em montar a página com a Implantação Express (a partir de R$ 97) |
| Oferta — `Pedir diagnóstico rápido` | Pedido de diagnóstico de vendas e captação de clientes |
| Botão flutuante e header | Atalho permanente para o WhatsApp |

Contato: **+55 11 98886-9469**.

## Stack

- React 19 + TypeScript
- TanStack Router / TanStack Start
- Vite 8 + Tailwind CSS 4
- Nitro (output de deploy)
- PostgreSQL via Neon, com fallback local em PGlite (Postgres em WASM)
- `lucide-react` para ícones

## Começando

Requer Node 22+ (os testes usam `--experimental-strip-types`).

```bash
npm install
npm run dev
```

A aplicação sobe em `http://localhost:8080`. Se a porta estiver ocupada, pare o processo que a usa ou inicie o Vite com outra porta.

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento na porta 8080 |
| `npm run build` | Build de produção + migrações (`npm run db:migrate`) |
| `npm run build:dev` | Build em modo development |
| `npm run preview` | Serve o build local |
| `npm run preview:restart` / `preview:stop` | Gerencia o preview |
| `npm run typecheck` | Checagem de tipos (`tsc --noEmit`) |
| `npm test` | Testes de scripts e módulos |
| `npm run lint` / `npm run format` | ESLint e Prettier |
| `npm run generate-demo` | Gera dados de demonstração |
| `npm run check:auth` | Valida invariantes de autenticação |

## Estrutura

```
src/
├── components/
│   ├── landing/          # PhoneMockup (prévia da página no celular)
│   ├── shell.tsx         # Header, footer e botão "voltar ao topo"
│   └── whatsapp-float.tsx# Botão flutuante de WhatsApp
├── lib/
│   └── content.ts        # WHATSAPP, URLs de CTA, FAQ e passos
├── routes/
│   ├── index.tsx         # Landing principal (hero, oferta, como funciona, CTA)
│   ├── como.tsx          # Como funciona + dúvidas
│   ├── contato.tsx       # Formulário que abre o WhatsApp
│   └── menu.$tenantSlug.tsx # Vitrine de menu + carrinho → WhatsApp
└── styles.css            # Tokens --cfy-* e componentes .cfy-*
server/                    # Middlewares de API e OG
scripts/                   # Build, migrações, preview e validações
```

## Páginas

- `/` — landing comercial: hero, prova social, **Implantação Express**, como funciona e CTA final.
- `/como` — três passos e dúvidas frequentes.
- `/contato` — formulário simples que monta a mensagem no WhatsApp.
- `/menu/:tenantSlug` — vitrine de cardápio com carrinho e pedido finalizado no WhatsApp.

## Design system

Os tokens vivem em `src/styles.css` (`:root`):

- `--cfy-bg: #fbfbfd`, `--cfy-ink: #111113`
- `--cfy-emerald: #0f5132`, `--cfy-emerald-mid: #198754`
- `--cfy-border`, `--cfy-radius*`, `--cfy-shadow-*`, `--cfy-font`

Componentes reutilizáveis usam o prefixo `cfy-`: `.cfy-btn`, `.cfy-badge`, `.cfy-hero`, `.cfy-section`, `.cfy-offer`, `.cfy-wa-float`. Prefira esses tokens e classes ao adicionar UI nova.

**Tema:** o botão no header alterna light/dark (`localStorage: centralize-theme`). Sem escolha prévia, o site segue `prefers-color-scheme`. O tema escuro é aplicado por `html[data-theme="dark"]`, que sobrescreve os tokens acima.

## Configuração

- `DATABASE_URL` — quando definida, usa Neon; sem ela, o app funciona com PGlite local (o `db:migrate` é ignorado quando não há URL).
- `.grok/app-env.json` — opcional; aceita apenas chaves `VITE_*` e é usada pelos scripts `dev`, `build` e `preview`. Valores do `process.env` têm precedência.
- `VITE_AUTH_ENABLED` — controle de autenticação; o padrão do workspace é desligado.
- `GROK_PROJECT_ID` — distingue preview do workspace e app deployado.

## Deploy

O `vercel.json` define a instalação com `npm install --omit=dev`. O build gera o output Nitro em `.vercel/output` e roda as migrações quando `DATABASE_URL` está disponível.

## Testes e ressalvas

`npm run typecheck` e `npm run build` são a verificação principal. Alguns testes em `scripts/` dependem de arquivos do ambiente de workspace (por exemplo `.grok/skills/og/references`) e podem falhar em um clone limpo fora desse ambiente; isso não afeta a aplicação.
