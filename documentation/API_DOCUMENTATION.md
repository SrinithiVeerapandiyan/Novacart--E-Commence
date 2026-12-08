# REST API quick guide
Base: `http://localhost:5000/api/v1`. Swagger UI: `/api/docs`. OpenAPI JSON: `/api/openapi.json`. Import `NovaCart.postman_collection.json` in Postman. Login test script stores access token; switch login credentials for customer/admin. Set collection variables from returned UUIDs. Full field validation is defined in `apps/backend/src/app.ts` and `auth.ts`.

## Core sequence
1. POST `/auth/login` with `{"email":"customer@novacart.test","password":"NovaCustomer!2026"}`. Save returned accessToken as bearer token.
2. GET `/products?limit=24&sort=price_asc` and take a variant ID with available stock.
3. GET `/addresses`; use a customer-owned address or POST a new one.
4. POST `/cart/items` with `{"variantId":"<uuid>","quantity":1}`.
5. POST `/checkout/preview` with `{"coupon":"WELCOME10"}` or `{}`. Preview monetary amounts in **paise**. Product prices and order persisted amounts are decimal rupees.
6. POST `/orders` with `{"addressId":"<uuid>","method":"COD","idempotencyKey":"unique-client-request-uuid"}`. Store order ID.
7. GET `/orders/<id>` or `/orders/<id>/invoice`. For online, POST `/payments/create` and complete provider checkout, then `/payments/verify` with `sessionId` and local `orderId`.
8. As administrator POST login with admin credentials, GET `/admin/orders` and PATCH `/admin/orders/<id>/status` with `{"status":"PROCESSING"}`. Progress through permitted states.

All write bodies are validated. Authentication uses bearer header and refresh cookie. Webhook endpoint is signed rather than JWT-protected. Generic request examples in Swagger/Postman must be completed according to Zod schemas for some admin operations. HTTP 409 indicates a duplicate/conflict; 422 validation; 401 auth; 403 forbidden. Do not retry uncertain refunds blindly.
