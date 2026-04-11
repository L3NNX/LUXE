import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';

const indianStates = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat','Haryana',
  'Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur',
  'Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana',
  'Tripura','Uttar Pradesh','Uttarakhand','West Bengal','Delhi',
];

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCartStore();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'cod'>('razorpay');
  const [billingAddress, setBillingAddress] = useState<'same' | 'different'>('same');
  const [discount, setDiscount] = useState('');
  const [loading, setLoading] = useState(false);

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
    setLoading(true);

    // Simulate payment processing
    await new Promise(r => setTimeout(r, 1500));

    // Generate mock order ID
    const orderId = 'LUXE' + Math.random().toString(36).slice(2, 8).toUpperCase();

    clearCart();
    navigate(`/order-success?orderId=${orderId}&total=${subtotal}`);
  };

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <p className="text-[#737373] mb-4">Your cart is empty.</p>
        <Link to="/products" className="bg-black text-white text-sm px-6 py-2.5 inline-block hover:bg-[#737373] transition-colors">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Checkout Header */}
      <div className="border-b border-[#d4d4d4] px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-[20px] tracking-[0.06rem] font-black tracking-[0.15em]">LUXE</Link>
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
      </div>

      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_420px]">
          {/* Left: Form */}
          <form onSubmit={handleSubmit} className="px-4 md:px-8 py-8 border-r border-[#d4d4d4]">
            {/* Contact */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-normal">Contact</h2>
                <Link to="/login" className="text-sm text-blue-600 hover:underline">Sign in</Link>
              </div>
              <input
                name="email"
                type="email"
                placeholder="Email or mobile phone number"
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
              <div className="border border-[#d4d4d4] px-4 py-2.5 mb-3 text-sm text-[#737373] flex items-center justify-between">
                <span>Country/Region</span>
                <span>India</span>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6,9 12,15 18,9"/>
                </svg>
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
              <div className="relative mb-3">
                <input
                  name="address"
                  placeholder="Address"
                  value={form.address}
                  onChange={handleChange}
                  required
                  className="w-full border border-[#d4d4d4] px-4 py-2.5 text-sm outline-none focus:border-black"
                />
              </div>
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
              <label className="flex items-center gap-2 mt-2 text-sm text-[#737373] cursor-pointer">
                <input
                  type="checkbox"
                  name="saveInfo"
                  checked={form.saveInfo}
                  onChange={handleChange}
                  className="w-4 h-4"
                />
                Save this information for next time
              </label>
            </div>

            {/* Shipping Method */}
            <div className="mb-8">
              <h2 className="text-lg font-normal mb-3">Shipping method</h2>
              <div className="border border-[#d4d4d4] px-4 py-3 bg-[#ffffff]">
                <p className="text-sm text-[#737373]">Enter your shipping address to view available shipping methods.</p>
              </div>
            </div>

            {/* Payment */}
            <div className="mb-8">
              <h2 className="text-lg font-normal mb-1">Payment</h2>
              <p className="text-xs text-[#737373] mb-3">All transactions are secure and encrypted.</p>

              {/* Razorpay Option */}
              <div
                className={`border mb-2 ${paymentMethod === 'razorpay' ? 'border-blue-500' : 'border-[#d4d4d4]'}`}
              >
                <label className="flex items-center gap-3 px-4 py-3 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'razorpay'}
                    onChange={() => setPaymentMethod('razorpay')}
                    className="accent-blue-600"
                  />
                  <span className="text-sm flex-1">Razorpay Secure (UPI, Cards, Int'l Cards, Wallets)</span>
                  <div className="flex items-center gap-1">
                    <span className="text-xs bg-[#528FF0] text-white px-1.5 py-0.5 font-bold rounded">UPI</span>
                    <span className="text-xs border border-[#d4d4d4] px-1.5 py-0.5 font-bold text-[#1A1F71] rounded">VISA</span>
                    <span className="text-xs bg-gradient-to-r from-[#EB001B] to-[#F79E1B] text-white px-1.5 py-0.5 font-bold rounded">MC</span>
                  </div>
                </label>
                {paymentMethod === 'razorpay' && (
                  <div className="border-t border-[#d4d4d4] bg-[#ffffff] px-4 py-3">
                    <p className="text-xs text-center text-[#737373]">
                      You'll be redirected to Razorpay Secure (UPI, Cards, Int'l Cards, Wallets) to complete your purchase.
                    </p>
                  </div>
                )}
              </div>

              {/* COD Option */}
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

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-4 text-sm font-normal hover:bg-blue-700 transition-colors disabled:opacity-70"
            >
              {loading ? 'Processing...' : 'Pay now'}
            </button>

            {/* Footer links */}
            <div className="flex flex-wrap gap-3 mt-6 text-xs text-blue-600">
              {['Refund policy', 'Shipping', 'Privacy policy', 'Terms of service', 'Contact'].map(l => (
                <Link key={l} to="#" className="hover:underline">{l}</Link>
              ))}
            </div>
          </form>

          {/* Right: Order Summary */}
          <div className="bg-[#ffffff] px-6 py-8">
            {/* Items */}
            <div className="divide-y divide-[#d4d4d4] mb-6">
              {items.map(item => (
                <div key={item.id} className="flex items-start gap-3 py-3">
                  <div className="relative flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-14 h-14 object-cover bg-white" />
                    <span className="absolute -top-1.5 -right-1.5 bg-[#737373] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium leading-snug line-clamp-2">{item.name}</p>
                    <p className="text-xs text-[#737373]">{item.color}</p>
                  </div>
                  <span className="text-sm font-medium flex-shrink-0">₹{(item.price * item.quantity).toLocaleString()}.00</span>
                </div>
              ))}
            </div>

            {/* Discount */}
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
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#737373]">Subtotal</span>
                <span>₹{subtotal.toLocaleString()}.00</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#737373] flex items-center gap-1">
                  Shipping
                  <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/>
                    <line x1="12" y1="8" x2="12.01" y2="8"/>
                  </svg>
                </span>
                <span className="text-[#737373] text-xs">Enter shipping address</span>
              </div>
              <div className="flex items-center justify-between font-bold border-t border-[#d4d4d4] pt-3 mt-2">
                <span>Total</span>
                <div className="text-right">
                  <p className="text-xs text-[#737373] font-normal">INR</p>
                  <p className="text-[20px] tracking-[0.06rem]">₹{subtotal.toLocaleString()}.00</p>
                </div>
              </div>
              <p className="text-xs text-[#737373]">Including ₹{Math.round(subtotal * 0.18 / 1.18).toLocaleString()} in taxes</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
