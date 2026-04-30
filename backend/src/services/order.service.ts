// src/services/order.service.ts

import { PrismaClient } from '@prisma/client';
import { generateOrderCode } from '../utils/orderCodeGenerator.js';
import type { CreateOrderRequest } from '../types/index.js';

const prisma = new PrismaClient();

export class OrderService {

  /**
   * POST /api/orders
   * Creates a full order:
   *  1. Validate all variants exist & have enough stock
   *  2. Upsert customer (create if new, reuse if email exists)
   *  3. Create address
   *  4. Create order + order items
   *  5. Deduct stock from variants
   */
  static async createOrder(body: CreateOrderRequest) {
    const { items, customer, address, paymentMethod } = body;

    // ── Step 1: Validate stock ───────────────────────────────────────────────
    const variantIds = items.map(i => i.variantId);

    const variants = await prisma.productVariant.findMany({
      where: { id: { in: variantIds } },
    });

    // Check all variants were found
    if (variants.length !== items.length) {
      const foundIds = variants.map(v => v.id);
      const missing = variantIds.filter(id => !foundIds.includes(id));
      throw new Error(`Variant(s) not found: ${missing.join(', ')}`);
    }

    // Check each has enough stock
    for (const item of items) {
      const variant = variants.find(v => v.id === item.variantId)!;
      if (variant.stock < item.quantity) {
        throw new Error(
          `Insufficient stock for variant ${variant.id}. ` +
          `Requested: ${item.quantity}, Available: ${variant.stock}`
        );
      }
    }

    // ── Step 2: Upsert customer ──────────────────────────────────────────────
    const dbCustomer = await prisma.customer.upsert({
      where: { email: customer.email },
      update: {
        firstName: customer.firstName,
        lastName: customer.lastName,
        phone: customer.phone,
      },
      create: {
        email: customer.email,
        firstName: customer.firstName,
        lastName: customer.lastName,
        phone: customer.phone,
      },
    });

    // ── Step 3: Create address ───────────────────────────────────────────────
    const dbAddress = await prisma.address.create({
      data: {
        customerId: dbCustomer.id,
        address: address.address,
        city: address.city,
        state: address.state,
        pin: address.pin,
      },
    });

    // ── Step 4: Calculate total & generate order code ────────────────────────
    const totalAmount = items.reduce((sum, item) => {
      const variant = variants.find(v => v.id === item.variantId)!;
      return sum + variant.price * item.quantity;
    }, 0);

    // Ensure unique order code (retry on collision)
    let orderCode = generateOrderCode();
    let attempts = 0;
    while (attempts < 5) {
      const existing = await prisma.order.findUnique({ where: { orderCode } });
      if (!existing) break;
      orderCode = generateOrderCode();
      attempts++;
    }

    // ── Step 5: Create order + items in a transaction ────────────────────────
    const order = await prisma.$transaction(async (tx) => {

      // Create order
      const newOrder = await tx.order.create({
        data: {
          orderCode,
          customerId: dbCustomer.id,
          addressId: dbAddress.id,
          totalAmount,
          paymentMethod,
          paymentStatus: paymentMethod === 'cod' ? 'pending' : 'pending',
          orderStatus: 'pending',
          items: {
            create: items.map(item => {
              const variant = variants.find(v => v.id === item.variantId)!;
              return {
                variantId: item.variantId,
                quantity: item.quantity,
                price: variant.price, // snapshot price at time of purchase
              };
            }),
          },
        },
        include: {
          items: true,
          customer: true,
          address: true,
        },
      });

      // Deduct stock for each variant
      for (const item of items) {
        await tx.productVariant.update({
          where: { id: item.variantId },
          data: { stock: { decrement: item.quantity } },
        });
      }

      return newOrder;
    });

    return {
      orderId: order.id,
      orderCode: order.orderCode,
      status: order.orderStatus,
      totalAmount: order.totalAmount,
      paymentMethod: order.paymentMethod,
    };
  }

  /**
   * GET /api/orders/:orderCode
   * Fetches full order details for tracking page
   */
  static async getOrderByCode(orderCode: string) {
    const order = await prisma.order.findUnique({
      where: { orderCode },
      include: {
        customer: true,
        address: true,
        items: {
          include: {
            variant: {
              include: {
                product: {
                  include: {
                    images: { where: { isPrimary: true } },
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!order) {
      throw new Error('Order not found');
    }

    return this.formatOrderResponse(order);
  }

  // ── Private helpers ────────────────────────────────────────────────────────

  private static formatOrderResponse(order: any) {
    return {
      id: order.id,
      orderCode: order.orderCode,
      orderStatus: order.orderStatus,
      paymentStatus: order.paymentStatus,
      paymentMethod: order.paymentMethod,
      totalAmount: order.totalAmount,
      createdAt: order.createdAt,

      customer: {
        firstName: order.customer.firstName,
        lastName: order.customer.lastName,
        email: order.customer.email,
        phone: order.customer.phone,
      },

      address: {
        address: order.address.address,
        city: order.address.city,
        state: order.address.state,
        pin: order.address.pin,
      },

      items: order.items.map((item: any) => ({
        id: item.id,
        quantity: item.quantity,
        price: item.price,
        variant: {
          id: item.variant.id,
          size: item.variant.size,
          color: item.variant.color,
        },
        product: {
          id: item.variant.product.id,
          name: item.variant.product.name,
          brand: item.variant.product.brand,
          image: item.variant.product.images?.[0]?.url || '',
        },
      })),

      // Build timeline based on order status
      timeline: this.buildTimeline(order.orderStatus, order.createdAt),
    };
  }

  private static buildTimeline(status: string, createdAt: Date) {
    const statuses = ['pending', 'processing', 'shipped', 'delivered'];
    const currentIndex = statuses.indexOf(status);

    const labels: Record<string, string> = {
      pending: 'Order Placed',
      processing: 'Processing',
      shipped: 'Shipped',
      delivered: 'Delivered',
    };

    return statuses.map((s, i) => ({
      label: labels[s],
      done: i <= currentIndex,
      // Only show date for completed steps
      date: i <= currentIndex
        ? i === 0
          ? new Date(createdAt).toLocaleString('en-IN', {
              day: '2-digit',
              month: 'short',
              hour: '2-digit',
              minute: '2-digit',
            })
          : 'Completed'
        : 'Pending',
    }));
  }
}