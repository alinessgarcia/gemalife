# Gema Life - Clube de Assinatura de Ovos Premium

**Gema Life** é uma plataforma de assinatura de ovos premium para Cacoal-RO e região. O produto combina planos mensais, entregas programadas e fornecedores locais para oferecer ovos caipiras, cage-free e de granjas certificadas.

## Tecnologias

- Next.js 16 com App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Shadcn/ui
- Vercel
- GitHub

## Estrutura Atual

```text
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── config/
│   └── site.ts
└── shared/
    ├── lib/
    │   └── utils.ts
    └── ui/
        ├── button.tsx
        └── card.tsx
```

## Configuração Local

Clone o repositório:

```powershell
git clone https://github.com/alinessgarcia/gemalife.git
cd gemalife
```

Instale as dependências:

```powershell
npm install
```

Rode o servidor de desenvolvimento:

```powershell
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Scripts

```powershell
npm run dev
npm run build
npm run start
npm run lint
```

## Deploy

O projeto está conectado à Vercel para deploy contínuo a partir da branch principal.

- Produção: [https://gemalife.vercel.app](https://gemalife.vercel.app)
- Repositório: [https://github.com/alinessgarcia/gemalife](https://github.com/alinessgarcia/gemalife)

## Convenções

- Componentes Shadcn/ui ficam em `src/shared/ui`.
- Utilitários compartilhados ficam em `src/shared/lib`.
- O alias `@/*` aponta para `src/*`.
- O alias de componentes está configurado como `@/shared/ui`.
- O alias de utilitários está configurado como `@/shared/lib/utils`.

## Próximos Passos

- Criar a página de planos e os componentes de assinatura.
- Integrar cobrança recorrente com Asaas ou Stripe.
- Criar autenticação para clientes e administradores.
- Implementar painel administrativo para assinantes e entregas.
- Adicionar checkout funcional.
- Integrar notificações por WhatsApp.

## Publicação Manual

Depois de validar as alterações localmente:

```powershell
git add README.md components.json tsconfig.json src/app/globals.css src/app/layout.tsx src/shared/ui
git commit -m "Corrige setup do Shadcn e atualiza README"
git push
```

Desenvolvido em Cacoal-RO.
