import type { Metadata } from 'next';
import ProductGrid from '@/components/product/ProductGrid';

export const metadata: Metadata = {
  title: 'Shop All Leather Craft Tools & Kits',
  description: 'Browse our complete collection of professional leather craft tools, starter kits, storage solutions, and workspace accessories for leather makers.',
  keywords: ['leather craft tools', 'leather working supplies', 'leather kits', 'leather tools shop'],
  alternates: { canonical: '/shop/' },
};

export default function ShopPage() {
  return <ProductGrid title="All Products" />;
}
