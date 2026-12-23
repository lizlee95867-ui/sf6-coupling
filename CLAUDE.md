# CLAUDE.md

Project guide for **SF6 Couplings** (`https://sf6couplings.com`).

## Commands
- `pnpm dev` — Start dev server on port 5790
- `pnpm build` — Build production bundle (`output: "standalone"`)
- `pnpm lint` — Run ESLint
- `pnpm test` — Run Vitest test suite

## Architecture
- **Framework**: Next.js 16 App Router, React 19, TypeScript 5.9, Tailwind CSS v4, shadcn/ui (Radix primitives).
- **Product Data**: `data/catalog-products.json` + helpers/sections in `lib/catalog.ts`. Product photos & CAD drawings live in `public/products/<slug>/`.
- **Main Routes**:
  - `/` — Homepage catalog grid (`app/page.tsx`)
  - `/catalog` — Filterable catalog (`app/catalog/page.tsx`)
  - `/products/[slug]` — Product detail with photo/CAD drawing switcher (`app/products/[slug]/page.tsx`)
  - `/cross-reference` — OEM & thread cross-reference table (`app/cross-reference/page.tsx`)
  - `/match-by-photo` — Coupling/port photo match form (`app/match-by-photo/page.tsx`)
  - `/know-how` & `/posts/[slug]` — Technical articles backed by optional WordPress REST API (`lib/wordpress.ts`)
- **API Routes**:
  - `/api/inquiry` — Proxies form inquiries
  - `/api/revalidate` — WordPress cache revalidation webhook
  - `/api/og` — Dynamic OpenGraph image generation
- **Config**: `site.config.ts`, `next.config.ts`, `app/sitemap.ts`, `app/robots.txt`.
