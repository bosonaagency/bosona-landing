# Bosona — Landing Page

Production landing page for [bosona.agency](https://bosona.agency). Built with Next.js 14, Tailwind CSS, and TypeScript.

## Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 3.4 |
| Fonts | Inter Tight, JetBrains Mono (via next/font) |
| SEO | next-sitemap, JSON-LD, OG image generation |
| Deployment | Vercel (recommended) |

## Getting Started

```bash
# Prerequisites: Node.js >= 20
nvm use 20

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout, metadata, JSON-LD
│   ├── page.tsx            # Home page, FAQ/Breadcrumb schema
│   ├── globals.css         # Tailwind base, custom utilities
│   └── opengraph-image.tsx # Dynamic OG image generation
├── components/
│   ├── atoms/              # Button, Tag, Avatar, Logo, SectionLabel, SectionTitle, StatusDot
│   ├── molecules/          # SectionHeader, TestimonialCard, StatCard, CaseCard, CapabilityCard, FAQItem, ProcessStep
│   └── organisms/          # Nav, Hero, TrustStrip, Capabilities, About, SelectedWork, Process, Testimonials, FAQ, FinalCTA, Footer, ThemeToggle
├── lib/
│   └── constants.ts        # All site content, capabilities, cases, testimonials, FAQ
public/
├── favicon.svg
├── apple-touch-icon.svg
├── robots.txt
├── sitemap.xml
└── sitemap-0.xml
```

## Architecture

Follows **Atomic Design** principles:

- **Atoms** — Smallest reusable UI primitives (buttons, labels, icons)
- **Molecules** — Composed atoms forming distinct UI blocks (cards, headers)
- **Organisms** — Full page sections combining molecules with data

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | ESLint check |

Sitemap is auto-generated on `postbuild` via next-sitemap.

## Design System

Design tokens and reference components live in `Bosona Design System/`. Key rules:

- No emoji, no exclamation marks
- Paper background (#FAFAF8), not pure white
- Small radii (4–10px), minimal shadows
- No scroll-triggered animations
- Dark mode supported via class strategy

## SEO & AEO

- Full Metadata API (title, description, OG, Twitter, robots)
- JSON-LD: ProfessionalService, FAQPage, BreadcrumbList, OfferCatalog
- Dynamic OG image via Edge runtime
- Canonical URL, theme-color
- Structured FAQ for AI answer engines
- `prefers-reduced-motion` respected

## Environment

Copy `.env.example` and fill values if needed:

```bash
cp .env.example .env.local
```

## Deployment

```bash
npm run build
```

Deploy the `.next` output to Vercel, or any Node.js hosting supporting Next.js.

## License

Private. All rights reserved.
