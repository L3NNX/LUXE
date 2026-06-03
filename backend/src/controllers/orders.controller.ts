// src/controllers/orders.controller.ts

import type { Request, Response } from 'express';
import { OrderService } from '../services/order.service.js';
import { ApiResponse } from '../utils/response.util.js';
import { validateCreateOrderBody } from '../utils/orderValidation.util.js';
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

      const validationError = validateCreateOrderBody(body);
      if (validationError) {
        return ApiResponse.badRequest(res, validationError);
      }

      if (body.paymentMethod === 'razorpay') {
        return ApiResponse.badRequest(res, 'Use /api/payments/create-order for Razorpay payments');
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
}
