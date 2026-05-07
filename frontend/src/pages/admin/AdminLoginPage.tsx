// src/pages/admin/AdminLoginPage.tsx

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { adminLogin } from '../../services/api';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await adminLogin(email, password);
      navigate('/admin/dashboard');
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">

      {/* ── LEFT: Brand Panel ── */}
      <div className="hidden md:flex bg-black flex-col justify-between p-12 min-h-screen">

        {/* Logo */}
        <span className="text-white text-[20px] font-medium tracking-[0.2em]">LUXE</span>

        {/* Editorial */}
        <div>
          <p className="text-[11px] text-white/35 tracking-[0.15em] uppercase mb-4">
            Admin Panel
          </p>
          <h1 className="text-[38px] font-medium text-white leading-[1.15] tracking-[0.02em] mb-6">
            Manage your<br />store with<br />precision.
          </h1>
          <p className="text-[13px] text-white/40 leading-relaxed max-w-[280px]">
            Products, orders, inventory — all in one place. Built for speed and control.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-px bg-white/10">
          {[
            { value: '15+', label: 'Products' },
            { value: 'COD', label: 'Ready' },
            { value: 'IN', label: 'Pan India' },
          ].map(stat => (
            <div key={stat.label} className="bg-black px-2 py-5">
              <p className="text-[22px] font-medium text-white mb-1">{stat.value}</p>
              <p className="text-[11px] text-white/35 tracking-[0.05em]">{stat.label}</p>
            </div>
          ))}
        </div>

      </div>

      {/* ── RIGHT: Form ── */}
      <div className="bg-[#e8e7e7] flex flex-col justify-center px-8 md:px-14 py-12 min-h-screen">
        <div className="max-w-[340px] w-full">

          {/* Mobile logo */}
          <span className="md:hidden block text-black text-[20px] font-medium tracking-[0.2em] mb-10">
            LUXE
          </span>

          <p className="text-[11px] text-[#737373] tracking-[0.12em] uppercase mb-1">
            Welcome back
          </p>
          <h2 className="text-[24px] font-medium text-black tracking-[0.02em] mb-10">
            Sign in
          </h2>

          <form onSubmit={handleLogin} className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-[11px] text-[#737373] tracking-[0.08em] uppercase mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="admin@luxe.in"
                required
                className="w-full border border-[#d4d4d4] bg-white px-4 py-3 text-[13px] text-black outline-none focus:border-black transition-colors tracking-[0.03em]"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-[11px] text-[#737373] tracking-[0.08em] uppercase mb-2">
                Password
              </label>
              <div className="flex border border-[#d4d4d4] bg-white focus-within:border-black transition-colors">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="flex-1 bg-transparent px-4 py-3 text-[13px] text-black outline-none tracking-[0.08em] min-w-0"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(p => !p)}
                  className="px-4 text-[#737373] hover:text-black transition-colors"
                >
                  {showPassword
                    ? <EyeOff size={15} strokeWidth={1.5} />
                    : <Eye size={15} strokeWidth={1.5} />
                  }
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <p className="text-[12px] text-[#ef4444] bg-red-50 border border-[#ef4444] px-3 py-2">
                {error}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-3.5 text-[12px] tracking-[0.12em] uppercase hover:bg-[#737373] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? 'Signing in...' : 'Sign In →'}
            </button>

          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-[#d4d4d4]" />
            <span className="text-[11px] text-[#aaa] tracking-[0.05em]">secure access</span>
            <div className="flex-1 h-px bg-[#d4d4d4]" />
          </div>

          {/* Trust row */}
          <div className="flex items-center justify-center gap-5 text-[#aaa]">
            {[
              { label: 'Encrypted' },
              { label: 'JWT Auth' },
              { label: 'Private' },
            ].map((item, i) => (
              <div key={item.label} className="flex items-center gap-5">
                <span className="text-[11px] tracking-[0.04em]">{item.label}</span>
                {i < 2 && <div className="w-[3px] h-[3px] rounded-full bg-[#d4d4d4]" />}
              </div>
            ))}
          </div>

        </div>
      </div>

    </div>
  );
}