// src/controllers/payments.controller.ts

import type { Request, Response } from 'express';
import { PaymentService } from '../services/payment.service.js';
import { ApiResponse } from '../utils/response.util.js';
import { validateCreateOrderBody } from '../utils/orderValidation.util.js';
import type {
  CreateOrderRequest,
  FailRazorpayPaymentRequest,
  VerifyRazorpayPaymentRequest,
} from '../types/index.js';

export class PaymentsController {
  /**
   * POST /api/payments/create-order
   * Validates cart/stock, creates a Razorpay order, and saves a pending DB order.
   */
  static async createOrder(req: Request, res: Response) {
    try {
      const body = req.body as CreateOrderRequest;

      const validationError = validateCreateOrderBody(body);
      if (validationError) {
        return ApiResponse.badRequest(res, validationError);
      }

      const result = await PaymentService.createRazorpayOrder(body);
      return ApiResponse.success(res, result, 'Razorpay order created', 201);
    } catch (error: any) {
      const message = error?.message || error?.error?.description || 'Failed to create payment order';
      if (message.includes('Insufficient stock') || message.includes('not found')) {
        return ApiResponse.badRequest(res, message);
      }
      console.error('Error creating Razorpay order:', error);
      return ApiResponse.serverError(res, message);
    }
  }

  /**
   * POST /api/payments/verify
   * Verifies Razorpay signature, completes payment, deducts stock, and triggers email.
   */
  static async verifyPayment(req: Request, res: Response) {
    try {
      const body = req.body as VerifyRazorpayPaymentRequest;

      if (
        !body?.razorpay_order_id ||
        !body?.razorpay_payment_id ||
        !body?.razorpay_signature
      ) {
        return ApiResponse.badRequest(
          res,
          'razorpay_order_id, razorpay_payment_id, and razorpay_signature are required'
        );
      }

      const result = await PaymentService.verifyRazorpayPayment(body);
      return ApiResponse.success(res, result, 'Payment verified successfully');
    } catch (error: any) {
      const message = error?.message || 'Payment verification failed';
      if (
        message === 'Invalid payment signature' ||
        message.includes('Insufficient stock')
      ) {
        return ApiResponse.badRequest(res, message);
      }
      if (message === 'Order not found') {
        return ApiResponse.notFound(res, 'Order');
      }
      console.error('Error verifying Razorpay payment:', error);
      return ApiResponse.serverError(res, message);
    }
  }

  /**
   * POST /api/payments/fail
   * Marks an unpaid pending Razorpay order as failed/cancelled.
   */
  static async failPayment(req: Request, res: Response) {
    try {
      const body = req.body as FailRazorpayPaymentRequest;
      if (!body?.razorpay_order_id) {
        return ApiResponse.badRequest(res, 'razorpay_order_id is required');
      }

      await PaymentService.markPaymentFailed(body.razorpay_order_id);
      return ApiResponse.success(res, null, 'Payment failure recorded');
    } catch (error: any) {
      console.error('Error recording failed payment:', error);
      return ApiResponse.serverError(res, error.message);
    }
  }
}
