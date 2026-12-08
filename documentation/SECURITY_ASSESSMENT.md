# Security design assessment — not a penetration test

**Status:** Static design and source review only. No deployed endpoint, live provider, dependency audit, vulnerability scan or external penetration test was available. Do not claim compliance or production readiness.

| Risk | Implemented control | Remaining validation / limitation |
|---|---|---|
| Broken access control | JWT middleware rechecks user role/status; customer queries scoped to owner | Test every admin route and cross-account identifier |
| Password exposure | bcrypt (12 cost), hashed reset and refresh tokens, response user selects | Benchmark and review logging; enforce stronger production policy |
| Session theft/reuse | 15min access JWT in memory; 7-day opaque HttpOnly refresh cookie, rotation and family revocation | Race conditions across tabs, revoke access token before expiry if needed |
| CSRF/CORS | Explicit origin and SameSite cookie, bearer auth for ordinary requests | Same-origin HTTPS deployment; formal CSRF and reverse proxy review |
| Injection | Prisma parameterized methods and Zod schemas | Execute adversarial tests; validate new queries |
| XSS | React output escaping; uploads limited to raster images | CSP currently disabled for Swagger and checkout compatibility; configure route-specific restrictive CSP before production |
| Payment fraud | HMAC verification, remote captured status, amount/currency matching | Exercise signed webhook duplicates, out-of-order events and gateway sandbox |
| Duplicate checkout/stock | Serial transactions, retry, unique idempotency key, reservation expiry, DB check | Run concurrent checkout tests against disposable PostgreSQL |
| Refund overpayment | Aggregate pending/completed refunds in serial transaction | External network timeout reconciliation requires operator; no automatic uncertain-refund retry |
| Upload abuse | Admin-only, file size and magic-byte checks, random filename, static MIME protections | Add full image decoding/re-encoding, malware scanning and storage quota |
| Secret leakage | Backend environment, `.gitignore`, no live credentials | Rotate secrets, change seeded admin, protect environment and CI |
| Vulnerable dependencies | Declared versions, CI build/tests | npm audit and lockfile generation required; no dependency scan executed |
| Logging/monitoring | Error logging, health route, selected admin audit events | Logs not comprehensive/tamper-evident; redact sensitive details, add retention and alerting |
| Personal data | No raw card data stored, minimal public review user fields | Add data lifecycle/deletion/consent controls, data retention and legal review |

## Deployment gate
1. Install dependencies and run `npm audit` and full test suite; fix critical/high issues as appropriate.
2. Run authentication, authorization, CSRF/XSS, upload and concurrency tests. Scan only your own test environment.
3. Configure HTTPS, strong secrets, restricted DB runtime account, backups, a validated CSP and rate limits. Configure production SMTP and persistent storage.
4. Validate signed Stripe sandbox events, capture and refund reconciliation before enabling online payments. Never use demo credentials or test-data passwords in production.
5. Obtain approval for privacy policy, taxes, invoices, return and fulfilment rules before real customer use.
