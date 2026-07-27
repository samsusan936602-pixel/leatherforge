'use client';

import Image from 'next/image';

const PAYMENT_METHODS = [
  { name: 'Visa', src: '/images/payment/visa.svg' },
  { name: 'Mastercard', src: '/images/payment/mastercard.svg' },
  { name: 'American Express', src: '/images/payment/american-express.svg' },
  { name: 'Discover', src: '/images/payment/discover.svg' },
  { name: 'PayPal', src: '/images/payment/paypal.svg' },
  { name: 'Apple Pay', src: '/images/payment/apple-pay.svg' },
  { name: 'Google Pay', src: '/images/payment/google-pay.svg' },
] as const;

export default function PaymentIcons() {
  return (
    <div
      className="flex flex-col items-center gap-2 md:items-end"
      aria-label="Accepted payment methods"
    >
      <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-cream/45">
        Accepted payments
      </span>
      <div className="flex max-w-sm flex-wrap justify-center gap-1.5 md:justify-end">
        {PAYMENT_METHODS.map((method) => (
          <span
            key={method.name}
            title={method.name}
            className="flex h-8 w-11 items-center justify-center rounded-md border border-white/15 bg-white shadow-sm"
          >
            <Image
              src={method.src}
              alt={method.name}
              width={28}
              height={28}
              className="h-7 w-7 object-contain"
            />
          </span>
        ))}
      </div>
    </div>
  );
}
