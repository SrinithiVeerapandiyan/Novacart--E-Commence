# Functional Requirements Document
**NovaCart | Version 1.0**

| ID | Module / requirement | Acceptance criteria |
|---|---|---|
| AUTH-01 | Register and sign in | Valid account created with CUSTOMER role, bcrypt hash; valid credentials yield session |
| AUTH-02 | Logout and session renewal | Refresh token rotates; logout revokes family; invalid token denied |
| AUTH-03 | Recovery and verification | Hashed single-use token with expiry; SMTP or development-only link |
| AUTH-04 | Account permissions | Admin-only endpoint denies ordinary customer, suspended account denied |
| PROD-01 | Category and brand | Admin create/edit/deactivate; category cycle rejected |
| PROD-02 | Product management | Admin create/edit/archive; active product displayed; original SKU references retained |
| PROD-03 | SKU variants | Distinct unique SKUs, sale and comparison price, per-variant stock |
| PROD-04 | Images and attributes | Upload validated images; define category specifications, validate and display values |
| PROD-05 | Search and filters | Search name/description, categories, brands, ratings and price; paginate and sort |
| PROD-06 | Product details | Images, available variants, review summary and related products |
| PROD-07 | Product comparison | Up to 4 selected products displayed with specs |
| CART-01 | Guest cart | Local temporary cart; merge on sign-in, rejected stock items identified |
| CART-02 | Customer cart | Persist items, quantity, remove and save-for-later; stock checked |
| CART-03 | Wishlist | Persist saved product; remove or add product to bag |
| USER-01 | Account profile | Update own personal data and password, never role |
| USER-02 | Addresses | Add/edit/delete/default only own address; valid India PIN code |
| PRICE-01 | Server price | Recalculate database price, taxes and shipping; no client amount trust |
| PRICE-02 | Coupons | Validate date, active status, threshold, global and per-customer usage, cap |
| ORDER-01 | Create order | Unique order number, immutable snapshots, idempotent submission |
| INV-01 | Stock reservation | Serializable transaction checks available quantity and records movement |
| INV-02 | Stock consumption | Accepted COD or captured payment consumes once; expiry releases reservation |
| INV-03 | Stock adjustments | Admin reason recorded; reserved units cannot be removed |
| INV-04 | Stock monitoring | Available and low-stock count calculated from inventory |
| PAY-01 | COD | Order confirmed, payment remains pending until simulated delivery |
| PAY-02 | Online checkout | Test gateway order created server-side, provider checkout receives correct amount |
| PAY-03 | Verify capture | HMAC signature and captured remote status, exact amount and currency |
| PAY-04 | Webhook | Raw body HMAC, duplicate event processing idempotent |
| PAY-05 | Failure and retry | Pending order may retry; expired reservation cancels; late payment requires review |
| PAY-06 | Refund | Admin creates partial/full refund within payment balance; verify remote or confirm manual transfer |
| ORDER-02 | History and tracking | Customer can retrieve own order and status history |
| ORDER-03 | Fulfilment | Admin uses permitted status transitions and carrier tracking details |
| ORDER-04 | Cancellation | Eligible order cancelled, reservations/stock restored, paid order visible for separate refund |
| ORDER-05 | Receipt | Customer downloads demonstration PDF receipt with order totals |
| ORDER-06 | Reorder | Available items added to cart; unavailable items reported |
| RET-01 | Return request | Delivered within 7 days, requested quantity not above purchased total |
| RET-02 | Return review | Admin approves/rejects, receives and completes; sellable received stock may be restored |
| REV-01 | Verified reviews | Delivered order item required, rating 1–5, moderation before public display |
| REV-02 | Moderation | Administrator approves/rejects; rating aggregate recomputed |
| NOT-01 | Notifications | In-app order/payment update, read/unread state and mark all read |
| SUP-01 | Support | Customer creates ticket and messages; admin replies and changes status |
| ADM-01 | Dashboard | Real database totals for orders, customers, products, receipts and low stock |
| ADM-02 | Customers | View account and order details; suspend/reactivate ordinary accounts |
| ADM-03 | Marketing | Create/edit coupons and homepage banners |
| ADM-04 | Reports | Date-range settled sales, inventory export CSV, print/PDF |
| ADM-05 | Audit | Selected sensitive admin events recorded and viewable |
| ADM-06 | Settings | Admin controls shipping fee, free delivery threshold and display settings |

## Exceptions and boundaries
All protected resources enforce authentication and ownership or admin permissions. Anonymous browsing is allowed. Public products must be published. No production credentials are shipped. One warehouse, one shipment, one local payment record per order. Refund completion is independent of return workflow; real carrier, tax, email-order and multi-vendor integrations are not included. API request validation is defined in source Zod schemas.
