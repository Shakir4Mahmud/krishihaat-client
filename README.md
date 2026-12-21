# KrishiHaat Client

Next.js 16 App Router client for the KrishiHaat farm-to-home harvest pre-order platform.

**Deployment:** pending. Live URL will be added after deployment.

## What this app does

- Public home, crops, batches, batch detail, AI assistant, and about pages.
- Server-side browse controls (search, crop/category/district filters, sort, 9-per-page pagination) driven by the Express API.
- Buyer, operator, and admin dashboards with role-aware navigation and data fetching.
- Pre-order checkout with SSLCommerz sandbox or local simulated payment callbacks.
- Loading, error, not-found, empty, and toast states for a complete review flow.

## Setup

```bash
cd client
npm install
cp .env.example .env.local
# NEXT_PUBLIC_API_URL should point at the Express API, e.g. http://localhost:5000/api
npm run dev
```

Open `http://localhost:3000`. The API must be running; see `../server/README.md` for MongoDB, seed data, and credentials.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Next.js development server |
| `npm run build` | Production build (Cache Components enabled) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint (Next.js config) |

## Environment

Only one browser-safe variable is used:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

`NEXT_PUBLIC_SITE_URL` is only used to resolve absolute metadata URLs; set it to the deployed origin at release time. The JWT is stored in session storage by `src/lib/api.js` and sent as `Authorization: Bearer <token>`. No secret keys belong in the client; Gemini, ImgBB, and SSLCommerz credentials stay server-only. Photo uploads are resized in the browser and posted to the API upload proxy, which returns the hosted ImgBB URL.

## Route map

```text
/                         Home
/crops                    Crop catalog
/batches                  Browse with search/filter/sort/pagination
/batches/[id]             Batch detail and pre-order
/ai                       Grounded AI assistant
/about                    About KrishiHaat
/login, /register         Credential auth
/auth/google/callback     Google OAuth handoff
/payment/{mock,success,fail,cancel,help}
/dashboard                Role redirect
/dashboard/user           Buyer overview
/dashboard/user/orders    Buyer orders and reviews
/dashboard/user/payments  Buyer payment history
/dashboard/operator       Operator overview
/dashboard/operator/new-batch
/dashboard/operator/batches
/dashboard/operator/batches/[id]
/dashboard/admin          Admin aggregation overview
/dashboard/admin/crops    Crop CRUD
/dashboard/admin/users    Operator verification
/dashboard/admin/batches  All batches
/dashboard/admin/transactions
/dashboard/profile        Shared profile editor
```

`app/loading.js`, `app/error.js`, `app/global-error.js`, and `app/not-found.js` provide global states; dashboard layouts guard routes by role.

## Next.js 16 notes

- `cacheComponents` and `partialPrefetching` are enabled in `next.config.mjs`.
- Dynamic route params are awaited.
- Client hooks that read the URL (`useSearchParams`, `usePathname`) are wrapped in `<Suspense>`.
- Clock reads use `useSyncExternalStore` so prerendering stays deterministic.
- `next/image` is used through a shared `CropImage` component with configured remote image patterns.
- Seed photos live in `public/images/products` (one per crop) and `public/images/batches` (one unique photo per batch). Batch photo sources are listed in `public/images/batches/CREDITS.md`.

## Demo credentials

Seeded by the server:

| Role | Email | Password |
| --- | --- | --- |
| Admin | `admin@krishihaat.test` | `Demo@123` |
| Operator | `operator1@krishihaat.test` | `Demo@123` |
| Buyer | `buyer@krishihaat.test` | `Demo@123` |

## Quality checks

```bash
npm run lint
npm run build
```

Both pass at last check (build generates 30 routes).
