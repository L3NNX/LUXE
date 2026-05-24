// src/controllers/orders.controller.ts

import type { Request, Response } from 'express';
import { OrderService } from '../services/order.service.js';
import { ApiResponse } from '../utils/response.util.js';
import type { CreateOrderRequest } from '../types/index.js';

// ✅ Safe param extractor
const param = (value: string | string[] | undefined): string => {
  if (Array.isArray(value)) return value[0] ?? '';
  return value ?? '';
};

export class OrdersController {

  /**
   * POST /api/orders
   * Create a new order from checkout form
   */
  static async createOrder(req: Request, res: Response) {
    try {
      const body = req.body as CreateOrderRequest;

      // Basic field validation
      const validationError = OrdersController.validateCreateOrder(body);
      if (validationError) {
        return ApiResponse.badRequest(res, validationError);
      }

      const result = await OrderService.createOrder(body);

      return ApiResponse.success(res, result, 'Order created successfully', 201);

    } catch (error: any) {
      // Stock or variant errors → 400
      if (
        error.message.includes('Insufficient stock') ||
        error.message.includes('not found')
      ) {
        return ApiResponse.badRequest(res, error.message);
      }
      console.error('Error creating order:', error);
      return ApiResponse.serverError(res, error.message);
    }
  }

  /**
   * GET /api/orders/:orderCode
   * Fetch order details for tracking page
   */
  static async getOrderByCode(req: Request, res: Response) {
  try {
    const orderCode = param(req.params['orderCode']);

    if (!orderCode) {
      return ApiResponse.badRequest(res, 'Order code is required');
    }

    const order = await OrderService.getOrderByCode(orderCode.toUpperCase());
    return ApiResponse.success(res, order);

  } catch (error: any) {
    if (error.message === 'Order not found') {
      return ApiResponse.notFound(res, 'Order');
    }
    console.error('Error fetching order:', error);
    return ApiResponse.serverError(res, error.message);
  }
}
  


  // ── Private: Request Validation ───────────────────────────────────────────

  private static validateCreateOrder(body: CreateOrderRequest): string | null {
    if (!body.items || body.items.length === 0) {
      return 'Order must have at least one item';
    }

    for (const item of body.items) {
      if (!item.variantId) return 'Each item must have a variantId';
      if (!item.quantity || item.quantity < 1) return 'Each item must have quantity >= 1';
    }

    if (!body.customer?.email) return 'Customer email is required';
    if (!body.customer?.firstName) return 'Customer first name is required';
    if (!body.customer?.lastName) return 'Customer last name is required';
    if (!body.customer?.phone) return 'Customer phone is required';

    if (!body.address?.address) return 'Delivery address is required';
    if (!body.address?.city) return 'City is required';
    if (!body.address?.state) return 'State is required';
    if (!body.address?.pin) return 'PIN code is required';
    if (!/^\d{6}$/.test(body.address.pin)) return 'PIN code must be 6 digits';

    if (!['cod', 'razorpay'].includes(body.paymentMethod)) {
      return 'Payment method must be cod or razorpay';
    }

    return null;
  }
}
