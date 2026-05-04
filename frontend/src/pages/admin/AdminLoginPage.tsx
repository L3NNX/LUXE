// src/pages/admin/AdminLoginPage.tsx

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminLogin } from '../../services/api';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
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
    <div className="min-h-screen bg-[#dfdede] flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-sm p-8">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-black tracking-[0.15em]">LUXE</h1>
          <p className="text-xs text-[#737373] mt-1">Admin Panel</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-xs font-medium block mb-1 uppercase tracking-wide">Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              placeholder="admin@luxe.in"
              className="w-full border border-[#d4d4d4] px-4 py-2.5 text-sm outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="text-xs font-medium block mb-1 uppercase tracking-wide">Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              placeholder="••••••••"
              className="w-full border border-[#d4d4d4] px-4 py-2.5 text-sm outline-none focus:border-black"
            />
          </div>

          {error && (
            <p className="text-xs text-[#ef4444] bg-red-50 px-3 py-2 border border-[#ef4444]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-3 text-sm font-medium hover:bg-[#737373] transition-colors disabled:opacity-60"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}