import type { Metadata } from 'next';
import ProductGrid from '@/components/product/ProductGrid';

export const metadata: Metadata = {
  title: 'Leather Craft Starter Kits — Beginner to Advanced',
  description: 'Complete leather craft starter kits for beginners and advanced makers. Wallet kits, belt kits, bag kits with all tools and materials included.',
  keywords: ['leather craft kit', 'leather working starter kit', 'beginner leather kit', 'DIY leather kit'],
  alternates: { canonical: '/shop/starter-kits/' },
};

export default function StarterKitsPage() {
  return <ProductGrid category="Starter Kits" title="Leather Craft Starter Kits" />;
}
