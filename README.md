# Commerce Platform - Multi-Tenant SaaS E-commerce

A production-ready multi-tenant SaaS e-commerce platform similar to Shopify.

## Features

- **Multi-Tenant Architecture**: Each merchant gets their own isolated store
- **Authentication & Authorization**: Role-based access control with granular permissions
- **Product Management**: Products with variants, inventory tracking, collections
- **Order Management**: Full order workflow from pending to delivered
- **Customer Management**: Customer profiles with addresses and order history
- **Storefront**: Public-facing store pages for each merchant
- **Shopping Cart & Checkout**: Persistent cart with secure checkout
- **Payments**: Stripe integration for customer payments
- **SaaS Billing**: Subscription plans (Starter, Growth, Pro)
- **Analytics Dashboard**: Sales metrics and reporting
- **Platform Admin**: Super admin dashboard for managing merchants

## Tech Stack

- **Framework**: Next.js 16+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui components
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: NextAuth.js v5 (Auth.js)
- **Payments**: Stripe
- **Validation**: Zod
- **Forms**: React Hook Form

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL database
- Stripe account (for payments)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your credentials:
   - `DATABASE_URL`: PostgreSQL connection string
   - `AUTH_SECRET`: Random secret for session encryption (min 32 chars)
   - `STRIPE_SECRET_KEY`: Stripe secret key
   - `STRIPE_PUBLISHABLE_KEY`: Stripe publishable key
   - `STRIPE_WEBHOOK_SECRET`: Stripe webhook signing secret

4. Generate Prisma client:
   ```bash
   npm run db:generate
   ```

5. Run database migrations:
   ```bash
   npm run db:migrate
   ```

6. Seed the database (optional, for development):
   ```bash
   npm run db:seed
   ```

7. Start development server:
   ```bash
   npm run dev
   ```

8. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/                      # Next.js App Router
│   ├── (marketing)/          # Public marketing pages
│   ├── (auth)/               # Authentication pages
│   ├── dashboard/            # Merchant dashboard
│   ├── admin/                # Platform admin
│   ├── store/[slug]/         # Public storefronts
│   └── api/                  # API routes
├── components/
│   ├── ui/                   # shadcn/ui components
│   ├── dashboard/            # Dashboard components
│   └── storefront/           # Storefront components
├── features/                 # Feature modules
│   ├── products/
│   ├── orders/
│   ├── customers/
│   └── ...
├── lib/
│   ├── auth/                 # Authentication logic
│   ├── db/                   # Database client
│   ├── permissions/          # Authorization logic
│   ├── payments/             # Payment services
│   └── validation/           # Zod schemas
└── types/                    # TypeScript types

prisma/
├── schema.prisma             # Database schema
├── migrations/               # Database migrations
└── seed.ts                   # Seed data
```

## Database Schema

The platform uses a multi-tenant architecture:

```
User → Membership → Organization → Store
                                      ├── Products
                                      ├── Customers
                                      ├── Orders
                                      └── Settings
```

Key concepts:
- Users belong to Organizations via Memberships
- Organizations own Stores
- All store data is scoped to the store ID
- Permissions are defined per role and checked on every operation

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run db:generate` - Generate Prisma client
- `npm run db:migrate` - Run database migrations
- `npm run db:seed` - Seed database with test data
- `npm run db:studio` - Open Prisma Studio
- `npm test` - Run tests
- `npm run test:e2e` - Run end-to-end tests

## Testing Tenant Isolation

The platform includes comprehensive tenant isolation tests. To verify:

1. Create two test stores with different users
2. Attempt to access Store B's data while authenticated as Store A's user
3. All requests should be rejected with authorization errors

## Security

- Server-side authorization on all mutations
- Tenant isolation enforced at database query level
- Input validation with Zod schemas
- SQL injection protection via Prisma ORM
- XSS prevention via React escaping
- CSRF protection via NextAuth
- Secure password hashing with bcrypt
- Stripe webhook signature verification

## Deployment

### Vercel

1. Push code to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy

### Database Migrations (Production)

```bash
npm run db:migrate:prod
```

### Stripe Webhooks

Configure webhook endpoint: `https://your-domain.com/api/webhooks/stripe`

Events to subscribe to:
- `payment_intent.succeeded`
- `payment_intent.payment_failed`
- `customer.subscription.created`
- `customer.subscription.updated`
- `customer.subscription.deleted`
- `invoice.paid`

## License

MIT
