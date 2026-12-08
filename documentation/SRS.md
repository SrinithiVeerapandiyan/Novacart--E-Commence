# Software Requirements Specification
**NovaCart | Version 1.0**

## Purpose and intended audience
Specify the system behavior, boundaries, interfaces, data constraints and quality targets for developers, testers and internship reviewers. See BRD.md for business scope and FRD.md for functional requirements.

## Architecture and interface contracts
Browser React/TypeScript application calls JSON REST endpoints under `/api/v1`. Express authenticates and validates requests; services use Prisma to access PostgreSQL. The client uses Redux for session state and a shared fetch client with automatic refresh; it never directly accesses PostgreSQL. Stripe is external and uses hosted checkout and signed webhooks. SMTP is optional for account emails. Uploaded files are stored on disk in the baseline.

| Interface | Contract |
|---|---|
| HTTP | JSON success `{success:true,data:...}`, error `{success:false,error:{code,message}}` |
| Authentication | Bearer JWT access token; rotating hashed opaque refresh token in HttpOnly cookie |
| Database | 36 mapped tables; UUID IDs, foreign keys, numeric money, UTC timestamps |
| Payment | Provider order identifier, captured payment ID, signature verification, exact amount and currency |
| Webhook | Raw request bytes, HMAC signature, unique provider event ID |
| File upload | Admin-only JPEG, PNG, WebP; 5 MiB, signature checked, generated filename |
| Reports | Date-filtered settled payment rows, inventory data, CSV and browser print/PDF |

## Functional coverage
The functional modules are authentication, catalogue, shopping cart, wishlist, pricing/checkout, inventory, orders, payments/refunds, returns, reviews, notifications, admin, settings and support. Each module must validate request fields, check ownership or admin role where applicable, handle errors and use PostgreSQL as durable source of truth. FRD.md gives acceptance checks. DATA_DICTIONARY.md gives the detailed schema; ER_DIAGRAM.md gives relationship structure.

## Quality requirements (targets, not achieved measurements)
| ID | Requirement | Verification |
|---|---|---|
| NFR-01 | Common API p95 under 500ms at agreed baseline load | Load testing with seeded data |
| NFR-02 | LCP ≤2.5s on representative network | Lighthouse/browser measurement |
| NFR-03 | 100 concurrent active users target | Controlled load test |
| NFR-04 | Protect against relevant OWASP Top 10 risks | Threat model, code review, scans |
| NFR-05 | 45-minute access and seven-day rotating refresh session | Integration tests |
| NFR-06 | Transactional stock and checkout consistency | Concurrent purchase tests, constraints |
| NFR-07 | Responsive desktop/tablet/mobile | Browser viewport matrix |
| NFR-08 | WCAG 2.2 AA target | Automated and manual accessibility checks |
| NFR-09 | Chrome, Edge, Firefox, Safari target | Cross-browser tests |
| NFR-10 | Maintainable TypeScript code | Type checking, code review |
| NFR-11 | Hosted availability target 99.5% | Monitoring after deployment |
| NFR-12 | Daily database backup | Operational job/config evidence |
| NFR-13 | Restoration procedure | Test restore to disposable database |
| NFR-14 | Clear loading, validation and error states | UX acceptance tests |
| NFR-15 | Health endpoint and error logging | Health checks and operational review |
| NFR-16 | No payment card data stored | Data inspection |
| NFR-17 | Critical business logic 80% test coverage target | Coverage tooling, not yet measured |
| NFR-18 | API, database and deployment documentation | Document review |

## State constraints
Order states: PENDING_PAYMENT → CONFIRMED → PROCESSING → PACKED → SHIPPED → OUT_FOR_DELIVERY → DELIVERED. Eligible pre-shipment states may cancel; late capture goes to PAYMENT_REVIEW. Payment and return statuses are independent. The order status and reservation modifications must be transactionally committed. Separate refund reconciliation is required for cancelled paid orders.

## Error handling
Return appropriate status (400, 401, 403, 404, 409, 422, 429, 500, 503); user-facing messages avoid raw exceptions. No optimistic payment confirmation from frontend. Missing online keys prevent online checkout, but COD remains available. Gateway uncertainty is surfaced for reconciliation.

## Constraints and assumptions
Local Node 22, PostgreSQL 16+, npm installation, migration deployment and seeded data. Tax and shipping demonstration values are configurable. UI is custom responsive CSS with Lucide icons, not a commercial design system. See delivery status for known limitations and remaining acceptance checks.
