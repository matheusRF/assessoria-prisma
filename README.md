# Prisma Assessoria Jurídica — Landing Page

Landing page moderna, responsiva e animada para o escritório **Prisma Assessoria Jurídica**, construída seguindo o design system fornecido (paleta cobre/navy, tipografia Yeseva One + Josefin Sans, atmosfera de "fumaça" colorida).

## Stack

- **Vite 5** + **React 18** + **TypeScript**
- **Tailwind CSS 3** (design system customizado)
- **Framer Motion 11** (animações de scroll, hover, logo)
- **Lucide React** (ícones)

## Estrutura

```
prisma-landing/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── Differentials.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Logo.tsx              ← Logo SVG animado (path drawing)
│   │   ├── PracticeAreas.tsx
│   │   ├── ScrollProgress.tsx
│   │   ├── SmokeBackground.tsx   ← Atmosfera animada (blobs)
│   │   ├── Testimonials.tsx
│   │   └── WhatsAppFloat.tsx
│   ├── lib/
│   │   └── motion.ts             ← Variants reutilizáveis
│   ├── styles/
│   │   └── globals.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── tailwind.config.ts
└── package.json
```

## Como rodar

```bash
cd prisma-landing
npm install
npm run dev
```

Abre em `http://localhost:5173`.

Para build de produção:

```bash
npm run build
npm run preview
```

## Design System

### Cores

| Token | Valor | Uso |
|-------|-------|-----|
| `prisma-copper` | `#a14a0d` | Cor primária / CTAs |
| `prisma-copper-light` | `#c95f1a` | Hover / destaques |
| `prisma-brown` | `#5f2b19` | Profundidade quente |
| `prisma-dark-brown` | `#3a2a25` | Backgrounds secundários |
| `prisma-navy` | `#27363f` | Backgrounds frios |
| `prisma-mist` | `#a0b4c6` | Texto secundário |
| `prisma-ink` | `#0d0f12` | Background base |
| `prisma-paper` | `#fafaf7` | Texto primário |

### Tipografia

- **Yeseva One** — Títulos / display
- **Josefin Sans** — Corpo / UI

## Acessibilidade

- HTML semântico (`<header>`, `<main>`, `<section>`, `<footer>`)
- Skip link para leitores de tela
- `aria-label` em ícones e ações
- Hierarquia correta de headings (H1 único, H2 por seção)
- `prefers-reduced-motion` respeitado em CSS
- Contraste mínimo 4.5:1 garantido

## SEO

- Meta tags Open Graph e descrição
- `lang="pt-BR"`
- `alt` em todas imagens
- Estrutura de heading semântica

## Animação de logo

O componente `<Logo />` desenha o triângulo + 5 raios via `pathLength` em SVG, com stagger entre triângulo → raios → texto. Versão estática disponível via prop `animated={false}`.
