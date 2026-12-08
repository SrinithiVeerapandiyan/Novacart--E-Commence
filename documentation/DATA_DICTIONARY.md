# Data dictionary

36 tables. UUID primary keys, UTC timestamps, numeric monetary values. `?` means nullable. Relation columns refer to the listed tables.

## roles

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `name` | TEXT | required, unique |
| `description` | TEXT | nullable |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## users

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `role_id` | UUID | required · FK → roles |
| `first_name` | TEXT | required |
| `last_name` | TEXT | nullable |
| `email` | TEXT | required, unique |
| `phone` | TEXT | nullable |
| `password_hash` | TEXT | required |
| `avatar_url` | TEXT | nullable |
| `status` | TEXT | required, default ACTIVE |
| `email_verified` | BOOLEAN | required, default false |
| `last_login_at` | TIMESTAMPTZ(3) | nullable |
| `deleted_at` | TIMESTAMPTZ(3) | nullable |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## addresses

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `user_id` | UUID | required · FK → users |
| `full_name` | TEXT | required |
| `phone` | TEXT | required |
| `address_line1` | TEXT | required |
| `address_line2` | TEXT | nullable |
| `landmark` | TEXT | nullable |
| `city` | TEXT | required |
| `state` | TEXT | required |
| `postal_code` | TEXT | required |
| `country` | TEXT | required, default India |
| `address_type` | TEXT | required, default HOME |
| `is_default` | BOOLEAN | required, default false |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## refresh_tokens

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `user_id` | UUID | required · FK → users |
| `token_hash` | TEXT | required, unique |
| `token_family_id` | UUID | required |
| `expires_at` | TIMESTAMPTZ(3) | required |
| `revoked_at` | TIMESTAMPTZ(3) | nullable |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## verification_tokens

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `user_id` | UUID | required · FK → users |
| `token_hash` | TEXT | required, unique |
| `purpose` | TEXT | required |
| `expires_at` | TIMESTAMPTZ(3) | required |
| `used_at` | TIMESTAMPTZ(3) | nullable |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## categories

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `parent_id` | UUID | nullable · FK → categories |
| `name` | TEXT | required |
| `slug` | TEXT | required, unique |
| `description` | TEXT | nullable |
| `image_url` | TEXT | nullable |
| `display_order` | INTEGER | required, default 0 |
| `is_active` | BOOLEAN | required, default true |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## brands

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `name` | TEXT | required, unique |
| `slug` | TEXT | required, unique |
| `logo_url` | TEXT | nullable |
| `description` | TEXT | nullable |
| `is_active` | BOOLEAN | required, default true |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## products

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `category_id` | UUID | required · FK → categories |
| `brand_id` | UUID | nullable · FK → brands |
| `name` | TEXT | required |
| `slug` | TEXT | required, unique |
| `short_description` | TEXT | nullable |
| `description` | TEXT | required |
| `status` | TEXT | required, default DRAFT |
| `is_featured` | BOOLEAN | required, default false |
| `tax_rate` | DECIMAL(12,2) | required, default 0 |
| `average_rating` | DECIMAL(12,2) | required, default 0 |
| `review_count` | INTEGER | required, default 0 |
| `deleted_at` | TIMESTAMPTZ(3) | nullable |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## product_variants

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `product_id` | UUID | required · FK → products |
| `sku` | TEXT | required, unique |
| `variant_name` | TEXT | required |
| `attributes` | JSONB | required, default {} |
| `price` | DECIMAL(12,2) | required |
| `compare_at_price` | DECIMAL(12,2) | nullable |
| `cost_price` | DECIMAL(12,2) | nullable |
| `weight_grams` | INTEGER | nullable |
| `is_active` | BOOLEAN | required, default true |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## product_images

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `product_id` | UUID | required · FK → products |
| `variant_id` | UUID | nullable · FK → product_variants |
| `image_url` | TEXT | required |
| `storage_key` | TEXT | nullable |
| `alt_text` | TEXT | nullable |
| `display_order` | INTEGER | required, default 0 |
| `is_primary` | BOOLEAN | required, default false |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## category_attributes

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `category_id` | UUID | required · FK → categories |
| `name` | TEXT | required |
| `attribute_key` | TEXT | required |
| `data_type` | TEXT | required |
| `unit` | TEXT | nullable |
| `options` | JSONB | nullable |
| `is_required` | BOOLEAN | required, default false |
| `is_filterable` | BOOLEAN | required, default false |
| `is_variant_attribute` | BOOLEAN | required, default false |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## product_attribute_values

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `product_id` | UUID | required · FK → products |
| `attribute_id` | UUID | required · FK → category_attributes |
| `value` | JSONB | required |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## inventory

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `variant_id` | UUID | required, unique · FK → product_variants |
| `quantity_on_hand` | INTEGER | required, default 0 |
| `reserved_quantity` | INTEGER | required, default 0 |
| `reorder_level` | INTEGER | required, default 5 |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## inventory_transactions

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `inventory_id` | UUID | required · FK → inventory |
| `order_id` | UUID | nullable · FK → orders |
| `performed_by` | UUID | nullable · FK → users |
| `transaction_type` | TEXT | required |
| `quantity_change` | INTEGER | required |
| `reserved_change` | INTEGER | required, default 0 |
| `previous_quantity` | INTEGER | required |
| `new_quantity` | INTEGER | required |
| `reason` | TEXT | nullable |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## stock_reservations

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `order_id` | UUID | required · FK → orders |
| `variant_id` | UUID | required · FK → product_variants |
| `quantity` | INTEGER | required |
| `status` | TEXT | required, default ACTIVE |
| `expires_at` | TIMESTAMPTZ(3) | required |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## carts

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `user_id` | UUID | required, unique · FK → users |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## cart_items

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `cart_id` | UUID | required · FK → carts |
| `variant_id` | UUID | required · FK → product_variants |
| `quantity` | INTEGER | required |
| `saved_for_later` | BOOLEAN | required, default false |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## wishlists

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `user_id` | UUID | required, unique · FK → users |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## wishlist_items

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `wishlist_id` | UUID | required · FK → wishlists |
| `product_id` | UUID | required · FK → products |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## orders

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `order_number` | TEXT | required, unique |
| `user_id` | UUID | required · FK → users |
| `coupon_id` | UUID | nullable · FK → coupons |
| `order_status` | TEXT | required, default PENDING_PAYMENT |
| `payment_method` | TEXT | required |
| `currency` | TEXT | required, default INR |
| `subtotal` | DECIMAL(12,2) | required |
| `discount_amount` | DECIMAL(12,2) | required, default 0 |
| `tax_amount` | DECIMAL(12,2) | required, default 0 |
| `shipping_amount` | DECIMAL(12,2) | required, default 0 |
| `total_amount` | DECIMAL(12,2) | required |
| `shipping_address` | JSONB | required |
| `billing_address` | JSONB | required |
| `idempotency_key` | TEXT | required |
| `cancellation_reason` | TEXT | nullable |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## order_items

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `order_id` | UUID | required · FK → orders |
| `variant_id` | UUID | required · FK → product_variants |
| `product_name` | TEXT | required |
| `variant_name` | TEXT | required |
| `sku` | TEXT | required |
| `image_url` | TEXT | nullable |
| `quantity` | INTEGER | required |
| `unit_price` | DECIMAL(12,2) | required |
| `discount_amount` | DECIMAL(12,2) | required, default 0 |
| `tax_amount` | DECIMAL(12,2) | required, default 0 |
| `line_total` | DECIMAL(12,2) | required |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## order_status_history

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `order_id` | UUID | required · FK → orders |
| `previous_status` | TEXT | nullable |
| `new_status` | TEXT | required |
| `changed_by` | UUID | nullable · FK → users |
| `notes` | TEXT | nullable |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## shipments

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `order_id` | UUID | required, unique · FK → orders |
| `carrier_name` | TEXT | nullable |
| `tracking_number` | TEXT | nullable |
| `tracking_url` | TEXT | nullable |
| `status` | TEXT | required, default PENDING |
| `estimated_delivery_at` | TIMESTAMPTZ(3) | nullable |
| `shipped_at` | TIMESTAMPTZ(3) | nullable |
| `delivered_at` | TIMESTAMPTZ(3) | nullable |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## return_requests

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `order_item_id` | UUID | required · FK → order_items |
| `quantity` | INTEGER | required |
| `reason` | TEXT | required |
| `status` | TEXT | required, default REQUESTED |
| `resolution` | TEXT | nullable |
| `reviewed_by` | UUID | nullable · FK → users |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## payments

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `order_id` | UUID | required, unique · FK → orders |
| `provider` | TEXT | required |
| `provider_order_id` | TEXT | nullable, unique |
| `provider_payment_id` | TEXT | nullable, unique |
| `amount` | DECIMAL(12,2) | required |
| `currency` | TEXT | required, default INR |
| `status` | TEXT | required, default PENDING |
| `failure_reason` | TEXT | nullable |
| `paid_at` | TIMESTAMPTZ(3) | nullable |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## refunds

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `payment_id` | UUID | required · FK → payments |
| `return_request_id` | UUID | nullable · FK → return_requests |
| `provider_refund_id` | TEXT | nullable, unique |
| `amount` | DECIMAL(12,2) | required |
| `reason` | TEXT | required |
| `status` | TEXT | required, default PENDING |
| `processed_by` | UUID | nullable · FK → users |
| `processed_at` | TIMESTAMPTZ(3) | nullable |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## payment_webhook_events

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `provider` | TEXT | required |
| `event_id` | TEXT | required |
| `event_type` | TEXT | required |
| `payload` | JSONB | required |
| `processing_status` | TEXT | required, default RECEIVED |
| `processed_at` | TIMESTAMPTZ(3) | nullable |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## coupons

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `code` | TEXT | required, unique |
| `discount_type` | TEXT | required |
| `discount_value` | DECIMAL(12,2) | required |
| `minimum_order_amount` | DECIMAL(12,2) | required, default 0 |
| `maximum_discount` | DECIMAL(12,2) | nullable |
| `usage_limit` | INTEGER | nullable |
| `per_user_limit` | INTEGER | required, default 1 |
| `starts_at` | TIMESTAMPTZ(3) | required |
| `expires_at` | TIMESTAMPTZ(3) | required |
| `is_active` | BOOLEAN | required, default true |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## coupon_usage

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `coupon_id` | UUID | required · FK → coupons |
| `user_id` | UUID | required · FK → users |
| `order_id` | UUID | required, unique · FK → orders |
| `discount_amount` | DECIMAL(12,2) | required |
| `status` | TEXT | required, default RESERVED |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## reviews

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `user_id` | UUID | required · FK → users |
| `product_id` | UUID | required · FK → products |
| `order_item_id` | UUID | required, unique · FK → order_items |
| `rating` | INTEGER | required |
| `title` | TEXT | required |
| `comment` | TEXT | required |
| `status` | TEXT | required, default PENDING |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## banners

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `title` | TEXT | required |
| `subtitle` | TEXT | nullable |
| `image_url` | TEXT | required |
| `target_url` | TEXT | required |
| `display_order` | INTEGER | required, default 0 |
| `starts_at` | TIMESTAMPTZ(3) | nullable |
| `expires_at` | TIMESTAMPTZ(3) | nullable |
| `is_active` | BOOLEAN | required, default true |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## notifications

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `user_id` | UUID | required · FK → users |
| `type` | TEXT | required |
| `title` | TEXT | required |
| `message` | TEXT | required |
| `target_url` | TEXT | nullable |
| `read_at` | TIMESTAMPTZ(3) | nullable |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## support_tickets

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `user_id` | UUID | nullable · FK → users |
| `order_id` | UUID | nullable · FK → orders |
| `contact_email` | TEXT | required |
| `subject` | TEXT | required |
| `description` | TEXT | required |
| `priority` | TEXT | required, default NORMAL |
| `status` | TEXT | required, default OPEN |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## support_messages

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `ticket_id` | UUID | required · FK → support_tickets |
| `sender_id` | UUID | required · FK → users |
| `message` | TEXT | required |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## audit_logs

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `actor_id` | UUID | nullable · FK → users |
| `action` | TEXT | required |
| `entity_type` | TEXT | required |
| `entity_id` | TEXT | nullable |
| `old_values` | JSONB | nullable |
| `new_values` | JSONB | nullable |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |

## system_settings

| Field | Type | Constraints |
|---|---|---|
| `id` | UUID | PK |
| `setting_key` | TEXT | required, unique |
| `setting_value` | JSONB | required |
| `updated_by` | UUID | nullable · FK → users |
| `created_at` | TIMESTAMPTZ(3) | required, default now |
| `updated_at` | TIMESTAMPTZ(3) | required, default now |
