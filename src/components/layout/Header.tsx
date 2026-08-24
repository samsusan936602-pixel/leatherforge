'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Search, ShoppingBag, User } from 'lucide-react';
import { useCartStore } from '@/lib/store/cartStore';
import { useUIStore } from '@/lib/store/uiStore';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop', children: [
    { label: 'Tools', href: '/shop/tools' },
    { label: 'Starter Kits', href: '/shop/starter-kits' },
    { label: 'Storage', href: '/shop/storage' },
    { label: 'Accessories', href: '/shop/accessories' },
    { label: 'Workspace', href: '/shop/workspace' },
  ]},
  { label: 'Learn', href: '/learn' },
  { label: 'Community', href: '/community' },
  { label: 'About', href: '/about' },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const { items, toggleCart } = useCartStore();
  const { mobileMenuOpen, toggleMobileMenu, searchOpen, toggleSearch } = useUIStore();

  const cartCount = items.reduce((sum, i) => sum + i.quantity, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    toggleSearch(false);
    setSearchValue('');
  }, [pathname, toggleSearch]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-dark-brown/95 backdrop-blur-md shadow-lg py-2'
            : 'bg-dark-brown py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brass-gold to-saddle-brown flex items-center justify-center transform group-hover:rotate-12 transition-transform">
                <span className="font-serif font-bold text-dark-brown text-lg">LF</span>
              </div>
              <span className="font-serif text-xl font-bold text-cream tracking-wide">
                Leather<span className="text-brass-gold">Forge</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => link.children && setShopOpen(true)}
                  onMouseLeave={() => link.children && setShopOpen(false)}
                >
                  <Link
                    href={link.href}
                    className="text-cream/90 hover:text-brass-gold text-sm font-medium tracking-wide transition-colors uppercase"
                  >
                    {link.label}
                  </Link>
                  <AnimatePresence>
                    {link.children && shopOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 pt-4 w-56"
                      >
                        <div className="bg-dark-brown border border-saddle-brown/30 rounded-lg shadow-xl overflow-hidden">
                          {link.children.map((child) => (
                            <Link
                              key={child.label}
                              href={child.href}
                              className="block px-4 py-3 text-cream/80 hover:text-brass-gold hover:bg-charcoal transition-colors text-sm"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3 sm:gap-4">
              <button
                onClick={() => toggleSearch()}
                className="text-cream/90 hover:text-brass-gold transition-colors"
                aria-label="Search"
              >
                <Search size={20} />
              </button>
              <Link
                href="/account"
                className="text-cream/90 hover:text-brass-gold transition-colors hidden sm:block"
                aria-label="Account"
              >
                <User size={20} />
              </Link>
              <button
                onClick={() => toggleCart()}
                className="relative text-cream/90 hover:text-brass-gold transition-colors"
                aria-label="Cart"
              >
                <ShoppingBag size={20} />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 bg-brass-gold text-dark-brown text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </button>
              <button
                onClick={() => toggleMobileMenu()}
                className="lg:hidden text-cream/90 hover:text-brass-gold transition-colors"
                aria-label="Menu"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <AnimatePresence>
            {searchOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden mt-3"
              >
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (searchValue.trim()) {
                      toggleSearch(false);
                      router.push(`/shop/search?q=${encodeURIComponent(searchValue.trim())}`);
                    }
                  }}
                  className="flex gap-2"
                >
                  <label htmlFor="site-search" className="sr-only">
                    Search products
                  </label>
                  <input
                    id="site-search"
                    type="text"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    placeholder="Search for tools, kits, accessories..."
                    className="flex-1 bg-cream/10 border border-saddle-brown/30 rounded-lg px-4 py-2 text-cream placeholder:text-cream/50 focus:outline-none focus:border-brass-gold"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="btn-brass px-6 py-2 rounded-lg text-sm"
                  >
                    Search
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-forge-black/60" onClick={() => toggleMobileMenu(false)} />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="absolute right-0 top-0 bottom-0 w-80 bg-dark-brown overflow-y-auto pt-20 px-6"
            >
              {NAV_LINKS.map((link) => (
                <div key={link.label} className="mb-4">
                  <Link
                    href={link.href}
                    onClick={() => toggleMobileMenu(false)}
                    className="block text-cream hover:text-brass-gold text-lg font-medium py-2"
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <div className="ml-4 mt-1 space-y-1">
                      {link.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          onClick={() => toggleMobileMenu(false)}
                          className="block text-cream/70 hover:text-brass-gold text-sm py-1"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link
                href="/account"
                onClick={() => toggleMobileMenu(false)}
                className="block text-cream hover:text-brass-gold text-lg font-medium py-2"
              >
                Account
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
