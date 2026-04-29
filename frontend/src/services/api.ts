const API_URL = import.meta.env.VITE_API_URL;

export async function fetchProducts(params?: string) {
  const res = await fetch(`${API_URL}/products${params ? `?${params}` : ''}`);
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export async function fetchProductById(id: string) {
  const res = await fetch(`${API_URL}/products/${id}`);
  if (!res.ok) throw new Error("Failed to fetch product");
  return res.json();
}