import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create roles
  const ownerRole = await prisma.role.upsert({
    where: { name: 'owner' },
    update: {},
    create: {
      name: 'owner',
      permissions: ['*'],
    },
  });

  const adminRole = await prisma.role.upsert({
    where: { name: 'admin' },
    update: {},
    create: {
      name: 'admin',
      permissions: [
        'products.read', 'products.write', 'products.delete',
        'orders.read', 'orders.manage',
        'customers.read', 'customers.write',
        'inventory.read', 'inventory.adjust',
        'analytics.read',
        'settings.read', 'settings.write',
        'team.read', 'team.write',
        'discounts.read', 'discounts.write',
        'billing.read',
      ],
    },
  });

  const managerRole = await prisma.role.upsert({
    where: { name: 'manager' },
    update: {},
    create: {
      name: 'manager',
      permissions: [
        'products.read', 'products.write',
        'orders.read', 'orders.manage',
        'customers.read', 'customers.write',
        'inventory.read', 'inventory.adjust',
        'analytics.read',
        'settings.read',
        'discounts.read',
      ],
    },
  });

  const staffRole = await prisma.role.upsert({
    where: { name: 'staff' },
    update: {},
    create: {
      name: 'staff',
      permissions: [
        'products.read',
        'orders.read', 'orders.manage',
        'customers.read',
        'inventory.read',
      ],
    },
  });

  console.log('✅ Roles created');

  // Create subscription plans
  const starterPlan = await prisma.subscriptionPlan.upsert({
    where: { name: 'starter' },
    update: {},
    create: {
      name: 'starter',
      displayName: 'Starter',
      description: 'Perfect for small businesses getting started',
      price: 2900, // $29/month
      interval: 'month',
      productLimit: 100,
      staffLimit: 1,
      features: ['Up to 100 products', '1 staff account', 'Basic analytics', 'Email support'],
    },
  });

  const growthPlan = await prisma.subscriptionPlan.upsert({
    where: { name: 'growth' },
    update: {},
    create: {
      name: 'growth',
      displayName: 'Growth',
      description: 'For growing businesses with advanced needs',
      price: 7900, // $79/month
      interval: 'month',
      productLimit: 5000,
      staffLimit: 5,
      features: ['Up to 5,000 products', '5 staff accounts', 'Advanced analytics', 'Coupons & discounts', 'Priority support'],
    },
  });

  const proPlan = await prisma.subscriptionPlan.upsert({
    where: { name: 'pro' },
    update: {},
    create: {
      name: 'pro',
      displayName: 'Pro',
      description: 'Enterprise-grade features for scaling businesses',
      price: 19900, // $199/month
      interval: 'month',
      productLimit: -1, // Unlimited
      staffLimit: -1, // Unlimited
      features: ['Unlimited products', 'Unlimited staff', 'Advanced reporting', 'Custom integrations', 'Dedicated support'],
    },
  });

  console.log('✅ Subscription plans created');

  // Create users
  const hashedPassword = await bcrypt.hash('password123', 10);

  const user1 = await prisma.user.upsert({
    where: { email: 'merchant1@example.com' },
    update: {},
    create: {
      email: 'merchant1@example.com',
      passwordHash: hashedPassword,
      name: 'John Merchant',
      emailVerified: new Date(),
    },
  });

  const user2 = await prisma.user.upsert({
    where: { email: 'merchant2@example.com' },
    update: {},
    create: {
      email: 'merchant2@example.com',
      passwordHash: hashedPassword,
      name: 'Jane Storeowner',
      emailVerified: new Date(),
    },
  });

  console.log('✅ Users created');

  // Create organizations
  const org1 = await prisma.organization.upsert({
    where: { id: 'org_tech_gadgets' },
    update: {},
    create: {
      id: 'org_tech_gadgets',
      name: 'Tech Gadgets Inc',
    },
  });

  const org2 = await prisma.organization.upsert({
    where: { id: 'org_fashion_boutique' },
    update: {},
    create: {
      id: 'org_fashion_boutique',
      name: 'Fashion Boutique LLC',
    },
  });

  console.log('✅ Organizations created');

  // Create memberships
  await prisma.membership.upsert({
    where: { userId_organizationId: { userId: user1.id, organizationId: org1.id } },
    update: {},
    create: {
      userId: user1.id,
      organizationId: org1.id,
      roleId: ownerRole.id,
      acceptedAt: new Date(),
    },
  });

  await prisma.membership.upsert({
    where: { userId_organizationId: { userId: user2.id, organizationId: org2.id } },
    update: {},
    create: {
      userId: user2.id,
      organizationId: org2.id,
      roleId: ownerRole.id,
      acceptedAt: new Date(),
    },
  });

  console.log('✅ Memberships created');

  // Create stores
  const store1 = await prisma.store.upsert({
    where: { slug: 'tech-gadgets' },
    update: {},
    create: {
      slug: 'tech-gadgets',
      name: 'Tech Gadgets Store',
      organizationId: org1.id,
      status: 'active',
    },
  });

  const store2 = await prisma.store.upsert({
    where: { slug: 'fashion-boutique' },
    update: {},
    create: {
      slug: 'fashion-boutique',
      name: 'Fashion Boutique',
      organizationId: org2.id,
      status: 'active',
    },
  });

  console.log('✅ Stores created');

  // Create store settings
  await prisma.storeSettings.upsert({
    where: { storeId: store1.id },
    update: {},
    create: {
      storeId: store1.id,
      description: 'Your one-stop shop for the latest tech gadgets and accessories',
      primaryColor: '#3B82F6',
      secondaryColor: '#1E40AF',
      currency: 'USD',
      taxRate: 0.08,
    },
  });

  await prisma.storeSettings.upsert({
    where: { storeId: store2.id },
    update: {},
    create: {
      storeId: store2.id,
      description: 'Trendy fashion for the modern lifestyle',
      primaryColor: '#EC4899',
      secondaryColor: '#BE185D',
      currency: 'USD',
      taxRate: 0.07,
    },
  });

  console.log('✅ Store settings created');

  // Create subscriptions
  const now = new Date();
  const periodEnd = new Date(now);
  periodEnd.setMonth(periodEnd.getMonth() + 1);

  await prisma.subscription.upsert({
    where: { organizationId: org1.id },
    update: {},
    create: {
      organizationId: org1.id,
      planId: growthPlan.id,
      status: 'active',
      currentPeriodStart: now,
      currentPeriodEnd: periodEnd,
    },
  });

  await prisma.subscription.upsert({
    where: { organizationId: org2.id },
    update: {},
    create: {
      organizationId: org2.id,
      planId: starterPlan.id,
      status: 'trialing',
      currentPeriodStart: now,
      currentPeriodEnd: periodEnd,
    },
  });

  console.log('✅ Subscriptions created');

  // Create products for Store 1 (Tech Gadgets)
  const laptop = await prisma.product.create({
    data: {
      storeId: store1.id,
      name: 'Pro Laptop X1',
      slug: 'pro-laptop-x1',
      description: 'High-performance laptop for professionals',
      richDescription: 'The Pro Laptop X1 features the latest processor, 16GB RAM, and 512GB SSD storage. Perfect for demanding tasks.',
      status: 'active',
      sku: 'LAPTOP-X1-001',
      price: 1299.99,
      compareAtPrice: 1499.99,
      cost: 899.99,
      weight: 1.5,
      seoTitle: 'Pro Laptop X1 - High Performance Laptop',
      seoDescription: 'Buy the Pro Laptop X1 with latest specs at great price',
      tags: ['laptop', 'computer', 'electronics'],
      images: {
        create: [
          { url: '/images/products/laptop-1.jpg', altText: 'Pro Laptop X1 Front View', position: 0 },
          { url: '/images/products/laptop-2.jpg', altText: 'Pro Laptop X1 Side View', position: 1 },
        ],
      },
      options: {
        create: [
          {
            name: 'Color',
            values: ['Silver', 'Space Gray'],
          },
          {
            name: 'Storage',
            values: ['512GB', '1TB'],
          },
        ],
      },
    },
  });

  // Create variants for laptop
  const variant1 = await prisma.productVariant.create({
    data: {
      productId: laptop.id,
      sku: 'LAPTOP-X1-SLV-512',
      price: 1299.99,
      inventoryQuantity: 50,
      lowStockThreshold: 10,
      optionValue: 'Silver / 512GB',
    },
  });

  const variant2 = await prisma.productVariant.create({
    data: {
      productId: laptop.id,
      sku: 'LAPTOP-X1-SLV-1TB',
      price: 1499.99,
      inventoryQuantity: 30,
      lowStockThreshold: 10,
      optionValue: 'Silver / 1TB',
    },
  });

  const variant3 = await prisma.productVariant.create({
    data: {
      productId: laptop.id,
      sku: 'LAPTOP-X1-GRY-512',
      price: 1299.99,
      inventoryQuantity: 45,
      lowStockThreshold: 10,
      optionValue: 'Space Gray / 512GB',
    },
  });

  const variant4 = await prisma.productVariant.create({
    data: {
      productId: laptop.id,
      sku: 'LAPTOP-X1-GRY-1TB',
      price: 1499.99,
      inventoryQuantity: 25,
      lowStockThreshold: 10,
      optionValue: 'Space Gray / 1TB',
    },
  });

  const wirelessEarbuds = await prisma.product.create({
    data: {
      storeId: store1.id,
      name: 'Wireless Earbuds Pro',
      slug: 'wireless-earbuds-pro',
      description: 'Premium wireless earbuds with active noise cancellation',
      status: 'active',
      sku: 'EARBUDS-PRO-001',
      price: 199.99,
      compareAtPrice: 249.99,
      cost: 89.99,
      weight: 0.05,
      tags: ['audio', 'wireless', 'earbuds'],
    },
  });

  await prisma.productVariant.create({
    data: {
      productId: wirelessEarbuds.id,
      sku: 'EARBUDS-PRO-BLK',
      price: 199.99,
      inventoryQuantity: 200,
      lowStockThreshold: 20,
      optionValue: 'Black',
    },
  });

  await prisma.productVariant.create({
    data: {
      productId: wirelessEarbuds.id,
      sku: 'EARBUDS-PRO-WHT',
      price: 199.99,
      inventoryQuantity: 150,
      lowStockThreshold: 20,
      optionValue: 'White',
    },
  });

  const smartWatch = await prisma.product.create({
    data: {
      storeId: store1.id,
      name: 'Smart Watch Series 5',
      slug: 'smart-watch-series-5',
      description: 'Advanced fitness tracking and health monitoring',
      status: 'active',
      sku: 'WATCH-S5-001',
      price: 399.99,
      cost: 249.99,
      weight: 0.08,
      tags: ['wearable', 'fitness', 'smartwatch'],
    },
  });

  await prisma.productVariant.create({
    data: {
      productId: smartWatch.id,
      sku: 'WATCH-S5-42MM',
      price: 399.99,
      inventoryQuantity: 75,
      lowStockThreshold: 15,
      optionValue: '42mm',
    },
  });

  console.log('✅ Products for Store 1 created');

  // Create products for Store 2 (Fashion Boutique)
  const tshirt = await prisma.product.create({
    data: {
      storeId: store2.id,
      name: 'Classic Cotton T-Shirt',
      slug: 'classic-cotton-tshirt',
      description: 'Comfortable everyday cotton t-shirt',
      status: 'active',
      sku: 'TSHIRT-CLS-001',
      price: 29.99,
      compareAtPrice: 39.99,
      cost: 12.99,
      weight: 0.2,
      tags: ['clothing', 'tshirt', 'casual'],
    },
  });

  await prisma.productVariant.create({
    data: {
      productId: tshirt.id,
      sku: 'TSHIRT-CLS-S-BLK',
      price: 29.99,
      inventoryQuantity: 100,
      lowStockThreshold: 20,
      optionValue: 'S / Black',
    },
  });

  await prisma.productVariant.create({
    data: {
      productId: tshirt.id,
      sku: 'TSHIRT-CLS-M-BLK',
      price: 29.99,
      inventoryQuantity: 150,
      lowStockThreshold: 20,
      optionValue: 'M / Black',
    },
  });

  await prisma.productVariant.create({
    data: {
      productId: tshirt.id,
      sku: 'TSHIRT-CLS-L-BLK',
      price: 29.99,
      inventoryQuantity: 120,
      lowStockThreshold: 20,
      optionValue: 'L / Black',
    },
  });

  await prisma.productVariant.create({
    data: {
      productId: tshirt.id,
      sku: 'TSHIRT-CLS-S-WHT',
      price: 29.99,
      inventoryQuantity: 80,
      lowStockThreshold: 20,
      optionValue: 'S / White',
    },
  });

  const jeans = await prisma.product.create({
    data: {
      storeId: store2.id,
      name: 'Slim Fit Jeans',
      slug: 'slim-fit-jeans',
      description: 'Modern slim fit denim jeans',
      status: 'active',
      sku: 'JEANS-SLM-001',
      price: 79.99,
      compareAtPrice: 99.99,
      cost: 35.99,
      weight: 0.5,
      tags: ['clothing', 'jeans', 'denim'],
    },
  });

  await prisma.productVariant.create({
    data: {
      productId: jeans.id,
      sku: 'JEANS-SLM-30-BLU',
      price: 79.99,
      inventoryQuantity: 60,
      lowStockThreshold: 10,
      optionValue: '30 / Blue',
    },
  });

  await prisma.productVariant.create({
    data: {
      productId: jeans.id,
      sku: 'JEANS-SLM-32-BLU',
      price: 79.99,
      inventoryQuantity: 80,
      lowStockThreshold: 10,
      optionValue: '32 / Blue',
    },
  });

  await prisma.productVariant.create({
    data: {
      productId: jeans.id,
      sku: 'JEANS-SLM-34-BLU',
      price: 79.99,
      inventoryQuantity: 70,
      lowStockThreshold: 10,
      optionValue: '34 / Blue',
    },
  });

  const jacket = await prisma.product.create({
    data: {
      storeId: store2.id,
      name: 'Leather Jacket',
      slug: 'leather-jacket',
      description: 'Premium genuine leather jacket',
      status: 'active',
      sku: 'JACKET-LTR-001',
      price: 299.99,
      compareAtPrice: 399.99,
      cost: 149.99,
      weight: 1.2,
      tags: ['clothing', 'jacket', 'leather'],
    },
  });

  await prisma.productVariant.create({
    data: {
      productId: jacket.id,
      sku: 'JACKET-LTR-M-BRN',
      price: 299.99,
      inventoryQuantity: 25,
      lowStockThreshold: 5,
      optionValue: 'M / Brown',
    },
  });

  await prisma.productVariant.create({
    data: {
      productId: jacket.id,
      sku: 'JACKET-LTR-L-BRN',
      price: 299.99,
      inventoryQuantity: 30,
      lowStockThreshold: 5,
      optionValue: 'L / Brown',
    },
  });

  console.log('✅ Products for Store 2 created');

  // Create collections
  await prisma.collection.create({
    data: {
      storeId: store1.id,
      name: 'Best Sellers',
      slug: 'best-sellers',
      description: 'Our most popular products',
      type: 'manual',
    },
  });

  await prisma.collection.create({
    data: {
      storeId: store1.id,
      name: 'New Arrivals',
      slug: 'new-arrivals',
      description: 'Latest products in our store',
      type: 'manual',
    },
  });

  await prisma.collection.create({
    data: {
      storeId: store2.id,
      name: 'Summer Collection',
      slug: 'summer-collection',
      description: 'Perfect picks for summer',
      type: 'manual',
    },
  });

  console.log('✅ Collections created');

  // Create customers for Store 1
  const customer1 = await prisma.customer.create({
    data: {
      storeId: store1.id,
      email: 'customer1@example.com',
      name: 'Alice Johnson',
      phone: '+1-555-0101',
      totalOrders: 3,
      totalSpent: 1899.97,
      tags: ['vip', 'repeat-customer'],
    },
  });

  await prisma.customerAddress.create({
    data: {
      customerId: customer1.id,
      type: 'shipping',
      isDefault: true,
      firstName: 'Alice',
      lastName: 'Johnson',
      address1: '123 Main Street',
      address2: 'Apt 4B',
      city: 'New York',
      state: 'NY',
      postalCode: '10001',
      country: 'US',
      phone: '+1-555-0101',
    },
  });

  const customer2 = await prisma.customer.create({
    data: {
      storeId: store1.id,
      email: 'customer2@example.com',
      name: 'Bob Smith',
      phone: '+1-555-0102',
      totalOrders: 1,
      totalSpent: 199.99,
      tags: ['new-customer'],
    },
  });

  await prisma.customerAddress.create({
    data: {
      customerId: customer2.id,
      type: 'shipping',
      isDefault: true,
      firstName: 'Bob',
      lastName: 'Smith',
      address1: '456 Oak Avenue',
      city: 'Los Angeles',
      state: 'CA',
      postalCode: '90001',
      country: 'US',
      phone: '+1-555-0102',
    },
  });

  console.log('✅ Customers for Store 1 created');

  // Create customers for Store 2
  const customer3 = await prisma.customer.create({
    data: {
      storeId: store2.id,
      email: 'customer3@example.com',
      name: 'Carol Williams',
      phone: '+1-555-0103',
      totalOrders: 5,
      totalSpent: 549.95,
      tags: ['vip', 'fashion-lover'],
    },
  });

  await prisma.customerAddress.create({
    data: {
      customerId: customer3.id,
      type: 'shipping',
      isDefault: true,
      firstName: 'Carol',
      lastName: 'Williams',
      address1: '789 Pine Road',
      city: 'Chicago',
      state: 'IL',
      postalCode: '60601',
      country: 'US',
      phone: '+1-555-0103',
    },
  });

  console.log('✅ Customers for Store 2 created');

  // Create orders for Store 1
  const order1 = await prisma.order.create({
    data: {
      storeId: store1.id,
      orderNumber: 'ORD-1001',
      customerId: customer1.id,
      status: 'delivered',
      paymentStatus: 'paid',
      fulfillmentStatus: 'fulfilled',
      subtotal: 1299.99,
      discountTotal: 0,
      taxTotal: 104.00,
      shippingTotal: 0,
      total: 1403.99,
      currency: 'USD',
      customerEmail: customer1.email,
      customerName: customer1.name,
      shippingAddress: {
        firstName: 'Alice',
        lastName: 'Johnson',
        address1: '123 Main Street',
        address2: 'Apt 4B',
        city: 'New York',
        state: 'NY',
        postalCode: '10001',
        country: 'US',
      },
      billingAddress: {
        firstName: 'Alice',
        lastName: 'Johnson',
        address1: '123 Main Street',
        address2: 'Apt 4B',
        city: 'New York',
        state: 'NY',
        postalCode: '10001',
        country: 'US',
      },
      shippedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
    },
  });

  await prisma.orderItem.create({
    data: {
      orderId: order1.id,
      productVariantId: variant1.id,
      productName: 'Pro Laptop X1',
      variantName: 'Silver / 512GB',
      quantity: 1,
      price: 1299.99,
      total: 1299.99,
    },
  });

  await prisma.payment.create({
    data: {
      orderId: order1.id,
      amount: 1403.99,
      currency: 'USD',
      status: 'succeeded',
      stripePaymentIntentId: 'pi_test_1001',
    },
  });

  await prisma.orderEvent.createMany({
    data: [
      { orderId: order1.id, type: 'created', message: 'Order placed' },
      { orderId: order1.id, type: 'paid', message: 'Payment received' },
      { orderId: order1.id, type: 'processing', message: 'Order is being prepared' },
      { orderId: order1.id, type: 'shipped', message: 'Order shipped with tracking #1Z999AA10123456784' },
      { orderId: order1.id, type: 'delivered', message: 'Order delivered' },
    ],
  });

  const order2 = await prisma.order.create({
    data: {
      storeId: store1.id,
      orderNumber: 'ORD-1002',
      customerId: customer2.id,
      status: 'processing',
      paymentStatus: 'paid',
      fulfillmentStatus: 'unfulfilled',
      subtotal: 199.99,
      discountTotal: 0,
      taxTotal: 16.00,
      shippingTotal: 9.99,
      total: 225.98,
      currency: 'USD',
      customerEmail: customer2.email,
      customerName: customer2.name,
      shippingAddress: {
        firstName: 'Bob',
        lastName: 'Smith',
        address1: '456 Oak Avenue',
        city: 'Los Angeles',
        state: 'CA',
        postalCode: '90001',
        country: 'US',
      },
    },
  });

  // Get variant for the order item
  const wirelessEarbudsVariant = await prisma.productVariant.findFirst({ 
    where: { productId: wirelessEarbuds.id } 
  });

  await prisma.orderItem.create({
    data: {
      orderId: order2.id,
      productVariantId: wirelessEarbudsVariant!.id,
      productName: 'Wireless Earbuds Pro',
      variantName: 'Black',
      quantity: 1,
      price: 199.99,
      total: 199.99,
    },
  });

  await prisma.payment.create({
    data: {
      orderId: order2.id,
      amount: 225.98,
      currency: 'USD',
      status: 'succeeded',
      stripePaymentIntentId: 'pi_test_1002',
    },
  });

  await prisma.orderEvent.createMany({
    data: [
      { orderId: order2.id, type: 'created', message: 'Order placed' },
      { orderId: order2.id, type: 'paid', message: 'Payment received' },
      { orderId: order2.id, type: 'processing', message: 'Order is being prepared' },
    ],
  });

  const order3 = await prisma.order.create({
    data: {
      storeId: store1.id,
      orderNumber: 'ORD-1003',
      status: 'pending',
      paymentStatus: 'pending',
      fulfillmentStatus: 'unfulfilled',
      subtotal: 799.98,
      discountTotal: 0,
      taxTotal: 64.00,
      shippingTotal: 0,
      total: 863.98,
      currency: 'USD',
      customerEmail: 'guest@example.com',
      customerName: null,
    },
  });

  console.log('✅ Orders for Store 1 created');

  // Create orders for Store 2
  const order4 = await prisma.order.create({
    data: {
      storeId: store2.id,
      orderNumber: 'ORD-2001',
      customerId: customer3.id,
      status: 'shipped',
      paymentStatus: 'paid',
      fulfillmentStatus: 'partial',
      subtotal: 189.97,
      discountTotal: 20.00,
      taxTotal: 13.60,
      shippingTotal: 0,
      total: 183.57,
      currency: 'USD',
      customerEmail: customer3.email,
      customerName: customer3.name,
      shippingAddress: {
        firstName: 'Carol',
        lastName: 'Williams',
        address1: '789 Pine Road',
        city: 'Chicago',
        state: 'IL',
        postalCode: '60601',
        country: 'US',
      },
    },
  });

  // Get tshirt variant
  const tshirtVariant = await prisma.productVariant.findFirst({ where: { productId: tshirt.id } });

  await prisma.orderItem.create({
    data: {
      orderId: order4.id,
      productVariantId: tshirtVariant!.id,
      productName: 'Classic Cotton T-Shirt',
      variantName: 'S / Black',
      quantity: 2,
      price: 29.99,
      total: 59.98,
    },
  });

  await prisma.payment.create({
    data: {
      orderId: order4.id,
      amount: 183.57,
      currency: 'USD',
      status: 'succeeded',
      stripePaymentIntentId: 'pi_test_2001',
    },
  });

  console.log('✅ Orders for Store 2 created');

  // Create discounts
  await prisma.discount.create({
    data: {
      storeId: store1.id,
      code: 'TECH10',
      type: 'percentage',
      value: 10,
      minOrderValue: 100,
      startsAt: now,
      endsAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      usageLimit: 100,
      usedCount: 5,
      isActive: true,
    },
  });

  await prisma.discount.create({
    data: {
      storeId: store1.id,
      code: 'FREESHIP',
      type: 'free_shipping',
      value: 0,
      minOrderValue: 50,
      isActive: true,
    },
  });

  await prisma.discount.create({
    data: {
      storeId: store2.id,
      code: 'SUMMER20',
      type: 'percentage',
      value: 20,
      minOrderValue: 50,
      startsAt: now,
      endsAt: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000), // 60 days from now
      usageLimit: 200,
      usedCount: 45,
      isActive: true,
    },
  });

  await prisma.discount.create({
    data: {
      storeId: store2.id,
      code: 'WELCOME15',
      type: 'fixed',
      value: 15,
      minOrderValue: 75,
      isActive: true,
    },
  });

  console.log('✅ Discounts created');

  // Create shipping zones
  const zone1 = await prisma.shippingZone.create({
    data: {
      storeId: store1.id,
      name: 'Domestic (US)',
      countries: ['US'],
    },
  });

  await prisma.shippingRate.create({
    data: {
      zoneId: zone1.id,
      name: 'Standard Shipping',
      type: 'flat',
      price: 9.99,
    },
  });

  await prisma.shippingRate.create({
    data: {
      zoneId: zone1.id,
      name: 'Express Shipping',
      type: 'flat',
      price: 19.99,
    },
  });

  await prisma.shippingRate.create({
    data: {
      zoneId: zone1.id,
      name: 'Free Shipping',
      type: 'free',
      minOrderValue: 100,
    },
  });

  const zone2 = await prisma.shippingZone.create({
    data: {
      storeId: store2.id,
      name: 'Domestic (US)',
      countries: ['US'],
    },
  });

  await prisma.shippingRate.create({
    data: {
      zoneId: zone2.id,
      name: 'Standard Shipping',
      type: 'flat',
      price: 7.99,
    },
  });

  await prisma.shippingRate.create({
    data: {
      zoneId: zone2.id,
      name: 'Free Shipping',
      type: 'free',
      minOrderValue: 75,
    },
  });

  console.log('✅ Shipping zones created');

  console.log('\n🎉 Database seeding completed successfully!');
  console.log('\n📊 Summary:');
  console.log(`   - 4 roles created`);
  console.log(`   - 3 subscription plans created`);
  console.log(`   - 2 users created (merchant1@example.com, merchant2@example.com)`);
  console.log(`   - 2 organizations created`);
  console.log(`   - 2 stores created (tech-gadgets, fashion-boutique)`);
  console.log(`   - 6 products created with variants`);
  console.log(`   - 5 collections created`);
  console.log(`   - 3 customers created`);
  console.log(`   - 4 orders created`);
  console.log(`   - 4 discount codes created`);
  console.log(`   - 2 shipping zones with rates created`);
  console.log('\n🔐 Test credentials:');
  console.log('   Email: merchant1@example.com');
  console.log('   Password: password123');
  console.log('\n   Email: merchant2@example.com');
  console.log('   Password: password123');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
