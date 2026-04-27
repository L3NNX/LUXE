import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const brands = [
  {
    name: 'Lacoste',
    logo: 'https://shop.thrd.store/cdn/shop/files/lacoste.png?v=1727712539&width=300',
  },
  {
    name: 'Armani Exchange',
    logo: 'https://shop.thrd.store/cdn/shop/files/ax.webp?v=1698078705&width=300',
  },
  {
    name: 'Ralph Lauren',
    logo: 'https://shop.thrd.store/cdn/shop/files/polo_rl.webp?v=1698078674&width=300',
  },
  {
    name: 'Calvin Klein',
    logo: 'https://shop.thrd.store/cdn/shop/files/ck.webp?v=1698078674&width=300',
  },
  {
    name: 'Freed Perry',
    logo: 'https://shop.thrd.store/cdn/shop/files/fred-perry_c78c5eba-6680-42c3-8564-291fc0c2185a.png?v=1727712194&width=300',
  },
  {
    name: 'Michael Kors',
    logo: 'https://shop.thrd.store/cdn/shop/files/mk.png?v=1727712904&width=600',
  },
  {
    name: 'Zara',
    logo: 'https://shop.thrd.store/cdn/shop/files/zara.png?v=1727711804&width=300',
  },
];

const categories = [
  {
    id: 'socks',
    label: 'Socks',
    desc: 'Premium comfort with every step.',
    image: 'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=500&q=80',
    path: '/products?sub=socks',
  },
  {
    id: 'lowers',
    label: 'Lowers',
    desc: 'Modern essentials for unmatched comfort and style.',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&q=80',
    path: '/products?category=lowers',
  },
  {
    id: 'shirts',
    label: 'Shirts',
    desc: 'Elegant, refined shirts crafted for fashion and finesse.',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&q=80',
    path: '/products?sub=shirts',
  },
  {
    id: 'polo',
    label: 'Polo T-Shirts',
    desc: 'Sophisticated, luxurious polo shirts for style and grandeur.',
    image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=500&q=80',
    path: '/products?sub=polo',
  },
  {
    id: 'roundneck',
    label: 'Round-Neck',
    desc: 'Top-tier elegance and quality in round neck t-shirts for any occasion.',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500&q=80',
    path: '/products?sub=roundneck',
  },
  {
    id: 'fitness',
    label: 'Fitness Tees',
    desc: 'High-performance athletic tees engineered for superior mobility and comfort during any activity.',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80',
    path: '/products?sub=fitness',
  },
  {
    id: 'oversized',
    label: 'Oversized',
    desc: 'Relaxed, trendy oversized tees designed for comfort and contemporary style.',
    image: 'https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=500&q=80',
    path: '/products?sub=oversized',
  },
];

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative bg-[#e8e8e8] overflow-hidden h-[380px] md:h-[480px]">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=80"
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover grayscale"
        />
        <div className="relative z-10 h-full flex items-end pb-12 px-8 md:px-16">
          <div className="bg-white p-6 max-w-xs">
            <h1 className="text-1xl md:text-2xl font-bold mb-4 leading-tight">Discover The Drop</h1>
            <Link
              to="/products"
              className="inline-block bg-black text-white text-sm font-medium px-6 py-2.5 hover:bg-[#737373] transition-colors"
            >
              Shop All
            </Link>
          </div>
        </div>
      </section>

      {/* Brands Ticker */}
     <section className="border-y border-gray-300 bg-[#dfdede] overflow-hidden py-2">
  <div className="flex items-center gap-12 ticker-content">

    {[...brands, ...brands].map((brand, i) => (
      <img
        key={i}
        src={brand.logo}
        alt={brand.name}
        className="h-6 md:h-20 object-contain opacity-80 hover:opacity-100 transition"
        loading="lazy"
      />
    ))}

  </div>
</section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-[20px] tracking-[0.06rem] font-bold mb-6">Shop your Style</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map(cat => (
            <div key={cat.id} className="group bg-[#dfdede]">

  {/* OUTER spacing (this is the real trick) */}
  <div className="px-6 pt-6">

    {/* Image container */}
    <div className="relative w-full bg-white" style={{ paddingBottom: '100%' }}>
      <img
        src={cat.image}
        alt={cat.label}
        sizes="(min-width: 990px) 550px, (min-width: 750px) 550px, calc(100vw - 30px)"
        className="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />
    </div>

  </div>

  {/* Content */}
  <div className="px-6 pb-6 pt-4">
    <h3 className="font-normal text-base mb-1">{cat.label}</h3>

    <p className="text-sm text-[#737373] mb-3 leading-snug">
      {cat.desc}
    </p>

    <Link
      to={cat.path}
      className="inline-flex items-center gap-1 text-sm font-medium hover:gap-2 transition-all"
    >
      Shop →
    </Link>
  </div>

</div>
          ))}
        </div>
      </section>
    </main>
  );
}
