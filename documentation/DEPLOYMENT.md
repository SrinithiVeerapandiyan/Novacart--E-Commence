# Installation and deployment guide

## Local run
Follow the root README. PostgreSQL is installed separately; no Docker is needed. `npm run db:deploy` applies the checked-in initial migration. `npm run db:seed` loads demo data. `npm run dev` launches Vite 5173 and Express 5000 with a same-origin development proxy. Check `/health` before troubleshooting frontend calls.

| Problem | Action |
|---|---|
| Database connection refused | Start PostgreSQL, verify port and DATABASE_URL |
| Password authentication failed | Correct DB role/password and URL encoding |
| Prisma client not generated | Run `npm run db:generate` |
| Table does not exist | Run `npm run db:deploy`, then seed |
| Empty catalogue | Ensure development seed completed against same DB |
| Port in use | Stop conflicting process; change PORT and Vite proxy together |
| Online payment unavailable | Configure test keys, webhook secret, internet access; use COD meanwhile |
| SMTP not configured | Use development-only verification/reset link |
| Refresh fails in hosted setup | Use same-origin public HTTPS, correct FRONTEND_URL and proxy settings |

## Hosted environment
Prefer a single Node service serving React production static build and API under one HTTPS origin. Provision a PostgreSQL database accessible only to backend. Set production variables in provider secret manager. Run `npm install`, `npm run build`, `npm run db:deploy`; seed only roles/admin using `NODE_ENV=production` and a unique administrator password. Start `npm start`. Configure domain and HTTPS, `FRONTEND_URL`, strong `JWT_ACCESS_SECRET`, persistent `UPLOAD_DIRECTORY`, appropriate health checks and external webhook endpoint. Set separate migration and limited runtime DB access. The initial migration uses pgcrypto; confirm extension permissions. Configure Stripe test mode for demo. Hosting account and current pricing/limits are not verified in this package.

## Database backup example
Use a non-public secure backup destination and avoid command-line password exposure. Use PostgreSQL tooling:

```bash
pg_dump -Fc -h localhost -U novacart_app -d novacart_db -f novacart.backup
# Restore to a NEW empty disposable database only:
pg_restore -h localhost -U novacart_app -d novacart_restore novacart.backup
```

Schedule daily backups using deployment infrastructure, encrypt backups, restrict access, and periodically restore-test. Backup automation is not provisioned by this source archive.

## GitHub and CI
Create your own repository and push source excluding secrets. Included workflow installs dependencies, starts a PostgreSQL service, applies migration, seeds, builds, runs tests and installs Chromium for Playwright. CI has not been run. Review results and fix issues before deployment. Commit npm lockfile after the first verified install and switch CI to `npm ci`.
