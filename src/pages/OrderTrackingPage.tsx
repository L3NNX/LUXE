import { useState } from 'react';
import { Search, Truck, CheckCircle, Clock } from 'lucide-react';

const mockOrder = {
  id: 'LUXE4XK9P2',
  status: 'shipped',
  date: '14 Jan 2026',
  items: [
    { name: 'Brooks Brothers | Shirt | Black | XXL', price: 2299, qty: 1 },
  ],
  total: 2299,
  address: 'Bengaluru, Karnataka',
  timeline: [
    { label: 'Order Placed', date: '14 Jan, 10:30 AM', done: true },
    { label: 'Processing', date: '14 Jan, 2:00 PM', done: true },
    { label: 'Shipped', date: '15 Jan, 9:00 AM', done: true },
    { label: 'Out for Delivery', date: 'Expected: 17 Jan', done: false },
    { label: 'Delivered', date: 'Expected: 17 Jan', done: false },
  ],
};

export default function OrderTrackingPage() {
  const [orderId, setOrderId] = useState('');
  const [email, setEmail] = useState('');
  const [result, setResult] = useState<typeof mockOrder | null>(null);
  const [notFound, setNotFound] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (orderId.toUpperCase() === mockOrder.id || orderId.length > 4) {
      setResult(mockOrder);
      setNotFound(false);
    } else {
      setResult(null);
      setNotFound(true);
    }
  };

  const statusIcon = (done: boolean) =>
    done ? <CheckCircle size={16} className="text-green-500" /> : <Clock size={16} className="text-[#d4d4d4]" />;

  return (
    <main className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-2">Order Tracking</h1>
      <p className="text-sm text-[#737373] mb-8">Enter your order ID to track your shipment.</p>

      <form onSubmit={handleTrack} className="space-y-3 mb-8">
        <div>
          <label className="text-xs font-medium mb-1 block uppercase tracking-wide">Order ID</label>
          <input
            type="text"
            placeholder="e.g. LUXE4XK9P2"
            value={orderId}
            onChange={e => setOrderId(e.target.value)}
            required
            className="w-full border border-[#d4d4d4] px-4 py-2.5 text-sm outline-none focus:border-black"
          />
        </div>
        <div>
          <label className="text-xs font-medium mb-1 block uppercase tracking-wide">Email</label>
          <input
            type="email"
            placeholder="Email used during checkout"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            className="w-full border border-[#d4d4d4] px-4 py-2.5 text-sm outline-none focus:border-black"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-black text-white py-3 text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#737373] transition-colors"
        >
          <Search size={16} />
          Track Order
        </button>
      </form>

      {notFound && (
        <div className="border border-[#ef4444] bg-red-50 px-4 py-3 text-sm text-[#ef4444]">
          Order not found. Please check your Order ID and email.
        </div>
      )}

      {result && (
        <div className="border border-[#d4d4d4]">
          {/* Order Header */}
          <div className="px-5 py-4 border-b border-[#d4d4d4] bg-[#dfdede] flex items-center justify-between">
            <div>
              <p className="text-xs text-[#737373]">Order ID</p>
              <p className="font-bold">{result.id}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-[#737373]">Placed on</p>
              <p className="text-sm font-medium">{result.date}</p>
            </div>
          </div>

          {/* Timeline */}
          <div className="px-5 py-6">
            <div className="relative">
              {result.timeline.map((step, i) => (
                <div key={i} className="flex items-start gap-3 mb-4 last:mb-0">
                  <div className="flex flex-col items-center">
                    {statusIcon(step.done)}
                    {i < result.timeline.length - 1 && (
                      <div className={`w-0.5 h-6 mt-1 ${step.done ? 'bg-green-300' : 'bg-[#d4d4d4]'}`} />
                    )}
                  </div>
                  <div>
                    <p className={`text-sm font-medium ${step.done ? 'text-black' : 'text-[#737373]'}`}>{step.label}</p>
                    <p className="text-xs text-[#737373]">{step.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Items */}
          <div className="border-t border-[#d4d4d4] px-5 py-4">
            <h3 className="text-sm font-normal mb-3">Items</h3>
            {result.items.map((item, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span className="text-[#737373]">{item.name} × {item.qty}</span>
                <span>₹{item.price.toLocaleString()}</span>
              </div>
            ))}
            <div className="flex justify-between font-bold mt-3 border-t border-[#d4d4d4] pt-3">
              <span>Total</span>
              <span>₹{result.total.toLocaleString()}</span>
            </div>
          </div>

          {/* Address */}
          <div className="border-t border-[#d4d4d4] px-5 py-4 flex items-center gap-2 text-sm text-[#737373]">
            <Truck size={16} />
            <span>Delivering to: <strong className="text-black">{result.address}</strong></span>
          </div>
        </div>
      )}
    </main>
  );
}
