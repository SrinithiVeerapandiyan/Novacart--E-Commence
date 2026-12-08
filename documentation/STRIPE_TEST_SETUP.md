# Stripe test-mode payments

NovaCart uses Stripe-hosted Checkout with the Stripe Node SDK. It supports test card payments in INR and retains Cash on Delivery. No card numbers are stored by NovaCart. Availability of INR and payment methods depends on the Stripe test account. Live secret keys are rejected by the backend.

## Setup

1. Sign in to https://dashboard.stripe.com/test/apikeys and copy the test secret key (`sk_test_...`). Do not share the key or commit it to Git.
2. Set these variables in `apps/backend/.env`:

```env
STRIPE_SECRET_KEY=sk_test_your_key
STRIPE_WEBHOOK_SECRET=whsec_your_signing_secret
STOCK_RESERVATION_MINUTES=45
FRONTEND_URL=http://localhost:5173
```

3. Run `npm install` again to install the Stripe SDK, then follow the normal database and start commands in the root README. No Stripe publishable key is needed for this hosted redirect integration.
4. Install the Stripe CLI from https://docs.stripe.com/stripe-cli. In another terminal, run:

```sh
stripe login
stripe listen --events checkout.session.completed,checkout.session.async_payment_succeeded,refund.created,refund.updated --forward-to localhost:5000/api/v1/payments/webhook/stripe
```

5. Copy the `whsec_...` signing secret printed by `stripe listen` into the backend `.env`. Restart the backend and leave the listener running. A Dashboard webhook endpoint has its own signing secret, which is different from the CLI secret.

## Demo

Sign in as the seeded customer, add an available product, choose a delivery address and choose Online payment. Use a Stripe test card only:

- Success: `4242 4242 4242 4242`
- Decline: `4000 0000 0000 0002`
- Expiration: any future month/year
- CVC: any three digits
- Postal code: a valid test postal code when requested

The browser returns to NovaCart after payment. NovaCart verifies the Checkout Session server-side and processes signed webhook events. It checks the local order reference, currency, total and payment status before committing reserved stock. Retried events must not deduct stock again. Use the Stripe test dashboard to inspect PaymentIntents and refunds. Never enter real card details.

For a refund, sign in as administrator, open Payments and Refunds, select the paid payment and enter an eligible amount. Stripe refund status is reconciled through the signed event or admin reconciliation endpoint. A payment arriving after reservation expiry/cancellation enters PAYMENT_REVIEW; an administrator must reconcile/refund it before fulfilment. An expired checkout requires reordering. The system reserves stock for at least 35 minutes (45 default) so Stripe's minimum session lifetime can be accommodated; an order with insufficient time remaining cannot create a new session.

## Acceptance checks (not executed here)

- Complete an actual test payment, observe the return page, then confirm the same order in PostgreSQL and Stripe dashboard.
- Repeat verification and deliver duplicate signed webhooks; assert one settlement and stock deduction.
- Attempt a decline and verify no confirmed order.
- Cancel/expire checkout; verify stock is released. A late captured payment must enter PAYMENT_REVIEW rather than ship.
- Refund partially then fully; verify refund rows and payment status.
- Reject an invalid signature and a mismatched Checkout Session.
- Confirm COD works without Stripe keys.

## Migration and scope

No database migration is needed for a fresh installation: payment provider is a text column and existing gateway reference fields now store Checkout Session and PaymentIntent IDs. Do not relabel old Razorpay payments as Stripe payments. Use a new test database or retain and reconcile historical gateway records separately. The integration is card-only in test mode; UPI and other methods are not promised. An active Checkout Session may still accept payment after a local cancellation until its provider expiry; the late-payment review path prevents fulfilment and requires a refund. The integration has not been built or run against Stripe or PostgreSQL in this environment. Current Stripe documentation and account capabilities could not be verified online.
