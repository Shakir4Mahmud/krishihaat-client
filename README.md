# 🌾 KrishiHaat

**Farm-to-Home Harvest Pre-Order Platform**

KrishiHaat lets verified farmer groups in Bangladesh sell an upcoming harvest directly to city buyers before it is picked. Buyers pre-order by the kilogram and pay online. Farmers know the demand early, and buyers get fresh, traceable produce without middlemen.

## 🔗 Links

| What | Link |
|---|---|
| Live site | https://krishihaat-client-eta.vercel.app |
| Live API | https://krishihaat-server-eosin.vercel.app/api/health |
| Client code | https://github.com/Shakir4Mahmud/krishihaat-client |
| Server code | https://github.com/Shakir4Mahmud/krishihaat-server |

## 🔑 Test Accounts

| Role | Email | Password |
|---|---|---|
| Admin | `admin@krishihaat.test` | `Demo@123` |
| Operator (verified) | `operator1@krishihaat.test` | `Demo@123` |
| Buyer | `buyer@krishihaat.test` | `Demo@123` |

Payment runs in **SSLCommerz sandbox** mode, so no real money is charged.

## ✨ Key Features

**Buyer**
- Browse open harvest batches with server-side search, filter, sort and pagination
- Pre-order in kg with a live price summary and pay with SSLCommerz
- Track orders and see payment history

**Operator (farmer group)**
- Create and manage harvest batches after admin verification
- See the buyer list of each batch
- Move a batch from Open to Dispatched to Delivered, or cancel it

**Admin**
- Manage crops (add, edit, activate, delete)
- Verify operators and view users, batches and transactions
- Analytics with stats cards and a chart

**AI (Google Gemini, server side only)**
- Harvest assistant that recommends batches from the live database
- Batch description writer for operators

**Security and reliability**
- BetterAuth login (email and Google) with JWT and role-based middleware
- Payment is verified with SSLCommerz before an order is confirmed
- Atomic stock update, so a batch can not be oversold

**Design**
- Animated hero slider and cards, responsive layout, dark mode, Bangla / English toggle

## 🛠️ Tech Stack

Next.js (App Router), React, Tailwind CSS, Framer Motion.

## 📦 NPM Packages

| Package | Use |
|---|---|
| `next`, `react`, `react-dom` | Application framework |
| `better-auth` | Authentication |
| `framer-motion` | Animation |
| `lucide-react` | Icons |
| `recharts` | Admin chart |
| `sonner` | Toast messages |
| `clsx` | Conditional class names |
| `tailwindcss` | Styling |
| `eslint` | Code checking |

## 🚀 Run Locally

```bash
git clone https://github.com/Shakir4Mahmud/krishihaat-client
cd krishihaat-client
npm install
npm run dev
```

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Open http://localhost:3000. The server must be running too.