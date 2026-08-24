import { Suspense } from 'react';
import { pageMetadata } from '@/lib/seo/metadata';
import CheckoutReturnClient from './CheckoutReturnClient';

export const metadata = {
  ...pageMetadata.checkout,
  title: 'Order Confirmation',
  alternates: { canonical: '/checkout/return/' },
};

export default function CheckoutReturnPage() {
  return (
    <Suspense fallback={null}>
      <CheckoutReturnClient />
    </Suspense>
  );
}
