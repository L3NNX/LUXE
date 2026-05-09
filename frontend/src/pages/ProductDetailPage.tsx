// src/pages/ProductDetailPage.tsx

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Share2, ChevronLeft, ChevronRight, RefreshCw, Truck, IndianRupee } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import ProductCard from '../components/ProductCard';
import { fetchProductById, fetchProducts } from '../services/api';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { addItem } = useCartStore();

  const [product, setProduct] = useState<any>(null);
  const [related, setRelated] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<any>(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);

        const data = await fetchProductById(id!);
        const p = data.data;
        setProduct(p);

        const defaultVariant =
          p.variants.find((v: any) => v.stock > 0) || p.variants[0];
        setSelectedVariant(defaultVariant);
        setActiveImg(0);
        setQty(1);
        setAdded(false);

        const relatedData = await fetchProducts({ sub: p.subCategory, limit: '5' });
        const filtered = (relatedData.data || [])
          .filter((r: any) => r.id !== p.id)
          .slice(0, 4);
        setRelated(filtered);
      } catch (err) {
        console.error('Failed to load product:', err);
      } finally {
        setLoading(false);
      }
    };

    load();
    window.scrollTo({ top: 0 });
  }, [id]);

  if (loading || !product || !selectedVariant) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-[#737373]">Loading...</p>
      </div>
    );
  }

  const images = product.images.map((img: any) => img.url);
  const price = selectedVariant.price;
  const originalPrice = selectedVariant.originalPrice;
  const discountPct = selectedVariant.discount;
  const stock = selectedVariant.stock;

  const handleAddToCart = () => {
    addItem({
      id: `${product.id}-${selectedVariant.size}-${selectedVariant.color}`,
      productId: product.id,
      variantId: selectedVariant.id,
      name: product.name,
      brand: product.brand,
      size: selectedVariant.size,
      color: selectedVariant.color,
      price: selectedVariant.price,
      originalPrice: selectedVariant.originalPrice,
      image: images[0],
      stock: selectedVariant.stock,
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const prevImg = () =>
    setActiveImg(i => (i === 0 ? images.length - 1 : i - 1));
  const nextImg = () =>
    setActiveImg(i => (i === images.length - 1 ? 0 : i + 1));

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">

      {/* Breadcrumb */}
      <nav className="text-xs text-[#737373] mb-6 flex items-center gap-1">
        <Link to="/" className="hover:text-black">Home</Link>
        <span>·</span>
        <Link to="/products" className="hover:text-black">Products</Link>
        <span>·</span>
        <span className="text-black truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">

        {/* ── LEFT: Images ── */}
        <div>
          <div className="relative bg-[#dfdede] aspect-square overflow-hidden mb-3">
            <img
              src={images[activeImg]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {images.length > 1 && (
              <>
                <button
                  onClick={prevImg}
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 flex items-center justify-center hover:bg-white transition-colors"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={nextImg}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/80 flex items-center justify-center hover:bg-white transition-colors"
                >
                  <ChevronRight size={16} />
                </button>
              </>
            )}
          </div>

          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto no-scrollbar">
              {images.map((img: string, i: number) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`flex-shrink-0 w-16 h-16 md:w-20 md:h-20 overflow-hidden border-2 transition-colors ${
                    activeImg === i ? 'border-black' : 'border-transparent'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ── RIGHT: Info ── */}
        <div>

          {/* Name */}
          <h1 className="text-xl md:text-2xl font-medium leading-snug tracking-[0.02em] mb-4">
            {product.name}
          </h1>

          {/* Pricing */}
          <div className="flex items-baseline gap-3 mb-1">
            <span className="text-[#737373] line-through text-sm">
              ₹{(originalPrice / 100).toLocaleString()}.00
            </span>
            <span className="text-[22px] font-medium tracking-[0.02em]">
              ₹{(price / 100).toLocaleString()}.00
            </span>
            <span className="text-[11px] font-medium bg-black text-white px-2 py-0.5 tracking-[0.06em]">
              {discountPct}% OFF
            </span>
          </div>
          <p className="text-xs text-[#737373] tracking-[0.03em] mb-5">
            GST and Shipping included
          </p>

          <div className="h-px bg-[#d4d4d4] mb-5" />

          {/* Size Selector */}
          <div className="mb-5">
            <p className="text-[11px] text-[#737373] tracking-[0.08em] uppercase mb-2">
              Select Size
            </p>
            <div className="flex gap-2 flex-wrap">
              {product.variants.map((v: any) => (
                <button
                  key={v.id}
                  onClick={() => { setSelectedVariant(v); setQty(1); }}
                  disabled={v.stock === 0}
                  className={`px-4 py-1.5 text-[13px] tracking-[0.04em] border transition-colors ${
                    selectedVariant.id === v.id
                      ? 'bg-black text-white border-black'
                      : 'border-[#d4d4d4] hover:border-black text-black'
                  } ${v.stock === 0 ? 'opacity-40 cursor-not-allowed line-through' : ''}`}
                >
                  {v.size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity + Add to Cart */}
          {stock > 0 ? (
            <>
              <div className="mb-5">
                <p className="text-[11px] text-[#737373] tracking-[0.08em] uppercase mb-2">
                  Quantity
                </p>
                <div className="inline-flex border border-[#d4d4d4]">
                  <button
                    onClick={() => setQty(q => Math.max(1, q - 1))}
                    className="w-10 h-10 flex items-center justify-center text-[#737373] hover:text-black text-lg"
                  >
                    −
                  </button>
                  <span className="w-10 h-10 flex items-center justify-center text-sm font-medium border-x border-[#d4d4d4]">
                    {qty}
                  </span>
                  <button
                    onClick={() => setQty(q => Math.min(stock, q + 1))}
                    className="w-10 h-10 flex items-center justify-center text-[#737373] hover:text-black text-lg"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                className={`w-full py-3.5 text-[13px] tracking-[0.1em] uppercase border transition-colors mb-3 ${
                  added
                    ? 'bg-[#dfdede] text-[#737373] border-[#d4d4d4]'
                    : 'bg-black text-white border-black hover:bg-[#737373] hover:border-[#737373]'
                }`}
              >
                {added ? '✓ Added to Cart' : 'Add to Cart'}
              </button>
            </>
          ) : (
            <div className="w-full py-3.5 text-[13px] tracking-[0.1em] uppercase border border-[#d4d4d4] text-center text-[#737373] mb-3">
              Out of Stock
            </div>
          )}

          <div className="h-px bg-[#d4d4d4] mb-5" />

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-3 mb-5">
            {[
              { icon: RefreshCw, label: '5-Day Returns' },
              { icon: IndianRupee, label: 'Cash on Delivery' },
              { icon: Truck, label: 'Free Shipping' },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-2 py-4 px-2 border border-[#d4d4d4] text-center"
              >
                <Icon size={18} strokeWidth={1.5} className="text-[#737373]" />
                <span className="text-[11px] text-[#737373] leading-snug tracking-[0.03em]">
                  {label}
                </span>
              </div>
            ))}
          </div>

          <div className="h-px bg-[#d4d4d4] mb-4" />

          {/* Footer row */}
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#737373] italic tracking-[0.02em]">
              Color may vary slightly due to lighting.
            </p>
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-1.5 text-xs text-[#737373] hover:text-black transition-colors tracking-[0.03em]">
                <Share2 size={13} strokeWidth={1.5} />
                Share
              </button>
              <Link
                to="/size-guide"
                className="text-xs text-[#737373] underline underline-offset-2 hover:text-black tracking-[0.03em]"
              >
                Size Guide
              </Link>
            </div>
          </div>

        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-[20px] tracking-[0.06rem] font-bold mb-6">
            You may also like
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {related.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

    </main>
  );
}