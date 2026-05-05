// src/pages/admin/CreateProductPage.tsx

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Plus, Trash2, ArrowLeft } from 'lucide-react';
import { ArrowRight } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL;

const categories = ['uppers', 'lowers'];

const subCategories: Record<string, string[]> = {
  uppers: ['shirts', 'polo', 'roundneck', 'fitness', 'oversized', 'socks'],
  lowers: ['jeans', 'chinos', 'trackpants'],
};

const sizeOptions: Record<string, string[]> = {
  uppers: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL', 'One Size'],
  lowers: ['28', '30', '32', '34', '36', '38', '40'],
};

interface Variant {
  size: string;
  color: string;
  price: string;       // string for input, convert to Int (paise) on submit
  originalPrice: string;
  stock: string;
}

interface ImageEntry {
  url: string;
  isPrimary: boolean;
}

function authHeaders() {
  const token = localStorage.getItem('LUXE-admin-token') || '';
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

export default function CreateProductPage() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // ── Product Fields ──────────────────────────────────────────────────────────
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState('uppers');
  const [subCategory, setSubCategory] = useState('shirts');
  const [description, setDescription] = useState('');

  // ── Variants ────────────────────────────────────────────────────────────────
  const [variants, setVariants] = useState<Variant[]>([
    { size: 'M', color: '', price: '', originalPrice: '', stock: '' },
  ]);

  // ── Images ──────────────────────────────────────────────────────────────────
  const [images, setImages] = useState<ImageEntry[]>([
    { url: '', isPrimary: true },
  ]);

  // ── Variant helpers ─────────────────────────────────────────────────────────

  const addVariant = () => {
    setVariants(prev => [
      ...prev,
      { size: 'M', color: '', price: '', originalPrice: '', stock: '' },
    ]);
  };

  const removeVariant = (i: number) => {
    setVariants(prev => prev.filter((_, idx) => idx !== i));
  };

  const updateVariant = (i: number, field: keyof Variant, value: string) => {
    setVariants(prev =>
      prev.map((v, idx) => idx === i ? { ...v, [field]: value } : v)
    );
  };

  // ── Image helpers ───────────────────────────────────────────────────────────

  const addImage = () => {
    setImages(prev => [...prev, { url: '', isPrimary: false }]);
  };

  const removeImage = (i: number) => {
    setImages(prev => {
      const next = prev.filter((_, idx) => idx !== i);
      // Ensure first remaining image is primary
      if (next.length > 0 && !next.some(img => img.isPrimary)) {
        next[0].isPrimary = true;
      }
      return next;
    });
  };

  const updateImageUrl = (i: number, url: string) => {
    setImages(prev => prev.map((img, idx) => idx === i ? { ...img, url } : img));
  };

  const setPrimaryImage = (i: number) => {
    setImages(prev =>
      prev.map((img, idx) => ({ ...img, isPrimary: idx === i }))
    );
  };

  // ── Category change resets subCategory + size defaults ──────────────────────

  const handleCategoryChange = (cat: string) => {
    setCategory(cat);
    setSubCategory(subCategories[cat][0]);
    setVariants(prev =>
      prev.map(v => ({ ...v, size: sizeOptions[cat][0] }))
    );
  };

  // ── Submit ──────────────────────────────────────────────────────────────────

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Client-side validation
    if (!name.trim()) return setError('Product name is required');
    if (!brand.trim()) return setError('Brand is required');
    if (variants.some(v => !v.color.trim())) return setError('All variants need a color');
    if (variants.some(v => !v.price || isNaN(Number(v.price)))) return setError('All variants need a valid price (₹)');
    if (variants.some(v => !v.originalPrice || isNaN(Number(v.originalPrice)))) return setError('All variants need a valid original price (₹)');
    if (variants.some(v => Number(v.originalPrice) <= Number(v.price))) return setError('Original price must be higher than selling price');
    if (variants.some(v => !v.stock || isNaN(Number(v.stock)))) return setError('All variants need a valid stock number');
    if (images.some(img => !img.url.trim())) return setError('All image URLs must be filled');
    if (!images.some(img => img.isPrimary)) return setError('One image must be set as primary');

    setLoading(true);

    try {
      const payload = {
        name: name.trim(),
        brand: brand.trim(),
        category,
        subCategory,
        description: description.trim() || undefined,
        variants: variants.map(v => ({
          size: v.size,
          color: v.color.trim(),
          price: Math.round(Number(v.price) * 100),           // ₹ → paise
          originalPrice: Math.round(Number(v.originalPrice) * 100), // ₹ → paise
          stock: parseInt(v.stock),
        })),
        images: images.map(img => ({
          url: img.url.trim(),
          isPrimary: img.isPrimary,
        })),
      };

      const res = await fetch(`${API_URL}/admin/products`, {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to create product');

      setSuccess(true);
      setTimeout(() => navigate('/admin/dashboard'), 1500);

    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  // ── Render ──────────────────────────────────────────────────────────────────

  if (success) {
    return (
      <div className="min-h-screen bg-[#dfdede] flex items-center justify-center">
        <div className="bg-white p-8 text-center">
          <p className="text-2xl mb-2">✅</p>
          <p className="font-bold text-lg">Product Created!</p>
          <p className="text-sm text-[#737373] mt-1">Redirecting to dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#dfdede]">

      {/* Top bar */}
      <div className="bg-black text-white px-6 py-4 flex items-center gap-4">
        <Link
          to="/admin/dashboard"
          className="flex items-center gap-2 text-white/70 hover:text-white text-sm"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </Link>
        <span className="text-white/30">|</span>
        <span className="text-sm font-medium">Create Product</span>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-8">
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* ── Product Details ── */}
          <div className="bg-white border border-[#d4d4d4] p-6">
            <h2 className="text-sm font-bold uppercase tracking-wide mb-4">Product Details</h2>

            <div className="space-y-4">
              <div>
                <label className="text-xs text-[#737373] block mb-1">Product Name *</label>
                <input
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="e.g. Lacoste | Polo | Navy | L"
                  required
                  className="w-full border border-[#d4d4d4] px-3 py-2 text-sm outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="text-xs text-[#737373] block mb-1">Brand *</label>
                <input
                  value={brand}
                  onChange={e => setBrand(e.target.value)}
                  placeholder="e.g. Lacoste"
                  required
                  className="w-full border border-[#d4d4d4] px-3 py-2 text-sm outline-none focus:border-black"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-[#737373] block mb-1">Category *</label>
                  <select
                    value={category}
                    onChange={e => handleCategoryChange(e.target.value)}
                    className="w-full border border-[#d4d4d4] px-3 py-2 text-sm outline-none focus:border-black bg-white"
                  >
                    {categories.map(c => (
                      <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs text-[#737373] block mb-1">Sub-category *</label>
                  <select
                    value={subCategory}
                    onChange={e => setSubCategory(e.target.value)}
                    className="w-full border border-[#d4d4d4] px-3 py-2 text-sm outline-none focus:border-black bg-white"
                  >
                    {subCategories[category].map(s => (
                      <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs text-[#737373] block mb-1">Description</label>
                <textarea
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Optional product description..."
                  rows={3}
                  className="w-full border border-[#d4d4d4] px-3 py-2 text-sm outline-none focus:border-black resize-none"
                />
              </div>
            </div>
          </div>

          {/* ── Variants ── */}
          <div className="bg-white border border-[#d4d4d4] p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold uppercase tracking-wide">Variants *</h2>
              <button
                type="button"
                onClick={addVariant}
                className="flex items-center gap-1.5 text-xs border border-[#d4d4d4] px-3 py-1.5 hover:border-black transition-colors"
              >
                <Plus size={12} />
                Add Variant
              </button>
            </div>

            <div className="space-y-4">
              {variants.map((v, i) => (
                <div key={i} className="border border-[#dfdede] p-4 relative">

                  {/* Remove button */}
                  {variants.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeVariant(i)}
                      className="absolute top-3 right-3 text-[#737373] hover:text-[#ef4444]"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}

                  <p className="text-xs text-[#737373] font-medium mb-3">
                    Variant {i + 1}
                  </p>

                  <div className="grid grid-cols-2 gap-3">
                    {/* Size */}
                    <div>
                      <label className="text-xs text-[#737373] block mb-1">Size *</label>
                      <select
                        value={v.size}
                        onChange={e => updateVariant(i, 'size', e.target.value)}
                        className="w-full border border-[#d4d4d4] px-3 py-2 text-sm outline-none focus:border-black bg-white"
                      >
                        {sizeOptions[category].map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>

                    {/* Color */}
                    <div>
                      <label className="text-xs text-[#737373] block mb-1">Color *</label>
                      <input
                        value={v.color}
                        onChange={e => updateVariant(i, 'color', e.target.value)}
                        placeholder="e.g. Navy"
                        className="w-full border border-[#d4d4d4] px-3 py-2 text-sm outline-none focus:border-black"
                      />
                    </div>

                    {/* Selling Price */}
                    <div>
                      <label className="text-xs text-[#737373] block mb-1">Selling Price (₹) *</label>
                      <input
                        type="number"
                        min="1"
                        value={v.price}
                        onChange={e => updateVariant(i, 'price', e.target.value)}
                        placeholder="e.g. 2499"
                        className="w-full border border-[#d4d4d4] px-3 py-2 text-sm outline-none focus:border-black"
                      />
                    </div>

                    {/* Original Price */}
                    <div>
                      <label className="text-xs text-[#737373] block mb-1">Original Price (₹) *</label>
                      <input
                        type="number"
                        min="1"
                        value={v.originalPrice}
                        onChange={e => updateVariant(i, 'originalPrice', e.target.value)}
                        placeholder="e.g. 12500"
                        className="w-full border border-[#d4d4d4] px-3 py-2 text-sm outline-none focus:border-black"
                      />
                    </div>

                    {/* Stock */}
                    <div>
                      <label className="text-xs text-[#737373] block mb-1">Stock *</label>
                      <input
                        type="number"
                        min="0"
                        value={v.stock}
                        onChange={e => updateVariant(i, 'stock', e.target.value)}
                        placeholder="e.g. 5"
                        className="w-full border border-[#d4d4d4] px-3 py-2 text-sm outline-none focus:border-black"
                      />
                    </div>

                    {/* Discount Preview */}
                    <div className="flex items-end pb-2">
                      {v.price && v.originalPrice && Number(v.originalPrice) > Number(v.price) ? (
                        <p className="text-sm font-medium text-[#ef4444]">
                          {Math.round(((Number(v.originalPrice) - Number(v.price)) / Number(v.originalPrice)) * 100)}% OFF
                        </p>
                      ) : (
                        <p className="text-xs text-[#737373]">Discount preview</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Images ── */}
          <div className="bg-white border border-[#d4d4d4] p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold uppercase tracking-wide">Images *</h2>
              <button
                type="button"
                onClick={addImage}
                className="flex items-center gap-1.5 text-xs border border-[#d4d4d4] px-3 py-1.5 hover:border-black transition-colors"
              >
                <Plus size={12} />
                Add Image
              </button>
            </div>

            <p className="text-xs text-[#737373] mb-4">
              Enter image URLs. Click "Set Primary" to choose the main image shown on product cards.
            </p>

            <div className="space-y-3">
              {images.map((img, i) => (
                <div key={i} className="flex items-center gap-3">

                  {/* Preview thumbnail */}
                  <div className="w-12 h-12 bg-[#dfdede] border border-[#d4d4d4] flex-shrink-0 overflow-hidden">
                    {img.url && (
                      <img
                        src={img.url}
                        alt=""
                        className="w-full h-full object-cover"
                        onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
                      />
                    )}
                  </div>

                  {/* URL Input */}
                  <input
                    value={img.url}
                    onChange={e => updateImageUrl(i, e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="flex-1 border border-[#d4d4d4] px-3 py-2 text-sm outline-none focus:border-black"
                  />

                  {/* Primary toggle */}
                  <button
                    type="button"
                    onClick={() => setPrimaryImage(i)}
                    className={`text-xs px-2.5 py-1.5 border flex-shrink-0 transition-colors ${
                      img.isPrimary
                        ? 'bg-black text-white border-black'
                        : 'border-[#d4d4d4] hover:border-black'
                    }`}
                  >
                    {img.isPrimary ? '★ Primary' : 'Set Primary'}
                  </button>

                  {/* Remove */}
                  {images.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeImage(i)}
                      className="text-[#737373] hover:text-[#ef4444] flex-shrink-0"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* ── Error ── */}
          {error && (
            <div className="bg-red-50 border border-[#ef4444] px-4 py-3 text-sm text-[#ef4444]">
              {error}
            </div>
          )}

          {/* ── Actions ── */}
          <div className="flex items-center gap-3">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-black text-white py-3 text-sm font-medium hover:bg-[#737373] transition-colors disabled:opacity-60"
            >
              {loading ? 'Creating...' : 'Create Product'}
            </button>
            <Link
              to="/admin/dashboard"
              className="px-6 py-3 text-sm border border-[#d4d4d4] hover:border-black transition-colors"
            >
              Cancel
            </Link>
          </div>

        </form>
      </div>
    </div>
  );
}