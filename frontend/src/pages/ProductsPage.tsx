import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowRight, SlidersHorizontal, X } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const API_URL = import.meta.env.VITE_API_URL;

const subCategoryLabels: Record<string, string> = {
  shirts: 'Shirts',
  polo: 'Polo T-Shirts',
  roundneck: 'Round-Neck',
  fitness: 'Fitness Tees',
  oversized: 'Oversized',
  socks: 'Socks',
  jeans: 'Jeans',
  chinos: 'Chinos',
  trackpants: 'Track Pants',
};

const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'];

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category') || '';
  const subFilter = searchParams.get('sub') || '';

  const [products, setProducts] = useState<any[]>([]);
  const [sizeFilter, setSizeFilter] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch from backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);

        const params = new URLSearchParams();
        if (categoryFilter) params.append('category', categoryFilter);
        if (subFilter) params.append('sub', subFilter);
        if (sizeFilter) params.append('size', sizeFilter);
        if (sortBy) params.append('sort', sortBy);

        const res = await fetch(`${API_URL}/products?${params.toString()}`);
        const data = await res.json();

        setProducts(data.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [categoryFilter, subFilter, sizeFilter, sortBy]);

  const pageTitle = subFilter
    ? subCategoryLabels[subFilter] || subFilter
    : categoryFilter
      ? categoryFilter
      : 'All Products';

  const setCategory = (cat: string) => {
    setSearchParams(cat ? { category: cat } : {});
  };

  const setSub = (sub: string) => {
    const params: Record<string, string> = {};
    if (sub) params.sub = sub;
    if (categoryFilter) params.category = categoryFilter;
    setSearchParams(params);
  };

  // ✅ Main selector view
  if (!categoryFilter && !subFilter) {
    return (
      <main className="max-w-7xl mx-auto px-4 py-10">
        <h1 className="text-[20px] tracking-[0.06rem] font-bold mb-10">
          Select Product Type
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button
            onClick={() => setCategory('uppers')}
            className="group text-left rounded-md overflow-hidden"
          >
            <div className="overflow-hidden aspect-[4/3] bg-[#dfdede]">
              <img
                src="https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=600&q=80"
                alt="Uppers"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="px-3 py-3">
              <span className="inline-flex items-center gap-2 text-sm tracking-wide">
                Shop All Uppers <ArrowRight size={14} />
              </span>
            </div>
          </button>

          <button
            onClick={() => setCategory('lowers')}
            className="group text-left rounded-md overflow-hidden"
          >
            <div className="overflow-hidden aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80"
                alt="Lowers"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="px-3 py-3">
              <span className="inline-flex items-center gap-2 text-sm tracking-wide">
                Shop All Lowers <ArrowRight size={14} />
              </span>
            </div>
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-6 py-14">

      {/* Breadcrumb */}
      <nav className="text-xs text-[#737373] mb-4 flex items-center gap-1">
        <Link to="/" className="hover:text-black">Home</Link>
        <span>·</span>
        <Link to="/products" className="hover:text-black">Products</Link>
      </nav>

      {/* Title + Sort + Filter */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-[20px] tracking-[0.06rem]">{pageTitle}</h1>

        <div className="flex items-center gap-3">
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-[36px] text-[13px] border border-[#d4d4d4] bg-white px-3 pr-8 appearance-none outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="discount">Best Discount</option>
            </select>
            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs">
              ▾
            </span>
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="h-[36px] flex items-center gap-2 px-3 text-[13px] border border-[#d4d4d4] bg-white"
          >
            <SlidersHorizontal size={14} />
            Filter
          </button>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="bg-[#dfdede] p-4 mb-6 flex flex-wrap gap-4 items-center">
          <div>
            <p className="text-xs mb-2 uppercase tracking-wide">Size</p>
            <div className="flex flex-wrap gap-1.5">
              {sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSizeFilter(sizeFilter === s ? '' : s)}
                  className={`px-2.5 py-1 text-xs border ${
                    sizeFilter === s
                      ? 'bg-black text-white border-black'
                      : 'bg-white border-[#d4d4d4] hover:border-black'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {sizeFilter && (
            <button
              onClick={() => setSizeFilter('')}
              className="flex items-center gap-1 text-xs mt-4"
            >
              <X size={12} /> Clear filters
            </button>
          )}
        </div>
      )}

      {/* Grid */}
      {loading ? (
        <div className="text-center py-20">Loading...</div>
      ) : products.length === 0 ? (
        <div className="text-center py-20">No products found.</div>
      ) : (
        <>
          <p className="text-xs text-[#737373] mb-4">
            {products.length} products
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </>
      )}
    </main>
  );
}