# NovaCart

A single-vendor multi-category e-commerce internship project. React 18 + TypeScript + Vite, Node.js + Express + TypeScript, PostgreSQL + Prisma 6. This archive contains source code, SQL migration, seed data, customer and admin portals, tests, an API collection and documentation. It is a development submission, not a verified production release.

## Start here (Windows, macOS or Linux)

1. Install Node.js 22 LTS (20.19+ supported by the declared project), npm, PostgreSQL 16 or later, and optionally pgAdmin. Extract the archive and open a terminal in the `NovaCart` directory. Internet access is required for the first npm install.
2. In pgAdmin Query Tool connected to the **postgres** database as a PostgreSQL administrator, run these statements separately:

```sql
CREATE ROLE novacart_app LOGIN PASSWORD 'novacart_dev';
CREATE DATABASE novacart_db OWNER novacart_app;
```

   The above password is a local development example only. If you use a different password, URL-encode special characters in `DATABASE_URL`. PostgreSQL must be listening on port 5432. Do not run these statements against an existing business database.
3. Copy the sample environment files. On PowerShell:

```powershell
Copy-Item apps/backend/.env.example apps/backend/.env
Copy-Item apps/frontend/.env.example apps/frontend/.env
```

   On Bash:

```bash
cp apps/backend/.env.example apps/backend/.env
cp apps/frontend/.env.example apps/frontend/.env
```

4. Run the following in the project root:

```bash
npm install
npm run db:generate
npm run db:deploy
npm run db:seed
npm run dev
```

Use `db:deploy` for the supplied migration. `db:migrate` is intended for developers creating new migrations and may require a separate PostgreSQL shadow database/CREATE DATABASE permission. Never use a destructive reset on real data. `npm install` generates the lockfile; it was not pre-generated because dependencies could not be fetched in the authoring environment.

5. Open http://localhost:5173 for the store and http://localhost:5173/admin/login for administration. Swagger: http://localhost:5000/api/docs ; API health: http://localhost:5000/health .

| Local demo role | Email | Password |
|---|---|---|
| Customer | customer@novacart.test | NovaCustomer!2026 |
| Administrator | admin@novacart.test | NovaAdmin!2026 |

**Never publish these credentials or the development database/secret to a public environment.** Seed demo accounts use fictional addresses and merchandise. The seed creates 10 customer accounts, 1 administrator, 100 products, 200 variants, 40 categories (10 main and 30 subcategories), 25 brands, 5 coupons and 5 banners. It deliberately does not fabricate paid orders or approved reviews; create them using the app during demonstration. Re-running the seed preserves existing stock and passwords.

## Demo sequence

Sign in as customer; browse a product; add to bag; use WELCOME10 if eligible; select a delivery address; select COD; place order. Open admin portal in another browser profile. Find the order, progress through PROCESSING, PACKED, SHIPPED, DELIVERED. COD is recorded as settled on simulated delivery. Return to customer, see tracking, download PDF receipt, write review, request eligible return. Moderate review and process return in admin. Use the payments screen to request a refund. For COD, record completion only after actual/manual simulated refund is explicitly confirmed. Reports use data from PostgreSQL. This is a demonstration flow, not real shipping.

## Stripe and SMTP

COD requires no external credentials. Online payments use Stripe **test mode only**, with hosted Checkout. Set `STRIPE_SECRET_KEY=sk_test_...` and `STRIPE_WEBHOOK_SECRET=whsec_...` in `apps/backend/.env`. No publishable key is required because the browser redirects to Stripe's hosted page. See [Stripe test setup](documentation/STRIPE_TEST_SETUP.md) for local webhook forwarding, test cards, refunds, and limitations. Existing Razorpay orders cannot be migrated into Stripe sessions; use a clean demonstration database or reconcile historical orders separately.

SMTP is optional. Without SMTP, password recovery and email verification expose a development-only link (not in production). Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD and EMAIL_FROM for delivery. Order updates are in-app; automated order email is not included. Product images are local category illustrations plus admin uploads; production uploads require persistent storage.

## Tests and build

```bash
npm test                  # pure pricing/status unit tests
npm run build             # Prisma generate + TypeScript + Vite builds
# Use a disposable local database, not real business data:
# PowerShell: $env:ALLOW_DB_TESTS='true'
# Bash: export ALLOW_DB_TESTS=true
npm run test:integration  # DB-backed registration, authorization, COD, idempotency, cancellation
npx playwright install chromium
npm run test:e2e           # customer checkout and admin sign-in
```

The GitHub Actions workflow provisions a test PostgreSQL instance and runs the full suite after you upload the repository. It has not been executed here. No GitHub repository was remotely created. Git setup: `git init`, `git add .`, `git commit -m "Initial NovaCart project"`, create a private repository in GitHub and add its actual remote URL before pushing. Do not commit `.env`, uploads or dependencies.

## Production-style same-origin build

`npm run build`, configure backend environment for production including a strong JWT secret and public frontend URL, apply migration and seed using a unique administrator password, then `npm start`. Express serves `apps/frontend/dist` if present. Place behind an HTTPS reverse proxy, configure backups, persistent upload storage and provider webhooks. Use `FRONTEND_DIST` if deployed to another location. The app expects a same-origin storefront for refresh cookie compatibility. See `documentation/DEPLOYMENT.md`.

## Project map

- `apps/frontend/src`: React storefront, account and admin UI, Redux session state and shared API fetch wrapper.
- `apps/backend/src`: API routes, auth, Prisma access, pricing, transactional inventory, payment and refund logic.
- `apps/backend/prisma`: 36 model schema, SQL migration and seed script.
- `documentation`: requirements, ERD, data dictionary, architecture, security review, API and Postman, testing, deployment, demo and PowerPoint.
- `tests/e2e`, `apps/backend/tests`: automated tests.

## Verification and limitations

The authoring environment had Node and TypeScript but no installed project dependencies, PostgreSQL server, network-based package install, or payment credentials. All 15 TypeScript/TSX files passed **syntax transpilation** and all six pure domain tests passed using locally transpiled JavaScript. A full type-check, Prisma validation, SQL migration execution, real HTTP/browser tests and gateway testing remain unverified. Run the commands above before calling the project complete. See `documentation/DELIVERY_STATUS.md` for scope differences. Do not treat this project as commercial-ready or as a certified security or tax solution.
