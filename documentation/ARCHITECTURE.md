# System architecture

```mermaid
flowchart TD
  U[Guest / Customer / Administrator] --> R[React Router + TypeScript UI]
  R --> C[Redux session + Fetch API client]
  C -->|HTTPS JSON| E[Express API]
  E --> M[Authentication / Role / Zod middleware]
  M --> S[Auth and commerce services]
  S --> P[Prisma ORM]
  P --> D[(PostgreSQL)]
  S --> G[Stripe test gateway]
  G -->|Signed webhook| E
  S --> N[SMTP account emails]
  E --> F[Local upload storage]
  J[Reservation expiry job] --> S
```

## Data flow: registration
Form → API POST /auth/register → Zod schema → role lookup → bcrypt password hash → user insertion → optional SMTP verification → JWT and hashed refresh session → React session state. Passwords never return in user response.

## Data flow: checkout
Cart query → server pricing → validate address ownership and coupon → serializable transaction creates order, items, payment, history, coupon reservation and stock reservation → COD consumes reserved stock immediately; online gateway creation occurs outside DB transaction → signature/capture verification or webhook → serializable settlement consumes stock exactly once → notification and order history. Expired or cancelled online checkout releases reservation; late capture enters PAYMENT_REVIEW.

## Layers
- React routes and components implement presentation; Redux manages session; fetch wrapper handles API errors and refresh single-flight.
- `app.ts` contains validated resource routes and access middleware. `auth.ts` owns identity and email tokens. `commerce.ts` owns pricing and inventory, order and payment operations. `domain.ts` contains pure money and transition rules. `config.ts` configures Prisma and environment. `server.ts` starts Express and reservation expiry scheduler.
- Prisma models map camelCase fields to snake_case SQL tables. PostgreSQL guarantees referential integrity, uniqueness and stock constraints. Serializable transactions retry P2034 conflicts.
- Monetary calculations use integer paise; database money uses decimal. Provider amount is integer minor units.

## Deployment
Same-origin Express serves static React build; HTTPS reverse proxy routes to backend. DB is private, with migration role/runtime least privilege separated for production. Persist uploads and backups. Use one replica for local demo; multi-instance production needs distributed job coordination and provider reconciliation monitoring.

## Key design trade-offs
Modular monolith over microservices reduces internship setup and deployment complexity. One payment record per order avoids duplicate settlement; multiple provider attempts may share gateway order. Product category filter supports nested hierarchy; price sort currently sorts matching products in memory, suitable for sample catalogue but should be pushed to SQL for large datasets. Search is case-insensitive name/description matching; migration includes full-text index for future query upgrade. No shared workspace package; React contracts and Zod validation are maintained separately. No Docker required locally. All decisions and open validation in DELIVERY_STATUS.md.
