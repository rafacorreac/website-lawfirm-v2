# Website — Escritório de Advocacia (v2)

Site institucional para escritório de advocacia brasileiro. Segunda iteração do projeto, com foco em prova social (marquee de estatísticas), vitrine de áreas de atuação e blog de artigos jurídicos.

**Demo:** https://website-lawfirm-v2.vercel.app

---

## Stack

- **Next.js 16** (App Router) + **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** — animações de entrada e transições de seção
- **lucide-react** — ícones
- Deploy em **Vercel**

## O que o projeto demonstra

- Rotas dinâmicas com App Router: áreas de atuação (`/areas/[slug]`) e artigos (`/artigos/[slug]`)
- Composição por seções desacopladas (Hero, Sobre, vitrine de áreas, prévia de advogados, marquee de estatísticas, CTA de contato)
- Página de listagem de advogados e de contato dedicadas
- Botão flutuante de WhatsApp para conversão
- Layout responsivo e animado, com identidade sóbria adequada ao setor jurídico

## Estrutura

```
app/
  page.tsx            # home
  advogados/          # equipe
  areas/[slug]/       # áreas de atuação (rota dinâmica)
  artigos/            # blog + artigos/[slug]
  contato/
components/
  layout/             # Navbar, Footer
  sections/           # Hero, Sobre, AreasShowcase, AdvogadosPreview, Artigos, StatsMarquee, ContatoCta
  WhatsAppFab.tsx
```

## Rodando localmente

```bash
npm install
npm run dev
# http://localhost:3000
```

---

*Projeto de portfólio — desenvolvimento front-end com Next.js.*
