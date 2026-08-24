'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, ShoppingBag } from 'lucide-react';
import type { Product } from '@/lib/types';
import { formatPrice } from '@/lib/utils/cn';
import { useCartStore } from '@/lib/store/cartStore';

interface ProductCardProps {
  product: Product;
  index: number;
  viewMode?: 'grid' | 'list';
}

export default function ProductCard({ product, index, viewMode = 'grid' }: ProductCardProps) {
  const { addItem } = useCartStore();

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.images[0],
    });
  };

  if (viewMode === 'list') {
    return (
      <motion.article
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.05 }}
        className="flex gap-4 bg-white rounded-xl overflow-hidden shadow-sm card-hover p-4"
      >
        <Link
          href={`/product/${product.slug}`}
          className="flex flex-1 min-w-0 gap-4 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass-gold"
        >
          <div className="w-32 h-32 rounded-lg overflow-hidden bg-cream flex-shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-warm-gray uppercase tracking-wider mb-1">{product.subcategory}</p>
            <h3 className="font-medium text-forge-black text-base mb-1 line-clamp-1">{product.name}</h3>
            {product.rating !== undefined && product.reviewCount !== undefined && (
              <div className="flex items-center gap-1 mb-2">
                <Star size={12} className="fill-brass-gold text-brass-gold" />
                <span className="text-xs text-warm-gray">{product.rating} ({product.reviewCount})</span>
              </div>
            )}
            <p className="text-sm text-warm-gray line-clamp-2">{product.description}</p>
          </div>
        </Link>
        <div className="flex flex-col items-end justify-between flex-shrink-0">
          <div className="text-right">
            <span className="font-bold text-saddle-brown">{formatPrice(product.price)}</span>
            {product.compareAtPrice && (
              <span className="block text-xs text-warm-gray line-through">{formatPrice(product.compareAtPrice)}</span>
            )}
          </div>
          <button
            type="button"
            onClick={handleAddToCart}
            className="px-4 py-2 bg-dark-brown text-cream rounded-lg text-xs hover:bg-brass-gold hover:text-dark-brown transition-colors flex items-center gap-1"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingBag size={14} /> Add
          </button>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="group bg-white rounded-xl overflow-hidden shadow-sm card-hover"
    >
      <Link
        href={`/product/${product.slug}`}
        className="block rounded-t-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brass-gold"
      >
        <div className="relative aspect-square overflow-hidden bg-cream">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img loading="lazy"
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {product.badge && (
            <span className="absolute top-3 left-3 bg-brass-gold text-dark-brown text-xs font-bold px-3 py-1 rounded-full">
              {product.badge}
            </span>
          )}
          {product.compareAtPrice && (
            <span className="absolute top-3 right-3 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full">
              -{Math.round((1 - product.price / product.compareAtPrice) * 100)}%
            </span>
          )}
        </div>
        <div className="px-4 pt-4">
          <p className="text-xs text-warm-gray uppercase tracking-wider mb-1">{product.subcategory}</p>
          <h3 className="font-medium text-forge-black text-sm md:text-base mb-1 line-clamp-2 group-hover:text-saddle-brown transition-colors">
            {product.name}
          </h3>
          {product.rating !== undefined && product.reviewCount !== undefined && (
            <div className="flex items-center gap-1 mb-2">
              <Star size={12} className="fill-brass-gold text-brass-gold" />
              <span className="text-xs text-warm-gray">{product.rating} ({product.reviewCount})</span>
            </div>
          )}
        </div>
      </Link>
      <div className="flex items-center justify-between px-4 pb-4 pt-2">
        <div>
          <span className="font-bold text-saddle-brown">{formatPrice(product.price)}</span>
          {product.compareAtPrice && (
            <span className="text-xs text-warm-gray line-through ml-2">{formatPrice(product.compareAtPrice)}</span>
          )}
        </div>
        <button
          type="button"
          onClick={handleAddToCart}
          className="w-8 h-8 rounded-full bg-dark-brown text-cream flex items-center justify-center hover:bg-brass-gold hover:text-dark-brown transition-colors"
          aria-label={`Add ${product.name} to cart`}
        >
          <ShoppingBag size={14} />
        </button>
      </div>
    </motion.article>
  );
}
