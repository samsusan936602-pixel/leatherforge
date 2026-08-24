'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Star, ShoppingBag, Minus, Plus, ChevronRight, Truck, Shield, RefreshCw } from 'lucide-react';
import type { Product } from '@/lib/types';
import { formatPrice } from '@/lib/utils/cn';
import { useCartStore } from '@/lib/store/cartStore';

export default function ProductDetailClient() {
  const params = useParams();
  const slug = params.slug as string;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const { addItem } = useCartStore();

  useEffect(() => {
    import('@/lib/data/products.json').then((data) => {
      const all = (data.default || data) as Product[];
      const found = all.find((p) => p.slug === slug);
      if (found) {
        setProduct(found);
        const related = all.filter((p) => p.category === found.category && p.slug !== slug).slice(0, 4);
        setRelatedProducts(related);
      }
      setLoading(false);
    });
  }, [slug]);

  const handleAddToCart = () => {
    if (!product) return;
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.images[0],
    }, quantity);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center pt-20">
        <div className="text-warm-gray">Loading...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center pt-20">
        <div className="text-center">
          <p className="text-warm-gray mb-4">Product not found.</p>
          <Link href="/shop" className="btn-brass px-6 py-2 rounded-lg text-sm">Back to Shop</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center gap-2 text-sm text-warm-gray">
          <Link href="/" className="hover:text-brass-gold">Home</Link>
          <ChevronRight size={14} />
          <Link href="/shop" className="hover:text-brass-gold">Shop</Link>
          <ChevronRight size={14} />
          <span className="text-forge-black">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="aspect-square rounded-xl overflow-hidden bg-white shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img loading="lazy" src={product.images[activeImage]} alt={product.name} className="w-full h-full object-cover" />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((img, i) => (
                  <button key={i} onClick={() => setActiveImage(i)} className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${activeImage === i ? 'border-brass-gold' : 'border-transparent'}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img loading="lazy" src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}>
            {product.badge && (
              <span className="inline-block bg-brass-gold text-dark-brown text-xs font-bold px-3 py-1 rounded-full mb-3">{product.badge}</span>
            )}
            <h1 className="font-serif text-2xl md:text-3xl font-bold text-forge-black mb-3">{product.name}</h1>
            {product.rating !== undefined && product.reviewCount !== undefined && (
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[1,2,3,4,5].map((s) => (
                    <Star key={s} size={16} className={s <= Math.round(product.rating ?? 0) ? 'fill-brass-gold text-brass-gold' : 'text-warm-gray/30'} />
                  ))}
                </div>
                <span className="text-sm text-warm-gray">{product.rating} ({product.reviewCount} reviews)</span>
              </div>
            )}
            <div className="flex items-center gap-3 mb-6">
              <span className="font-serif text-3xl font-bold text-saddle-brown">{formatPrice(product.price)}</span>
              {product.compareAtPrice && <span className="text-lg text-warm-gray line-through">{formatPrice(product.compareAtPrice)}</span>}
            </div>
            <p className="text-warm-gray mb-6 leading-relaxed">{product.description}</p>

            {product.features.length > 0 && (
              <div className="mb-6">
                <h3 className="font-serif font-bold text-forge-black mb-2">Key Features</h3>
                <ul className="space-y-1">
                  {product.features.map((f, i) => (
                    <li key={i} className="text-sm text-warm-gray flex items-start gap-2">
                      <span className="text-brass-gold mt-1">•</span> {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {product.specs.length > 0 && (
              <div className="mb-6">
                <h3 className="font-serif font-bold text-forge-black mb-2">Specifications</h3>
                <table className="w-full text-sm">
                  <tbody>
                    {product.specs.map((s, i) => (
                      <tr key={i} className="border-b border-warm-gray/10">
                        <td className="py-2 text-warm-gray font-medium">{s.label}</td>
                        <td className="py-2 text-forge-black">{s.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border border-warm-gray/30 rounded-lg">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-2 hover:bg-cream"><Minus size={16} /></button>
                <span className="px-4 font-medium">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="px-3 py-2 hover:bg-cream"><Plus size={16} /></button>
              </div>
              <button onClick={handleAddToCart} className="btn-brass flex-1 py-3 rounded-lg flex items-center justify-center gap-2">
                <ShoppingBag size={18} /> Add to Cart
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-warm-gray/20">
              <div className="text-center">
                <Truck className="mx-auto text-brass-gold mb-1" size={24} />
                <p className="text-xs text-warm-gray">Free shipping over $150</p>
              </div>
              <div className="text-center">
                <RefreshCw className="mx-auto text-brass-gold mb-1" size={24} />
                <p className="text-xs text-warm-gray">7-day returns</p>
              </div>
              <div className="text-center">
                <Shield className="mx-auto text-brass-gold mb-1" size={24} />
                <p className="text-xs text-warm-gray">No card data stored</p>
              </div>
            </div>
          </motion.div>
        </div>

        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="font-serif text-2xl font-bold text-forge-black mb-6">Related Products</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {relatedProducts.map((rp, i) => (
                <Link key={rp.id} href={`/product/${rp.slug}`}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white rounded-xl overflow-hidden shadow-sm card-hover"
                  >
                    <div className="aspect-square overflow-hidden bg-cream">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img loading="lazy" src={rp.images[0]} alt={rp.name} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="p-3">
                      <h3 className="text-sm font-medium text-forge-black line-clamp-1">{rp.name}</h3>
                      <p className="text-sm font-bold text-saddle-brown mt-1">{formatPrice(rp.price)}</p>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
