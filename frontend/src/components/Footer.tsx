import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#dfdede] border-t border-[#d4d4d4] mt-16">
      {/* Newsletter */}
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold mb-2">Subscribe to our emails</h2>
        <p className="text-[#737373] text-sm mb-6">Be the first to know about our latest drops.</p>
        <form
          onSubmit={e => e.preventDefault()}
          className="flex items-center border border-[#d4d4d4] bg-white max-w-sm mx-auto"
        >
          <input
            type="email"
            placeholder="Email"
            className="flex-1 px-4 py-2.5 text-sm outline-none bg-transparent"
          />
          <button
            type="submit"
            className="px-4 py-2.5 text-[#737373] hover:text-black transition-colors"
            aria-label="Subscribe"
          >
            →
          </button>
        </form>
      </div>

      {/* Links */}
      <div className="border-t border-[#d4d4d4] py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-1 text-xs text-[#737373]">
          <span>© 2026, LUXE</span>
          <span>·</span>
          <Link to="/refund-policy" className="hover:text-black">Refund policy</Link>
          <span>·</span>
          <Link to="/privacy-policy" className="hover:text-black">Privacy policy</Link>
          <span>·</span>
          <Link to="/terms" className="hover:text-black">Terms of service</Link>
          <span>·</span>
          <Link to="/shipping" className="hover:text-black">Shipping policy</Link>
          <span>·</span>
          <Link to="/contact" className="hover:text-black">Contact information</Link>
        </div>
      </div>
    </footer>
  );
}
