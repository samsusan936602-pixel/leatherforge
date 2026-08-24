'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import { useCartStore } from '@/lib/store/cartStore';

export default function CheckoutReturnClient() {
  const clearCart = useCartStore((state) => state.clearCart);

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className="min-h-screen bg-cream px-4 pt-20">
      <div className="mx-auto flex max-w-xl flex-col items-center py-20 text-center">
        <CheckCircle size={44} className="mb-5 text-brass-gold" />
        <h1 className="font-serif text-3xl font-bold text-forge-black">Payment received</h1>
        <p className="mt-3 text-sm leading-relaxed text-warm-gray">
          Thank you for your order. Stripe has confirmed the payment, and a receipt will be sent
          to the email address entered at checkout.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/shop" className="btn-brass rounded-lg px-6 py-3 text-sm">
            Continue shopping
          </Link>
          <Link
            href="/account"
            className="rounded-lg border border-warm-gray/30 px-6 py-3 text-sm hover:bg-white"
          >
            View account
          </Link>
        </div>
      </div>
    </div>
  );
}
