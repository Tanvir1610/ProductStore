# ProductStore

A production-grade full-stack product catalog built with **Next.js 14**, **Supabase**, and **TypeScript**. Features server-side rendering, real-time database, auth, cart, search, filters, and pagination.

![ProductStore](https://i.imgur.com/placeholder.png)

---

## Tech Stack

| Layer | Technology | Why |
|---|---|---|
| Framework | **Next.js 14** (App Router) | Server Components + API routes in one project — no separate backend |
| Database | **Supabase (PostgreSQL)** | Instant REST + realtime, Row Level Security, built-in Auth |
| State | **Zustand** | Lightweight cart state with localStorage persistence |
| Styling | **Tailwind CSS** | Utility-first, no runtime CSS-in-JS overhead |
| Fonts | **Syne + DM Sans** | Distinctive display + clean body — avoids generic AI aesthetics |
| Validation | **Zod** | Runtime type safety at API boundaries |
| Notifications | **Sonner** | Minimal toast library with zero config |

---

## Features

- **Product Catalog** — 190+ products with images, ratings, stock, discounts
- **Server-side Filtering** — category, price range, min rating, sort order — all via URL params (shareable/bookmarkable)
- **Debounced Search** — 400ms debounce → navigates to `/search?q=` (no redundant API calls)
- **Product Detail** — image carousel, quantity stepper, related products, trust signals
- **Cart** — Zustand + localStorage persistence, slide-out drawer, full cart page with order summary
- **Auth** — Supabase email/password + magic link, session managed via SSR cookies
- **Pagination** — URL-based, SEO-friendly, works without JavaScript
- **Skeleton Loaders** — animated shimmer for all loading states
- **RLS Security** — users can only access their own cart/orders

---

## Project Structure

```
src/
├── app/                        # Next.js App Router
│   ├── api/
│   │   ├── products/           # GET /api/products (paginated + filtered)
│   │   │   ├── route.ts
│   │   │   ├── [id]/route.ts   # GET /api/products/:id
│   │   │   └── categories/     # GET /api/products/categories
│   │   ├── search/route.ts     # GET /api/search?q=
│   │   ├── cart/route.ts       # GET|POST|DELETE /api/cart
│   │   └── auth/callback/      # Supabase OAuth/magic-link callback
│   ├── products/[id]/page.tsx  # Product detail (SSR, generateMetadata)
│   ├── search/page.tsx         # Search results (RSC)
│   ├── cart/page.tsx           # Full cart page
│   ├── auth/login/page.tsx     # Auth page
│   ├── layout.tsx              # Root layout (Navbar, CartDrawer, Toaster)
│   ├── page.tsx                # Home (HeroBanner + FilterBar + ProductGrid)
│   ├── loading.tsx             # Suspense fallback
│   ├── error.tsx               # Error boundary
│   └── not-found.tsx           # 404 page
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Fixed header with search + cart button
│   │   └── HeroBanner.tsx      # Hero section with animated stats
│   ├── product/
│   │   ├── ProductCard.tsx     # Optimistic add-to-cart, lazy image, badges
│   │   ├── ProductGrid.tsx     # Server Component — fetches + renders grid
│   │   ├── ProductGridSkeleton.tsx
│   │   ├── ProductDetail.tsx   # Image carousel, qty stepper, trust signals
│   │   ├── RelatedProducts.tsx # Server Component — same category
│   │   ├── SearchResults.tsx   # Server Component — search output
│   │   ├── FilterBar.tsx       # Category pills, sort, price/rating filters
│   │   ├── Pagination.tsx      # URL-based pagination component
│   │   └── EmptyState.tsx
│   ├── cart/
│   │   ├── CartDrawer.tsx      # Slide-out panel, keyboard accessible
│   │   └── CartPage.tsx        # Full cart with order summary
│   └── ui/
│       ├── index.tsx           # Button, Badge, StarRating, Skeleton
│       └── SearchBar.tsx       # Debounced search with Loader indicator
│
├── hooks/
│   ├── useDebounce.ts          # Generic debounce
│   └── useProducts.ts          # Client-side pagination hook
│
├── lib/
│   ├── supabase/
│   │   ├── client.ts           # Browser client (SSR-safe)
│   │   ├── server.ts           # Server client (cookies)
│   │   └── middleware.ts       # Session refresh
│   ├── api.ts                  # Typed fetch wrapper
│   └── utils.ts                # cn, formatPrice, discountedPrice, etc.
│
├── store/
│   └── cart.ts                 # Zustand cart with localStorage persist
│
├── types/
│   └── index.ts                # All shared TypeScript interfaces
│
└── middleware.ts               # Supabase session refresh on every request

supabase/
└── migrations/
    └── 001_initial_schema.sql  # Products, cart_items, orders + RLS policies

scripts/
└── seed.ts                     # Fetches dummyjson → upserts into Supabase
```

---

## Quick Start

### 1. Clone and install

```bash
git clone https://github.com/yourname/productstore.git
cd productstore
npm install
```

### 2. Create Supabase project

1. Go to [supabase.com](https://supabase.com) → **New project**
2. Wait ~2 minutes for provisioning
3. Go to **Settings → API** and copy:
   - Project URL
   - `anon` public key
   - `service_role` secret key

### 3. Configure environment

```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Run the database migration

In your Supabase dashboard → **SQL Editor**, paste and run the contents of:
```
supabase/migrations/001_initial_schema.sql
```

Or with the Supabase CLI:
```bash
npx supabase db push
```

### 5. Seed the database

```bash
npx tsx scripts/seed.ts
```

This fetches all products from dummyjson.com and upserts them into your Supabase `products` table. Takes ~10 seconds.

### 6. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Key Technical Decisions

### Why Next.js 14 App Router (not Pages Router)?

Server Components let us fetch data on the server with zero client-side JS for the static parts. `ProductGrid`, `RelatedProducts`, and `SearchResults` are all pure Server Components — they never ship their data-fetching code to the browser. This gives us smaller bundles, better SEO, and no loading flash for the initial render.

### Why URL-based filters (not React state)?

Filters stored in URL searchParams are shareable, bookmarkable, and work with the browser back button. They also enable Next.js to cache filtered pages at the CDN edge via `next: { revalidate: 60 }`.

### Why Zustand for cart (not Redux)?

The cart is UI-only client state — it doesn't need to be synced across tabs or persisted server-side (for anonymous users). Zustand + `persist` middleware gives us localStorage sync in ~5 lines of code vs. Redux's boilerplate. For authenticated users, the cart is synced to Supabase via the `/api/cart` endpoint.

### Why Supabase Row Level Security?

RLS enforces data isolation at the database level — even if the API had a bug, users physically cannot read another user's cart or orders. The policies are in the migration file and version-controlled alongside the application code.

### Why `next: { revalidate: 60 }` (not `cache: 'no-store'`)?

Product data doesn't change by the second. A 60-second stale-while-revalidate window means the first request per minute hits Supabase; all subsequent requests in that window are served from Next.js's built-in data cache. For search results we use `cache: 'no-store'` because query results must always be fresh.

---

## API Reference

```
GET  /api/products                          List products (paginated + filtered)
     ?page=1&pageSize=20
     &category=smartphones
     &minPrice=100&maxPrice=500
     &minRating=4
     &sortBy=price_asc|price_desc|rating|newest
     &query=iphone

GET  /api/products/:id                      Single product

GET  /api/products/categories               All distinct categories

GET  /api/search?q=iphone                   Full-text search (title, brand, category, description)

GET  /api/cart                              Get user's cart (auth required)
POST /api/cart   { productId, quantity }    Add / increment item (auth required)
DELETE /api/cart { productId }              Remove item (auth required)

GET  /api/auth/callback                     Supabase OAuth/magic-link callback
```

---

## Deployment

### Vercel (recommended)

```bash
npm install -g vercel
vercel
```

Set the same environment variables in the Vercel dashboard under **Settings → Environment Variables**.

Update `NEXT_PUBLIC_APP_URL` to your production URL.

In Supabase dashboard → **Authentication → URL Configuration**, add your production URL to:
- Site URL
- Redirect URLs

### Docker

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
EXPOSE 3000
CMD ["node", "server.js"]
```

---

## Future Improvements

| Feature | Approach |
|---|---|
| Checkout | Stripe Payment Intents + webhooks to update `orders.status` |
| Auth provider | Add Google/GitHub OAuth via Supabase dashboard (zero code change) |
| Wishlist | `wishlists` table with same RLS pattern as cart |
| Reviews | `reviews` table, aggregate rating on product update |
| Real-time cart | Supabase Realtime subscription for multi-tab sync |
| Image CDN | Supabase Storage + transform API for resized thumbnails |
| E2E tests | Playwright for critical flows (add to cart → checkout) |
| Analytics | Vercel Analytics + custom events for funnel tracking |
| Caching | Redis (Upstash) for category counts and featured products |

---

## License

MIT
