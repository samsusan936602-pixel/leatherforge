'use client';

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/lib/store/cartStore';
import { formatPrice } from '@/lib/utils/cn';

export default function CartDrawer() {
  const { items, isOpen, toggleCart, updateQuantity, removeItem, getSubtotal } = useCartStore();
  const subtotal = getSubtotal();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50"
        >
          <div className="absolute inset-0 bg-forge-black/60" onClick={() => toggleCart(false)} />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-cream shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="bg-dark-brown text-cream px-6 py-4 flex items-center justify-between">
              <h2 className="font-serif text-lg font-bold flex items-center gap-2">
                <ShoppingBag size={20} /> Your Cart
              </h2>
              <button onClick={() => toggleCart(false)} className="text-cream/70 hover:text-cream">
                <X size={24} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-4">
              {items.length === 0 ? (
                <div className="text-center py-16">
                  <ShoppingBag size={48} className="mx-auto text-warm-gray/40 mb-4" />
                  <p className="text-warm-gray text-sm mb-4">Your cart is empty</p>
                  <Link
                    href="/shop"
                    onClick={() => toggleCart(false)}
                    className="btn-brass px-6 py-2 rounded-lg text-sm inline-block"
                  >
                    Start Shopping
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={`${item.productId}-${item.variant}`}
                      className="flex gap-3 bg-white rounded-lg p-3 shadow-sm"
                    >
                      <div className="w-20 h-20 rounded-lg overflow-hidden bg-cream flex-shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img loading="lazy" src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-forge-black truncate">{item.name}</h3>
                        {item.variant && (
                          <p className="text-xs text-warm-gray">{item.variant}</p>
                        )}
                        <p className="text-sm font-bold text-saddle-brown mt-1">{formatPrice(item.price)}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity - 1, item.variant)}
                            className="w-7 h-7 rounded-full border border-warm-gray/30 flex items-center justify-center hover:bg-cream"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity + 1, item.variant)}
                            className="w-7 h-7 rounded-full border border-warm-gray/30 flex items-center justify-center hover:bg-cream"
                          >
                            <Plus size={14} />
                          </button>
                          <button
                            onClick={() => removeItem(item.productId, item.variant)}
                            className="ml-auto text-xs text-red-600 hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-warm-gray/20 p-4 bg-white">
                <div className="flex justify-between mb-2 text-sm">
                  <span className="text-warm-gray">Subtotal</span>
                  <span className="font-bold text-forge-black">{formatPrice(subtotal)}</span>
                </div>
                <p className="text-xs text-warm-gray mb-4">Shipping calculated at checkout</p>
                <Link
                  href="/checkout"
                  onClick={() => toggleCart(false)}
                  className="btn-brass w-full py-3 rounded-lg text-sm text-center block"
                >
                  Checkout
                </Link>
                <button
                  onClick={() => toggleCart(false)}
                  className="w-full py-2 mt-2 text-sm text-warm-gray hover:text-forge-black"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
