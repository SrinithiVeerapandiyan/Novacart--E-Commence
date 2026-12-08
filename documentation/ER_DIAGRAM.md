# Complete ER diagram

Mermaid source covers all 36 models. Render in GitHub, VS Code Mermaid extension or a compatible renderer. Cardinality is derived from nullable / unique foreign keys.

```mermaid
erDiagram
    Role ||--o{ User : roleId
    User ||--o{ Address : userId
    User ||--o{ RefreshToken : userId
    User ||--o{ VerificationToken : userId
    Category o|--o{ Category : parentId
    Category ||--o{ Product : categoryId
    Brand o|--o{ Product : brandId
    Product ||--o{ ProductVariant : productId
    Product ||--o{ ProductImage : productId
    ProductVariant o|--o{ ProductImage : variantId
    Category ||--o{ CategoryAttribute : categoryId
    Product ||--o{ ProductAttributeValue : productId
    CategoryAttribute ||--o{ ProductAttributeValue : attributeId
    ProductVariant ||--o| Inventory : variantId
    Inventory ||--o{ InventoryTransaction : inventoryId
    Order o|--o{ InventoryTransaction : orderId
    User o|--o{ InventoryTransaction : performedBy
    Order ||--o{ StockReservation : orderId
    ProductVariant ||--o{ StockReservation : variantId
    User ||--o| Cart : userId
    Cart ||--o{ CartItem : cartId
    ProductVariant ||--o{ CartItem : variantId
    User ||--o| Wishlist : userId
    Wishlist ||--o{ WishlistItem : wishlistId
    Product ||--o{ WishlistItem : productId
    User ||--o{ Order : userId
    Coupon o|--o{ Order : couponId
    Order ||--o{ OrderItem : orderId
    ProductVariant ||--o{ OrderItem : variantId
    Order ||--o{ OrderStatusHistory : orderId
    User o|--o{ OrderStatusHistory : changedBy
    Order ||--o| Shipment : orderId
    OrderItem ||--o{ ReturnRequest : orderItemId
    User o|--o{ ReturnRequest : reviewedBy
    Order ||--o| Payment : orderId
    Payment ||--o{ Refund : paymentId
    ReturnRequest o|--o{ Refund : returnRequestId
    User o|--o{ Refund : processedBy
    Coupon ||--o{ CouponUsage : couponId
    User ||--o{ CouponUsage : userId
    Order ||--o| CouponUsage : orderId
    User ||--o{ Review : userId
    Product ||--o{ Review : productId
    OrderItem ||--o| Review : orderItemId
    User ||--o{ Notification : userId
    User o|--o{ SupportTicket : userId
    Order o|--o{ SupportTicket : orderId
    SupportTicket ||--o{ SupportMessage : ticketId
    User ||--o{ SupportMessage : senderId
    User o|--o{ AuditLog : actorId
    User o|--o{ SystemSetting : updatedBy
    Role {
        UUID id PK
    }
    User {
        UUID id PK
        UUID roleId FK
    }
    Address {
        UUID id PK
        UUID userId FK
    }
    RefreshToken {
        UUID id PK
        UUID userId FK
        UUID tokenFamilyId 
    }
    VerificationToken {
        UUID id PK
        UUID userId FK
    }
    Category {
        UUID id PK
        UUID parentId FK
    }
    Brand {
        UUID id PK
    }
    Product {
        UUID id PK
        UUID categoryId FK
        UUID brandId FK
    }
    ProductVariant {
        UUID id PK
        UUID productId FK
    }
    ProductImage {
        UUID id PK
        UUID productId FK
        UUID variantId FK
    }
    CategoryAttribute {
        UUID id PK
        UUID categoryId FK
    }
    ProductAttributeValue {
        UUID id PK
        UUID productId FK
        UUID attributeId FK
    }
    Inventory {
        UUID id PK
        UUID variantId FK
    }
    InventoryTransaction {
        UUID id PK
        UUID inventoryId FK
        UUID orderId FK
        UUID performedBy FK
    }
    StockReservation {
        UUID id PK
        UUID orderId FK
        UUID variantId FK
    }
    Cart {
        UUID id PK
        UUID userId FK
    }
    CartItem {
        UUID id PK
        UUID cartId FK
        UUID variantId FK
    }
    Wishlist {
        UUID id PK
        UUID userId FK
    }
    WishlistItem {
        UUID id PK
        UUID wishlistId FK
        UUID productId FK
    }
    Order {
        UUID id PK
        UUID userId FK
        UUID couponId FK
    }
    OrderItem {
        UUID id PK
        UUID orderId FK
        UUID variantId FK
    }
    OrderStatusHistory {
        UUID id PK
        UUID orderId FK
        UUID changedBy FK
    }
    Shipment {
        UUID id PK
        UUID orderId FK
    }
    ReturnRequest {
        UUID id PK
        UUID orderItemId FK
        UUID reviewedBy FK
    }
    Payment {
        UUID id PK
        UUID orderId FK
    }
    Refund {
        UUID id PK
        UUID paymentId FK
        UUID returnRequestId FK
        UUID processedBy FK
    }
    PaymentWebhookEvent {
        UUID id PK
    }
    Coupon {
        UUID id PK
    }
    CouponUsage {
        UUID id PK
        UUID couponId FK
        UUID userId FK
        UUID orderId FK
    }
    Review {
        UUID id PK
        UUID userId FK
        UUID productId FK
        UUID orderItemId FK
    }
    Banner {
        UUID id PK
    }
    Notification {
        UUID id PK
        UUID userId FK
    }
    SupportTicket {
        UUID id PK
        UUID userId FK
        UUID orderId FK
    }
    SupportMessage {
        UUID id PK
        UUID ticketId FK
        UUID senderId FK
    }
    AuditLog {
        UUID id PK
        UUID actorId FK
    }
    SystemSetting {
        UUID id PK
        UUID updatedBy FK
    }
```

See DATA_DICTIONARY.md for every field and SQL type. SQL source: apps/backend/prisma/migrations/202612080001_initial/migration.sql.