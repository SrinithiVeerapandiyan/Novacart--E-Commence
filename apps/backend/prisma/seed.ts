import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const db = new PrismaClient();

const isProduction = process.env.NODE_ENV === 'production';
const seedDemoData = process.env.SEED_DEMO_DATA === 'true';

const groups = [
    [
        'Electronics',
        'electronics',
        ['Smartphones', 'Laptops', 'Audio'],
        [
            'Aero Smartphone',
            'Orbit Laptop',
            'Pulse Headphones',
            'Echo Speaker',
            'Nova Tablet',
            'Arc Smartwatch',
            'Pixel Camera',
            'Charge Power Bank',
            'Flex Keyboard',
            'Glide Mouse'
        ]
    ],
    [
        'Fashion',
        'fashion',
        ['Clothing', 'Footwear', 'Accessories'],
        [
            'Everyday Tee',
            'Classic Sneakers',
            'Urban Denim',
            'Canvas Tote',
            'Trail Jacket',
            'Linen Shirt',
            'Metro Watch',
            'Comfort Joggers',
            'Street Hoodie',
            'Weekend Cap'
        ]
    ],
    [
        'Home & Furniture',
        'home',
        ['Furniture', 'Kitchen', 'Decor'],
        [
            'Oak Desk',
            'Cloud Cushion',
            'Brew Kettle',
            'Studio Lamp',
            'Essential Cookware',
            'Cozy Throw',
            'Urban Chair',
            'Ceramic Planter',
            'Storage Basket',
            'Bedside Table'
        ]
    ],
    [
        'Beauty & Personal Care',
        'beauty',
        ['Skincare', 'Haircare', 'Grooming'],
        [
            'Daily Cleanser',
            'Hydrate Moisturizer',
            'Silk Shampoo',
            'Fresh Body Wash',
            'Care Hair Brush',
            'Gentle Lotion',
            'Glow Serum',
            'Classic Comb',
            'Soft Towel',
            'Travel Kit'
        ]
    ],
    [
        'Grocery',
        'grocery',
        ['Food', 'Beverages', 'Household'],
        [
            'Roasted Almonds',
            'Arabica Coffee',
            'Green Tea',
            'Rolled Oats',
            'Organic Rice',
            'Mixed Nuts',
            'Olive Oil',
            'Dark Chocolate',
            'Breakfast Granola',
            'Lemon Cleaner'
        ]
    ],
    [
        'Sports & Fitness',
        'sports',
        ['Equipment', 'Sportswear', 'Accessories'],
        [
            'Flex Yoga Mat',
            'Sprint Bottle',
            'Core Dumbbell',
            'Trail Backpack',
            'Pro Resistance Band',
            'Training Gloves',
            'Jump Rope',
            'Active Shorts',
            'Gym Towel',
            'Balance Ball'
        ]
    ],
    [
        'Books & Stationery',
        'books',
        ['Books', 'Notebooks', 'Office'],
        [
            'Daily Planner',
            'Design Notebook',
            'Pocket Journal',
            'Sketch Pad',
            'Classic Pen Set',
            'Desk Organizer',
            'Reading Guide',
            'Story Collection',
            'Study Cards',
            'Weekly Calendar'
        ]
    ],
    [
        'Toys & Games',
        'toys',
        ['Educational', 'Board Games', 'Gaming'],
        [
            'Build Blocks',
            'Puzzle Cube',
            'Strategy Board',
            'Art Kit',
            'Wooden Puzzle',
            'Memory Cards',
            'Science Kit',
            'Mini Racer',
            'Family Game',
            'Creative Clay'
        ]
    ],
    [
        'Automotive',
        'auto',
        ['Car Accessories', 'Bike Accessories', 'Maintenance'],
        [
            'Road Phone Mount',
            'Travel Organizer',
            'Microfiber Cloth',
            'Bike Lock',
            'Portable Pump',
            'Car Mat',
            'Safety Reflector',
            'Seat Cushion',
            'Cleaning Kit',
            'Utility Pouch'
        ]
    ],
    [
        'Health & Wellness',
        'wellness',
        ['Fitness', 'Personal Care', 'Wellness'],
        [
            'Relax Eye Mask',
            'Sleep Pillow',
            'Massage Roller',
            'Hydration Flask',
            'Stretch Band',
            'Wellness Journal',
            'Comfort Insole',
            'Aroma Diffuser',
            'Travel Pillow',
            'Exercise Ball'
        ]
    ]
] as const;

