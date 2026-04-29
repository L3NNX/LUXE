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