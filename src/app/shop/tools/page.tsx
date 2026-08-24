import type { Metadata } from 'next';
import ProductGrid from '@/components/product/ProductGrid';

export const metadata: Metadata = {
  title: 'Leather Craft Tools — Cutting, Punching, Stitching & Edge',
  description: 'Professional leather craft tools: cutting knives, pricking irons, hole punches, stitching ponies, edge bevelers and more. Quality tools for leather makers.',
  keywords: ['leather cutting tools', 'leather punch', 'pricking iron', 'stitching pony', 'edge beveler', 'leather knife'],
  alternates: { canonical: '/shop/tools/' },
};

export default function ToolsPage() {
  return <ProductGrid category="Tools" title="Leather Craft Tools" />;
}
