'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { useState, useEffect } from 'react';
import type { Product } from '@/lib/types';
import { formatPrice } from '@/lib/utils/cn';
import { useCartStore } from '@/lib/store/cartStore';

export default function BestSellers() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCartStore();

  useEffect(() => {
    import('@/lib/data/products.json').then((data) => {
      setProducts((data.default || data).slice(0, 8));
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const handleAddToCart = (product: Product) => {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.images[0],
    });
  };

  if (loading) {
    return (
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-warm-gray">Loading products...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-cream relative overflow-hidden">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brass-gold/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-brass-gold text-sm font-medium tracking-[0.2em] uppercase mb-2">Featured Collection</p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-forge-black">
            Tools for <span className="text-saddle-brown">Every Maker</span>
          </h2>
          <p className="text-warm-gray mt-3 max-w-xl mx-auto">
            Explore a practical selection of leathercraft tools, kits, and workshop essentials.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group"
            >
              <div className="bg-white rounded-xl overflow-hidden shadow-sm card-hover">
                {/* Image */}
                <Link href={`/product/${product.slug}`} className="block relative aspect-square overflow-hidden bg-cream">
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
                </Link>

                {/* Content */}
                <div className="p-4">
                  <p className="text-xs text-warm-gray uppercase tracking-wider mb-1">{product.subcategory}</p>
                  <Link href={`/product/${product.slug}`}>
                    <h3 className="font-medium text-forge-black text-sm md:text-base mb-1 line-clamp-2 hover:text-saddle-brown transition-colors">
                      {product.name}
                    </h3>
                  </Link>

                  {/* Price + Add */}
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-bold text-saddle-brown">{formatPrice(product.price)}</span>
                      {product.compareAtPrice && (
                        <span className="text-xs text-warm-gray line-through ml-2">{formatPrice(product.compareAtPrice)}</span>
                      )}
                    </div>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="w-8 h-8 rounded-full bg-dark-brown text-cream flex items-center justify-center hover:bg-brass-gold hover:text-dark-brown transition-colors"
                      aria-label="Add to cart"
                    >
                      <ShoppingBag size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Link href="/shop" className="btn-outline px-8 py-3 rounded-lg text-sm inline-block">
            View All Products
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
