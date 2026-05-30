// src/utils/orderValidation.util.ts

import type { CreateOrderRequest } from '../types/index.js';

/**
 * Validates checkout order payload shared across COD and Razorpay order creation.
 */
export function validateCreateOrderBody(body: CreateOrderRequest): string | null {
  if (!body?.items || body.items.length === 0) {
    return 'Order must have at least one item';
  }

  for (const item of body.items) {
    if (!item.variantId) return 'Each item must have a variantId';
    if (!Number.isInteger(item.quantity) || item.quantity < 1) {
      return 'Each item must have quantity >= 1';
    }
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
