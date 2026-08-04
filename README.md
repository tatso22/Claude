# Terrace Classics

A vintage football shirt reselling e-shop built with Next.js (App Router),
TypeScript, and Tailwind CSS.

## Features

- Product catalog of vintage football shirts (club, season, brand, size,
  condition, price) defined in `src/lib/products.ts`
- Shop page with filtering (club, season, size, type) and sorting
- Product detail pages with related items
- Cart with quantity management, persisted to `localStorage`
- Stripe Checkout (test mode) for payment — server-side price calculation,
  so the client never dictates what gets charged
- Placeholder jersey artwork generated as inline SVG (no stock photos needed)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Configuring payments (Stripe test mode)

Checkout requires a Stripe secret key. Copy `.env.example` to `.env.local`
and fill in your **test mode** keys from the
[Stripe dashboard](https://dashboard.stripe.com/test/apikeys):

```bash
cp .env.example .env.local
```

```
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Without a key set, the site still works end-to-end (browsing, filtering,
cart) — only the final "Checkout" button will show an error until a key is
configured.

Use Stripe's [test card numbers](https://stripe.com/docs/testing) (e.g.
`4242 4242 4242 4242`, any future expiry, any CVC) to complete a test
purchase.

## Managing inventory

Shirts are defined as a static array in `src/lib/products.ts`. Add, edit,
or remove entries there — each product needs a unique `id` and `slug`.
This is intentionally simple for an MVP; swap in a database-backed catalog
(e.g. Postgres via Prisma) later if you need an admin UI or larger
inventory.

## Project structure

```
src/
  app/                 routes (home, shop, product detail, cart, checkout, about)
  app/api/checkout/    Stripe Checkout Session API route
  components/          UI components (header, footer, product card, cart panel)
  context/CartContext  cart state, persisted to localStorage
  lib/products.ts      product catalog data
  lib/types.ts         Product type definitions
  lib/stripe.ts         server-side Stripe client
```

## Deploying

Deploys cleanly to [Vercel](https://vercel.com/new) or any Next.js host.
Set the same environment variables from `.env.example` in your hosting
provider's dashboard, using **live** Stripe keys for production.
