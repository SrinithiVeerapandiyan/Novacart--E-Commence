# Business Requirements Document — NovaCart
**Version:** 1.0 | **Status:** Proposed baseline / implementation package | **Business model:** B2C single-vendor multi-category retail | **Currency:** INR

## Executive summary
NovaCart centralizes online product discovery, customer transactions, and administrator operations. The system demonstrates a real relational database and transactional business processes rather than a static store. The intended users are guests, registered customers and authorized administrators.

## Business need
Manual and fragmented shopping, stock management and order handling create inconsistent records and poor customer experience. A centralized storefront and operations console provide a controlled lifecycle from product publication through purchase, fulfilment, customer service and returns.

## Objectives and measurable acceptance
| ID | Objective | Acceptance evidence |
|---|---|---|
| BR-01 | Provide a searchable multi-category catalogue | Admin publishes product; customer finds it using search/category |
| BR-02 | Enable customer self-service | Customer can register, authenticate, maintain address, view own orders |
| BR-03 | Provide reliable transaction processing | COD order saved in PostgreSQL; unique idempotency key; stock decremented once |
| BR-04 | Offer online payment | Stripe test captured event verifies amount/signature; invalid signature rejected |
| BR-05 | Improve order operations | Admin can process fulfilment, enter carrier tracking and cancel eligible orders |
| BR-06 | Handle after-sales service | Eligible review, return and support workflow; refund record and reconciliation |
| BR-07 | Provide administrative visibility | Database-derived order, revenue, customer and stock metrics; reports |
| BR-08 | Protect business and customer information | Ownership checks, role permissions, validation, hashed passwords and audit entries |

## Stakeholders and responsibilities
| Stakeholder | Responsibility |
|---|---|
| Guest | Browse catalogue, compare products, create temporary cart |
| Customer | Maintain account, cart, addresses, payments, orders, reviews and tickets |
| Administrator | Catalogue, inventory, orders, customers, marketing, reporting, returns/refunds |
| Internship evaluator | Review implementation, demo and acceptance evidence |
| Developer | Build, test, document, secure and deploy system |
| Payment provider | Process external payment and refund events |

## Scope
10 initial categories (electronics, fashion, home, beauty, grocery, sports, books, toys, automotive, wellness), dynamic category hierarchy and SKU variants; catalogue search/filtering; cart/wishlist; checkout; COD and Stripe test integration; account and order management; stock reservation; refunds; admin portal; support and reporting.

## Out of scope
Multi-vendor marketplace, seller commissions, multi-warehouse routing, live carrier integrations, production GST/legal compliance, real-money merchant activation, automated marketing, AI recommendations beyond related products. One shipment and one local payment record per order in the baseline.

## Business rules
- Public signup always grants CUSTOMER. Only controlled provisioning grants ADMIN.
- A guest must authenticate before checkout; prices and stock are checked server-side.
- Product prices are stored tax-exclusive for illustrative configured tax calculation; demo rates default to zero. Real tax rates, invoice format and statutory compliance require separate validation.
- Stock is reserved during online checkout and consumed once on verified captured payment or accepted COD. Expired reservations are released. Cancelled eligible confirmed orders restore inventory.
- Orders preserve historical product, price and address snapshots.
- Online capture after reservation expiry is routed to PAYMENT_REVIEW; administrators must reconcile/refund, never ship without stock allocation.
- Returns may be requested within seven days of simulated delivery; restocking requires administrator judgment. Refund totals cannot exceed the amount paid.
- Admin order tracking is manually managed. COD settlement is recorded upon delivery in the demo.

## Risks and dependencies
External gateway credentials, SMTP credentials, PostgreSQL service, package installation, shipping/tax/return policy validation and sufficient testing time. Core COD flow requires no external payment provider. Demo content and credentials must not be deployed publicly. Test results must be collected locally; this package is not a signed-off release.

## Acceptance and sign-off
Run the test scenarios in TEST_CASES.md, review defects, demonstrate the end-to-end flow and obtain evaluator approval. No sign-off is asserted by this document.
