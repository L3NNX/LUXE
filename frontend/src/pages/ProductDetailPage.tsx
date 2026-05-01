// src/pages/ProductDetailPage.tsx

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Share2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import ProductCard from '../components/ProductCard';
import { fetchProductById, fetchProducts } from '../services/api';

function Countdown() {
  const [time, setTime] = useState({ h: 3, m: 59, s: 6 });

  useEffect(() => {
    const t = setInterval(() => {
      setTime(prev => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 3; m = 59; s = 59; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="text-center py-3 border border-[#d4d4d4]">
      <p className="font-bold text-sm mb-0.5">Hurry Up!</p>
      <p className="text-xs text-[#737373]">Sale ends in:</p>
      <p className="font-mono text-[20px] tracking-[0.06rem] font-bold mt-1">
        {pad(time.h)} : {pad(time.m)} : {pad(time.s)}
      </p>
    </div>
  );
}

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
        // Default to first in-stock variant, fallback to first variant
        const defaultVariant =
          p.variants.find((v: any) => v.stock > 0) || p.variants[0];
        setSelectedVariant(defaultVariant);
        setActiveImg(0);
        setQty(1);
        setAdded(false);

        // Related products: same subcategory, exclude current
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
      // Dedup key — used to identify the same item in cart
      id: `${product.id}-${selectedVariant.size}-${selectedVariant.color}`,
      productId: product.id,
      variantId: selectedVariant.id,   // ✅ FIXED — real DB UUID sent to backend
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">

        {/* LEFT - Images */}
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

        {/* RIGHT - Info */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold leading-snug mb-3">
            {product.name}
          </h1>

          {/* Pricing */}
          <div className="flex items-center gap-3 mb-1">
            <span className="text-[#737373] line-through text-sm">
              ₹{(originalPrice / 100).toLocaleString()}.00
            </span>
            <span className="text-[20px] tracking-[0.06rem] font-bold">
              ₹ {(price / 100).toLocaleString()}.00
            </span>
            <span className="bg-[#ef4444] text-white text-xs font-bold px-2 py-0.5">
              Sale
            </span>
          </div>
          <p className="text-[#ef4444] text-sm font-normal mb-1">{discountPct}% OFF</p>
          <p className="text-xs text-[#737373] mb-4">GST and Shipping included</p>

          {/* Size Selector */}
          <div className="mb-4">
            <p className="text-xs text-[#737373] mb-2">Select Size</p>
            <div className="flex gap-2 flex-wrap">
              {product.variants.map((v: any) => (
                <button
                  key={v.id}
                  onClick={() => { setSelectedVariant(v); setQty(1); }}
                  disabled={v.stock === 0}
                  className={`px-3 py-1 text-sm border transition-colors ${
                    selectedVariant.id === v.id
                      ? 'bg-black text-white border-black'
                      : 'border-[#d4d4d4] hover:border-black'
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
              <p className="text-xs text-[#737373] mb-2">Quantity ({qty} in cart)</p>
              <div className="flex items-center border border-[#d4d4d4] w-fit mb-4">
                <button
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center text-[#737373] hover:text-black"
                >
                  −
                </button>
                <span className="w-10 text-center text-sm font-medium">{qty}</span>
                <button
                  onClick={() => setQty(q => Math.min(stock, q + 1))}
                  className="w-10 h-10 flex items-center justify-center text-[#737373] hover:text-black"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className={`w-full py-3 text-sm font-medium border transition-colors ${
                  added
                    ? 'bg-[#dfdede] text-[#737373] border-[#d4d4d4]'
                    : 'bg-white text-black border-black hover:bg-black hover:text-white'
                }`}
              >
                {added ? '✓ Added to Cart' : 'Add to cart'}
              </button>
            </>
          ) : (
            <div className="w-full py-3 text-sm font-medium border border-[#d4d4d4] text-center text-[#737373]">
              Out of Stock
            </div>
          )}

          {/* Countdown */}
          <div className="mt-5">
            <Countdown />
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-3 mt-6 text-center">
            {[
              { icon: '📦', title: '5-Day Hassle Free Return' },
              { icon: '💵', title: 'Free Cash on Delivery' },
              { icon: '🚚', title: 'Free Express Shipping' },
            ].map(badge => (
              <div key={badge.title} className="flex flex-col items-center gap-1">
                <span className="text-2xl">{badge.icon}</span>
                <p className="text-xs text-[#737373] text-center leading-tight">{badge.title}</p>
              </div>
            ))}
          </div>

          <p className="text-xs text-[#737373] italic text-center mt-6">
            Note: Color of product might differ a bit due to lighting.
          </p>

          <button className="flex items-center gap-1.5 text-sm text-[#737373] hover:text-black mt-4 mx-auto transition-colors">
            <Share2 size={14} />
            Share
          </button>

          <Link
            to="/size-guide"
            className="block text-xs text-[#737373] underline text-center mt-3"
          >
            View Size Guide
          </Link>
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