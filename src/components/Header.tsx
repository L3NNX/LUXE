import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, X, Menu } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { products } from '../data/products';

export default function Header() {
  const { toggleCart, totalItems } = useCartStore();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const count = totalItems();

  const navLinks = [
    { label: 'Products', to: '/products' },
    { label: 'Order Tracking', to: '/order-tracking' },
    { label: 'Contact', to: '/contact' },
    { label: 'FAQ', to: '/faq' },
    { label: 'Refund Policy', to: '/refund-policy' },
    { label: 'About US', to: '/about' },
  ];

  const filtered = searchQuery.length > 1
    ? products.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 6)
    : [];

  const handleSearchSelect = (id: string) => {
    navigate(`/product/${id}`);
    setSearchOpen(false);
    setSearchQuery('');
  };

  return (
    <header className="bg-[#dfdede] sticky top-0 z-40 border-b border-[#d4d4d4]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          {/* Left: Search */}
          <div className="flex items-center gap-3 w-32">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-1 hover:opacity-60 transition-opacity"
              aria-label="Search"
            >
              <Search size={20} strokeWidth={1.5} />
            </button>
            <button
              className="md:hidden p-1"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <Menu size={20} strokeWidth={1.5} />
            </button>
          </div>

          {/* Center: Logo */}
          <Link to="/" className="absolute left-1/2 -translate-x-1/2">
            <span className="text-2xl font-black tracking-[0.15em] text-black font-['Inter']">LUXE</span>
          </Link>

          {/* Right: Cart */}
          <div className="flex items-center justify-end w-32">
            <button
              onClick={toggleCart}
              className="relative p-1 hover:opacity-60 transition-opacity"
              aria-label="Cart"
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {count > 9 ? '9+' : count}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Nav links */}
        <nav className="hidden md:flex items-center justify-center gap-6 pb-3">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm text-[#737373] hover:text-black transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#dfdede] border-t border-[#d4d4d4] px-4 py-3">
          {navLinks.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className="block py-2 text-sm text-[#737373] hover:text-black"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}

      {/* Search Overlay */}
      {searchOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-[#d4d4d4] z-50">
          <div className="max-w-2xl mx-auto px-4 py-4">
            <div className="flex items-center gap-3 border border-[#d4d4d4] px-3 py-2">
              <Search size={16} className="text-[#737373]" />
              <input
                autoFocus
                type="text"
                placeholder="Search products, brands..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="flex-1 outline-none text-sm bg-transparent"
              />
              <button onClick={() => { setSearchOpen(false); setSearchQuery(''); }}>
                <X size={16} className="text-[#737373]" />
              </button>
            </div>
            {filtered.length > 0 && (
              <ul className="mt-2 divide-y divide-[#dfdede]">
                {filtered.map(p => (
                  <li key={p.id}>
                    <button
                      className="w-full text-left px-2 py-2 hover:bg-[#dfdede] flex items-center gap-3"
                      onClick={() => handleSearchSelect(p.id)}
                    >
                      <img src={p.images[0]} alt={p.name} className="w-10 h-10 object-cover" />
                      <div>
                        <p className="text-sm font-medium">{p.name}</p>
                        <p className="text-xs text-[#737373]">₹{p.price.toLocaleString()}</p>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
