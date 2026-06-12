// src/pages/CheckoutPage.tsx

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import {
  createOrder,
  createRazorpayOrder,
  failRazorpayPayment,
  verifyRazorpayPayment,
} from '../services/api';

function loadRazorpayScript(): Promise<boolean> {
  if (window.Razorpay) return Promise.resolve(true);

  return new Promise(resolve => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Delhi',
];

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCartStore();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'cod'>('cod');
  const [billingAddress, setBillingAddress] = useState<'same' | 'different'>('same');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [discount, setDiscount] = useState('');

  const [form, setForm] = useState({
    email: '',
    emailOffers: false,
    firstName: '',
    lastName: '',
    address: '',
    apt: '',
    city: '',
    state: 'Assam',
    pin: '',
    phone: '',
    saveInfo: false,
  });

  const subtotal = totalPrice();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const target = e.target as HTMLInputElement;
    const value = target.type === 'checkbox' ? target.checked : target.value;
    setForm(prev => ({ ...prev, [target.name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Build order payload from cart + form
      const payload = {
        items: items.map(item => ({
          variantId: item.variantId,       // cart item id = variantId (set in ProductDetailPage)
          quantity: item.quantity,
        })),
        customer: {
          email: form.email,
          firstName: form.firstName,
          lastName: form.lastName,
          phone: form.phone,
        },
        address: {
          address: form.address + (form.apt ? `, ${form.apt}` : ''),
          city: form.city,
          state: form.state,
          pin: form.pin,
        },
        paymentMethod,
      };

      if (paymentMethod === 'cod') {
        const result = await createOrder(payload);
        const { orderCode, totalAmount } = result.data;

        clearCart();
        navigate(`/order-success?orderId=${orderCode}&total=${totalAmount}`);
        return;
      }

      const sdkLoaded = await loadRazorpayScript();
      if (!sdkLoaded || !window.Razorpay) {
        throw new Error('Unable to load Razorpay checkout. Please check your connection and try again.');
      }

      const orderRes = await createRazorpayOrder(payload);
      const { keyId, razorpayOrderId, amount, currency, orderCode } = orderRes.data;

      const rzp = new window.Razorpay({
        key: keyId,
        amount,
        currency,
        name: 'LUXE',
        description: `Order ${orderCode}`,
        order_id: razorpayOrderId,
        prefill: {
          name: `${form.firstName} ${form.lastName}`.trim(),
          email: form.email,
          contact: form.phone,
        },
        theme: { color: '#000000' },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          try {
            const verified = await verifyRazorpayPayment(response);
            clearCart();
            navigate(
              `/order-success?orderId=${verified.data.orderCode}&total=${verified.data.totalAmount}`
            );
          } catch (verifyErr: any) {
            setError(verifyErr.message || 'Payment verification failed.');
            setLoading(false);
          }
        },
        modal: {
          ondismiss: async () => {
            await failRazorpayPayment(razorpayOrderId).catch(() => {});
            setError('Payment was cancelled. You can try again.');
            setLoading(false);
          },
        },
      });

      rzp.on('payment.failed', async (response: any) => {
        await failRazorpayPayment(razorpayOrderId).catch(() => {});
        setError(response?.error?.description || 'Payment failed. Please try again.');
        setLoading(false);
      });

      rzp.open();
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <p className="text-[#737373] mb-4">Your cart is empty.</p>
        <Link
          to="/products"
          className="bg-black text-white text-sm px-6 py-2.5 inline-block hover:bg-[#737373] transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">

      {/* Checkout Header */}
      <div className="border-b border-[#d4d4d4] px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-[20px] font-black tracking-[0.15em]">LUXE</Link>
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
      </div>

      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_420px]">

          {/* ── LEFT: Form ── */}
          <form onSubmit={handleSubmit} className="px-4 md:px-8 py-8 border-r border-[#d4d4d4]">

            {/* Contact */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-normal">Contact</h2>
              </div>
              <input
                name="email"
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full border border-[#d4d4d4] px-4 py-2.5 text-sm outline-none focus:border-black transition-colors"
              />
              <label className="flex items-center gap-2 mt-2 text-sm text-[#737373] cursor-pointer">
                <input
                  type="checkbox"
                  name="emailOffers"
                  checked={form.emailOffers}
                  onChange={handleChange}
                  className="w-4 h-4"
                />
                Email me with news and offers
              </label>
            </div>

            {/* Delivery */}
            <div className="mb-8">
              <h2 className="text-lg font-normal mb-3">Delivery</h2>

              {/* Country (fixed) */}
              <div className="border border-[#d4d4d4] px-4 py-2.5 mb-3 text-sm text-[#737373] flex items-center justify-between">
                <span>Country/Region</span>
                <span>India</span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-3">
                <input
                  name="firstName"
                  placeholder="First name"
                  value={form.firstName}
                  onChange={handleChange}
                  required
                  className="border border-[#d4d4d4] px-4 py-2.5 text-sm outline-none focus:border-black"
                />
                <input
                  name="lastName"
                  placeholder="Last name"
                  value={form.lastName}
                  onChange={handleChange}
                  required
                  className="border border-[#d4d4d4] px-4 py-2.5 text-sm outline-none focus:border-black"
                />
              </div>

              <input
                name="address"
                placeholder="Address"
                value={form.address}
                onChange={handleChange}
                required
                className="w-full border border-[#d4d4d4] px-4 py-2.5 text-sm outline-none focus:border-black mb-3"
              />
              <input
                name="apt"
                placeholder="Apartment, suite, etc. (optional)"
                value={form.apt}
                onChange={handleChange}
                className="w-full border border-[#d4d4d4] px-4 py-2.5 text-sm outline-none focus:border-black mb-3"
              />

              <div className="grid grid-cols-3 gap-3 mb-3">
                <input
                  name="city"
                  placeholder="City"
                  value={form.city}
                  onChange={handleChange}
                  required
                  className="border border-[#d4d4d4] px-4 py-2.5 text-sm outline-none focus:border-black"
                />
                <select
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                  className="border border-[#d4d4d4] px-3 py-2.5 text-sm outline-none focus:border-black bg-white"
                >
                  {indianStates.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <input
                  name="pin"
                  placeholder="PIN code"
                  value={form.pin}
                  onChange={handleChange}
                  required
                  pattern="\d{6}"
                  title="PIN must be 6 digits"
                  className="border border-[#d4d4d4] px-4 py-2.5 text-sm outline-none focus:border-black"
                />
              </div>

              <input
                name="phone"
                type="tel"
                placeholder="Phone"
                value={form.phone}
                onChange={handleChange}
                required
                className="w-full border border-[#d4d4d4] px-4 py-2.5 text-sm outline-none focus:border-black"
              />
            </div>

            {/* Payment */}
            <div className="mb-8">
              <h2 className="text-lg font-normal mb-1">Payment</h2>
              <p className="text-xs text-[#737373] mb-3">All transactions are secure and encrypted.</p>

              {/* Razorpay */}
              <div className={`border mb-2 ${paymentMethod === 'razorpay' ? 'border-blue-500' : 'border-[#d4d4d4]'}`}>
                <label className="flex items-center gap-3 px-4 py-3 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'razorpay'}
                    onChange={() => setPaymentMethod('razorpay')}
                    className="accent-blue-600"
                  />
                  <span className="text-sm flex-1">Razorpay Secure (UPI, Cards, Wallets)</span>
                  <div className="flex items-center gap-1">
                    <span className="text-xs bg-[#528FF0] text-white px-1.5 py-0.5 font-bold rounded">UPI</span>
                    <span className="text-xs border border-[#d4d4d4] px-1.5 py-0.5 font-bold text-[#1A1F71] rounded">VISA</span>
                  </div>
                </label>
                {paymentMethod === 'razorpay' && (
                  <div className="border-t border-[#d4d4d4] bg-[#f9f9f9] px-4 py-3">
                    <p className="text-xs text-center text-[#737373]">
                      Complete your payment securely via Razorpay UPI, Cards, Wallets, or Netbanking.
                    </p>
                  </div>
                )}
              </div>

              {/* COD */}
              <div className={`border ${paymentMethod === 'cod' ? 'border-blue-500' : 'border-[#d4d4d4]'}`}>
                <label className="flex items-center gap-3 px-4 py-3 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                    className="accent-blue-600"
                  />
                  <span className="text-sm">Cash on Delivery (COD)</span>
                </label>
              </div>
            </div>

            {/* Billing Address */}
            <div className="mb-8">
              <h2 className="text-lg font-normal mb-3">Billing address</h2>
              <div className={`border mb-2 ${billingAddress === 'same' ? 'border-blue-500' : 'border-[#d4d4d4]'}`}>
                <label className="flex items-center gap-3 px-4 py-3 cursor-pointer">
                  <input
                    type="radio"
                    checked={billingAddress === 'same'}
                    onChange={() => setBillingAddress('same')}
                    className="accent-blue-600"
                  />
                  <span className="text-sm">Same as shipping address</span>
                </label>
              </div>
              <div className={`border ${billingAddress === 'different' ? 'border-blue-500' : 'border-[#d4d4d4]'}`}>
                <label className="flex items-center gap-3 px-4 py-3 cursor-pointer">
                  <input
                    type="radio"
                    checked={billingAddress === 'different'}
                    onChange={() => setBillingAddress('different')}
                    className="accent-blue-600"
                  />
                  <span className="text-sm">Use a different billing address</span>
                </label>
              </div>
            </div>

            {/* Error message */}
            {error && (
              <div className="mb-4 bg-red-50 border border-[#ef4444] px-4 py-3 text-sm text-[#ef4444]">
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-4 text-sm font-normal hover:bg-blue-700 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading
                ? paymentMethod === 'razorpay'
                  ? 'Processing payment...'
                  : 'Placing order...'
                : paymentMethod === 'razorpay'
                  ? 'Pay Now'
                  : 'Place Order'}
            </button>
          </form>

          {/* ── RIGHT: Order Summary ── */}
          <div className="bg-[#fafafa] px-6 py-8">

            {/* Items */}
            <div className="divide-y divide-[#d4d4d4] mb-6">
              {items.map(item => (
                <div key={item.variantId} className="flex items-start gap-3 py-3">
                  <div className="relative flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 object-cover bg-white border border-[#d4d4d4]"
                    />
                    <span className="absolute -top-1.5 -right-1.5 bg-[#737373] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium leading-snug line-clamp-2">{item.name}</p>
                    <p className="text-xs text-[#737373]">{item.size} · {item.color}</p>
                  </div>
                  <span className="text-sm font-medium flex-shrink-0">
                    ₹{((item.price * item.quantity) / 100).toLocaleString()}.00
                  </span>
                </div>
              ))}
            </div>

            {/* Discount code */}
            <div className="flex gap-2 mb-6">
              <input
                type="text"
                placeholder="Discount code or gift card"
                value={discount}
                onChange={e => setDiscount(e.target.value)}
                className="flex-1 border border-[#d4d4d4] px-3 py-2 text-sm outline-none focus:border-black bg-white"
              />
              <button
                type="button"
                className="border border-[#d4d4d4] px-4 py-2 text-sm bg-white hover:border-black transition-colors"
              >
                Apply
              </button>
            </div>

            {/* Totals */}
            <div className="space-y-2 border-t border-[#d4d4d4] pt-4">
              <div className="flex justify-between text-sm">
                <span className="text-[#737373]">Subtotal</span>
                <span>₹{(subtotal / 100).toLocaleString()}.00</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#737373]">Shipping</span>
                <span className="text-green-600 text-xs font-medium">Free</span>
              </div>
              <div className="flex justify-between font-bold border-t border-[#d4d4d4] pt-3 mt-2">
                <span>Total</span>
                <div className="text-right">
                  <p className="text-xs text-[#737373] font-normal">INR</p>
                  <p className="text-[20px] tracking-[0.06rem]">
                    ₹{(subtotal / 100).toLocaleString()}.00
                  </p>
                </div>
              </div>
              <p className="text-xs text-[#737373]">
                Including ₹{Math.round((subtotal / 100) * 0.18 / 1.18).toLocaleString()} in taxes
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}