'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { AlertCircle, Loader2, Lock } from 'lucide-react';
import { loadStripe, type StripeEmbeddedCheckout } from '@stripe/stripe-js';
import { useCartStore } from '@/lib/store/cartStore';
import { apiClient } from '@/lib/api/client';
import { calculateShipping, formatPrice } from '@/lib/utils/cn';

const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
const stripePromise = publishableKey ? loadStripe(publishableKey) : null;

export default function CheckoutPage() {
  const { items, getSubtotal } = useCartStore();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const checkoutRef = useRef<StripeEmbeddedCheckout | null>(null);

  const subtotal = getSubtotal();
  const shipping = calculateShipping(subtotal);
  const estimatedTotal = subtotal + shipping;
  const checkoutKey = useMemo(
    () =>
      items
        .map((item) => `${item.productId}:${item.variant ?? ''}:${item.quantity}`)
        .join('|'),
    [items],
  );

  useEffect(() => {
    let mounted = true;

    async function mountEmbeddedCheckout() {
      if (items.length === 0) {
        setLoading(false);
        return;
      }

      if (!stripePromise) {
        setError('Secure checkout is temporarily unavailable. Please contact support.');
        setLoading(false);
        return;
      }

      checkoutRef.current?.destroy();
      checkoutRef.current = null;
      setError('');
      setLoading(true);

      try {
        const stripe = await stripePromise;
        if (!stripe || !mounted) return;

        const session = await apiClient.createCheckoutSession({ items });
        if (!mounted) return;

        const checkout = await stripe.createEmbeddedCheckoutPage({
          clientSecret: session.clientSecret,
        });

        if (!mounted) {
          checkout.destroy();
          return;
        }

        checkout.mount('#stripe-embedded-checkout');
        checkoutRef.current = checkout;
      } catch {
        if (mounted) {
          setError('We could not start secure checkout. Please refresh or contact support.');
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    void mountEmbeddedCheckout();

    return () => {
      mounted = false;
      checkoutRef.current?.destroy();
      checkoutRef.current = null;
    };
  }, [checkoutKey, items]);

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-cream pt-20 flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-warm-gray mb-4">Your cart is empty</p>
          <Link href="/shop" className="btn-brass px-6 py-2 rounded-lg text-sm">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="font-serif text-3xl font-bold text-forge-black">Checkout</h1>
          <p className="mt-2 flex items-center gap-2 text-sm text-warm-gray">
            <Lock size={15} className="text-brass-gold" />
            Stripe securely collects your email, U.S. shipping address, tax, and payment details.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
          <section className="rounded-xl bg-white p-4 shadow-sm sm:p-6">
            {loading && (
              <div className="flex min-h-[360px] items-center justify-center text-sm text-warm-gray">
                <Loader2 size={18} className="mr-2 animate-spin text-brass-gold" />
                Loading secure checkout
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="mb-4 flex gap-2 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                <AlertCircle className="mt-0.5 flex-shrink-0" size={18} />
                <p>{error}</p>
              </div>
            )}

            <div id="stripe-embedded-checkout" className={loading ? 'hidden' : ''} />
          </section>

          <aside className="rounded-xl bg-white p-6 shadow-sm lg:sticky lg:top-24 lg:self-start">
            <h2 className="mb-4 font-serif text-lg font-bold">Order Summary</h2>
            <div className="mb-3 max-h-56 space-y-3 overflow-y-auto">
              {items.map((item) => (
                <div key={`${item.productId}-${item.variant}`} className="flex gap-3 text-xs">
                  <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded bg-cream">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      loading="lazy"
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-forge-black">{item.name}</p>
                    <p className="text-warm-gray">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-medium text-saddle-brown">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-2 border-t pt-3 text-sm">
              <div className="flex justify-between">
                <span className="text-warm-gray">Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-warm-gray">Shipping</span>
                <span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-warm-gray">Tax</span>
                <span className="text-right text-warm-gray">Calculated by Stripe</span>
              </div>
            </div>

            <div className="mt-3 flex items-baseline justify-between border-t pt-3">
              <span className="font-bold">Estimated total</span>
              <span className="font-serif text-xl font-bold text-saddle-brown">
                {formatPrice(estimatedTotal)}
              </span>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
