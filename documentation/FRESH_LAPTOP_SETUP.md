# Fresh Laptop Setup Guide (Clean Environment)

Complete step-by-step guide to set up and run **NovaCart** on a brand-new laptop with **nothing preinstalled** (no Node.js, no PostgreSQL, no dependencies).

---

## 1. Prerequisites to Install First

### A. Node.js (v20.19+ or v22 LTS / v24) and npm
Install Node.js (which includes `npm`):

- **Windows (PowerShell):**
  ```powershell
  winget install -e --id OpenJS.NodeJS.LTS
  ```
  Or download the installer from https://nodejs.org/.
- **macOS (Homebrew):**
  ```bash
  brew install node@22
  ```
- **Ubuntu / Debian:**
  ```bash
  curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
  sudo apt-get install -y nodejs
  ```

Verify installation (open a **new** terminal after installing):
```powershell
node -v
npm -v
```

---

### B. PostgreSQL Database (Choose Option 1 OR Option 2)

NovaCart requires **PostgreSQL 16+** listening on port `5432` with the `pgcrypto` extension.

#### Option 1: Standard PostgreSQL Installation (Recommended for permanent use)
- **Windows:**
  ```powershell
  winget install -e --id PostgreSQL.PostgreSQL.16
  ```
  (Or download from https://www.postgresql.org/download/windows/ — remember the `postgres` superuser password you set during installation, and include pgAdmin/Command Line Tools.)
- **macOS (Homebrew):**
  ```bash
  brew install postgresql@16
  brew services start postgresql@16
  ```
- **Ubuntu / Debian:**
  ```bash
  sudo apt-get update
  sudo apt-get install -y postgresql postgresql-contrib
  sudo systemctl enable --now postgresql
  ```

#### Option 2: Zero-Admin Portable PostgreSQL (`embedded-postgres`)
Use this if you **do not have admin privileges** or want to run PostgreSQL locally from Node.js without installing a system-wide PostgreSQL service:

1. Create a folder outside the NovaCart repo (so `package.json` stays clean) and install `embedded-postgres`:
   ```powershell
   mkdir C:\novacart-pg
   cd C:\novacart-pg
   npm init -y
   npm install embedded-postgres
   ```
2. Create `C:\novacart-pg\start-pg.mjs` with the following code:
   ```js
   import fs from 'node:fs';
   import path from 'node:path';
   import EmbeddedPostgres from 'embedded-postgres';

   const dataDir = path.resolve('./pg-data');

   const pg = new EmbeddedPostgres({
     databaseDir: dataDir,
     port: 5432,
     user: 'postgres',
     password: 'postgres',
     persistent: true,
     autoRehydrateSymlinks: true,
     initdbFlags: ['--encoding=UTF8', '--locale=C'],
   });

   if (!fs.existsSync(path.join(dataDir, 'PG_VERSION'))) {
     console.log('Initializing PostgreSQL cluster...');
     await pg.initialise();
   }

   console.log('Starting PostgreSQL on port 5432...');
   await pg.start();

   const admin = pg.getPgClient('postgres');
   await admin.connect();
   try {
     const role = await admin.query("SELECT 1 FROM pg_roles WHERE rolname = 'novacart_app'");
     if (role.rowCount === 0) {
       await admin.query("CREATE ROLE novacart_app LOGIN PASSWORD 'novacart_dev'");
     }
     const db = await admin.query("SELECT 1 FROM pg_database WHERE datname = 'novacart_db'");
     if (db.rowCount === 0) {
       await admin.query('CREATE DATABASE novacart_db OWNER novacart_app');
     }
   } finally {
     await admin.end();
   }

   const appDb = pg.getPgClient('novacart_db');
   await appDb.connect();
   try {
     await appDb.query('CREATE EXTENSION IF NOT EXISTS pgcrypto');
   } finally {
     await appDb.end();
   }

   console.log('PostgreSQL ready at localhost:5432 (novacart_db)');

   const shutdown = async () => {
     await pg.stop();
     process.exit(0);
   };
   process.on('SIGINT', shutdown);
   process.on('SIGTERM', shutdown);
   setInterval(() => {}, 60000);
   ```
3. Start PostgreSQL and **keep this terminal window open** whenever running NovaCart:
   ```powershell
   node C:\novacart-pg\start-pg.mjs
   ```
   > If you use Option 2, skip **Section 2** below (the script already creates the role, database, and `pgcrypto` extension automatically).

---

## 2. SQL Commands to Prepare PostgreSQL (Option 1 Only)

Connect to the `postgres` database as the `postgres` administrator (via **pgAdmin Query Tool** or `psql`), and run each SQL statement:

1. Open `psql`:
   - **Windows:**
     ```powershell
     psql -U postgres -h localhost
     ```
   - **macOS / Linux:**
     ```bash
     sudo -u postgres psql
     ```

2. Execute the following SQL commands **one by one**:
   ```sql
   CREATE ROLE novacart_app LOGIN PASSWORD 'novacart_dev';
   CREATE DATABASE novacart_db OWNER novacart_app ENCODING 'UTF8' TEMPLATE template0;
   ```
   Then connect to `novacart_db` and ensure `pgcrypto` is available:
   ```sql
   \c novacart_db
   CREATE EXTENSION IF NOT EXISTS pgcrypto;
   ```
   Exit `psql`:
   ```sql
   \q
   ```

> Always ensure `UTF8` encoding is used so currency symbols (`₹`) and Unicode characters store cleanly.

---

## 3. Install All Project Packages

Open a terminal inside the `NovaCart` project root directory and run:

```powershell
npm install
```

This single command uses npm workspaces (`apps/*`) to install all root, backend, and frontend dependencies listed below.

### Packages Installed by `npm install`

#### Root Workspace (`package.json`)
| Package | Version | Purpose |
|---|---|---|
| `concurrently` | `^9.1.2` | Runs backend (`api`) and frontend (`web`) dev servers together |
| `@playwright/test` | `^1.51.1` | End-to-end browser test runner |

#### Backend (`@nova/backend` — `apps/backend/package.json`)
- **Runtime Dependencies:**
  | Package | Version | Purpose |
  |---|---|---|
  | `@prisma/client` | `6.19.0` | PostgreSQL ORM client |
  | `express` | `^4.21.2` | HTTP API server |
  | `bcryptjs` | `^3.0.2` | Password hashing |
  | `jsonwebtoken` | `^9.0.2` | JWT access token signing/verification |
  | `cookie-parser` | `^1.4.7` | HTTP-only refresh cookie parsing |
  | `cors` | `^2.8.5` | Cross-origin resource sharing |
  | `dotenv` | `^16.4.7` | `.env` configuration loader |
  | `helmet` | `^8.1.0` | Security HTTP headers |
  | `express-rate-limit` | `^7.5.0` | API and auth rate limiting |
  | `zod` | `^3.24.2` | Request payload validation |
  | `swagger-ui-express` | `^5.0.1` | Interactive API docs (`/api/docs`) |
  | `nodemailer` | `^6.10.0` | Optional SMTP email delivery |
  | `multer` | `^2.0.2` | Image upload handling |
  | `pdfkit` | `^0.16.0` | PDF order receipt generation |
  | `stripe` | `^17.7.0` | Stripe Checkout & refund integration |

- **Development Dependencies:**
  - `prisma` (`6.19.0`), `tsx` (`^4.19.3`), `typescript` (`~5.7.3`)
  - `supertest` (`^7.1.0`)
  - Type definitions: `@types/node`, `@types/express`, `@types/jsonwebtoken`, `@types/cookie-parser`, `@types/cors`, `@types/swagger-ui-express`, `@types/nodemailer`, `@types/multer`, `@types/pdfkit`, `@types/supertest`

#### Frontend (`@nova/frontend` — `apps/frontend/package.json`)
- **Runtime Dependencies:**
  | Package | Version | Purpose |
  |---|---|---|
  | `react` | `^18.3.1` | UI library |
  | `react-dom` | `^18.3.1` | React DOM renderer |
  | `react-router-dom` | `^6.30.0` | Client-side routing |
  | `@reduxjs/toolkit` | `^2.6.1` | Session state management |
  | `react-redux` | `^9.2.0` | React bindings for Redux |
  | `lucide-react` | `^0.468.0` | UI icon set |
  | `recharts` | `^2.15.1` | Admin dashboard & sales charts |

- **Development Dependencies:**
  - `vite` (`^6.1.0`), `@vitejs/plugin-react` (`^4.3.4`), `typescript` (`~5.7.3`), `@types/react` (`^18.3.18`), `@types/react-dom` (`^18.3.5`)

#### Optional Browser Binary (for E2E Tests Only)
If you want to run Playwright E2E tests (`npm run test:e2e`), also install Chromium:
```powershell
npx playwright install chromium
```

---

## 4. Configure Environment Files

Copy the example `.env` files before running database or server commands:

- **Windows (PowerShell):**
  ```powershell
  Copy-Item apps/backend/.env.example apps/backend/.env
  Copy-Item apps/frontend/.env.example apps/frontend/.env
  ```
- **macOS / Linux (Bash):**
  ```bash
  cp apps/backend/.env.example apps/backend/.env
  cp apps/frontend/.env.example apps/frontend/.env
  ```

### Key Variables in `apps/backend/.env`
- `PORT=5000` — Backend API port.
- `DATABASE_URL=postgresql://novacart_app:novacart_dev@localhost:5432/novacart_db?schema=public` — PostgreSQL connection string (matches the role and database created in Section 1/2).
- `FRONTEND_URL=http://localhost:5173` — Allowed frontend origin (multiple origins can be comma-separated; local `localhost` ports are also allowed in development).
- `JWT_ACCESS_SECRET=...` — At least 32 characters (must be replaced with a strong random secret for production).
- `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` / `SEED_CUSTOMER_PASSWORD` — Demo credentials created by the seed script.
- `STRIPE_SECRET_KEY` / `STRIPE_WEBHOOK_SECRET` — Optional Stripe test-mode keys (Cash on Delivery works with no external keys).
- `SMTP_*` — Optional email settings (if blank, verification/reset links are returned directly in development responses).

### Key Variables in `apps/frontend/.env`
- `VITE_API_BASE=/api/v1` — Uses Vite's built-in proxy (`apps/frontend/vite.config.ts`) to forward `/api` and `/uploads` to `http://localhost:5000`.

---

## 5. Generate Prisma Client, Run SQL Migration, and Seed Data

Make sure PostgreSQL is running on port `5432`, then run these commands from the project root:

```powershell
npm run db:generate
npm run db:deploy
npm run db:seed
```

### What Each Command Does
1. `npm run db:generate` (`prisma generate`): Generates the Prisma Client from `apps/backend/prisma/schema.prisma` (36 models).
2. `npm run db:deploy` (`prisma migrate deploy`): Executes `apps/backend/prisma/migrations/202612080001_initial/migration.sql` against `novacart_db`, creating `pgcrypto`, all tables, indexes, and foreign keys.
3. `npm run db:seed` (`tsx prisma/seed.ts`): Populates:
   - `ADMIN` and `CUSTOMER` roles
   - 1 administrator account + 10 customer accounts
   - 100 products, 200 variants, 40 categories, 25 brands, 5 coupons (`WELCOME10`, `SAVE50`, `NOVA15`, `FESTIVE20`, `DEMO5`), 5 banners, and system settings.

---

## 6. Run the Application

Start both backend (`http://localhost:5000`) and frontend (`http://localhost:5173`) in development mode:

```powershell
npm run dev
```

### URLs & Demo Credentials
- **Customer Storefront:** http://localhost:5173
- **Admin Portal:** http://localhost:5173/admin/login
- **API Health Check:** http://localhost:5000/health
- **Swagger API Docs:** http://localhost:5000/api/docs

| Role | Email | Password |
|---|---|---|
| Customer | `customer@novacart.test` | `NovaCustomer!2026` |
| Administrator | `admin@novacart.test` | `NovaAdmin!2026` |

---

## 7. Build & Test Commands

```powershell
# Unit tests (no database required)
npm test

# Production build (Prisma generate + Backend TypeScript + Frontend Vite build)
npm run build

# Run production build (serves frontend static files from Express on port 5000)
npm start

# Integration tests (requires seeded local PostgreSQL database)
# PowerShell:
$env:ALLOW_DB_TESTS='true'; npm run test:integration
# Bash:
ALLOW_DB_TESTS=true npm run test:integration

# End-to-end Playwright tests (requires Chromium installed via npx playwright install chromium)
npm run test:e2e
```

---

## 8. Common Issues on a Fresh Machine

| Error / Symptom | Cause | Fix |
|---|---|---|
| `P1001: Can't reach database server at localhost:5432` | PostgreSQL is not running | Start the PostgreSQL service (`Start-Service postgresql*` / `brew services start postgresql@16`) or run `node C:\novacart-pg\start-pg.mjs` |
| `EPERM: operation not permitted, rename ... query_engine-windows.dll.node` during `npm run build` | Backend dev server (`npm run dev`) currently locks the Prisma query engine DLL on Windows | Stop `npm run dev` (`Ctrl+C`) before running `npm run build` / `npm run db:generate`, then start it again |
| `Origin not allowed` when logging in | Accessing Vite on another local port (e.g., `5174`) while `NODE_ENV=production` or mismatched `FRONTEND_URL` | Use `http://localhost:5173` or add the URL to `FRONTEND_URL` (comma-separated); in development, all `localhost` ports are permitted |
| `WIN1252` character encoding error in PostgreSQL | Windows `initdb` defaulted to `WIN1252` instead of `UTF8` | Recreate the database with `ENCODING 'UTF8' TEMPLATE template0` (or `initdbFlags: ['--encoding=UTF8', '--locale=C']` in `embedded-postgres`) |
| `npm warn install-scripts ... not yet covered by allowScripts` | npm 11+ skips some postinstall scripts unless approved | If Prisma engines or `esbuild` are missing, run `npm install-scripts approve @prisma/engines @prisma/client prisma esbuild` or re-run `npm run db:generate` |
