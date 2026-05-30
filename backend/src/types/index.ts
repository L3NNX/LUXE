// src/types/index.ts

import type { Request, Response } from 'express';

// ============ PRODUCTS ============

export interface GetProductsQuery {
  category?: string;
  subCategory?: string;
  size?: string;
  color?: string;
  sort?: 'featured' | 'price-asc' | 'price-desc' | 'discount';
  limit?: number;
  offset?: number;
}

export interface ProductResponse {
  id: string;
  name: string;
  brand: string;
  category: string;
  subCategory: string;
  description?: string;
  variants: ProductVariantResponse[];
  images: ProductImageResponse[];
}

export interface ProductVariantResponse {
  id: string;
  size: string;
  color: string;
  price: number;
  originalPrice: number;
  discount: number; // percentage
  stock: number;
}

export interface ProductImageResponse {
  id: string;
  url: string;
  isPrimary: boolean;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    total: number;
    limit: number;
    offset: number;
    pages: number;
  };
}

export interface SingleItemResponse<T> {
  success: boolean;
  data: T;
}

export interface ErrorResponse {
  success: false;
  error: string;
  code: string;
}

// ============ CUSTOMERS & ORDERS (for later) ============

export interface CreateOrderRequest {
  items: {
    variantId: string;
    quantity: number;
  }[];
  customer: {
    email: string;
    firstName: string;
    lastName: string;
    phone: string;
  };
  address: {
    address: string;
    city: string;
    state: string;
    pin: string;
  };
  paymentMethod: 'cod' | 'razorpay';
}

export interface OrderResponse {
  orderId: string;
  orderCode: string;
  status: string;
  totalAmount: number;
}

export interface VerifyRazorpayPaymentRequest {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

export interface FailRazorpayPaymentRequest {
  razorpay_order_id: string;
}

// ============ ADMIN ============

export interface AdminLoginRequest {
  email: string;
  password: string;
}

export interface AdminLoginResponse {
  token: string;
  expiresIn: string;
}

// Re-export Express types for convenience
export type { Request, Response };

export interface AuthenticatedRequest extends Request {
  adminId?: string;
  email?: string;
}