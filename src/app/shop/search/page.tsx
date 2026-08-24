'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import ProductGrid from '@/components/product/ProductGrid';

function SearchContent() {
  const searchParams = useSearchParams();
  const q = searchParams.get('q') || '';

  return <ProductGrid searchQuery={q} title={`Search results for "${q}"`} />;
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream pt-20 flex items-center justify-center"><div className="text-warm-gray">Loading...</div></div>}>
      <SearchContent />
    </Suspense>
  );
}
