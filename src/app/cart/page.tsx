'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Plus, Minus, X, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/lib/store/cartStore';
import { formatPrice, calculateShipping } from '@/lib/utils/cn';

export default function CartPage() {
  const { items, updateQuantity, removeItem, getSubtotal, clearCart } = useCartStore();
  const subtotal = getSubtotal();
  const shipping = calculateShipping(subtotal);
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-cream pt-20 flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag size={64} className="mx-auto text-warm-gray/30 mb-4" />
          <h1 className="font-serif text-2xl font-bold text-forge-black mb-2">Your cart is empty</h1>
          <p className="text-warm-gray mb-6">Start crafting with our professional leather tools.</p>
          <Link href="/shop" className="btn-brass px-8 py-3 rounded-lg text-sm inline-block">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="font-serif text-3xl font-bold text-forge-black mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, i) => (
              <motion.div
                key={`${item.productId}-${item.variant}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-xl p-4 shadow-sm flex gap-4"
              >
                <div className="w-24 h-24 rounded-lg overflow-hidden bg-cream flex-shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img loading="lazy" src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <Link href={`/product/${item.slug}`}>
                        <h3 className="font-medium text-forge-black hover:text-saddle-brown">{item.name}</h3>
                      </Link>
                      {item.variant && <p className="text-xs text-warm-gray mt-1">{item.variant}</p>}
                    </div>
                    <button onClick={() => removeItem(item.productId, item.variant)} className="text-warm-gray hover:text-red-600">
                      <X size={18} />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-warm-gray/30 rounded-lg">
                      <button onClick={() => updateQuantity(item.productId, item.quantity - 1, item.variant)} className="px-2 py-1 hover:bg-cream">
                        <Minus size={14} />
                      </button>
                      <span className="px-3 text-sm font-medium">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.productId, item.quantity + 1, item.variant)} className="px-2 py-1 hover:bg-cream">
                        <Plus size={14} />
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-saddle-brown">{formatPrice(item.price * item.quantity)}</p>
                      <p className="text-xs text-warm-gray">{formatPrice(item.price)} each</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
            <button onClick={clearCart} className="text-sm text-warm-gray hover:text-red-600">Clear cart</button>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-sm sticky top-24">
              <h2 className="font-serif text-lg font-bold text-forge-black mb-4">Order Summary</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-warm-gray">Subtotal</span>
                  <span className="font-medium text-forge-black">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-warm-gray">Shipping</span>
                  <span className="font-medium text-forge-black">{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-warm-gray">Tax</span>
                  <span className="text-warm-gray">Calculated at checkout</span>
                </div>
              </div>
              <div className="border-t border-warm-gray/20 mt-4 pt-4">
                <div className="flex justify-between items-baseline">
                  <span className="font-serif text-lg font-bold text-forge-black">Total</span>
                  <span className="font-serif text-2xl font-bold text-saddle-brown">{formatPrice(total)}</span>
                </div>
              </div>
              <Link href="/checkout" className="btn-brass w-full py-3 rounded-lg text-sm text-center block mt-6 flex items-center justify-center gap-2">
                Proceed to Checkout <ArrowRight size={16} />
              </Link>
              <Link href="/shop" className="block text-center text-sm text-warm-gray hover:text-forge-black mt-3">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
