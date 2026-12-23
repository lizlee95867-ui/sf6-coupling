# SF6 Couplings (`sf6couplings.com`)

Industrial SF6 gas handling & GIS fittings catalog built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

## Key Features

- **Product Catalog (`/catalog`, `/products/[slug]`)**: 79 stocked DILO-compatible self-sealing couplings (DN6, DN8, DN20, DN40), OEM switchgear adapters, CGA 590 / DIN 477 cylinder connections, ball valves, soldering/welding unions, and adapter kits — complete with photos and CAD dimension drawings (`data/catalog-products.json` & `public/products/`).
- **OEM Cross-Reference & Thread Chart (`/cross-reference`)**: Searchable & printable thread specification guide.
- **Match by Photo (`/match-by-photo`)**: Photo & caliper dimension submission tool for port identification.
- **Quote Cart**: Persistent client-side RFQ cart accessible from the top bar and every product page.
- **Know-How (`/know-how`, `/posts/[slug]`)**: Technical articles fetched from headless WordPress (graceful fallback when WordPress is not connected).

## Local Development

```bash
pnpm install
pnpm dev
```

Runs by default on `http://localhost:5790`.

## Scripts

- `pnpm dev` — Start development server (port 5790)
- `pnpm build` — Build standalone production bundle
- `pnpm start` — Start production server
- `pnpm lint` — Run ESLint
- `pnpm test` — Run Vitest unit tests
