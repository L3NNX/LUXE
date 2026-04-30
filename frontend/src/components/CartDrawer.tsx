import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalPrice } = useCartStore();

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/40 z-50"
        onClick={closeCart}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-sm bg-white z-50 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#d4d4d4]">
          <h2 className="font-bold text-base tracking-wide">
            CART {items.length > 0 && <span className="text-[#737373] font-normal">({items.length})</span>}
          </h2>
          <button onClick={closeCart} className="p-1 hover:opacity-60 transition-opacity">
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center px-8">
              <ShoppingBag size={48} strokeWidth={1} className="text-[#d4d4d4] mb-4" />
              <p className="font-medium mb-1">Your cart is empty</p>
              <p className="text-sm text-[#737373] mb-6">Add items to get started</p>
              <button
                onClick={closeCart}
                className="bg-black text-white text-sm px-6 py-2.5 font-medium hover:bg-[#737373] transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#dfdede]">
              {items.map(item => (
                <li key={item.id} className="px-5 py-4 flex gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-24 object-cover bg-[#dfdede] flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs text-[#737373] font-medium">{item.brand}</p>
                        <p className="text-sm font-medium leading-snug line-clamp-2">{item.name}</p>
                        <p className="text-xs text-[#737373] mt-0.5">Size: {item.size} · {item.color}</p>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-[#737373] hover:text-black flex-shrink-0"
                      >
                        <X size={14} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      {/* Quantity */}
                      <div className="flex items-center border border-[#d4d4d4]">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center text-[#737373] hover:text-black"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-7 text-center text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center text-[#737373] hover:text-black"
                          disabled={item.quantity >= item.stock}
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      {/* Price ✅ divided by 100 */}
                      <div className="text-right">
                        <p className="font-bold text-sm">
                          ₹{((item.price * item.quantity) / 100).toLocaleString()}
                        </p>
                        {item.originalPrice > item.price && (
                          <p className="text-xs text-[#737373] line-through">
                            ₹{((item.originalPrice * item.quantity) / 100).toLocaleString()}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer ✅ divided by 100 */}
        {items.length > 0 && (
          <div className="border-t border-[#d4d4d4] px-5 py-4">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-[#737373]">Subtotal</span>
              <span className="font-bold">
                ₹{(totalPrice() / 100).toLocaleString()}
              </span>
            </div>
            <p className="text-xs text-[#737373] mb-4">GST and Shipping included</p>
            <Link
              to="/checkout"
              onClick={closeCart}
              className="block w-full bg-black text-white text-center py-3 text-sm font-medium hover:bg-[#737373] transition-colors"
            >
              Proceed to Checkout
            </Link>
            <button
              onClick={closeCart}
              className="block w-full text-center py-2 text-sm text-[#737373] hover:text-black mt-2 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}