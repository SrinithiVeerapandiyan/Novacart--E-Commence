# Internship demonstration script

## 8–12 minute presentation
1. Introduce NovaCart's B2C business need, roles and technology stack. Show the architecture diagram and ERD.
2. Open storefront, show ten categories, search and filter, open product detail and select variant. Compare products.
3. Sign in as demo customer or create a fresh customer. Add an address if necessary, add product to bag, apply WELCOME10 and place COD order. Show receipt and order history.
4. Open admin in a separate browser profile. Show live dashboard and create a category or product; verify storefront reflects it. Show stock movement and process the order through fulfilment states.
5. Mark order delivered (simulated), customer reviews product and requests return. Approve review and process return as admin. Demonstrate refund record and reconciliation; for COD use manual demo confirmation only.
6. Open Swagger documentation, Postman collection and PostgreSQL tables to explain data flow. Show actual tests after running them locally.
7. Explain Stripe test mode using your configured test credentials. If not configured, state clearly that gateway testing is pending and demonstrate COD instead.
8. Conclude with security decisions, limitations and future work. Do not present illustrative UI seed data as real business sales.

## Technical interview prompts
- Why PostgreSQL? Relational constraints and ACID transactions ensure consistency between orders and inventory.
- Why TypeScript? Compile-time type checks and maintainable contracts across front/back end.
- How does the frontend access DB? REST request → Express validation/authorization → service → Prisma → PostgreSQL → JSON response.
- How do you prevent overselling? Serializable stock reservation and consistency constraints, retry on transaction conflicts, release expired stock.
- How do you confirm online payment? HMAC signature, remote captured status, amount/currency matching; signed webhook also settles idempotently.
- Why snapshot order items? Preserve original prices and delivery addresses after catalogue or profile updates.
- What is not production-ready? Dependency/build/DB validation, provider tests, operational security, tax compliance, backups and real fulfilment.
