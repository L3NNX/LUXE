// src/services/api.ts

const API_URL = import.meta.env.VITE_API_URL;

// ============ PRODUCTS ============

export async function fetchProducts(params?: Record<string, string>) {
  const query = params ? new URLSearchParams(params).toString() : '';
  const res = await fetch(`${API_URL}/products${query ? `?${query}` : ''}`);
  if (!res.ok) throw new Error('Failed to fetch products');
  return res.json();
}

export async function fetchProductById(id: string) {
  const res = await fetch(`${API_URL}/products/${id}`);
  if (!res.ok) throw new Error('Failed to fetch product');
  return res.json();
}

export async function searchProducts(query: string) {
  if (query.length < 2) return { data: [] };
  const res = await fetch(`${API_URL}/search?q=${encodeURIComponent(query)}`);
  if (!res.ok) throw new Error('Failed to search products');
  return res.json();
}

// ── Orders ────────────────────────────────────────────────────────────────────
 
export interface CreateOrderPayload {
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
 
export async function createOrder(payload: CreateOrderPayload) {
  const res = await fetch(`${API_URL}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
 
  const data = await res.json();
 
  // Surface backend validation errors to the caller
  if (!res.ok) {
    throw new Error(data.error || 'Failed to create order');
  }
 
  return data; // { success, data: { orderId, orderCode, status, totalAmount } }
}
 
export async function fetchOrderByCode(orderCode: string) {
  const res = await fetch(`${API_URL}/orders/${orderCode}`);
  const data = await res.json();
 
  if (!res.ok) {
    throw new Error(data.error || 'Order not found');
  }
 
  return data; // { success, data: { orderCode, orderStatus, items, timeline, ... } }
}
