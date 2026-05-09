import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

export default function OrderSuccessPage() {
  const [params] = useSearchParams();
  const orderId = params.get('orderId') || 'LUXE000';
  const total = params.get('total') || '0';

  return (
    <main className="max-w-xl mx-auto px-4 py-20 text-center">
      <div className="flex justify-center mb-6">
        <CheckCircle size={64} strokeWidth={1} className="text-green-500" />
      </div>
      <h1 className="text-2xl font-bold mb-2">Thank you for your order!</h1>
      <p className="text-[#737373] mb-1">Your order has been placed successfully.</p>
      <p className="text-sm text-[#737373] mb-6">
        Order ID: <span className="font-bold text-black">{orderId}</span>
      </p>

      <div className="border border-[#d4d4d4] bg-[#dfdede] p-6 mb-8 text-left">
        <div className="flex justify-between mb-2">
          <span className="text-sm text-[#737373]">Amount Paid</span>
          <span className="font-bold">₹{(parseInt(total) / 100).toLocaleString()}</span>
        </div>
        <div className="flex justify-between mb-2">
          <span className="text-sm text-[#737373]">Shipping</span>
          <span className="text-sm text-green-600 font-medium">Free</span>
        </div>
        <div className="border-t border-[#d4d4d4] pt-3 mt-3">
          <p className="text-xs text-[#737373]">
            You'll receive a confirmation email shortly. Track your order anytime using the order ID above.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <Link
          to="/order-tracking"
          className="w-full border border-black py-3 text-sm font-medium hover:bg-black hover:text-white transition-colors"
        >
          Track My Order
        </Link>
        <Link
          to="/products"
          className="w-full bg-black text-white py-3 text-sm font-medium hover:bg-[#737373] transition-colors"
        >
          Continue Shopping
        </Link>
      </div>

      {/* Trust */}
      <div className="grid grid-cols-3 gap-4 mt-12">
        {[
          { icon: '📦', title: '5-Day Returns' },
          { icon: '🚚', title: 'Express Delivery' },
          { icon: '💬', title: 'WhatsApp Support' },
        ].map(b => (
          <div key={b.title} className="text-center">
            <p className="text-2xl mb-1">{b.icon}</p>
            <p className="text-xs text-[#737373]">{b.title}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
