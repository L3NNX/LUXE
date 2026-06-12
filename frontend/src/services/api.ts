// src/services/api.ts

const API_URL = import.meta.env.VITE_API_URL;

// ── Auth token helper ─────────────────────────────────────────────────────────

function getToken(): string {
  return localStorage.getItem('LUXE-admin-token') || '';
}

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${getToken()}`,
  };
}

// ── Products (public) ─────────────────────────────────────────────────────────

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

// ── Orders (public) ───────────────────────────────────────────────────────────

export interface CreateOrderPayload {
  items: { variantId: string; quantity: number }[];
  customer: { email: string; firstName: string; lastName: string; phone: string };
  address: { address: string; city: string; state: string; pin: string };
  paymentMethod: 'cod' | 'razorpay';
}

export async function createOrder(payload: CreateOrderPayload) {
  const res = await fetch(`${API_URL}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to create order');
  return data;
}

export async function fetchOrderByCode(orderCode: string) {
  const res = await fetch(`${API_URL}/orders/${orderCode}`);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Order not found');
  return data;
}

// ── Payments (Razorpay) ───────────────────────────────────────────────────────

export async function createRazorpayOrder(payload: CreateOrderPayload) {
  const res = await fetch(`${API_URL}/payments/create-order`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to initiate payment');
  return data;
}

export interface VerifyRazorpayPayload {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

export async function verifyRazorpayPayment(payload: VerifyRazorpayPayload) {
  const res = await fetch(`${API_URL}/payments/verify`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Payment verification failed');
  return data;
}

export async function failRazorpayPayment(razorpay_order_id: string) {
  await fetch(`${API_URL}/payments/fail`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ razorpay_order_id }),
  });
}

// ── Admin Auth ────────────────────────────────────────────────────────────────

export async function adminLogin(email: string, password: string) {
  const res = await fetch(`${API_URL}/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Login failed');
  // Store token
  localStorage.setItem('LUXE-admin-token', data.data.token);
  return data;
}

export function adminLogout() {
  localStorage.removeItem('LUXE-admin-token');
}

export function isAdminLoggedIn(): boolean {
  return !!localStorage.getItem('LUXE-admin-token');
}

// ── Admin Dashboard ───────────────────────────────────────────────────────────

export async function fetchDashboardStats() {
  const res = await fetch(`${API_URL}/admin/dashboard`, { headers: authHeaders() });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to fetch stats');
  return data;
}

// ── Admin Orders ──────────────────────────────────────────────────────────────

export async function fetchAdminOrders(status?: string) {
  const query = status ? `?status=${status}` : '';
  const res = await fetch(`${API_URL}/admin/orders${query}`, { headers: authHeaders() });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to fetch orders');
  return data;
}

export async function updateOrderStatus(orderId: string, orderStatus: string) {
  const res = await fetch(`${API_URL}/admin/orders/${orderId}`, {
    method: 'PATCH',
    headers: authHeaders(),
    body: JSON.stringify({ orderStatus }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to update order');
  return data;
}

// ── Admin Products ────────────────────────────────────────────────────────────

export async function fetchAdminProducts() {
  const res = await fetch(`${API_URL}/admin/products`, { headers: authHeaders() });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to fetch products');
  return data;
}

export async function deleteAdminProduct(productId: string) {
  const res = await fetch(`${API_URL}/admin/products/${productId}`, {
    method: 'DELETE',
    headers: authHeaders(),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to delete product');
  return data;
}

// ── Admin Inventory ───────────────────────────────────────────────────────────

export async function updateVariantStock(variantId: string, stock: number) {
  const res = await fetch(`${API_URL}/admin/variants/${variantId}`, {
    method: 'PATCH',
    headers: authHeaders(),
    body: JSON.stringify({ stock }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to update stock');
  return data;
}