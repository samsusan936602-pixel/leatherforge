'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useAuthStore } from '@/lib/store/authStore';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setTimeout(() => {
      if (email && password) {
        login({ id: '1', email, firstName: 'Maker', lastName: 'User' }, 'mock-token');
        router.push('/account');
      } else {
        setError('Please enter email and password.');
      }
      setLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-cream pt-20 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full"
      >
        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-brass-gold to-saddle-brown flex items-center justify-center mx-auto mb-4">
            <span className="font-serif font-bold text-dark-brown text-xl">LF</span>
          </div>
          <h1 className="font-serif text-2xl font-bold text-forge-black">Welcome Back</h1>
          <p className="text-warm-gray text-sm mt-1">Sign in to your LeatherForge account</p>
        </div>

        {error && <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg p-3 mb-4">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-forge-black block mb-1">Email</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-warm-gray" />
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" required className="w-full border border-warm-gray/30 rounded-lg pl-10 pr-4 py-2 text-sm" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-forge-black block mb-1">Password</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-warm-gray" />
              <input type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required className="w-full border border-warm-gray/30 rounded-lg pl-10 pr-10 py-2 text-sm" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-warm-gray">
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="accent-brass-gold" />
              <span className="text-warm-gray">Remember me</span>
            </label>
            <Link href="#" className="text-brass-gold hover:underline">Forgot password?</Link>
          </div>
          <button type="submit" disabled={loading} className="btn-brass w-full py-3 rounded-lg text-sm disabled:opacity-50">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="text-center text-sm text-warm-gray mt-6">
          Don&apos;t have an account? <Link href="/register" className="text-brass-gold hover:underline">Create one</Link>
        </p>
      </motion.div>
    </div>
  );
}
