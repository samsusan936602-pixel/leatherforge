import type { Metadata } from 'next';
import ProductGrid from '@/components/product/ProductGrid';

export const metadata: Metadata = {
  title: 'Leather Working Accessories — Thread, Dye, Finishing',
  description: 'Leather working accessories: waxed thread, edge paint, leather dye, marking tools, measuring tools, and finishing supplies for leather crafters.',
  keywords: ['leather thread', 'leather dye', 'edge paint', 'leather accessories', 'leather finishing'],
  alternates: { canonical: '/shop/accessories/' },
};

export default function AccessoriesPage() {
  return <ProductGrid category="Accessories" title="Leather Working Accessories" />;
}
