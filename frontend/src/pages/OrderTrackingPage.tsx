// src/pages/OrderTrackingPage.tsx

import { useState } from 'react';
import { Search, Truck, CheckCircle, Clock } from 'lucide-react';
import { fetchOrderByCode } from '../services/api';

export default function OrderTrackingPage() {
  const [orderCode, setOrderCode] = useState('');
  const [email, setEmail] = useState('');
  const [order, setOrder] = useState<any>(null);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setNotFound(false);
    setOrder(null);

    try {
      const result = await fetchOrderByCode(orderCode.trim().toUpperCase());
      setOrder(result.data);
    } catch {
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  };

  const statusIcon = (done: boolean) =>
    done
      ? <CheckCircle size={16} className="text-green-500" />
      : <Clock size={16} className="text-[#d4d4d4]" />;

  return (
    <main className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-2">Order Tracking</h1>
      <p className="text-sm text-[#737373] mb-8">
        Enter your order ID to track your shipment.
      </p>

      {/* Search Form */}
      <form onSubmit={handleTrack} className="space-y-3 mb-8">
        <div>
          <label className="text-xs font-medium mb-1 block uppercase tracking-wide">
            Order ID
          </label>
          <input
            type="text"
            placeholder="e.g. LUXE4XK9P2"
            value={orderCode}
            onChange={e => setOrderCode(e.target.value)}
            required
            className="w-full border border-[#d4d4d4] px-4 py-2.5 text-sm outline-none focus:border-black"
          />
        </div>
        <div>
          <label className="text-xs font-medium mb-1 block uppercase tracking-wide">
            Email
          </label>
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
          disabled={loading}
          className="w-full bg-black text-white py-3 text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#737373] transition-colors disabled:opacity-60"
        >
          <Search size={16} />
          {loading ? 'Searching...' : 'Track Order'}
        </button>
      </form>

      {/* Not Found */}
      {notFound && (
        <div className="border border-[#ef4444] bg-red-50 px-4 py-3 text-sm text-[#ef4444]">
          Order not found. Please check your Order ID and email.
        </div>
      )}

      {/* Order Result */}
      {order && (
        <div className="border border-[#d4d4d4]">

          {/* Header */}
          <div className="px-5 py-4 border-b border-[#d4d4d4] bg-[#dfdede] flex items-center justify-between">
            <div>
              <p className="text-xs text-[#737373]">Order ID</p>
              <p className="font-bold">{order.orderCode}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-[#737373]">Placed on</p>
              <p className="text-sm font-medium">
                {new Date(order.createdAt).toLocaleDateString('en-IN', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                })}
              </p>
            </div>
          </div>

          {/* Status Badge */}
          <div className="px-5 pt-4">
            <span className={`text-xs px-2 py-1 rounded font-medium ${
              order.orderStatus === 'delivered' ? 'bg-green-100 text-green-800' :
              order.orderStatus === 'shipped' ? 'bg-purple-100 text-purple-800' :
              order.orderStatus === 'processing' ? 'bg-blue-100 text-blue-800' :
              order.orderStatus === 'cancelled' ? 'bg-red-100 text-red-800' :
              'bg-yellow-100 text-yellow-800'
            }`}>
              {order.orderStatus.charAt(0).toUpperCase() + order.orderStatus.slice(1)}
            </span>
          </div>

          {/* Timeline */}
          <div className="px-5 py-6">
            {order.timeline.map((step: any, i: number) => (
              <div key={i} className="flex items-start gap-3 mb-4 last:mb-0">
                <div className="flex flex-col items-center">
                  {statusIcon(step.done)}
                  {i < order.timeline.length - 1 && (
                    <div className={`w-0.5 h-6 mt-1 ${step.done ? 'bg-green-300' : 'bg-[#d4d4d4]'}`} />
                  )}
                </div>
                <div>
                  <p className={`text-sm font-medium ${step.done ? 'text-black' : 'text-[#737373]'}`}>
                    {step.label}
                  </p>
                  <p className="text-xs text-[#737373]">{step.date}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Items */}
          <div className="border-t border-[#d4d4d4] px-5 py-4">
            <h3 className="text-sm font-normal mb-3">Items</h3>
            {order.items.map((item: any) => (
              <div key={item.id} className="flex justify-between text-sm mb-2">
                <div className="flex items-center gap-2">
                  {item.product.image && (
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-8 h-8 object-cover bg-[#dfdede]"
                    />
                  )}
                  <div>
                    <span className="text-[#737373]">{item.product.name}</span>
                    <p className="text-xs text-[#737373]">
                      {item.variant.size} · {item.variant.color} × {item.quantity}
                    </p>
                  </div>
                </div>
                <span>₹{((item.price * item.quantity) / 100).toLocaleString()}</span>
              </div>
            ))}

            <div className="flex justify-between font-bold mt-3 border-t border-[#d4d4d4] pt-3">
              <span>Total</span>
              <span>₹{(order.totalAmount / 100).toLocaleString()}</span>
            </div>
          </div>

          {/* Address */}
          <div className="border-t border-[#d4d4d4] px-5 py-4 flex items-start gap-2 text-sm text-[#737373]">
            <Truck size={16} className="mt-0.5 flex-shrink-0" />
            <span>
              Delivering to:{' '}
              <strong className="text-black">
                {order.address.address}, {order.address.city}, {order.address.state} - {order.address.pin}
              </strong>
            </span>
          </div>

        </div>
      )}
    </main>
  );
}