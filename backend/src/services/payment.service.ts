// src/services/payment.service.ts

import crypto from 'node:crypto';
import Razorpay from 'razorpay';
import { PrismaClient } from '@prisma/client';
import { OrderService } from './order.service.js';
import { EmailService } from './email.service.js';
import type { CreateOrderRequest, VerifyRazorpayPaymentRequest } from '../types/index.js';

const prisma = new PrismaClient();

function getRazorpayCredentials() {
  const keyId = process.env['RAZORPAY_KEY_ID'];
  const keySecret = process.env['RAZORPAY_KEY_SECRET'];

  if (!keyId || !keySecret) {
    throw new Error('Razorpay credentials are not configured on the server');
  }

  return { keyId, keySecret };
}

function getRazorpayClient() {
  const { keyId, keySecret } = getRazorpayCredentials();
  return {
    keyId,
    client: new Razorpay({ key_id: keyId, key_secret: keySecret }),
  };
}

export class PaymentService {
  /**
   * Creates a Razorpay order from DB-authoritative prices and stores a pending Order
   * in PostgreSQL without deducting stock until payment signature verification succeeds.
   */
  static async createRazorpayOrder(body: CreateOrderRequest) {
    const { keyId, client } = getRazorpayClient();
    const { dbCustomer, dbAddress, normalizedItems, totalAmount, orderCode } =
      await OrderService.prepareOrderData(body);

    const rzpOrder = await client.orders.create({
      amount: totalAmount,
      currency: 'INR',
      receipt: orderCode,
      notes: { orderCode },
    });

    const order = await prisma.order.create({
      data: {
        orderCode,
        customerId: dbCustomer.id,
        addressId: dbAddress.id,
        totalAmount,
        paymentMethod: 'razorpay',
        paymentStatus: 'pending',
        orderStatus: 'pending',
        razorpayOrderId: rzpOrder.id,
        items: {
          create: normalizedItems.map(item => ({
            variantId: item.variantId,
            quantity: item.quantity,
            price: item.variant.price,
          })),
        },
      },
    });

    return {
      keyId,
      razorpayOrderId: rzpOrder.id,
      amount: totalAmount,
      currency: rzpOrder.currency,
      orderId: order.id,
      orderCode: order.orderCode,
    };
  }

  /**
   * Verifies Razorpay HMAC-SHA256 payment signature, atomically deducts stock,
   * marks payment as completed (idempotently), and sends the confirmation email.
   */
  static async verifyRazorpayPayment(payload: VerifyRazorpayPaymentRequest) {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = payload;
    const { keySecret } = getRazorpayCredentials();

    const expectedSignature = crypto
      .createHmac('sha256', keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    const expectedBuf = Buffer.from(expectedSignature, 'utf8');
    const providedBuf = Buffer.from(razorpay_signature, 'utf8');

    if (
      expectedBuf.length !== providedBuf.length ||
      !crypto.timingSafeEqual(expectedBuf, providedBuf)
    ) {
      throw new Error('Invalid payment signature');
    }

    const order = await prisma.order.findUnique({
      where: { razorpayOrderId: razorpay_order_id },
      include: {
        customer: true,
        address: true,
        items: {
          include: {
            variant: {
              include: { product: true },
            },
          },
        },
      },
    });

    if (!order) {
      throw new Error('Order not found');
    }

    // Idempotent: repeated verify calls return success without double-deducting stock
    if (order.paymentStatus === 'completed') {
      return {
        orderId: order.id,
        orderCode: order.orderCode,
        status: order.orderStatus,
        paymentStatus: order.paymentStatus,
        totalAmount: order.totalAmount,
        paymentMethod: order.paymentMethod,
      };
    }

    const updatedOrder = await prisma.$transaction(async (tx) => {
      for (const item of order.items) {
        const decremented = await tx.productVariant.updateMany({
          where: { id: item.variantId, stock: { gte: item.quantity } },
          data: { stock: { decrement: item.quantity } },
        });
        if (decremented.count === 0) {
          throw new Error(
            `Insufficient stock for "${item.variant.product.name}" (${item.variant.size}).`
          );
        }
      }

      return tx.order.update({
        where: { id: order.id },
        data: {
          paymentStatus: 'completed',
          razorpayPaymentId: razorpay_payment_id,
        },
      });
    });

    EmailService.sendOrderConfirmation({
      to: order.customer.email,
      firstName: order.customer.firstName,
      orderCode: order.orderCode,
      items: order.items.map(item => ({
        name: item.variant.product.name,
        size: item.variant.size,
        color: item.variant.color,
        quantity: item.quantity,
        price: item.price,
      })),
      totalAmount: order.totalAmount,
      paymentMethod: 'razorpay',
      address: {
        address: order.address.address,
        city: order.address.city,
        state: order.address.state,
        pin: order.address.pin,
      },
    }).catch(err => {
      console.error('Failed to send order confirmation email:', err);
    });

    return {
      orderId: updatedOrder.id,
      orderCode: updatedOrder.orderCode,
      status: updatedOrder.orderStatus,
      paymentStatus: updatedOrder.paymentStatus,
      totalAmount: updatedOrder.totalAmount,
      paymentMethod: updatedOrder.paymentMethod,
    };
  }

  /**
   * Marks an unpaid pending Razorpay order as failed when checkout is dismissed or fails.
   */
  static async markPaymentFailed(razorpayOrderId: string) {
    const order = await prisma.order.findUnique({
      where: { razorpayOrderId },
    });

    if (!order || order.paymentStatus !== 'pending') {
      return;
    }

    await prisma.order.update({
      where: { id: order.id },
      data: {
        paymentStatus: 'failed',
        orderStatus: 'cancelled',
      },
    });
  }
}