// Generate URL-friendly slugs
const slug = (value: string): string =>
    value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

async function main() {

    console.log('====================================');
    console.log('Starting NovaCart database seeding');
    console.log(`Environment: ${process.env.NODE_ENV}`);
    console.log(`Demo data enabled: ${seedDemoData}`);
    console.log('====================================');

    const adminEmail =
        process.env.SEED_ADMIN_EMAIL || 'admin@novacart.test';

    const adminPassword =
        process.env.SEED_ADMIN_PASSWORD || 'NovaAdmin!2026';

    const customerPassword =
        process.env.SEED_CUSTOMER_PASSWORD || 'NovaCustomer!2026';

    const shouldSeedCatalogue =
        !isProduction || seedDemoData;

    const shouldSeedCustomers =
        !isProduction ||
        (seedDemoData && process.env.SEED_DEMO_CUSTOMERS === 'true');

    // Validate production credentials before inserting data
    if (
        isProduction &&
        (
            !process.env.SEED_ADMIN_PASSWORD ||
            adminPassword === 'NovaAdmin!2026' ||
            adminPassword.length < 16
        )
    ) {
        throw new Error(
            'Production requires a unique SEED_ADMIN_PASSWORD of at least 16 characters'
        );
    }

    if (
        isProduction &&
        shouldSeedCustomers &&
        (
            !process.env.SEED_CUSTOMER_PASSWORD ||
            customerPassword === 'NovaCustomer!2026' ||
            customerPassword.length < 16 ||
            customerPassword === adminPassword
        )
    ) {
        throw new Error(
            'Demo customers require a separate strong SEED_CUSTOMER_PASSWORD'
        );
    }

    // ====================================
    // 1. CREATE ROLES
    // ====================================

    console.log('Creating user roles...');

    const admin = await db.role.upsert({
        where: { name: 'ADMIN' },
        create: { name: 'ADMIN' },
        update: {}
    });

    const customer = await db.role.upsert({
        where: { name: 'CUSTOMER' },
        create: { name: 'CUSTOMER' },
        update: {}
    });

    console.log('Roles initialized successfully');

    // ====================================
    // 2. CREATE ADMINISTRATOR
    // ====================================

    console.log('Creating administrator account...');

    const existingAdmin = await db.user.findUnique({
        where: { email: adminEmail }
    });

    if (existingAdmin && existingAdmin.roleId !== admin.id) {
        throw new Error(
            'Configured administrator email belongs to a non-admin account'
        );
    }

    await db.user.upsert({
        where: {
            email: adminEmail
        },
        update: {},
        create: {
            roleId: admin.id,
            firstName: 'Store Admin',
            email: adminEmail,
            passwordHash: await bcrypt.hash(adminPassword, 12),
            emailVerified: true
        }
    });

    console.log(`Administrator initialized: ${adminEmail}`);

    // ====================================
    // 3. PRODUCTION DEMO DATA CONTROL
    // ====================================

    if (!shouldSeedCatalogue) {
        console.log(
            'Production seed: roles and administrator only'
        );

        console.log(
            'Set SEED_DEMO_DATA=true to populate the demo catalogue'
        );

        return;
    }

    // ====================================
    // 4. CREATE DEMO CUSTOMERS (OPTIONAL)
    // ====================================

    if (shouldSeedCustomers) {

        console.log('Creating demo customer accounts...');

        const customerHash = await bcrypt.hash(
            customerPassword,
            12
        );

        for (let i = 0; i < 10; i++) {

            const email =
                i === 0
                    ? 'customer@novacart.test'
                    : `customer${i + 1}@novacart.test`;

            const existingCustomer = await db.user.findUnique({
                where: { email }
            });

            if (
                existingCustomer &&
                existingCustomer.roleId !== customer.id
            ) {
                throw new Error(
                    `Demo customer email conflicts with another role: ${email}`
                );
            }

            const user = await db.user.upsert({
                where: { email },
                create: {
                    roleId: customer.id,
                    firstName:
                        i === 0
                            ? 'Demo Customer'
                            : `Customer ${i + 1}`,
                    email,
                    passwordHash: customerHash,
                    emailVerified: true
                },
                update: {}
            });

            const addressCount = await db.address.count({
                where: { userId: user.id }
            });

            if (addressCount === 0) {
                await db.address.create({
                    data: {
                        userId: user.id,
                        fullName: user.firstName,
                        phone: '9000000000',
                        addressLine1:
                            'Demo address (not for real delivery)',
                        city: 'Chennai',
                        state: 'Tamil Nadu',
                        postalCode: '600001',
                        isDefault: true
                    }
                });
            }
        }

        console.log('10 demo customer accounts initialized');

    } else {
        console.log('Demo customer accounts skipped');
    }

    // ====================================
    // 5. CREATE BRANDS
    // ====================================

    console.log('Creating brands...');

    const brandNames = [
        'Nova',
        'Orbit',
        'Aero',
        'Pulse',
        'Urban',
        'Studio',
        'Trail',
        'Flex',
        'Arc',
        'Cozy',
        'Fresh',
        'Care',
        'Core',
        'Glide',
        'Metro',
        'Bloom',
        'Zen',
        'Craft',
        'Echo',
        'Luma',
        'Sora',
        'North',
        'Sol',
        'Viva',
        'Atlas'
    ];

    const brands = [];

    for (const name of brandNames) {

        const brand = await db.brand.upsert({
            where: {
                slug: slug(name)
            },
            create: {
                name,
                slug: slug(name)
            },
            update: {}
        });

        brands.push(brand);
    }

    console.log('25 brands initialized');

    // ====================================
    // 6. CREATE CATEGORIES AND PRODUCTS
    // ====================================

    console.log('Creating categories and products...');

    for (
        const [index, [name, key, subs, products]]
        of groups.entries()
    ) {

        console.log(`Processing category: ${name}`);

        const root = await db.category.upsert({
            where: {
                slug: key
            },
            create: {
                name,
                slug: key,
                imageUrl: `/products/${key}.svg`,
                displayOrder: index
            },
            update: {}
        });

        const children = [];

        // Create subcategories
        for (const sub of subs) {

            const subKey = `${key}-${slug(sub)}`;

            const child = await db.category.upsert({
                where: {
                    slug: subKey
                },
                create: {
                    name: sub,
                    slug: subKey,
                    parentId: root.id,
                    imageUrl: `/products/${key}.svg`
                },
                update: {}
            });

            children.push(child);
        }

        // Create products
        for (const [i, productName] of products.entries()) {

            const product = await db.product.upsert({
                where: {
                    slug: slug(productName)
                },
                create: {
                    name: productName,
                    slug: slug(productName),
                    categoryId: children[i % 3].id,
                    brandId:
                        brands[(index * 3 + i) % brands.length].id,
                    description:
                        `Meet the ${productName}, part of the NovaCart curated ${key} collection. Designed for everyday use, with thoughtful details and dependable quality. This is fictional demonstration merchandise.`,
                    shortDescription:
                        'Curated essentials for your everyday life.',
                    status: 'ACTIVE',
                    isFeatured: i === 0,
                    taxRate: 0
                },
                update: {}
            });

            // Create primary product image
            const imageCount = await db.productImage.count({
                where: {
                    productId: product.id
                }
            });

            if (imageCount === 0) {
                await db.productImage.create({
                    data: {
                        productId: product.id,
                        imageUrl: `/products/${key}.svg`,
                        isPrimary: true,
                        altText: productName
                    }
                });
            }

            // Create Standard and Premium variants
            for (let v = 0; v < 2; v++) {

                const sku =
                    `NC-${key.toUpperCase()}-${String(i + 1).padStart(2, '0')}-${v + 1}`;

                const price =
                    (
                        index === 0
                            ? 2999
                            : index === 2
                                ? 1299
                                : 199
                    ) +
                    i * (index === 0 ? 1000 : 110) +
                    v * 150;

                await db.productVariant.upsert({
                    where: {
                        sku
                    },
                    create: {
                        productId: product.id,
                        sku,
                        variantName:
                            v === 0 ? 'Standard' : 'Premium',
                        price,
                        compareAtPrice:
                            price + Math.round(price * 0.2),
                        attributes: {
                            edition:
                                v === 0 ? 'Standard' : 'Premium'
                        },
                        inventory: {
                            create: {
                                quantityOnHand: 20 + i * 3
                            }
                        }
                    },
                    update: {}
                });
            }
        }

        console.log(`Completed category: ${name}`);
    }

    console.log('40 categories initialized');
    console.log('100 products initialized');
    console.log('200 product variants initialized');

    // ====================================
    // 7. CREATE COUPONS
    // ====================================

    console.log('Creating coupons...');

    const couponCodes = [
        'WELCOME10',
        'SAVE50',
        'NOVA15',
        'FESTIVE20',
        'DEMO5'
    ];

    const discountValues = [10, 50, 15, 20, 5];

    for (const [i, code] of couponCodes.entries()) {

        await db.coupon.upsert({
            where: {
                code
            },
            create: {
                code,
                discountType:
                    i === 1 ? 'FIXED' : 'PERCENT',
                discountValue: discountValues[i],
                minimumOrderAmount: 299,
                maximumDiscount: 500,
                usageLimit: 100,
                perUserLimit: 1,
                startsAt: new Date('2020-01-01'),
                expiresAt: new Date('2099-12-31')
            },
            update: {}
        });
    }

    console.log('5 coupons initialized');

    // ====================================
    // 8. CREATE SYSTEM SETTINGS
    // ====================================

    console.log('Creating system settings...');

    const settings = [
        ['shipping_fee', 49],
        ['free_shipping_threshold', 999],
        ['store_name', 'NovaCart'],
        [
            'return_policy',
            'Seven days from delivery, subject to condition.'
        ]
    ] as const;

    for (const [key, value] of settings) {

        await db.systemSetting.upsert({
            where: {
                settingKey: key
            },
            create: {
                settingKey: key,
                settingValue: value
            },
            update: {}
        });
    }

    console.log('4 system settings initialized');

    // ====================================
    // 9. CREATE HOMEPAGE BANNERS
    // ====================================

    console.log('Creating homepage banners...');

    const bannerCount = await db.banner.count();

    if (bannerCount === 0) {

        await db.banner.createMany({
            data: groups
                .slice(0, 5)
                .map(([name, key], i) => ({
                    title: `Discover ${name}`,
                    subtitle: 'Curated essentials. Everyday value.',
                    targetUrl: `/category/${key}`,
                    imageUrl: `/products/${key}.svg`,
                    displayOrder: i
                }))
        });
    }

    // ====================================
    // 10. VERIFY DATABASE RECORDS
    // ====================================

    const summary = {
        roles: await db.role.count(),
        users: await db.user.count(),
        addresses: await db.address.count(),
        categories: await db.category.count(),
        brands: await db.brand.count(),
        products: await db.product.count(),
        productVariants: await db.productVariant.count(),
        productImages: await db.productImage.count(),
        inventory: await db.inventory.count(),
        coupons: await db.coupon.count(),
        banners: await db.banner.count(),
        systemSettings: await db.systemSetting.count()
    };

    console.log('====================================');
    console.log('NovaCart database seeded successfully');
    console.log('====================================');

    console.table(summary);

    console.log(
        'Existing stock, credentials and records have been preserved.'
    );
}

main()
    .catch((error) => {
        console.error('====================================');
        console.error('Database seeding failed');
        console.error(error);
        console.error('====================================');

        process.exitCode = 1;
    })
    .finally(async () => {
        await db.$disconnect();
    });
