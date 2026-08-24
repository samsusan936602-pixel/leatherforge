'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'framer-motion';
import PaymentIcons from '@/components/layout/PaymentIcons';
import { apiClient } from '@/lib/api/client';

const FOOTER_LINKS = {
  Shop: [
    { label: 'Tools', href: '/shop/tools' },
    { label: 'Starter Kits', href: '/shop/starter-kits' },
    { label: 'Storage', href: '/shop/storage' },
    { label: 'Accessories', href: '/shop/accessories' },
    { label: 'Workspace', href: '/shop/workspace' },
  ],
  Learn: [
    { label: 'Beginner Guide', href: '/learn' },
    { label: 'Tutorials', href: '/learn' },
    { label: 'Projects', href: '/learn' },
    { label: 'Maker Gallery', href: '/community' },
  ],
  Support: [
    { label: 'FAQ', href: '/faq' },
    { label: 'About Us', href: '/about' },
    { label: 'Contact Support', href: 'mailto:support@christkoonce.com' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '/policies/privacy' },
    { label: 'Cookie Policy', href: '/policies/cookie' },
    { label: 'Terms of Service', href: '/policies/terms' },
    { label: 'Return Policy', href: '/policies/returns' },
    { label: 'Shipping Info', href: '/policies/shipping' },
    { label: 'Warranty', href: '/policies/warranty' },
  ],
};

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle');
  const [newsletterMessage, setNewsletterMessage] = useState('');

  const handleNewsletterSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNewsletterStatus('submitting');
    setNewsletterMessage('');

    try {
      const result = await apiClient.subscribeNewsletter(newsletterEmail);
      setNewsletterStatus('success');
      setNewsletterMessage(result.message || 'You are subscribed. Welcome to the maker community!');
      setNewsletterEmail('');
    } catch {
      setNewsletterStatus('error');
      setNewsletterMessage('Subscription is unavailable right now. Please try again later.');
    }
  };

  return (
    <footer className="bg-dark-brown text-cream relative overflow-hidden">
      {/* Top texture bar */}
      <div className="h-1 bg-gradient-to-r from-transparent via-brass-gold to-transparent" />

      {/* Newsletter */}
      <div className="border-b border-saddle-brown/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto"
          >
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-cream mb-3">
              Join the <span className="text-brass-gold">Maker Community</span>
            </h3>
            <p className="text-cream/60 text-sm mb-6">
              Get crafting tips, new tool alerts, and exclusive maker offers.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={newsletterEmail}
                  onChange={(event) => {
                    setNewsletterEmail(event.target.value);
                    if (newsletterStatus !== 'idle') {
                      setNewsletterStatus('idle');
                      setNewsletterMessage('');
                    }
                  }}
                  placeholder="your@email.com"
                  autoComplete="email"
                  aria-describedby="newsletter-status"
                  className="flex-1 bg-cream/10 border border-saddle-brown/30 rounded-lg px-4 py-3 text-cream placeholder:text-cream/40 focus:outline-none focus:border-brass-gold text-sm"
                  required
                />
                <button
                  type="submit"
                  disabled={newsletterStatus === 'submitting'}
                  className="btn-brass px-6 py-3 rounded-lg text-sm whitespace-nowrap disabled:cursor-wait disabled:opacity-60"
                >
                  {newsletterStatus === 'submitting' ? 'Subscribing…' : 'Subscribe'}
                </button>
              </div>
              <p
                id="newsletter-status"
                aria-live="polite"
                className={`mt-3 min-h-5 text-sm ${
                  newsletterStatus === 'error' ? 'text-red-300' : 'text-cream/70'
                }`}
              >
                {newsletterMessage}
              </p>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4 lg:grid-cols-[minmax(0,1.45fr)_repeat(4,minmax(0,1fr))] lg:gap-x-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1 lg:pr-8">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brass-gold to-saddle-brown flex items-center justify-center">
                <span className="font-serif font-bold text-dark-brown text-lg">LF</span>
              </div>
              <span className="font-serif text-xl font-bold text-cream">
                Leather<span className="text-brass-gold">Forge</span>
              </span>
            </div>
            <p className="text-cream/60 text-sm mb-4 max-w-xs">
              Professional tools, kits & accessories for leather craft enthusiasts. Craft with your hands.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-serif text-sm font-bold text-brass-gold uppercase tracking-wider mb-4">
                {title}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-cream/60 hover:text-cream text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Payment + Legal */}
        <div className="mt-10 border-t border-saddle-brown/20 pt-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl text-center text-xs leading-relaxed text-cream/55 sm:text-left">
      <p className="text-cream/70">
        © {new Date().getFullYear()} CHRISTKOONCE LLC, doing business as LeatherForge. All rights reserved.
      </p>
              <p className="mt-1">
                <span className="font-medium text-cream/85">Operated by CHRISTKOONCE LLC</span>
                {' · '}5152 N Edgewood Dr Ste 1000, Provo, UT 84604 ·{' '}
                <a href="mailto:support@christkoonce.com" className="underline decoration-cream/30 underline-offset-2 hover:text-cream">support@christkoonce.com</a>
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-cream/55 sm:justify-start lg:justify-end">
              <Link href="/policies/privacy" className="hover:text-cream">Privacy</Link>
              <Link href="/policies/cookie" className="hover:text-cream">Cookies</Link>
              <Link href="/policies/terms" className="hover:text-cream">Terms</Link>
              <Link href="/policies/returns" className="hover:text-cream">Returns</Link>
              <Link href="/policies/shipping" className="hover:text-cream">Shipping</Link>
              <Link href="/policies/warranty" className="hover:text-cream">Warranty</Link>
              <Link href="/faq" className="hover:text-cream">FAQ</Link>
            </div>
            </div>
          <div className="mt-5 flex justify-center border-t border-saddle-brown/15 pt-5 sm:justify-end">
            <PaymentIcons />
          </div>
        </div>
      </div>
    </footer>
  );
}
