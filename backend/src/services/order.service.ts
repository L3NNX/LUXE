// src/services/order.service.ts

import { PrismaClient } from '@prisma/client';
import { generateOrderCode } from '../utils/orderCodeGenerator.js';
import { EmailService } from './email.service.js';
import type { CreateOrderRequest } from '../types/index.js';

const prisma = new PrismaClient();

export class OrderService {

  /**
   * Validates stock, upserts customer, creates shipping address, calculates total in paise,
   * and generates a unique order code. Shared by COD and Razorpay order flows.
   */
  static async prepareOrderData(body: CreateOrderRequest) {
    const { items, customer, address } = body;

    // Aggregate quantities per variantId so duplicate cart lines are validated accurately
    const qtyByVariant = new Map<string, number>();
    for (const item of items) {
      qtyByVariant.set(item.variantId, (qtyByVariant.get(item.variantId) ?? 0) + item.quantity);
    }

    const variantIds = Array.from(qtyByVariant.keys());
    const variants = await prisma.productVariant.findMany({
      where: { id: { in: variantIds } },
      include: { product: true },
    });

    if (variants.length !== variantIds.length) {
      const foundIds = new Set(variants.map(v => v.id));
      const missing = variantIds.filter(id => !foundIds.has(id));
      throw new Error(`Variant(s) not found: ${missing.join(', ')}`);
    }

    const variantMap = new Map(variants.map(v => [v.id, v]));

    for (const [variantId, requestedQty] of qtyByVariant.entries()) {
      const variant = variantMap.get(variantId)!;
      if (variant.stock < requestedQty) {
        throw new Error(
          `Insufficient stock for "${variant.product.name}" (${variant.size}). ` +
          `Requested: ${requestedQty}, Available: ${variant.stock}`
        );
      }
    }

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

    const dbAddress = await prisma.address.create({
      data: {
        customerId: dbCustomer.id,
        address: address.address,
        city: address.city,
        state: address.state,
        pin: address.pin,
      },
    });

    const normalizedItems = Array.from(qtyByVariant.entries()).map(([variantId, quantity]) => ({
      variantId,
      quantity,
      variant: variantMap.get(variantId)!,
    }));

    const totalAmount = normalizedItems.reduce(
      (sum, item) => sum + item.variant.price * item.quantity,
      0
    );

    let orderCode = generateOrderCode();
    for (let attempts = 0; attempts < 5; attempts++) {
      const existing = await prisma.order.findUnique({ where: { orderCode } });
      if (!existing) break;
      orderCode = generateOrderCode();
    }

    return {
      dbCustomer,
      dbAddress,
      normalizedItems,
      totalAmount,
      orderCode,
    };
  }

  static async createOrder(body: CreateOrderRequest) {
    const { paymentMethod, customer, address } = body;
    const { dbCustomer, dbAddress, normalizedItems, totalAmount, orderCode } =
      await this.prepareOrderData(body);

    const order = await prisma.$transaction(async (tx) => {
      for (const item of normalizedItems) {
        const updated = await tx.productVariant.updateMany({
          where: { id: item.variantId, stock: { gte: item.quantity } },
          data: { stock: { decrement: item.quantity } },
        });
        if (updated.count === 0) {
          throw new Error(
            `Insufficient stock for "${item.variant.product.name}" (${item.variant.size}).`
          );
        }
      }

      return tx.order.create({
        data: {
          orderCode,
          customerId: dbCustomer.id,
          addressId: dbAddress.id,
          totalAmount,
          paymentMethod,
          paymentStatus: 'pending',
          orderStatus: 'pending',
          items: {
            create: normalizedItems.map(item => ({
              variantId: item.variantId,
              quantity: item.quantity,
              price: item.variant.price,
            })),
          },
        },
        include: { items: true },
      });
    });

    // Send confirmation email (non-blocking)
    EmailService.sendOrderConfirmation({
      to: customer.email,
      firstName: customer.firstName,
      orderCode: order.orderCode,
      items: normalizedItems.map(item => ({
        name: item.variant.product.name,
        size: item.variant.size,
        color: item.variant.color,
        quantity: item.quantity,
        price: item.variant.price,
      })),
      totalAmount,
      paymentMethod,
      address,
    }).catch(err => {
      console.error('Failed to send order confirmation email:', err);
    });

    return {
      orderId: order.id,
      orderCode: order.orderCode,
      status: order.orderStatus,
      totalAmount: order.totalAmount,
      paymentMethod: order.paymentMethod,
    };
  }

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

    if (!order) throw new Error('Order not found');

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
          image: item.variant.product.images?.[0]?.url ?? '',
        },
      })),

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
      date: i <= currentIndex
        ? i === 0
          ? new Date(createdAt).toLocaleString('en-IN', {
              day: '2-digit', month: 'short',
              hour: '2-digit', minute: '2-digit',
            })
          : 'Completed'
        : 'Pending',
    }));
  }
}
