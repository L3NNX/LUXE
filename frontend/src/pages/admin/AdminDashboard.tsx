// src/pages/admin/AdminDashboard.tsx

import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Package, ShoppingCart,
  LogOut, Eye, AlertCircle, DollarSign, Trash2, Plus,
} from 'lucide-react';
import {
  fetchDashboardStats,
  fetchAdminOrders,
  fetchAdminProducts,
  updateOrderStatus,
  updateVariantStock,
  deleteAdminProduct,
  adminLogout,
  isAdminLoggedIn,
} from '../../services/api';

type Tab = 'dashboard' | 'products' | 'orders' | 'inventory';

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  processing: 'bg-blue-100 text-blue-800',
  shipped: 'bg-purple-100 text-purple-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
};

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [stats, setStats] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // ── Auth guard ──────────────────────────────────────────────────────────────
  useEffect(() => {
    if (!isAdminLoggedIn()) {
      navigate('/admin');
    }
  }, []);

  // ── Load data on tab change ─────────────────────────────────────────────────
  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        if (activeTab === 'dashboard') {
          const res = await fetchDashboardStats();
          setStats(res.data);
        } else if (activeTab === 'orders') {
          const res = await fetchAdminOrders();
          setOrders(res.data);
        } else if (activeTab === 'products' || activeTab === 'inventory') {
          const res = await fetchAdminProducts();
          setProducts(res.data);
        }
      } catch (err: any) {
        // Token expired → redirect to login
        if (err.message?.includes('Unauthorized') || err.message?.includes('expired')) {
          handleLogout();
        }
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [activeTab]);

  const handleLogout = () => {
    adminLogout();
    navigate('/admin');
  };

  const handleOrderStatusChange = async (orderId: string, status: string) => {
    try {
      await updateOrderStatus(orderId, status);
      setOrders(prev =>
        prev.map(o => o.id === orderId ? { ...o, orderStatus: status } : o)
      );
    } catch (err) {
      console.error('Failed to update order status:', err);
    }
  };

  const handleStockUpdate = async (variantId: string, stock: number) => {
    try {
      await updateVariantStock(variantId, stock);
      setProducts(prev =>
        prev.map(p => ({
          ...p,
          variants: p.variants.map((v: any) =>
            v.id === variantId ? { ...v, stock } : v
          ),
        }))
      );
    } catch (err) {
      console.error('Failed to update stock:', err);
    }
  };

  const handleDeleteProduct = async (productId: string) => {
    if (!confirm('Delete this product? This cannot be undone.')) return;
    try {
      await deleteAdminProduct(productId);
      setProducts(prev => prev.filter(p => p.id !== productId));
    } catch (err) {
      console.error('Failed to delete product:', err);
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'inventory', label: 'Inventory', icon: AlertCircle },
  ];

  return (
    <div className="min-h-screen bg-[#dfdede] flex">

      {/* ── Sidebar ── */}
      <aside className="w-52 bg-black text-white flex flex-col fixed left-0 top-0 h-full z-30">
        <div className="px-5 py-5 border-b border-white/10">
          <h1 className="text-[20px] font-black tracking-[0.15em]">LUXE</h1>
          <p className="text-[10px] text-white/50 mt-0.5">Admin Panel</p>
        </div>

        <nav className="flex-1 px-2 py-4 space-y-1">
          {navItems.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as Tab)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-sm transition-colors rounded ${
                  activeTab === item.id
                    ? 'bg-white text-black font-medium'
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon size={16} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="px-2 py-4 border-t border-white/10">
          <Link
            to="/"
            className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-white/70 hover:text-white"
          >
            <Eye size={16} />
            View Store
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-white/70 hover:text-white"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <main className="ml-52 flex-1 p-6">

        {loading ? (
          <div className="text-center py-20 text-[#737373] text-sm">Loading...</div>
        ) : (
          <>
            {/* ── Dashboard Tab ── */}
            {activeTab === 'dashboard' && stats && (
              <div>
                <h2 className="text-[20px] font-bold mb-6">Dashboard</h2>

                {/* Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                  {[
                    { label: 'Total Revenue', value: `₹${(stats.totalRevenue / 100).toLocaleString()}`, icon: DollarSign, color: 'text-green-600' },
                    { label: 'Total Orders', value: stats.totalOrders, icon: ShoppingCart, color: 'text-blue-600' },
                    { label: 'Products', value: stats.totalProducts, icon: Package, color: 'text-purple-600' },
                    { label: 'Low Stock', value: stats.lowStock, icon: AlertCircle, color: 'text-red-600' },
                  ].map(stat => {
                    const Icon = stat.icon;
                    return (
                      <div key={stat.label} className="bg-white p-4 border border-[#d4d4d4]">
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-xs text-[#737373] uppercase tracking-wide">{stat.label}</p>
                          <Icon size={16} className={stat.color} />
                        </div>
                        <p className="text-2xl font-bold">{stat.value}</p>
                      </div>
                    );
                  })}
                </div>

                {/* Recent Orders */}
                <div className="bg-white border border-[#d4d4d4]">
                  <div className="px-5 py-4 border-b border-[#d4d4d4] flex items-center justify-between">
                    <h3 className="font-normal text-sm">Recent Orders</h3>
                    <button
                      onClick={() => setActiveTab('orders')}
                      className="text-xs text-[#737373] hover:text-black"
                    >
                      View all →
                    </button>
                  </div>
                  <div className="divide-y divide-[#dfdede]">
                    {stats.recentOrders.map((order: any) => (
                      <div key={order.id} className="px-5 py-3 flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">{order.orderCode}</p>
                          <p className="text-xs text-[#737373]">
                            {order.customer} · {new Date(order.date).toLocaleDateString('en-IN')}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`text-xs px-2 py-0.5 rounded font-medium ${statusColors[order.status]}`}>
                            {order.status}
                          </span>
                          <span className="text-sm font-bold">
                            ₹{(order.total / 100).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    ))}
                    {stats.recentOrders.length === 0 && (
                      <p className="px-5 py-6 text-sm text-[#737373]">No orders yet.</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* ── Products Tab ── */}
            {activeTab === 'products' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-[20px] font-bold">Products</h2>
                  <Link
                    to="/admin/products/create"
                    className="flex items-center gap-1.5 bg-black text-white text-sm px-4 py-2 hover:bg-[#737373] transition-colors"
                  >
                    <Plus size={14} />
                    Add Product
                  </Link>
                </div>

                <div className="bg-white border border-[#d4d4d4]">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-[#d4d4d4] bg-[#dfdede]">
                        <th className="text-left px-4 py-3 text-xs font-normal uppercase tracking-wide">Product</th>
                        <th className="text-left px-4 py-3 text-xs font-normal uppercase tracking-wide hidden md:table-cell">Brand</th>
                        <th className="text-left px-4 py-3 text-xs font-normal uppercase tracking-wide">Price</th>
                        <th className="text-left px-4 py-3 text-xs font-normal uppercase tracking-wide hidden sm:table-cell">Stock</th>
                        <th className="text-left px-4 py-3 text-xs font-normal uppercase tracking-wide">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#dfdede]">
                      {products.map(p => {
                        const primaryImg = p.images?.find((i: any) => i.isPrimary)?.url || p.images?.[0]?.url || '';
                        const lowestVariant = p.variants?.sort((a: any, b: any) => a.price - b.price)[0];
                        return (
                          <tr key={p.id} className="hover:bg-[#dfdede] transition-colors">
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-3">
                                <img src={primaryImg} alt={p.name} className="w-10 h-10 object-cover bg-[#dfdede] flex-shrink-0" />
                                <div>
                                  <p className="text-sm font-medium line-clamp-1">{p.name}</p>
                                  <p className="text-xs text-[#737373]">{p.subCategory}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-sm text-[#737373] hidden md:table-cell">{p.brand}</td>
                            <td className="px-4 py-3">
                              {lowestVariant && (
                                <>
                                  <p className="text-sm font-bold">₹{(lowestVariant.price / 100).toLocaleString()}</p>
                                  <p className="text-xs text-[#ef4444]">{lowestVariant.discount}% OFF</p>
                                </>
                              )}
                            </td>
                            <td className="px-4 py-3 hidden sm:table-cell">
                              <span className={`text-sm font-medium ${p.totalStock <= 2 ? 'text-[#ef4444]' : 'text-green-600'}`}>
                                {p.totalStock}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <button
                                onClick={() => handleDeleteProduct(p.id)}
                                className="text-[#737373] hover:text-[#ef4444] transition-colors"
                              >
                                <Trash2 size={14} />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                  {products.length === 0 && (
                    <p className="px-5 py-6 text-sm text-[#737373]">No products found.</p>
                  )}
                </div>
              </div>
            )}

            {/* ── Orders Tab ── */}
            {activeTab === 'orders' && (
              <div>
                <h2 className="text-[20px] font-bold mb-6">Orders</h2>

                <div className="bg-white border border-[#d4d4d4]">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-[#d4d4d4] bg-[#dfdede]">
                        <th className="text-left px-4 py-3 text-xs font-normal uppercase tracking-wide">Order ID</th>
                        <th className="text-left px-4 py-3 text-xs font-normal uppercase tracking-wide hidden md:table-cell">Customer</th>
                        <th className="text-left px-4 py-3 text-xs font-normal uppercase tracking-wide hidden sm:table-cell">Date</th>
                        <th className="text-left px-4 py-3 text-xs font-normal uppercase tracking-wide hidden sm:table-cell">Payment</th>
                        <th className="text-left px-4 py-3 text-xs font-normal uppercase tracking-wide">Total</th>
                        <th className="text-left px-4 py-3 text-xs font-normal uppercase tracking-wide">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#dfdede]">
                      {orders.map(order => (
                        <tr key={order.id} className="hover:bg-[#dfdede] transition-colors">
                          <td className="px-4 py-3 text-sm font-medium">{order.orderCode}</td>
                          <td className="px-4 py-3 text-sm text-[#737373] hidden md:table-cell">{order.customer}</td>
                          <td className="px-4 py-3 text-xs text-[#737373] hidden sm:table-cell">
                            {new Date(order.date).toLocaleDateString('en-IN')}
                          </td>
                          <td className="px-4 py-3 text-xs hidden sm:table-cell">
                            <span className="uppercase font-medium">{order.paymentMethod}</span>
                            <span className="text-[#737373]"> · {order.paymentStatus}</span>
                          </td>
                          <td className="px-4 py-3 text-sm font-bold">
                            ₹{(order.total / 100).toLocaleString()}
                          </td>
                          <td className="px-4 py-3">
                            <select
                              value={order.orderStatus}
                              onChange={e => handleOrderStatusChange(order.id, e.target.value)}
                              className={`text-xs px-2 py-1 rounded font-medium border-0 outline-none cursor-pointer ${statusColors[order.orderStatus]}`}
                            >
                              {['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map(s => (
                                <option key={s} value={s}>{s}</option>
                              ))}
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {orders.length === 0 && (
                    <p className="px-5 py-6 text-sm text-[#737373]">No orders yet.</p>
                  )}
                </div>
              </div>
            )}

            {/* ── Inventory Tab ── */}
            {activeTab === 'inventory' && (
              <div>
                <h2 className="text-[20px] font-bold mb-6">Inventory Management</h2>

                {products.some((p: any) => p.totalStock <= 2) && (
                  <div className="bg-red-50 border border-[#ef4444] px-4 py-3 mb-6 flex items-center gap-2 text-sm text-[#ef4444]">
                    <AlertCircle size={16} />
                    {products.filter((p: any) => p.totalStock <= 2).length} product(s) with low stock
                  </div>
                )}

                <div className="bg-white border border-[#d4d4d4]">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-[#d4d4d4] bg-[#dfdede]">
                        <th className="text-left px-4 py-3 text-xs font-normal uppercase tracking-wide">Product</th>
                        <th className="text-left px-4 py-3 text-xs font-normal uppercase tracking-wide">Variant</th>
                        <th className="text-left px-4 py-3 text-xs font-normal uppercase tracking-wide">Stock</th>
                        <th className="text-left px-4 py-3 text-xs font-normal uppercase tracking-wide">Update</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#dfdede]">
                      {products.flatMap((p: any) =>
                        p.variants.map((v: any) => (
                          <tr key={v.id} className={`hover:bg-[#dfdede] ${v.stock <= 2 ? 'bg-red-50' : ''}`}>
                            <td className="px-4 py-3">
                              <p className="text-sm font-medium line-clamp-1 max-w-[200px]">{p.name}</p>
                              <p className="text-xs text-[#737373]">{p.brand}</p>
                            </td>
                            <td className="px-4 py-3 text-xs text-[#737373]">
                              {v.size} · {v.color}
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${v.stock === 0 ? 'bg-red-500' : v.stock <= 2 ? 'bg-yellow-500' : 'bg-green-500'}`} />
                                <span className={`text-sm font-bold ${v.stock <= 2 ? 'text-[#ef4444]' : 'text-green-600'}`}>
                                  {v.stock}
                                </span>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-1">
                                <button
                                  onClick={() => handleStockUpdate(v.id, Math.max(0, v.stock - 1))}
                                  className="w-6 h-6 border border-[#d4d4d4] flex items-center justify-center text-sm hover:border-black"
                                >
                                  −
                                </button>
                                <input
                                  type="number"
                                  value={v.stock}
                                  min={0}
                                  onChange={e => handleStockUpdate(v.id, parseInt(e.target.value) || 0)}
                                  className="w-12 text-center text-sm border border-[#d4d4d4] py-0.5 outline-none"
                                />
                                <button
                                  onClick={() => handleStockUpdate(v.id, v.stock + 1)}
                                  className="w-6 h-6 border border-[#d4d4d4] flex items-center justify-center text-sm hover:border-black"
                                >
                                  +
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}