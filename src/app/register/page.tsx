'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import { useAuthStore } from '@/lib/store/authStore';

export default function RegisterPage() {
  const router = useRouter();
  const { login } = useAuthStore();
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '', confirm: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const passwordStrength = form.password.length >= 8 ? 'strong' : form.password.length >= 6 ? 'medium' : 'weak';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) { setError('Passwords do not match.'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    setLoading(true);
    setTimeout(() => {
      login({ id: '1', email: form.email, firstName: form.firstName, lastName: form.lastName }, 'mock-token');
      router.push('/account');
    }, 500);
  };

  return (
    <div className="min-h-screen bg-cream pt-20 flex items-center justify-center px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full">
        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-brass-gold to-saddle-brown flex items-center justify-center mx-auto mb-4">
            <span className="font-serif font-bold text-dark-brown text-xl">LF</span>
          </div>
          <h1 className="font-serif text-2xl font-bold text-forge-black">Create Account</h1>
          <p className="text-warm-gray text-sm mt-1">Join the LeatherForge maker community</p>
        </div>

        {error && <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg p-3 mb-4">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium text-forge-black block mb-1">First Name</label>
              <div className="relative">
                <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-warm-gray" />
                <input type="text" value={form.firstName} onChange={e => setForm({...form, firstName: e.target.value})} required className="w-full border border-warm-gray/30 rounded-lg pl-10 pr-4 py-2 text-sm" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-forge-black block mb-1">Last Name</label>
              <input type="text" value={form.lastName} onChange={e => setForm({...form, lastName: e.target.value})} required className="w-full border border-warm-gray/30 rounded-lg px-4 py-2 text-sm" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-forge-black block mb-1">Email</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-warm-gray" />
              <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required className="w-full border border-warm-gray/30 rounded-lg pl-10 pr-4 py-2 text-sm" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-forge-black block mb-1">Password</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-warm-gray" />
              <input type={showPassword ? 'text' : 'password'} value={form.password} onChange={e => setForm({...form, password: e.target.value})} required className="w-full border border-warm-gray/30 rounded-lg pl-10 pr-10 py-2 text-sm" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-warm-gray">
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {form.password && (
              <div className="mt-1 flex items-center gap-2">
                <div className="flex-1 h-1 bg-warm-gray/20 rounded-full overflow-hidden">
                  <div className={`h-full transition-all ${passwordStrength === 'strong' ? 'w-full bg-green-500' : passwordStrength === 'medium' ? 'w-2/3 bg-yellow-500' : 'w-1/3 bg-red-500'}`} />
                </div>
                <span className="text-xs text-warm-gray capitalize">{passwordStrength}</span>
              </div>
            )}
          </div>
          <div>
            <label className="text-sm font-medium text-forge-black block mb-1">Confirm Password</label>
            <input type="password" value={form.confirm} onChange={e => setForm({...form, confirm: e.target.value})} required className="w-full border border-warm-gray/30 rounded-lg px-4 py-2 text-sm" />
          </div>
          <button type="submit" disabled={loading} className="btn-brass w-full py-3 rounded-lg text-sm disabled:opacity-50">
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-sm text-warm-gray mt-6">
          Already have an account? <Link href="/login" className="text-brass-gold hover:underline">Sign in</Link>
        </p>
      </motion.div>
    </div>
  );
}
