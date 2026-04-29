// src/services/product.service.ts

import { PrismaClient } from '@prisma/client';
import type { ProductResponse, ProductVariantResponse, GetProductsQuery } from '../types/index.js';
import prisma from '../config/prisma.js';

export class ProductService {
  /**
   * Get all products with filtering, sorting, and pagination
   */
  static async getProducts(query: GetProductsQuery) {
    const {
      category,
      subCategory,
      size,
      color,
      sort = 'featured',
      limit = 10,
      offset = 0,
    } = query;

    // Build where clause
    const where: any = {};
    if (category) where.category = category;
    if (subCategory) where.subCategory = subCategory;

    // Fetch products with variants and images
    let products = await prisma.product.findMany({
      where,
      include: {
        variants: true,
        images: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    // Filter by variant properties (size, color)
    if (size || color) {
      products = products.filter((p) => {
        return p.variants.some((v) => {
          if (size && v.size !== size) return false;
          if (color && v.color !== color) return false;
          return true;
        });
      });
    }

    // Apply sorting
    products = this.sortProducts(products, sort);

    // Get total count for pagination
    const total = products.length;

    // Apply pagination
    const paginatedProducts = products.slice(offset, offset + limit);

    // Transform to response format
    const formatted = paginatedProducts.map((p) => this.formatProductResponse(p));

    return {
      data: formatted,
      total,
      limit,
      offset,
    };
  }

  /**
   * Get single product by ID with all variants and images
   */
  static async getProductById(productId: string) {
    const product = await prisma.product.findUnique({
      where: { id: productId },
      include: {
        variants: true,
        images: true,
      },
    });

    if (!product) {
      throw new Error('Product not found');
    }

    return this.formatProductResponse(product);
  }

  /**
   * Get all variants for a product
   */
  static async getProductVariants(productId: string) {
    const variants = await prisma.productVariant.findMany({
      where: { productId },
    });

    if (variants.length === 0) {
      // Check if product exists
      const product = await prisma.product.findUnique({
        where: { id: productId },
      });
      if (!product) {
        throw new Error('Product not found');
      }
    }

    return variants.map((v) => this.formatVariantResponse(v));
  }

  /**
   * Search products by name or brand
   */
  static async searchProducts(query: string, limit = 6) {
    const products = await prisma.product.findMany({
      where: {
        OR: [
          { name: { contains: query, mode: 'insensitive' } },
          { brand: { contains: query, mode: 'insensitive' } },
        ],
      },
      include: {
        variants: true,
        images: true,
      },
      take: limit,
    });

    return products.map((p) => this.formatProductResponse(p));
  }

  /**
   * Get product variants with stock check
   * Used during order creation
   */
  static async getVariantWithStock(variantId: string) {
    const variant = await prisma.productVariant.findUnique({
      where: { id: variantId },
      include: {
        product: true,
      },
    });

    if (!variant) {
      throw new Error('Variant not found');
    }

    return variant;
  }

  // ============ PRIVATE HELPERS ============

  private static formatProductResponse(product: any): ProductResponse {
    return {
      id: product.id,
      name: product.name,
      brand: product.brand,
      category: product.category,
      subCategory: product.subCategory,
      description: product.description,
      variants: product.variants.map((v: any) => this.formatVariantResponse(v)),
      images: product.images.map((img: any) => ({
        id: img.id,
        url: img.url,
        isPrimary: img.isPrimary,
      })),
    };
  }

  private static formatVariantResponse(variant: any): ProductVariantResponse {
    const discount = this.calculateDiscount(variant.price, variant.originalPrice);
    return {
      id: variant.id,
      size: variant.size,
      color: variant.color,
      price: variant.price,
      originalPrice: variant.originalPrice,
      discount,
      stock: variant.stock,
    };
  }

  private static calculateDiscount(price: number, originalPrice: number): number {
    if (originalPrice === 0) return 0;
    return Math.round(((originalPrice - price) / originalPrice) * 100);
  }

  private static sortProducts(products: any[], sort: string) {
    const copy = [...products];

    switch (sort) {
      case 'price-asc':
        return copy.sort((a, b) => {
          const aPrice = Math.min(...a.variants.map((v: any) => v.price));
          const bPrice = Math.min(...b.variants.map((v: any) => v.price));
          return aPrice - bPrice;
        });

      case 'price-desc':
        return copy.sort((a, b) => {
          const aPrice = Math.max(...a.variants.map((v: any) => v.price));
          const bPrice = Math.max(...b.variants.map((v: any) => v.price));
          return bPrice - aPrice;
        });

      case 'discount':
        return copy.sort((a, b) => {
          const aDiscount = Math.max(
            ...a.variants.map((v: any) =>
              this.calculateDiscount(v.price, v.originalPrice)
            )
          );
          const bDiscount = Math.max(
            ...b.variants.map((v: any) =>
              this.calculateDiscount(v.price, v.originalPrice)
            )
          );
          return bDiscount - aDiscount;
        });

      case 'featured':
      default:
        return copy; // Default order (by creation date, handled in query)
    }
  }
}