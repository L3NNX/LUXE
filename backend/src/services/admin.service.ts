// src/services/admin.service.ts

import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { generateToken } from '../utils/jwt.util.js';

const prisma = new PrismaClient();

export class AdminService {

  // ── Auth ──────────────────────────────────────────────────────────────────

  static async login(email: string, password: string) {
    const admin = await prisma.admin.findUnique({ where: { email } });

    if (!admin) {
      throw new Error('Invalid credentials');
    }

    const valid = await bcrypt.compare(password, admin.passwordHash);
    if (!valid) {
      throw new Error('Invalid credentials');
    }

    const token = generateToken({ adminId: admin.id, email: admin.email });

    return {
      token,
      expiresIn: process.env.JWT_EXPIRY || '7d',
      admin: { id: admin.id, email: admin.email },
    };
  }

  // ── Dashboard Stats ───────────────────────────────────────────────────────

  static async getDashboardStats() {
    const confirmedOrderFilter = {
      OR: [
        { paymentMethod: 'cod' },
        { paymentMethod: 'razorpay', paymentStatus: 'completed' },
      ],
    };

    const [
      totalOrders,
      totalProducts,
      lowStockVariants,
      revenueResult,
      recentOrders,
    ] = await Promise.all([
      prisma.order.count({ where: confirmedOrderFilter }),
      prisma.product.count(),
      prisma.productVariant.count({ where: { stock: { lte: 2 } } }),
      prisma.order.aggregate({
        _sum: { totalAmount: true },
        where: {
          ...confirmedOrderFilter,
          orderStatus: { not: 'cancelled' },
        },
      }),
      prisma.order.findMany({
        take: 5,
        where: confirmedOrderFilter,
        orderBy: { createdAt: 'desc' },
        include: {
          customer: true,
          items: true,
        },
      }),
    ]);

    return {
      totalOrders,
      totalProducts,
      lowStock: lowStockVariants,
      totalRevenue: revenueResult._sum.totalAmount || 0,
      recentOrders: recentOrders.map(o => ({
        id: o.id,
        orderCode: o.orderCode,
        customer: `${o.customer.firstName} ${o.customer.lastName}`,
        items: o.items.length,
        total: o.totalAmount,
        status: o.orderStatus,
        date: o.createdAt,
      })),
    };
  }

  // ── Orders ────────────────────────────────────────────────────────────────

  static async getAllOrders(status?: string) {
    const where: any = {};
    if (status) where.orderStatus = status;

    const orders = await prisma.order.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        customer: true,
        address: true,
        items: {
          include: {
            variant: {
              include: {
                product: true,
              },
            },
          },
        },
      },
    });

    return orders.map(o => ({
      id: o.id,
      orderCode: o.orderCode,
      customer: `${o.customer.firstName} ${o.customer.lastName}`,
      email: o.customer.email,
      phone: o.customer.phone,
      items: o.items.length,
      total: o.totalAmount,
      paymentMethod: o.paymentMethod,
      paymentStatus: o.paymentStatus,
      orderStatus: o.orderStatus,
      address: `${o.address.city}, ${o.address.state}`,
      date: o.createdAt,
    }));
  }

  static async updateOrderStatus(orderId: string, orderStatus: string) {
    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

    if (!validStatuses.includes(orderStatus)) {
      throw new Error(`Invalid status. Must be one of: ${validStatuses.join(', ')}`);
    }

    const order = await prisma.order.findUnique({ where: { id: orderId } });
    if (!order) throw new Error('Order not found');

    const updated = await prisma.order.update({
      where: { id: orderId },
      data: { orderStatus },
    });

    return {
      id: updated.id,
      orderCode: updated.orderCode,
      orderStatus: updated.orderStatus,
    };
  }

  // ── Products ──────────────────────────────────────────────────────────────

  static async getAllProducts() {
    const products = await prisma.product.findMany({
      include: {
        variants: true,
        images: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    return products.map(p => ({
      id: p.id,
      name: p.name,
      brand: p.brand,
      category: p.category,
      subCategory: p.subCategory,
      description: p.description,
      variants: p.variants.map(v => ({
        id: v.id,
        size: v.size,
        color: v.color,
        price: v.price,
        originalPrice: v.originalPrice,
        stock: v.stock,
        discount: Math.round(((v.originalPrice - v.price) / v.originalPrice) * 100),
      })),
      images: p.images.map(img => ({
        id: img.id,
        url: img.url,
        isPrimary: img.isPrimary,
      })),
      totalStock: p.variants.reduce((sum, v) => sum + v.stock, 0),
    }));
  }

  static async createProduct(data: {
    name: string;
    brand: string;
    category: string;
    subCategory: string;
    description?: string;
    variants: { size: string; color: string; price: number; originalPrice: number; stock: number }[];
    images: { url: string; isPrimary: boolean }[];
  }) {
    const product = await prisma.product.create({
      data: {
        name: data.name,
        brand: data.brand,
        category: data.category,
        subCategory: data.subCategory,
        description: data.description ?? null,
        variants: { create: data.variants },
        images: { create: data.images },
      },
      include: { variants: true, images: true },
    });

    return product;
  }

  static async updateProduct(productId: string, data: {
    name?: string;
    brand?: string;
    category?: string;
    subCategory?: string;
    description?: string;
  }) {
    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) throw new Error('Product not found');

    const updated = await prisma.product.update({
      where: { id: productId },
      data,
      include: { variants: true, images: true },
    });

    return updated;
  }

  static async deleteProduct(productId: string) {
    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) throw new Error('Product not found');

    // Prisma cascade will delete variants + images
    await prisma.product.delete({ where: { id: productId } });

    return { deleted: true };
  }

  // ── Inventory ─────────────────────────────────────────────────────────────

  static async updateVariantStock(variantId: string, stock: number) {
    if (stock < 0) throw new Error('Stock cannot be negative');

    const variant = await prisma.productVariant.findUnique({
      where: { id: variantId },
    });
    if (!variant) throw new Error('Variant not found');

    const updated = await prisma.productVariant.update({
      where: { id: variantId },
      data: { stock },
    });

    return {
      id: updated.id,
      size: updated.size,
      color: updated.color,
      stock: updated.stock,
    };
  }
}
