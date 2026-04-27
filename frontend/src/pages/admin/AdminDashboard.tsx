import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, LogOut, Plus, Edit2, Trash2, Eye, DollarSign, AlertCircle } from 'lucide-react';
import { products as initialProducts } from '../../data/products';

type Tab = 'dashboard' | 'products' | 'orders' | 'inventory';

const mockOrders = [
  { id: 'LUXE4XK9P2', customer: 'Rahul Sharma', items: 1, total: 2299, status: 'shipped', date: '14 Jan 2026' },
  { id: 'LUXEA1B2C3', customer: 'Priya Patel', items: 2, total: 4098, status: 'delivered', date: '13 Jan 2026' },
  { id: 'LUXEX9Y8Z7', customer: 'Arjun Singh', items: 1, total: 1799, status: 'processing', date: '14 Jan 2026' },
  { id: 'LUXEK3L4M5', customer: 'Sneha Gupta', items: 3, total: 5847, status: 'pending', date: '14 Jan 2026' },
  { id: 'LUXEN6O7P8', customer: 'Vikram Rao', items: 1, total: 2499, status: 'shipped', date: '12 Jan 2026' },
];

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  processing: 'bg-blue-100 text-blue-800',
  shipped: 'bg-purple-100 text-purple-800',
  delivered: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
};

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [products, setProducts] = useState(initialProducts);
  const [orders, setOrders] = useState(mockOrders);
  const navigate = useNavigate();

  const isAdmin = localStorage.getItem('LUXE-admin') === 'true';

  if (!isAdmin) {
    navigate('/admin');
    return null;
  }

  const handleLogout = () => {
    localStorage.removeItem('LUXE-admin');
    navigate('/admin');
  };

  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const totalOrders = orders.length;
  const lowStock = products.filter(p => p.stock <= 2).length;

  const updateOrderStatus = (id: string, status: string) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  };

  const updateStock = (id: string, stock: number) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, stock } : p));
  };

  const deleteProduct = (id: string) => {
    if (confirm('Delete this product?')) {
      setProducts(prev => prev.filter(p => p.id !== id));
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
      {/* Sidebar */}
      <aside className="w-52 bg-black text-white flex flex-col fixed left-0 top-0 h-full z-30">
        <div className="px-5 py-5 border-b border-white/10">
          <h1 className="text-[20px] tracking-[0.06rem] font-black tracking-[0.15em]">LUXE</h1>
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

      {/* Main Content */}
      <main className="ml-52 flex-1 p-6">
        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div>
            <h2 className="text-[20px] tracking-[0.06rem] font-bold mb-6">Dashboard</h2>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString()}`, icon: DollarSign, color: 'text-green-600' },
                { label: 'Total Orders', value: totalOrders, icon: ShoppingCart, color: 'text-blue-600' },
                { label: 'Products', value: products.length, icon: Package, color: 'text-purple-600' },
                { label: 'Low Stock', value: lowStock, icon: AlertCircle, color: 'text-red-600' },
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
                <button onClick={() => setActiveTab('orders')} className="text-xs text-[#737373] hover:text-black">View all →</button>
              </div>
              <div className="divide-y divide-[#dfdede]">
                {orders.slice(0, 4).map(order => (
                  <div key={order.id} className="px-5 py-3 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">{order.id}</p>
                      <p className="text-xs text-[#737373]">{order.customer} · {order.date}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-xs px-2 py-0.5 rounded font-medium ${statusColors[order.status]}`}>
                        {order.status}
                      </span>
                      <span className="text-sm font-bold">₹{order.total.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[20px] tracking-[0.06rem] font-bold">Products</h2>
              <button className="flex items-center gap-1.5 bg-black text-white text-sm px-4 py-2 hover:bg-[#737373] transition-colors">
                <Plus size={14} />
                Add Product
              </button>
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
                  {products.map(p => (
                    <tr key={p.id} className="hover:bg-[#dfdede] transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img src={p.images[0]} alt={p.name} className="w-10 h-10 object-cover bg-[#dfdede] flex-shrink-0" />
                          <div>
                            <p className="text-sm font-medium line-clamp-1">{p.name}</p>
                            <p className="text-xs text-[#737373]">{p.size} · {p.color}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-[#737373] hidden md:table-cell">{p.brand}</td>
                      <td className="px-4 py-3">
                        <p className="text-sm font-bold">₹{p.price.toLocaleString()}</p>
                        <p className="text-xs text-[#ef4444]">{p.discount}% OFF</p>
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell">
                        <span className={`text-sm font-medium ${p.stock <= 2 ? 'text-[#ef4444]' : 'text-green-600'}`}>
                          {p.stock}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <button className="text-[#737373] hover:text-black">
                            <Edit2 size={14} />
                          </button>
                          <button
                            onClick={() => deleteProduct(p.id)}
                            className="text-[#737373] hover:text-[#ef4444]"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div>
            <h2 className="text-[20px] tracking-[0.06rem] font-bold mb-6">Orders</h2>
            <div className="bg-white border border-[#d4d4d4]">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#d4d4d4] bg-[#dfdede]">
                    <th className="text-left px-4 py-3 text-xs font-normal uppercase tracking-wide">Order ID</th>
                    <th className="text-left px-4 py-3 text-xs font-normal uppercase tracking-wide hidden md:table-cell">Customer</th>
                    <th className="text-left px-4 py-3 text-xs font-normal uppercase tracking-wide hidden sm:table-cell">Date</th>
                    <th className="text-left px-4 py-3 text-xs font-normal uppercase tracking-wide">Total</th>
                    <th className="text-left px-4 py-3 text-xs font-normal uppercase tracking-wide">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#dfdede]">
                  {orders.map(order => (
                    <tr key={order.id} className="hover:bg-[#dfdede] transition-colors">
                      <td className="px-4 py-3 text-sm font-medium">{order.id}</td>
                      <td className="px-4 py-3 text-sm text-[#737373] hidden md:table-cell">{order.customer}</td>
                      <td className="px-4 py-3 text-xs text-[#737373] hidden sm:table-cell">{order.date}</td>
                      <td className="px-4 py-3 text-sm font-bold">₹{order.total.toLocaleString()}</td>
                      <td className="px-4 py-3">
                        <select
                          value={order.status}
                          onChange={e => updateOrderStatus(order.id, e.target.value)}
                          className={`text-xs px-2 py-1 rounded font-medium border-0 outline-none cursor-pointer ${statusColors[order.status]}`}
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
            </div>
          </div>
        )}

        {/* Inventory Tab */}
        {activeTab === 'inventory' && (
          <div>
            <h2 className="text-[20px] tracking-[0.06rem] font-bold mb-6">Inventory Management</h2>

            {lowStock > 0 && (
              <div className="bg-red-50 border border-[#ef4444] px-4 py-3 mb-6 flex items-center gap-2 text-sm text-[#ef4444]">
                <AlertCircle size={16} />
                {lowStock} product{lowStock > 1 ? 's' : ''} with low stock (≤2 units)
              </div>
            )}

            <div className="bg-white border border-[#d4d4d4]">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#d4d4d4] bg-[#dfdede]">
                    <th className="text-left px-4 py-3 text-xs font-normal uppercase tracking-wide">Product</th>
                    <th className="text-left px-4 py-3 text-xs font-normal uppercase tracking-wide">SKU</th>
                    <th className="text-left px-4 py-3 text-xs font-normal uppercase tracking-wide">Stock</th>
                    <th className="text-left px-4 py-3 text-xs font-normal uppercase tracking-wide">Update</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#dfdede]">
                  {products.map(p => (
                    <tr key={p.id} className={`hover:bg-[#dfdede] ${p.stock <= 2 ? 'bg-red-50' : ''}`}>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img src={p.images[0]} alt={p.name} className="w-8 h-8 object-cover bg-[#dfdede]" />
                          <div>
                            <p className="text-sm font-medium line-clamp-1 max-w-xs">{p.name}</p>
                            <p className="text-xs text-[#737373]">{p.size}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs text-[#737373] font-mono">{p.id.toUpperCase()}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${p.stock === 0 ? 'bg-red-500' : p.stock <= 2 ? 'bg-yellow-500' : 'bg-green-500'}`} />
                          <span className={`text-sm font-bold ${p.stock <= 2 ? 'text-[#ef4444]' : 'text-green-600'}`}>
                            {p.stock} units
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => updateStock(p.id, Math.max(0, p.stock - 1))}
                            className="w-6 h-6 border border-[#d4d4d4] flex items-center justify-center text-sm hover:border-black"
                          >
                            −
                          </button>
                          <input
                            type="number"
                            value={p.stock}
                            min={0}
                            onChange={e => updateStock(p.id, parseInt(e.target.value) || 0)}
                            className="w-12 text-center text-sm border border-[#d4d4d4] py-0.5 outline-none"
                          />
                          <button
                            onClick={() => updateStock(p.id, p.stock + 1)}
                            className="w-6 h-6 border border-[#d4d4d4] flex items-center justify-center text-sm hover:border-black"
                          >
                            +
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
