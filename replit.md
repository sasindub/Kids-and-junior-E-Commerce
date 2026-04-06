# Kids & Junior Mall

## Overview

A full-stack e-commerce website for Kids & Junior Mall, a baby and kids shop in Mawanella, Sri Lanka.

## Business Info

- **Business**: Kids & Junior Mall
- **Location**: Mawanella, Sri Lanka
- **Phone**: 074 325 7848
- **Email**: kidsandjuniormall@gmail.com

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Frontend**: React + Vite + Tailwind CSS
- **Routing**: Wouter
- **State**: React Query + Cart Context (localStorage)
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Features

### Customer Side
- Home page with hero banner and featured products
- Product listing by category (Teddy Bears, Baby Girl Clothes, Baby Boy Clothes, Toys, Baby Essentials)
- Product search and category filtering
- Product detail pages
- Shopping cart (localStorage persisted)
- Checkout form (no payment — contact-based ordering)
- Order confirmation page

### Admin Panel (at /admin)
- Dashboard with store stats (products, orders, revenue)
- Product CRUD (create, edit, delete, mark as featured)
- Order management (view details, update status)

## Routes

### Frontend
- `/` — Home page
- `/shop` — All products
- `/shop/:category` — Category products
- `/product/:id` — Product detail
- `/cart` — Shopping cart
- `/checkout` — Checkout form
- `/admin` — Admin dashboard
- `/admin/products` — Admin product management
- `/admin/orders` — Admin order management

### API (under /api)
- `GET /api/products` — List products (with category, search filters)
- `GET /api/products/featured` — Featured products
- `GET /api/products/:id` — Single product
- `POST /api/admin/products` — Create product
- `PATCH /api/admin/products/:id` — Update product
- `DELETE /api/admin/products/:id` — Delete product
- `GET /api/categories` — List categories with product counts
- `POST /api/orders` — Place order
- `GET /api/admin/orders` — List orders (with status filter)
- `PATCH /api/admin/orders/:id` — Update order status
- `GET /api/store/summary` — Store stats

## Database Schema

- `products` — id, name, description, price, image_url, category, stock, featured, created_at, updated_at
- `orders` — id, customer_name, customer_phone, customer_email, customer_address, notes, status, total_amount, items (JSONB), created_at, updated_at

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes
- `pnpm --filter @workspace/api-server run dev` — run API server locally
- `pnpm --filter @workspace/kids-mall run dev` — run frontend locally

## Product Categories

- `teddy-bears` — Teddy Bears
- `baby-girl-clothes` — Baby Girl Clothes
- `baby-boy-clothes` — Baby Boy Clothes
- `toys` — Toys
- `baby-essentials` — Baby Essentials & Accessories
