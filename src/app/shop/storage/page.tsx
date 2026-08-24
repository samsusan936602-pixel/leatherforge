import type { Metadata } from 'next';
import ProductGrid from '@/components/product/ProductGrid';

export const metadata: Metadata = {
  title: 'Leather Tool Storage & Organization',
  description: 'Tool rolls, organizers, and storage solutions for leather craft tools. Keep your workspace organized with canvas and leather tool rolls.',
  keywords: ['leather tool roll', 'tool organizer', 'leather tool storage', 'craft tool organizer'],
  alternates: { canonical: '/shop/storage/' },
};

export default function StoragePage() {
  return <ProductGrid category="Storage" title="Tool Storage & Organization" />;
}
