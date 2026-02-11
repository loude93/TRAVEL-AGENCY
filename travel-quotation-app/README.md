# Travel Agency Web App

Next.js + TypeScript + Prisma implementation for a travel agency workflow with Moroccan VAT on margin.

## Stack
- **Frontend**: Next.js App Router + React + TailwindCSS
- **Backend**: Next.js API routes
- **Database**: PostgreSQL with Prisma ORM
- **PDF**: jsPDF
- **Auth**: JWT login endpoint (ready to swap with NextAuth)

## Core Features Implemented
- Client management CRUD with balance and secure field placeholders (`ecuCardInfo`).
- Supplier management CRUD with service type, pricing, and balance tracking fields.
- Quotation creation using multiple services, margin + VAT(20% on margin) calculation.
- Quotation PDF export endpoint.
- Quotation approval that auto-converts to booking.
- Booking payment tracking (partial/full) for client and supplier payments.
- Accounting ledger entries + VAT JSON report endpoint for DGI-style integration.
- Dashboard KPIs and notifications panel.
- Mobile-responsive layout across all pages.

## Database Models
See `prisma/schema.prisma` for:
- `Client`, `Supplier`, `Quotation`, `QuotationItem`, `Booking`, `Payment`, `Accounting`, `Notification`, `User`.

## Local Setup
1. Copy env values:
   ```bash
   cp .env.example .env
   ```
2. Install deps:
   ```bash
   npm install
   ```
3. Generate and migrate Prisma:
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   npm run seed
   ```
4. Run app:
   ```bash
   npm run dev
   ```
5. Login with seeded account:
   - `admin@travel.local`
   - `admin123`

## API Overview
- `POST /api/auth/login`
- `GET/POST /api/clients`, `PUT/DELETE /api/clients/:id`
- `GET/POST /api/suppliers`, `PUT/DELETE /api/suppliers/:id`
- `GET/POST /api/quotations`, `PUT/DELETE /api/quotations/:id`
- `POST /api/quotations/:id/approve`
- `GET /api/quotations/:id/pdf`
- `GET /api/bookings`, `PUT /api/bookings/:id`
- `GET/POST /api/payments`
- `GET /api/dashboard`
- `GET /api/notifications`
- `GET /api/accounting-report`

## Deployment
- Deploy app on Vercel.
- Use Neon/PlanetScale PostgreSQL.
- Set `DATABASE_URL` + `JWT_SECRET` env vars.
