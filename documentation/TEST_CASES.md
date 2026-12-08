# Testing and acceptance plan

**Actual authoring checks:** 15 TypeScript/TSX files syntax-transpiled without errors; 6 pure unit tests passed. No installed project dependencies or PostgreSQL server were available; integration and browser suites not run. Payment and security tests require local environment and sandbox credentials. All following cases except pure unit logic are planned acceptance checks, not pass claims.

| ID | Test scenario | Expected result |
|---|---|---|
| TC-01 | Register valid customer | Customer record, role CUSTOMER, hash not plaintext |
| TC-02 | Duplicate normalized email | 409 duplicate |
| TC-03 | Wrong password | 401 |
| TC-04 | Customer reads admin dashboard | 403 |
| TC-05 | Customer reads another order | 404 / denied |
| TC-06 | Admin creates category and variant product | Persisted related records; product visible |
| TC-07 | Catalogue filter and sort | Correct matching results and pagination |
| TC-08 | Add product to cart | Persistent item and quantity |
| TC-09 | Add quantity above available | 409 |
| TC-10 | Tamper with price | Backend ignores client price |
| TC-11 | Expired or exhausted coupon | 422 |
| TC-12 | COD purchase | Confirmed order, pending payment, stock consumed |
| TC-13 | Same idempotency key twice | Same order ID; stock consumed once |
| TC-14 | Valid captured test payment | Paid; confirmed if reservation active |
| TC-15 | Duplicate signed webhook | No duplicate stock consumption |
| TC-16 | Invalid provider signature | Rejected |
| TC-17 | Two purchasers for final stock | Only one can reserve/purchase |
| TC-18 | Checkout expiry | Stock released and order cancelled |
| TC-19 | Eligible cancellation | Stock restored, payment/refund state handled |
| TC-20 | Excess refund | Rejected |
| TC-21 | Review without delivered purchase | Denied |
| TC-22 | Return beyond purchased quantity/window | Denied |
| TC-23 | Unsupported or oversized upload | Rejected |
| TC-24 | Injection/XSS attempts | No unauthorized query/script execution |
| TC-25 | Late captured payment | PAYMENT_REVIEW; no shipment/oversell |
| TC-26 | Download receipt | PDF contains historical order amounts |
| TC-27 | Customer opens support ticket, admin responds | Visible owned thread |
| TC-28 | Backup restoration | Restored counts and constraints correct |
| TC-29 | Mobile navigation and keyboard access | Responsive, focus visible, no blocking overflow |
| TC-30 | Payment refund reconciliation | Valid provider record or explicit manual transfer confirmation |

## Automated tests
`apps/backend/tests/unit.test.ts`: six tests for integer currency conversion, tax, coupon caps, allocation, and status transitions. `integration.test.ts`: database-backed registration, RBAC, cart, address, COD, duplicate request and cancellation. `tests/e2e/shop.spec.ts`: customer registration→cart→address→COD plus admin dashboard. Use a disposable DB. The CI configuration runs these, but its status must be obtained after pushing to your repository.

## Suggested performance and security evidence
Use k6 or an equivalent load tool against your own local deployment; define request mix and record p50/p95, error rate and environment. Use accessibility tools and browser testing. Run OWASP ZAP only against your own test environment and record findings and remediation. No measurements are invented here.
