import type { Metadata } from 'next';
import ProductGrid from '@/components/product/ProductGrid';

export const metadata: Metadata = {
  title: 'Leather Craft Workspace — Lighting, Workbench & Protection',
  description: 'Build your leather workshop with craft lamps, desk mats, workbench accessories, aprons, and finger protectors for safe and comfortable leather crafting.',
  keywords: ['leather workbench', 'craft lamp', 'leather apron', 'desk mat', 'workshop setup'],
  alternates: { canonical: '/shop/workspace/' },
};

export default function WorkspacePage() {
  return <ProductGrid category="Workspace" title="Workspace Setup" />;
}
